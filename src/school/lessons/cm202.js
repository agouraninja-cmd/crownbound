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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'cm202-5',
    title: 'Sizing a garage: quantities, units and the calendar',
    minutes: 13,
    goals: [
      'Turn a quantity, a rate and a crew into a duration without mixing units',
      'Allow for crowding when a second crew shares the work',
      'Put a duration on the calendar around weekends and holidays',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one taught the method. This unit is practice, on harder jobs, until you can do it without me. Today: a two-car garage.',
        board: {
          title: 'Practice: a two-car garage',
          lines: [
            'A detached garage, 24 by 24 feet',
            'Slab on grade, wood frame, shingle roof',
            'Today: size every activity, then the calendar',
            'Three checks that catch bad durations',
          ],
        },
      },
      { say: 'Most bad durations are not bad arithmetic. They are a mixed-up unit, a crew that does not exist, or a calendar that forgot a holiday.' },
      {
        say: 'So before any duration, check three things: the quantity, the rate, and the unit it is written in. Say them out loud if you have to.',
        board: {
          title: 'Three checks on every duration',
          lines: [
            'Quantity: from the plans or the estimate',
            'Rate: per crew per day, in the SAME unit',
            'Crews: how many, and do they crowd each other?',
            'Roofing is sold in squares: 1 square = 100 SF',
            'Then round up to whole working days',
          ],
        },
      },
      { say: 'A worked case. The garage roof is 1,800 square feet of shingles. The crew lays 6 squares a day. The rate is in squares, so convert the quantity first.' },
      {
        say: 'Write the unit beside every number. It feels slow, and it is the cheapest insurance in scheduling.',
        board: {
          title: 'Worked: shingles',
          lines: [
            '1,800 SF ÷ 100 = 18 squares',
            '18 squares ÷ 6 squares a day = 3 days',
            'Mixed units: 1,800 ÷ 6 = 300 days. Wrong.',
            'A 300-day answer for a garage roof should stop you',
            'Sense-check every duration against the job',
          ],
        },
      },
      {
        check: {
          ask: 'Siding is 1,500 SF. One crew installs 5 squares a day. How many working days with one crew?',
          replies: ['300 days', '30 days', '3 days', '0.3 days'],
          right: 2,
          why: '1,500 SF is 15 squares. 15 ÷ 5 = 3 days. The 300 comes from dividing square feet by squares, a unit mix-up that a quick sense-check catches.',
        },
      },
      { say: 'Crews do not always add up. Two crews on a small garage roof share one slope, one ladder and one dumpster. They get in each other’s way.' },
      {
        say: 'Ask the foreman what the second crew really adds. A common answer is a good deal less than a whole crew.',
        board: {
          title: 'Crowding',
          lines: [
            'Crew 1 works at the full rate',
            'Crew 2 on the same work: maybe 80% as much',
            'Two crews = 1 + 0.8 = 1.8 crews of output',
            'Ask the foreman; do not guess',
            'Two crews is not half the time',
          ],
        },
      },
      { say: 'Now the calendar. A schedule counts working days. Weekends and holidays are skipped, and a day the crew cannot work is not a working day.' },
      {
        check: {
          ask: 'A 6-working-day activity starts Thursday morning. The next Monday is a holiday; otherwise the crew works Monday to Friday. When does it finish?',
          replies: ['Wednesday of next week', 'Thursday of next week', 'Friday of next week', 'Monday of next week'],
          right: 2,
          why: 'Thu is day 1, Fri day 2. Monday is a holiday, so Tue is day 3, Wed 4, Thu 5 and Fri 6. It finishes at the end of Friday of next week.',
        },
      },
      { say: 'Outdoor work also loses days to weather. Many schedulers give exterior activities their own calendar with the expected rain days built in.' },
      { say: 'Your contract may say how many normal weather days to expect each month. If it does, use that number. If it does not, ask before you guess.' },
      {
        say: 'Last, how to check your own work. These five questions take two minutes, and they catch what arithmetic cannot.',
        board: {
          title: 'Checking your own durations',
          lines: [
            'Do the WBS pieces add up to the whole?',
            'Do my quantities match the estimate?',
            'Is the unit written beside every number?',
            'Does it look right beside a past job?',
            'Has a foreman looked at it?',
          ],
        },
      },
      { say: 'One more trap. Waiting is not working. Concrete curing and paint drying are lags between activities, not part of an activity’s duration.' },
      {
        check: {
          ask: 'A crew finishes 450 SF of sheathing a day. The roof is 1,800 SF. One student writes 4 days and another writes 450. Which is right?',
          replies: ['450, because the rate is 450', '4 days: 1,800 ÷ 450', 'Either, depending on the crew', '1,800 days'],
          right: 1,
          why: 'Quantity ÷ rate gives time: 1,800 SF ÷ 450 SF a day = 4 days. A rate by itself is not a duration.',
        },
      },
      { pause: 'Questions on units, crowding or the calendar? These are the habits behind every duration you will ever write, so ask now.' },
      {
        lab: {
          title: 'Sizing the slab at the bench',
          at: 2,
          intro: 'Come to the materials bench. Amos has the slab plan for the garage: 24 by 24 feet, 4 inches thick.',
          steps: [
            {
              do: 'Work out the concrete',
              ask: 'A 24 ft by 24 ft slab, 4 inches thick. About how many cubic yards of concrete?',
              replies: ['7.1', '19.2', '192'],
              right: 0,
              why: '24 × 24 = 576 SF. 576 × (4 ÷ 12) = 192 cubic feet. 192 ÷ 27 = 7.1 cubic yards. The 192 is cubic feet, not yards.',
            },
            {
              do: 'Plan the trucks',
              ask: 'A truck carries up to 10 cubic yards. About 8 yards are ordered with waste. How many truckloads?',
              replies: ['2 trucks', '1 truck', '3 trucks'],
              right: 1,
              why: 'Eight cubic yards fits in one truck, so the pour is a single placement. That is why the pour is a one-day activity.',
            },
            {
              do: 'Read the cure wait in the spec',
              see: 'The spec says no wall framing until the slab has cured 3 days. “That is a lag, not part of the pour,” Amos says. “The pour itself is a day.”',
            },
            {
              do: 'Find the framing start',
              ask: 'The pour runs from day 0 to day 1. Framing follows it, finish-to-start with the 3-day lag. At what elapsed day can framing start?',
              replies: ['Day 1', 'Day 3', 'Day 4'],
              right: 2,
              why: 'The pour finishes at day 1. Add the 3-day lag: day 4. Folding the cure into the pour’s duration would hide the wait.',
            },
          ],
          record: 'In your own words: why a cure wait is a lag and not part of the pour’s duration.',
          after: 'Quantity, rate, unit, then calendar. Do it in that order every time and the numbers stay honest.',
        },
      },
      {
        solve: {
          title: 'Shingles with crowding',
          prompt: 'A roof needs 2,700 SF of shingles. One crew lays 450 SF a day. You add a second crew that adds only 80% as much as the first. How many whole working days?',
          answer: 4,
          unit: 'working days',
          hints: [
            'Combined output = 450 + 0.8 × 450 = 450 + 360 = 810 SF a day.',
            '2,700 ÷ 810 = 3.33. Round up to whole working days.',
          ],
          solution: 'Output: 450 + 360 = 810 SF a day. 2,700 ÷ 810 = 3.33, rounded up to 4 working days. Assuming two full crews (900 SF a day) would give exactly 3 days, and the job would run a day late.',
          after: 'Four. Crowding cost a day. That is the kind of detail that makes a schedule honest.',
        },
      },
      {
        solve: {
          title: 'Working days to calendar days',
          prompt: 'Siding is 5 working days. It starts Thursday morning on a Monday-to-Friday calendar with no holidays. Counting the first and last days, how many calendar days from start to finish?',
          answer: 7,
          unit: 'calendar days',
          hints: [
            'Thu 1, Fri 2, then the weekend is skipped: Mon 3, Tue 4, Wed 5.',
            'Count every calendar day from Thursday through Wednesday, weekend included.',
          ],
          solution: 'The five working days are Thu, Fri, Mon, Tue and Wed. The calendar span runs Thursday through the following Wednesday: Thu, Fri, Sat, Sun, Mon, Tue, Wed = 7 calendar days.',
          after: 'Seven. Five working days, seven on the calendar. Owners think in calendar days, so keep both straight.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three things you check on every duration before you trust it.',
          example: 'I check the quantity, the rate in the same unit as the quantity, and the crews, including crowding. Then I round up and put it on the calendar.',
        },
      },
    ],
    recap: [
      'Check quantity, rate and unit before any duration: write the unit beside every number, and let an absurd answer stop you.',
      'A second crew on the same work usually adds less than a full crew. Ask the foreman what output to expect.',
      'Durations count working days. Weekends, holidays and expected weather days turn them into dates.',
      'Curing and drying are lags between activities, not part of an activity’s duration.',
    ],
    words: [
      { term: 'square (roofing)', means: 'the unit roofing is sold in: 100 square feet' },
      { term: 'crowding', means: 'lost output when crews work in each other’s way' },
      { term: 'calendar day', means: 'any day on the calendar, weekends included' },
      { term: 'weather day', means: 'an expected day lost to weather, often built into a calendar' },
    ],
    homework: {
      deed: 'Size five real tasks with quantity, rate and unit, then date them',
      how: 'Pick a project you will really do in the next few weeks, such as painting a room or moving. Choose five tasks. For each, write the quantity, how much you can do in a day, the unit beside each number, and the days it needs, rounded up. Then put the five on a calendar, skipping weekends or days you cannot work, and write the finish date. Ask someone who has done a similar job whether your rates are realistic.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'cm202-6',
    title: 'Logic practice: overlaps, lags and open ends',
    minutes: 14,
    goals: [
      'Combine start-to-start and finish-to-finish links to date an activity',
      'Spot the four common mistakes in schedule logic',
      'Check a network for open ends and loops before running dates',
    ],
    steps: [
      {
        say: 'Today we use the relationships where real crews overlap, and learn the mistakes that quietly break a schedule.',
        board: {
          title: 'Practice: logic that overlaps',
          lines: [
            'Start-to-start and finish-to-finish, worked',
            'The mistakes people make with lags',
            'Open ends and loops: checking the logic',
            'Two networks for you to run yourself',
          ],
        },
      },
      { say: 'Unit one named the four relationships. Real jobs lean on two of them hard: SS lets crews overlap, and FF keeps the tail of one job behind another.' },
      {
        say: 'Start with the roof. The framers start, and the sheathing crew follows two days behind them. That is start-to-start with a lag of two.',
        board: {
          title: 'Worked: start-to-start',
          lines: [
            'A Frame roof, 6 days: ES 0, EF 6',
            'B Sheathe roof, 4 days: SS + 2 after A',
            'B starts at 0 + 2 = day 2, finishes day 6',
            'As FS, B would start at day 6 and end at day 10',
            'The overlap saves 4 days',
          ],
        },
      },
      { say: 'But look. Sheathing ends the same day framing does. The last rafters need sheathing after they go up. Finish-to-finish fixes that.' },
      {
        say: 'Both links can sit on the same activity. Each sets a limit, and the activity obeys whichever limit is later.',
        board: {
          title: 'Worked: SS and FF together',
          lines: [
            'B: SS + 2 after A, and FF + 1 after A',
            'SS: B starts no sooner than day 2',
            'FF: B finishes no sooner than 6 + 1 = day 7',
            'B takes 4 days, so FF means a start at 7 − 4 = day 3',
            'The later limit wins: B runs day 3 to day 7',
          ],
        },
      },
      {
        check: {
          ask: 'A takes 6 days from day 0. B takes 4 days, SS + 1 and FF + 3 after A. What is B’s early finish?',
          replies: ['5', '9', '10', '6'],
          right: 1,
          why: 'SS alone puts B at day 1 to day 5. But FF says it cannot finish before 6 + 3 = day 9. Take the later limit: B finishes at day 9, starting at day 5.',
        },
      },
      { say: 'Four mistakes cause most bad logic. Learn their names so you can hunt for them in your own work and in other people’s.' },
      {
        say: 'Keep this list next to your screen. Every scheduler has been burned by each of these at least once.',
        board: {
          title: 'Four logic mistakes',
          lines: [
            'Open end: no successor, so the finish never feels it',
            'Open start: no predecessor, so it floats free',
            'Loop: A needs B and B needs A; no dates exist',
            'Wrong link, or a missing lag for curing or drying',
          ],
        },
      },
      { say: 'An open end is the sneakiest. If painting has no successor, the program lets it finish any time before the end, and shows float that is not real.' },
      {
        check: {
          ask: 'Touch-up painting has no successor, although the final walk-through must wait for it. What does its float look like?',
          replies: ['Too large', 'Zero, so it looks critical', 'Negative', 'The same as the walk-through’s'],
          right: 0,
          why: 'With nothing after it, its late finish is the project finish, so it shows float it does not have. Tie it to the walk-through and the float becomes real.',
        },
      },
      { say: 'Many owners send a schedule back for open ends and missing logic. A schedule that fails the logic check is not trusted, whatever dates it shows.' },
      { say: 'A lag can be negative too. A lead of minus one day lets the successor start a day before the predecessor ends, if the crews can really overlap.' },
      { say: 'Wrong links are quiet. A drawn FS that should be SS adds days nobody sees, until someone asks why the schedule is longer than the crews say.' },
      { say: 'The test is simple. Every activity but the first needs a predecessor, and every one but the last needs a successor. Run it before you trust dates.' },
      {
        check: {
          ask: 'Which set of links is a loop?',
          replies: ['A before B, then B before C', 'A before B and A before C', 'A before B, B before C, C before A', 'A and B both before C'],
          right: 2,
          why: 'C before A, after A before B before C, sends the chain back to its start, so no activity can ever begin. A program will flag it and refuse to calculate.',
        },
      },
      { pause: 'Questions on overlaps or the logic checks? You are about to run two networks yourself, so ask now.' },
      { say: 'Two to run now. Draw the links on paper if it helps. Most mistakes here come from reading a link too fast, not from the arithmetic.' },
      {
        solve: {
          title: 'SS and FF on a gable',
          prompt: 'Rafters R take 6 days from day 0. Sheathing S takes 4 days, with SS + 1 and FF + 2 after R. What is the early finish of S, in elapsed days?',
          answer: 8,
          unit: 'days',
          hints: [
            'SS: S starts no sooner than 0 + 1 = day 1, so it could finish at 1 + 4 = day 5.',
            'FF: S finishes no sooner than 6 + 2 = day 8. Take the later of the two.',
          ],
          solution: 'SS limit: start at day 1, finish at day 5. FF limit: finish no sooner than 6 + 2 = day 8. The later limit governs, so S finishes at day 8 and starts at day 4.',
          after: 'Day 8. The finish link did the work, and the SS link did not matter. Always test both.',
        },
      },
      {
        solve: {
          title: 'A four-activity network',
          prompt: 'In elapsed days: A takes 3 days. B takes 4 days, SS + 2 after A. C takes 2 days, FS after B with a 1-day lag. D takes 3 days, FS after both A and C. What is D’s early finish?',
          answer: 12,
          unit: 'days',
          hints: [
            'B starts at 0 + 2 = 2 and finishes at 6. C starts at 6 + 1 = 7 and finishes at 9.',
            'D starts at the later of A (3) and C (9), then runs 3 days.',
          ],
          solution: 'A: 0 to 3. B: starts at 2, finishes at 6. C: starts at 6 + 1 = 7, finishes at 9. D needs A (3) and C (9), so it starts at 9 and finishes at 12.',
          after: 'Twelve. A did not matter here, and the lag on C did. Read each link with care.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how SS and FF decide an activity’s dates together, and one logic check you will always run.',
          example: 'SS sets the earliest start and FF the earliest finish, and the later limit wins. I always check that every activity has a predecessor and a successor.',
        },
      },
    ],
    recap: [
      'With SS and FF on one activity, each link sets a limit and the later limit decides the dates.',
      'Four mistakes break logic: open ends, open starts, loops and wrong links or missing lags.',
      'An open end shows false float because its late finish becomes the project finish.',
      'Before trusting dates, check that every activity but the first has a predecessor and every one but the last has a successor.',
    ],
    words: [
      { term: 'open end', means: 'an activity with no successor; it shows float that is not real' },
      { term: 'open start', means: 'an activity with no predecessor, so nothing holds it back' },
      { term: 'loop', means: 'a circle of links where each activity waits for another; it cannot be dated' },
      { term: 'finish-to-finish (FF)', means: 'the successor cannot finish until the predecessor finishes, often with a lag' },
    ],
    homework: {
      deed: 'Find and fix the logic mistakes in a real task list',
      how: 'Take the network you drew for a real project, or draw one with eight to ten steps for a move or a party. Check every step for a predecessor and a successor. Mark any open ends. Add at least one SS or FF link where two steps really overlap, and one lag, such as paint drying. Write one sentence on each fix you made.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cm202-7',
    title: 'A bigger network: the critical path and the checks',
    minutes: 14,
    goals: [
      'Run both passes on an eight-activity network and find its critical path',
      'Tell total float from free float',
      'Check your own numbers with five quick tests',
    ],
    steps: [
      {
        say: 'Unit one ran six activities. Real jobs run hundreds, but the method is the same. Eight is enough to practice every move.',
        board: {
          title: 'Practice: a bigger network',
          lines: [
            'Eight activities, two paths, one critical path',
            'Forward pass, backward pass, float',
            'Total float versus free float',
            'Five checks on your own numbers',
          ],
        },
      },
      {
        say: 'Here is the shell of a house, from the first shovel to the roof and siding. Copy it. Every number is in working days.',
        board: {
          title: 'The shell network',
          lines: [
            'A Excavate (2)',
            'B Footings (3), after A',
            'C Walls (4) and D Plumbing (2), both after B',
            'E Slab (1), after C and D;  F Frame (5), after E',
            'G Roofing (6) and H Windows, siding (4), both after F',
          ],
        },
      },
      { say: 'Forward pass first. A runs 0 to 2, B 2 to 5, C 5 to 9 and D 5 to 7. The slab needs both walls and plumbing, so it starts at the later finish, day 9.' },
      {
        say: 'Here is the whole forward pass. Notice that the project ends when the last of G and H ends.',
        board: {
          title: 'Forward pass',
          lines: [
            'A 0–2   B 2–5   C 5–9   D 5–7',
            'E: ES = max(9, 7) = 9, EF 10',
            'F: 10–15',
            'G: 15–21   H: 15–19',
            'Project: 21 days (the later of G and H)',
          ],
        },
      },
      { say: 'Now backward. G ends at 21, and H, though it ends at 19, may take until 21. Nothing waits for either of them.' },
      { say: 'A habit worth building: write ES and EF above each box and LS and LF below it. Four numbers a box keeps the two passes from blurring together.' },
      {
        say: 'Go back from the finish. At each activity with two successors, take the earlier of their late starts.',
        board: {
          title: 'Backward pass',
          lines: [
            'G: LF 21, LS 15      H: LF 21, LS 17',
            'F: LF = min(15, 17) = 15, LS 10',
            'E: LF 10, LS 9',
            'C: LF 9, LS 5      D: LF 9, LS 7',
            'B: LF = min(5, 7) = 5, LS 2      A: LF 2, LS 0',
          ],
        },
      },
      {
        check: {
          ask: 'F has two successors. G needs it by day 15 and H needs it by day 17. What is F’s late finish?',
          replies: ['17', '15', '16', '21'],
          right: 1,
          why: 'The earlier deadline wins: G needs F finished by day 15. Use H’s 17 and G would start late and push the finish.',
        },
      },
      {
        say: 'Compare the passes. Float is late start minus early start. Most of this network has none.',
        board: {
          title: 'Float',
          lines: [
            'Float = LS − ES',
            'D: 7 − 5 = 2      H: 17 − 15 = 2',
            'A, B, C, E, F, G: 0',
            'Critical path: A, B, C, E, F, G',
            '2 + 3 + 4 + 1 + 5 + 6 = 21',
          ],
        },
      },
      { say: 'Free float moves nothing. D can slip 2 days before slab E’s early start moves. H, the last one, can slip 2 days before the finish moves.' },
      {
        check: {
          ask: 'The plumbing D slips 2 days, and the siding H slips 2 days. What is the project finish?',
          replies: ['21', '22', '23', '25'],
          right: 0,
          why: 'D and H are on separate chains, and each stays inside its own 2 days of float. Neither touches the critical path, so the finish holds at day 21.',
        },
      },
      { say: 'Now the checks. A scheduler runs five tests on every calculation, because a wrong answer from a program looks exactly like a right one.' },
      {
        say: 'Run these after every pass. They take two minutes and catch almost every mistake.',
        board: {
          title: 'Five checks on your own numbers',
          lines: [
            'EF − ES = duration, for every activity',
            'LF − LS = duration, for every activity',
            'No float below zero without a reason',
            'The critical path adds up to the project length',
            'Every activity has a predecessor and a successor',
          ],
        },
      },
      {
        check: {
          ask: 'Your calculation gives an activity a float of −3. What should you suspect first?',
          replies: ['A slip in a pass, or a required finish earlier than the logic allows', 'That the activity is very important', 'That the crew is too small', 'Nothing; negative float is normal'],
          right: 0,
          why: 'Negative float says an activity cannot meet its late date. Recheck the arithmetic first. If it holds, the project’s required finish is earlier than the logic allows, and the owner needs to hear that.',
        },
      },
      { pause: 'Questions on the passes, float or the five checks? Ask now, because you are about to check someone else’s schedule.' },
      { say: 'Checking another person’s work is half of scheduling. Owners, lenders and project managers all do it, so learn to do it with a calm head.' },
      {
        lab: {
          title: 'Checking Renata’s printout',
          at: 0,
          intro: 'Come to the demonstration table. Renata has printed her schedule for the shell network. Something about it feels too good.',
          steps: [
            {
              do: 'Read the printout',
              see: 'Her program shows the slab E starting at day 7, right after the plumbing, and the project ending at day 19. “It looks short,” she says.',
            },
            {
              do: 'Add up the longest chain',
              ask: 'A, B, C, E, F and G add up to how many days?',
              replies: ['19', '21', '23'],
              right: 1,
              why: '2 + 3 + 4 + 1 + 5 + 6 = 21. The printout says 19, so the printout cannot be right.',
            },
            {
              do: 'Find the missing link',
              ask: 'Which link is missing from her logic?',
              replies: ['Roofing G to windows H', 'Walls C to slab E', 'Excavation A to footings B'],
              right: 1,
              why: 'The slab must wait for the walls as well as the plumbing. Without that link it starts when D ends, at day 7, and the whole project looks 2 days shorter.',
            },
            {
              do: 'Fix it and rerun',
              see: 'With walls tied to the slab, E starts at day 9 and the finish comes back to day 21. “The short answer is the one that fools you,” Renata says. “Everyone wants to believe it.”',
            },
          ],
          record: 'In your own words: how adding up the longest chain exposed the error.',
          after: 'A missing link is the commonest error in the trade, and it always makes the job look shorter.',
        },
      },
      {
        solve: {
          title: 'A slow plumber',
          prompt: 'In the shell network, the plumbing D takes 7 days instead of 2. Everything else is unchanged. What is the new project length, in working days?',
          answer: 24,
          unit: 'working days',
          hints: [
            'D now runs from day 5 to day 12, so slab E can start no sooner than day 12.',
            'E 12–13, F 13–18, then G runs 6 days.',
          ],
          solution: 'D: day 5 to 12. E starts at the later of C (9) and D (12): day 12, finishing at 13. F: 13 to 18. G: 18 to 24, and H: 18 to 22. The project finishes at day 24. D’s slip of 5 days was 3 more than its 2 days of float.',
          after: 'Twenty-four. Five days of slip, 2 absorbed by float, and 3 passed on to the finish.',
        },
      },
      {
        solve: {
          title: 'Cutting the roof',
          prompt: 'In the original shell network, a second crew cuts roofing G from 6 days to 3. What is the new project length, in working days?',
          answer: 19,
          unit: 'working days',
          hints: [
            'G now runs from day 15 to day 18.',
            'H still runs from day 15 to day 19. Which one finishes last?',
          ],
          solution: 'G: 15 to 18. H: 15 to 19. The project ends when the last activity ends, at day 19. Cutting G by 3 days saved only 2, because H became the longest path.',
          after: 'Nineteen. Cutting a critical activity too far makes another path critical, and the savings stop.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the five checks you will run on a schedule, and why a short answer deserves suspicion.',
          example: 'I check each activity’s duration against its dates, check float is not negative, add up the critical path and look for open ends. A short answer is usually a missing link.',
        },
      },
    ],
    recap: [
      'Forward pass: a successor starts at the latest finish of its predecessors. The project ends when the last activity ends.',
      'Backward pass: a predecessor must finish by the earliest late start of its successors. Float is LS − ES.',
      'Shortening a critical activity saves days only until another path becomes critical.',
      'Run five checks after every calculation: durations, float, path total and links. A suspiciously short answer is usually a missing link.',
    ],
    words: [
      { term: 'free float', means: 'days an activity can slip without moving any successor’s early start' },
      { term: 'negative float', means: 'a sign an activity cannot meet its late date; the logic or a deadline needs a look' },
      { term: 'near-critical', means: 'an activity with so little float that a small slip makes it critical' },
      { term: 'project finish', means: 'the early finish of the last activity in the network' },
    ],
    homework: {
      deed: 'Run both passes on an eight-step project and add up the critical path',
      how: 'Choose a real project with eight steps, such as a move or a school project. Give each step a duration in days and its predecessors. Run the forward pass and the backward pass, write ES, EF, LS, LF and float for every step, and mark the critical path. Add up its durations and confirm they equal the project length. Then run the five checks and note anything you fixed.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'cm202-8',
    title: 'Getting a late job back: crashing and fast-tracking',
    minutes: 14,
    goals: [
      'Pick which activities to speed up, and why only the critical path counts',
      'Rank crash options by cost per day saved',
      'Tell crashing from fast-tracking and name the risk of each',
    ],
    steps: [
      {
        say: 'Every job falls behind sometime. Today you practice getting days back, and, as important, learn what each day costs.',
        board: {
          title: 'Practice: getting a late job back',
          lines: [
            'The rock turns up: excavation takes 4 days, not 2',
            'The project slips from 21 days to 23',
            'Two ways to recover: crash and fast-track',
            'Cost per day tells you which comes first',
          ],
        },
      },
      { say: 'Same shell network. On Monday the excavator hits ledge rock, and excavation takes 4 days, not 2. It is critical, so the finish moves to day 23.' },
      { say: 'The owner needs day 21. Before you spend a dollar, one rule: only the critical path brings the finish back. Speeding up anything else buys nothing.' },
      {
        check: {
          ask: 'The finish slipped from 21 to 23. Which action actually helps recover the two days?',
          replies: ['A second plumbing crew on D, which has 2 days of float', 'A second crew roofing G on the critical path', 'Saturday work on siding H, which has float', 'A faster painter for the interior'],
          right: 1,
          why: 'Roofing G is on the critical path, so each day cut there is a day off the finish. Plumbing and siding have float, and the painter is not in this network at all.',
        },
      },
      { say: 'Crashing means paying more to finish an activity sooner: a second crew, overtime, a rush delivery. It costs money, and each can only be cut so far.' },
      {
        say: 'Ask each foreman how many days he can give back, and what it costs. Then rank the answers by cost per day.',
        board: {
          title: 'Crash options (extra cost)',
          lines: [
            'Footings B: save 1 day for $600',
            'Frame F: save 1 day for $1,000',
            'Roofing G: save up to 2 days at $750 a day',
            'Cost per day = extra cost ÷ days saved',
            'Cheapest per day first, on the critical path only',
          ],
        },
      },
      { say: 'We need two days. Footings are cheapest at $600. Roofing’s first day is next at $750. Frame at $1,000 is third. That is the order.' },
      {
        say: 'Work it through and check the result after each step. Cutting changes the dates, so look at what else moves.',
        board: {
          title: 'Worked recovery',
          lines: [
            'Start: finish day 23, goal day 21',
            'Crash B by 1 day: $600, finish day 22',
            'Crash G by 1 day: $750, finish day 21',
            'Total extra cost: $1,350',
            'Check H: ends day 20, so it has 1 day of float',
          ],
        },
      },
      { say: 'Cheaper than crashing roofing two days, which would have cost $1,500. Taking the cheapest day first saved $150, and that comes from ranking.' },
      { say: 'Watch for a trap. Crash far enough and another path turns critical too. Then the next day saved means cutting two paths at once, and the price jumps.' },
      {
        check: {
          ask: 'You pay $900 to crash plumbing D, which has 2 days of float, saving 1 day on D. What happens to the finish date?',
          replies: ['It moves 1 day earlier', 'It does not change', 'It moves 2 days earlier', 'It moves 1 day later'],
          right: 1,
          why: 'D was never holding up the finish, since it has float. Money spent shortening an activity off the critical path is wasted.',
        },
      },
      { say: 'The other tool is fast-tracking. It costs risk, not dollars: you overlap work that was planned in sequence.' },
      {
        say: 'You do it by changing a finish-to-start link to start-to-start with a lag. Only change soft logic. Never touch hard logic.',
        board: {
          title: 'Fast-tracking',
          lines: [
            'Change FS to SS plus a lag',
            'Roofers start 3 days after the framers start',
            'Costs: crowding, rework, a harder safety job',
            'Add an FF link so the last work still follows',
            'Soft logic only; never hard logic',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair is safest to fast-track, to overlap work that was in sequence?',
          replies: ['Pour the footings and build the walls on them', 'Pour the slab and frame on it the same day', 'Finish the upstairs drywall while painters start downstairs', 'Excavate and pour footings in the same hole'],
          right: 2,
          why: 'Different floors, different crews, and the order was a choice, so it is soft logic. The others have physical dependence: the walls need the footings and the framing needs cured concrete.',
        },
      },
      { pause: 'Questions on crashing or fast-tracking? Soon you will cost a recovery yourself, so ask now.' },
      { say: 'One more point before the lab. A recovery plan tells the owner what each day costs, and what it risks. Never promise days without a price.' },
      {
        lab: {
          title: 'Choosing the fix with Renata',
          at: 1,
          intro: 'Come to the house frame. The rock cost two days and the owner is on the phone. Renata hands you the crash sheet.',
          steps: [
            {
              do: 'Read the crash sheet',
              ask: 'Footings $600 a day, roofing $750 a day, frame $1,000 a day, all on the critical path. Which do you crash first?',
              replies: ['Frame, the biggest', 'Footings, the cheapest per day', 'Roofing, the last'],
              right: 1,
              why: 'Rank by cost per day saved. Footings at $600 come first, then roofing at $750.',
            },
            {
              do: 'Think about the roof crew',
              ask: 'A second roofing crew means two crews on one slope. What must the plan include?',
              replies: ['Nothing; more crews are always fine', 'Space to work and fall protection for both crews', 'A shorter safety talk to save time'],
              right: 1,
              why: 'OSHA’s fall protection rules apply to every worker on the roof. A recovery plan that squeezes in a crew without room or protection is not a plan, and CM 203 covers the rules.',
            },
            {
              do: 'Call the owner',
              see: 'You tell the owner: the rock cost two days. You can win both back for $1,350, or finish on day 23 at no extra cost. “Give him the choice and the price,” Renata says. “Do not decide it for him.”',
            },
          ],
          record: 'In your own words: why you give the owner a choice and a price, not just a new date.',
          after: 'Recovery is a menu with prices. The owner picks, and you carry out the pick.',
        },
      },
      {
        solve: {
          title: 'Recovering three days',
          prompt: 'The rock cost days; the finish is day 23 and the owner now wants day 20. Crash options on the critical path: footings 1 day for $600, roofing up to 2 days at $750 a day, frame 1 day for $1,000. What is the cheapest total extra cost to save 3 days?',
          answer: 2100,
          unit: 'dollars',
          accept: ['$2,100', '2100'],
          hints: [
            'Rank by cost per day: footings $600, roofing $750 a day, frame $1,000.',
            'Three days: footings 1 day, roofing 2 days. Add them up.',
          ],
          solution: 'Cheapest first: footings, 1 day = $600. Roofing, 2 days at $750 = $1,500. That is 3 days. Total $600 + $1,500 = $2,100. Frame at $1,000 a day is the most expensive and is not needed.',
          after: '$2,100. Ranking by cost per day gave the price without trying every mix.',
        },
      },
      {
        solve: {
          title: 'Fast-tracking the roof',
          prompt: 'With the rock, framing F runs from day 12 to day 17. Roofing G takes 6 days and normally follows F. Instead, roofing starts 3 days after F starts (SS + 3). Siding H still follows F and takes 4 days. What is the project finish, in days?',
          answer: 21,
          unit: 'days',
          hints: [
            'G now starts at 12 + 3 = 15 and finishes at 15 + 6 = 21.',
            'H runs from 17 to 21. The project ends when the last one ends.',
          ],
          solution: 'G: starts at day 15, ends at day 21. H: day 17 to 21. Both end at 21, so the project finishes at day 21: two days saved, with no crash cost. The price is risk: roofers working beside framers that are still on the job.',
          after: 'Day 21 for free in dollars. The cost is in risk, so it needs a good safety plan.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between crashing and fast-tracking, and when you would use each.',
          example: 'Crashing pays money to shorten a critical activity. Fast-tracking overlaps soft logic and costs risk. I would start with the cheapest option that stays safe.',
        },
      },
    ],
    recap: [
      'Only work on the critical path brings the finish date back. Money spent off it is wasted.',
      'Crashing costs money: rank the options by cost per day saved and take the cheapest first.',
      'Crash far enough and another path turns critical, and further savings cost more.',
      'Fast-tracking overlaps soft logic by turning FS into SS plus a lag. It costs risk, never hard logic.',
    ],
    words: [
      { term: 'crashing', means: 'paying more, with crews, overtime or rush orders, to shorten an activity' },
      { term: 'fast-tracking', means: 'overlapping work planned in sequence, which saves time and adds risk' },
      { term: 'cost slope', means: 'the extra cost of crashing, divided by the days saved' },
      { term: 'recovery schedule', means: 'a revised plan that wins back days lost' },
    ],
    homework: {
      deed: 'Plan a recovery for a real project that has fallen behind',
      how: 'Take a project of yours with a deadline, or use the one from last lesson. Pretend the longest task takes two days longer. Rerun the dates to see the new finish. List two ways to win the days back: one that costs money or help, with the price per day, and one that overlaps tasks. Write which you would pick and the risk of each. Save the page.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'cm202-9',
    title: 'The baseline: from contract dates to a schedule you submit',
    minutes: 14,
    goals: [
      'Read the contract dates that govern a schedule and turn them into working days',
      'List what a baseline submittal contains and check a draft against the spec',
      'Write the email that sends a baseline to an owner',
    ],
    steps: [
      {
        say: 'Welcome to the job. From here on, every lesson is a real case from a real site. Today: the first schedule anyone sees, the baseline.',
        board: {
          title: 'On the Job: the baseline',
          lines: [
            'Case: a small one-story office building',
            'Contract: substantial completion in 140 calendar days',
            'Tools: Primavera P6, Microsoft Project, or a spreadsheet',
            'Deliver: a baseline schedule and an email with it',
          ],
        },
      },
      { say: 'Picture the morning. You are the assistant project manager.' },
      { say: 'The contract is signed, the notice to proceed is in your hand, and the owner wants a schedule soon.' },
      { say: 'Three dates rule it. Notice to proceed starts the clock.' },
      { say: 'Substantial completion is when the owner can use the building. Final completion is when the last item is done.' },
      {
        say: 'Copy these. Contracts say them in different words, so read your own, but the ideas are the same everywhere.',
        board: {
          title: 'Reading the contract dates',
          lines: [
            'Notice to Proceed (NTP): the clock starts',
            'Substantial completion: owner can use the building',
            'Final completion: punch list and paperwork done',
            'Contract time: 140 calendar days from NTP',
            'Late days may cost liquidated damages each day',
          ],
        },
      },
      { say: 'Liquidated damages are a daily amount fixed in the contract and owed if substantial completion is late.' },
      { say: 'They usually count calendar days. Read yours. CM 301 goes deeper.' },
      { say: 'Convert the contract’s calendar days into your working days first. It takes a minute, and everything else depends on it.' },
      {
        say: 'Here is the conversion for this job. Then you take out the holidays that fall inside the period.',
        board: {
          title: 'Contract time to working days',
          lines: [
            '140 calendar days ÷ 7 = 20 weeks',
            '20 weeks × 5 working days = 100 working days',
            'Minus holidays that fall inside the period',
            '3 holidays: 97 working days to build in',
            'Check it against your own job calendar',
          ],
        },
      },
      {
        check: {
          ask: 'A contract gives 70 calendar days. The crew works Monday to Friday, and 1 holiday falls inside the period. About how many working days is that?',
          replies: ['70', '49', '50', '51'],
          right: 1,
          why: '70 calendar days is 10 weeks. 10 × 5 = 50 working days, less 1 holiday = 49. Using 70 would give you a third more time than you have.',
        },
      },
      { say: 'Now the baseline itself. It holds your activities from the WBS, durations from the estimate’s quantities and rates, the links, and the calendars.' },
      { say: 'Software then calculates it.' },
      { say: 'Most firms use Primavera P6 or Microsoft Project for this. A small job can run on Excel or Google Sheets. The tool changes. The method does not.' },
      {
        say: 'The owner expects more than a printout. Here is what goes into a baseline submittal.',
        board: {
          title: 'The baseline submittal',
          lines: [
            'The calculated schedule: logic, durations, calendars',
            'The contract dates shown as milestones',
            'A bar chart with the critical path marked',
            'A short narrative: sequence, assumptions, risks',
            'Sent by the date the scheduling spec sets',
          ],
        },
      },
      { say: 'The scheduling spec often sets rules: no activity over twenty days, every activity tied in, a written narrative.' },
      { say: 'Read it as carefully as a recipe before you cook.' },
      { say: 'Float is touchy. If your plan finishes before the contract date, there is extra time.' },
      { say: 'Who may use it? Some contracts say. Many do not. Ask before you assume.' },
      {
        check: {
          ask: 'Substantial completion is 6 calendar days late. Liquidated damages are $450 per calendar day. What do they come to?',
          replies: ['$450', '$2,700', '$900', '$3,150'],
          right: 1,
          why: '6 × $450 = $2,700. Always check how your contract counts the days: calendar or working. It changes the total.',
        },
      },
      { pause: 'Questions on the contract dates or what goes in the submittal? Next we check a draft against a spec, so ask now.' },
      {
        lab: {
          title: 'Checking the draft against the spec',
          at: 0,
          intro: 'Come to the demonstration table. Renata has laid the scheduling spec beside her draft baseline. Check one against the other.',
          steps: [
            {
              do: 'Read the spec',
              see: 'The spec says: submit within 14 days of notice to proceed, no activity longer than 20 working days, every activity tied to a predecessor and a successor, and a written narrative.',
            },
            {
              do: 'Check the longest bar',
              ask: 'Her draft has one bar, “Interior finishes,” of 34 working days. What do you do?',
              replies: ['Leave it; it is one scope', 'Break it into drywall, paint, flooring, trim and more', 'Change the number to 20 days'],
              right: 1,
              why: 'The spec limits activity length, and one long bar hides work and logic. Break it into pieces that each fit, and size each from its quantities.',
            },
            {
              do: 'Compare with the contract time',
              ask: 'The contract allows 97 working days and the draft finishes on day 91. What do you tell the owner?',
              replies: ['Nothing about the difference', 'The plan finishes 6 working days early, stated plainly', 'That the schedule is late'],
              right: 1,
              why: 'State it. The plan finishes 6 working days before the contract date. Whether the contractor may use those days depends on the contract, so say that too.',
            },
            {
              do: 'Run the logic checks',
              see: 'You tie two open ends and confirm the critical path adds up to 91 days. “Now it can go to the owner,” Renata says.',
            },
          ],
          record: 'In your own words: what in the spec made you change the draft.',
          after: 'A baseline that follows the spec is accepted quickly. One that does not comes back, and the time is lost.',
        },
      },
      {
        code: {
          title: 'Send the baseline',
          kind: 'write',
          prompt: 'Write the email that sends the baseline to the owner’s representative. Give the planned finish (working day 91) against the contract’s 97, name the critical path in a sentence, and name two risks. About 100 to 150 words.',
          starter: 'Hi, here is the schedule. It looks fine.',
          tests: [
            { name: '90 to 170 words', words: [90, 170] },
            { name: '2 to 4 short paragraphs', paragraphs: [2, 4] },
            { name: 'Calls it the baseline', uses: '\\bbaseline\\b', flags: 'i' },
            { name: 'Gives the planned finish, day 91', uses: '\\b91\\b' },
            { name: 'Names the critical path', uses: 'critical path', flags: 'i' },
            { name: 'Names risks', uses: '\\brisks?\\b', flags: 'i' },
            { name: 'No hedging words', lacks: '\\b(fine|hopefully|maybe)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the main fact: the baseline finishes on working day 91, six days before the contract date at day 97.',
            'Give the critical path as a chain in one sentence, then two risks, each with what you will do about it.',
            'Close with what you need: comments by the date in the specification.',
          ],
          solution: 'Hello Dana,\n\nAttached is our baseline schedule for the office building. It shows substantial completion on working day 91, six working days before the contract date at day 97.\n\nThe critical path runs through excavation, footings, foundation walls, the slab, framing and roofing. A delay to any of these moves the finish day for day.\n\nTwo risks stand out. The roofing materials have a long lead time, so we will order them the day the submittal is approved. The rough-in inspections must be booked a week ahead, or they can hold up the drywall. Please send any comments by the date in the specification, and we will revise the baseline.',
          review: 'Look for the finish day against the contract day, the critical path stated as a chain, two real risks with an action each, and a plain, professional tone.',
          after: 'That email is short, plain and specific. An owner reads it in a minute and knows where things stand.',
        },
      },
      {
        solve: {
          title: 'Float against the contract',
          prompt: 'A contract gives 168 calendar days on a Monday-to-Friday week, with 5 holidays inside the period. The baseline finishes on working day 108. How many working days of float does it have against the contract date?',
          answer: 7,
          unit: 'working days',
          hints: [
            '168 calendar days ÷ 7 = 24 weeks. 24 × 5 = 120 working days.',
            'Take out the 5 holidays to get the days available, then subtract the 108 planned.',
          ],
          solution: '168 ÷ 7 = 24 weeks, so 24 × 5 = 120 working days. Less 5 holidays: 115 available. 115 − 108 = 7 working days of float against the contract date.',
          after: 'Seven days of room. Whether the contractor may use it is a contract question, and CM 301 digs into it.',
        },
      },
      {
        explain: {
          ask: 'Explain what goes into a baseline submittal, and why the contract dates matter to it.',
          look: ['logic', 'critical path', 'narrative', 'milestone', 'contract'],
          model: 'A baseline submittal holds the calculated schedule with its logic and calendars, the contract dates as milestones, a bar chart showing the critical path and a short narrative of the sequence and risks. The contract dates matter because they set the working days available and what happens if the job is late.',
        },
      },
    ],
    recap: [
      'Notice to proceed starts the clock, substantial completion is when the owner can use the building, and final completion is when every item is done.',
      'Turn calendar days into working days first: divide by 7, multiply by 5, then take out the holidays.',
      'A baseline submittal holds the calculated schedule, contract milestones, a bar chart with the critical path and a short narrative, matching the spec.',
      'Tell the owner plainly where the plan finishes against the contract date. Who may use the float is a contract question.',
    ],
    words: [
      { term: 'notice to proceed (NTP)', means: 'the owner’s written order that starts the contract time' },
      { term: 'substantial completion', means: 'the point where the owner can use the work for its intended purpose' },
      { term: 'final completion', means: 'the point where all work, including the punch list and paperwork, is done' },
      { term: 'liquidated damages', means: 'a daily amount set in the contract, owed if substantial completion is late' },
      { term: 'baseline submittal', means: 'the first schedule sent to the owner, with its narrative' },
      { term: 'scheduling spec', means: 'the part of the contract that sets the rules for schedules' },
    ],
    homework: {
      deed: 'Turn a real deadline into working days and a milestone list',
      how: '1) Pick a real deadline of yours, such as a paper, a move or a project. 2) Count the calendar days from today. 3) Convert to working days by dividing by 7, multiplying by 5, and taking out days you cannot work. 4) List the three dates that matter: when you start, when it is usable, when it is truly done. 5) Write two sentences telling a friend or teacher where your plan finishes against the deadline, and keep the page.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'cm202-10',
    title: 'The Friday update: facts, forecast and a status report',
    minutes: 14,
    goals: [
      'Collect remaining durations from the field and update a schedule from a data date',
      'Compare the forecast with the baseline and say what moved',
      'Write a status report an owner can act on',
    ],
    steps: [
      {
        say: 'Every Friday the super, the project manager and the scheduler meet for the update. It takes an hour if the schedule is trusted, half a day if not.',
        board: {
          title: 'On the Job: the Friday update',
          lines: [
            'Case: working day 40 of the office building',
            'The super reports, you update, the owner hears',
            'Remaining duration beats percent complete',
            'A one-page status the owner can act on',
          ],
        },
      },
      { say: 'You collect facts: what started, what finished, what is left.' },
      { say: 'They live in a daily log, a tool like Procore, or Renata’s notebook. They must come from the people doing the work.' },
      { say: 'Ask for remaining duration, not percent complete. Percent is a feeling.' },
      { say: 'Ninety percent done can mean a day left or three weeks. Working days left is a number.' },
      {
        say: 'Three facts per activity, every week, in the same order. The date they are measured from is the data date.',
        board: {
          title: 'The update: three facts',
          lines: [
            'Actual start (and finish, if done)',
            'Remaining duration, from the foreman',
            'Anything that changes the logic',
            'The data date: the day the update is measured from',
            'Never touch the baseline',
          ],
        },
      },
      {
        check: {
          ask: 'On the day roof framing was due to finish, the foreman says it is 90% done. What do you ask?',
          replies: ['Who is the framing lead?', 'How many working days are left?', 'What shingles are ordered?', 'Can you add a crew?'],
          right: 1,
          why: 'Turn the feeling into a number. Remaining working days drives the new dates. “Ninety percent” does not.',
        },
      },
      { say: 'A worked case. Roof framing was planned from day 34 to day 40.' },
      { say: 'At the data date, day 40, Renata says two working days are left. It is critical, and roofing waits for it.' },
      {
        say: 'Run it through. Notice that the slip carries all the way to the finish, because nothing in between has float.',
        board: {
          title: 'Worked update',
          lines: [
            'Roof framing: planned 34–40, 2 days remain',
            'New early finish: day 42',
            'Roofing (after framing) starts day 42, not 40',
            'Framing is critical, so the finish moves 2 days',
            'Baseline finish 91; forecast now 93',
          ],
        },
      },
      {
        check: {
          ask: 'A non-critical activity with 4 days of float is forecast to finish 3 days late. What happens to the project finish?',
          replies: ['It moves 3 days', 'It moves 1 day', 'It does not move', 'It moves 4 days'],
          right: 2,
          why: 'Three of its four days of float are used up. The finish does not move, but the float is now just 1 day, and the activity is near-critical.',
        },
      },
      { say: 'Crews sometimes work out of the planned order. Software offers retained logic or progress override for that.' },
      { say: 'You met the choice in unit one. In practice, note it in your narrative.' },
      { say: 'After the update, compare forecast with baseline. Three questions: did the finish move, did the critical path move, and what caused it?' },
      { say: 'Then write the status for the owner. Four parts, in this order, in plain words, on one page.' },
      {
        say: 'Copy the order. The owner’s question is always the same: what do you need from me?',
        board: {
          title: 'The status report: four parts',
          lines: [
            'What happened this week',
            'What it does to the finish date',
            'What we are doing about it',
            'What we need from the owner, and by when',
            'One page, with the bar chart attached',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the “what we need” part of the report?',
          replies: ['The roof framing fell behind this week.', 'The crew was short two carpenters.', 'We now forecast finishing on day 93.', 'Please approve the paint color by Wednesday, or the order slips a week.'],
          right: 3,
          why: 'A need names a decision, a person and a date, and what happens if it is late. The other three describe what happened or what is forecast.',
        },
      },
      { pause: 'Questions on the update or the report? Next you walk the site with Renata and take her numbers, so ask now.' },
      {
        lab: {
          title: 'The Friday walk with Renata',
          at: 1,
          intro: 'Come to the house frame. Renata walks you through the week before the Friday meeting.',
          steps: [
            {
              do: 'Hear her report',
              see: 'Walls: done on day 38, two days early. Roof framing: started on time, still going. Windows: delivery confirmed for Tuesday. Rough-in inspection: not booked.',
            },
            {
              do: 'Take down the roof framing',
              ask: 'Renata says roof framing is “nearly done.” What do you write down?',
              replies: ['90 percent', 'Two working days remaining', 'Done'],
              right: 1,
              why: 'Ask how many working days are left and write that. “Nearly done” and “90 percent” cannot be calculated.',
            },
            {
              do: 'Spot the open item',
              ask: 'The rough-in inspection is not booked, and drywall waits for it. What do you do before the meeting?',
              replies: ['Ignore it; inspectors always come', 'Put it in the status as a need, and book it today', 'Hide it in the narrative'],
              right: 1,
              why: 'An inspection nobody booked will hold up the drywall. Fix what you can now, and show the owner what you did.',
            },
            {
              do: 'Check what you have',
              see: 'You leave with three actual dates, two remaining durations and one phone call to make. “That is a good update,” Renata says. “Nothing in it is a guess.”',
            },
          ],
          record: 'In your own words: why remaining duration is better than percent complete.',
          after: 'Facts from the field, a calculation, a plain report. That is the whole Friday routine.',
        },
      },
      {
        code: {
          title: 'The status email',
          kind: 'write',
          prompt: 'Write the status email for the owner after the Friday update. Say what happened, what it does to the finish (day 93 against the baseline’s 91), what you are doing, and one thing you need from the owner. About 90 to 140 words.',
          starter: 'Hi Dana, things are a bit behind.',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: '2 to 4 short paragraphs', paragraphs: [2, 4] },
            { name: 'Gives the forecast, day 93', uses: '\\b93\\b' },
            { name: 'Gives the baseline, day 91', uses: '\\b91\\b' },
            { name: 'Says what is critical', uses: 'critical', flags: 'i' },
            { name: 'Asks for something', uses: '\\b(need|please)\\b', flags: 'i' },
          ],
          hints: [
            'Start with what happened: walls two days early, roof framing two days late.',
            'Say that roof framing is critical, so the finish moves from day 91 to day 93, still inside the contract.',
            'End with one decision you need, a name for it and a date.',
          ],
          solution: 'Dana,\n\nThis week the walls finished two days early, but roof framing needs two more working days. Roof framing is on the critical path, so the forecast finish moves from day 91 to day 93. Both dates are inside the contract time of 97 working days.\n\nWe are lining up the roofing crew for the new start date, and the window delivery is confirmed for Tuesday.\n\nWe need your decision on the interior paint color by Wednesday. If it arrives later, the order slips a week and we lose the cushion we have left. Renata and I will be on site Monday morning if you would like to walk the work.',
          review: 'Look for the four parts in order, the baseline and the forecast side by side, the critical path named as the cause, and one specific request with a date.',
          after: 'Four parts, one page, one clear ask. An owner will answer that email the same day.',
        },
      },
      {
        solve: {
          title: 'Forecast after an update',
          prompt: 'Siding was planned to finish on day 56 and is critical. At the data date, day 56, the foreman says 3 working days remain. The baseline finish is day 100. What is the forecast finish?',
          answer: 103,
          unit: 'days',
          hints: [
            'The siding now finishes at day 56 + 3 = day 59, three days late.',
            'It is critical, so the whole project moves by the same 3 days.',
          ],
          solution: 'Siding finishes at 56 + 3 = day 59, three days late. It is on the critical path, so everything after it slips 3 days: 100 + 3 = day 103.',
          after: 'Day 103. A critical slip passes straight to the finish.',
        },
      },
      {
        solve: {
          title: 'Percent versus remaining days',
          prompt: 'An activity was planned for 10 working days. After 5 days the foreman says 8 more days are needed. By how many days is its finish late?',
          answer: 3,
          unit: 'days',
          hints: [
            'It was supposed to have 10 − 5 = 5 days left.',
            'The foreman says 8 remain. Subtract.',
          ],
          solution: 'Planned remaining: 10 − 5 = 5 days. Forecast remaining: 8 days. The finish is 8 − 5 = 3 days late. “Half done” would have hidden that.',
          after: 'Three days late, and you know it halfway through, not at the end.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why you ask a foreman for remaining duration and not percent complete.',
          example: 'Percent complete is a feeling and can hide weeks. Remaining working days is a number I can calculate with, so I can forecast the finish.',
        },
      },
    ],
    recap: [
      'Update from facts in the field: actual starts and finishes, and remaining duration from the foreman, measured from a data date.',
      'A slip on the critical path moves the finish day for day. A slip within float moves it not at all, but uses up the float.',
      'After each update compare forecast with baseline: did the finish move, did the critical path move, and why?',
      'The status report has four parts: what happened, what it does to the finish, what you are doing, and what you need.',
    ],
    words: [
      { term: 'data date', means: 'the day a schedule update is measured from' },
      { term: 'remaining duration', means: 'working days still needed to finish an activity' },
      { term: 'forecast finish', means: 'the finish date the updated schedule now predicts' },
      { term: 'actuals', means: 'the real start and finish dates of work' },
      { term: 'status report', means: 'a short report of where the job stands and what is needed' },
    ],
    homework: {
      deed: 'Do a real Friday update on a project of yours and write the status',
      how: '1) Use a project with a plan, such as a paper, a move or a repair. 2) For each task, write the actual start and, for unfinished work, the number of working days left, not a percent. 3) Work out your new finish date and whether it moved. 4) Write four short paragraphs for a friend, teacher or boss: what happened, what it does to the finish, what you will do, what you need. 5) Save it.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'cm202-11',
    title: 'Delays: weather, changes and the paper trail',
    minutes: 14,
    goals: [
      'Tell excusable from non-excusable delays and say which move the finish',
      'Measure a delay with a simple time impact analysis',
      'Keep the daily record and write the notice that supports a time extension',
    ],
    steps: [
      {
        say: 'Every job gets delayed. A contractor who gets time added and one who eats the loss differ in paper: what was written down, when, and how plainly.',
        board: {
          title: 'On the Job: delays and the paper trail',
          lines: [
            'Case: a wet March on the office building',
            'Three causes: weather, supplier, owner change',
            'A delay counts if it reaches the critical path',
            'Notice, proof, and a clear request',
          ],
        },
      },
      { say: 'Delays come in kinds. Excusable ones are not the contractor’s fault.' },
      { say: 'Think unusually bad weather, owner changes or unforeseen site conditions. Non-excusable ones are his own: a late sub or a short crew.' },
      { say: 'Some excusable delays earn money too. Those are compensable, like an owner’s change that adds work.' },
      { say: 'Time and money are separate questions. CM 301 covers the money.' },
      {
        say: 'Copy the vocabulary. Your contract’s words decide which is which, so these are the ideas, not the law.',
        board: {
          title: 'Kinds of delay',
          lines: [
            'Excusable: not the contractor’s fault',
            'Non-excusable: his own late sub or short crew',
            'Compensable: the owner owes time and money',
            'Weather: usually time only, and only the unusual part',
            'The contract’s words decide',
          ],
        },
      },
      {
        check: {
          ask: 'The contract allows 5 normal weather days in March, and rain cost 3 working days. What can the contractor expect?',
          replies: ['A 3-day extension', 'No extra time: the allowance covers it', 'Time and money', 'A penalty for the 3 days'],
          right: 1,
          why: 'The contract already expected 5 rainy days. Only the rain beyond the allowance counts as an excusable delay, and only if the job’s critical path was hit.',
        },
      },
      { say: 'Whether a delay moves the finish depends on the critical path, not the calendar. A delay on an activity with float may cost nothing at all.' },
      { say: 'The test for that is a time impact analysis.' },
      { say: 'Take the latest accurate schedule, add the delay as a new activity, recalculate, and see how far the finish moves.' },
      {
        say: 'That number, and no other, is what you ask for. Not the days that felt bad.',
        board: {
          title: 'Time impact analysis',
          lines: [
            'Start from the latest accurate schedule',
            'Insert the delay as a short new activity',
            'Tie it into the logic where it really happened',
            'Recalculate and compare the new finish',
            'Days the finish moves = days you request',
          ],
        },
      },
      {
        check: {
          ask: 'A supplier is 5 days late with windows, which have 2 days of float. How many days does completion move?',
          replies: ['5 days', '2 days', '3 days', '0 days'],
          right: 2,
          why: 'Two of the five days are absorbed by float. The remaining 3 push the successors and the finish. That is the time to request.',
        },
      },
      { say: 'The paper trail begins with the daily report, written every day.' },
      { say: 'It records weather, crews, hours, work done, deliveries, visitors and problems. Write it that day and sign it, not months later.' },
      { say: 'Most contracts also demand written notice of a delay within a set number of days after it starts.' },
      { say: 'Miss it and you can lose the right to ask. Find the exact number in your contract.' },
      {
        say: 'The notice is a letter. Keep it short, factual and specific, with the numbers from your analysis.',
        board: {
          title: 'The delay letter',
          lines: [
            'Say what happened, with dates',
            'Say what activity it hit, and why that is critical',
            'State the days requested, from the analysis',
            'Cite the contract clause for notice',
            'Facts only: no blame, no heat',
          ],
        },
      },
      {
        check: {
          ask: 'Which line works best in a delay letter?',
          replies: ['The architect is useless and caused this.', 'We feel we deserve more time.', 'Heavy rain closed the site 8 days in March; 3 exceed the 5 allowed. We request 3 days.', 'Everyone knows it rained a lot.'],
          right: 2,
          why: 'It has dates, counts, the allowance and a number. Blame and feelings give the owner nothing to check, and facts do.',
        },
      },
      { pause: 'Questions on the kinds of delay, the analysis or the letter? Next you read a daily log, then write the letter yourself.' },
      {
        lab: {
          title: 'Reading the daily log',
          at: 2,
          intro: 'Come to the materials bench. Amos keeps the daily log clipped to a board. A month of good ones backs up a delay letter.',
          steps: [
            {
              do: 'Read two entries',
              see: 'Tuesday’s entry says only: “Rain.” Thursday’s says: “Rain from 7 AM. Framing crew of 6 sent home at 9. Roof sheathing delayed. Four inches of mud in the gate lane.”',
            },
            {
              do: 'Choose the better proof',
              ask: 'Which entry would help prove a weather delay?',
              replies: ['Tuesday’s', 'Thursday’s', 'Neither'],
              right: 1,
              why: 'Thursday’s says what stopped, who was sent home, when, and which work was hit. “Rain” alone proves nothing about the effect on the job.',
            },
            {
              do: 'Find what is still missing',
              ask: 'What would make even Thursday’s entry stronger?',
              replies: ['The foreman’s lunch time', 'Nothing; it is perfect', 'The hours lost and a weather record, such as a nearby station’s'],
              right: 2,
              why: 'Hours lost turn a story into a count, and an official weather record, such as NOAA’s, backs up the rain with a source the owner trusts.',
            },
            {
              do: 'Sign the page',
              see: 'Amos initials each page at the end of the day. “If I wait till Friday, I am guessing,” he says. “A guess is not evidence.”',
            },
          ],
          record: 'In your own words: what makes a daily log entry useful as proof.',
          after: 'Specific, same-day and signed. That is a log an owner cannot argue with.',
        },
      },
      {
        code: {
          title: 'The weather delay notice',
          kind: 'write',
          prompt: 'Write the notice letter for the weather delay. March lost 8 working days against 5 normal weather days allowed in the contract, and roofing is on the critical path. Request the extra days. About 100 to 150 words.',
          starter: 'Dear owner, it rained a lot and we are late.',
          tests: [
            { name: '90 to 170 words', words: [90, 170] },
            { name: '2 to 4 short paragraphs', paragraphs: [2, 4] },
            { name: 'Calls itself a notice', uses: '\\bnotice\\b', flags: 'i' },
            { name: 'Gives the 8 days lost', uses: '\\b8\\b' },
            { name: 'Requests the 3 extra days', uses: '\\b3\\b' },
            { name: 'Says the work is critical', uses: 'critical', flags: 'i' },
            { name: 'No blame', lacks: '\\b(useless|ridiculous|incompetent|fault)\\b', flags: 'i' },
          ],
          hints: [
            'Open with “This is formal notice of a weather delay under the contract” and the cause with dates.',
            'Do the arithmetic in the letter: 8 days lost, 5 allowed, so 3 beyond the allowance.',
            'Say the lost days fell on the critical path, mention the attached daily reports, and ask for a decision.',
          ],
          solution: 'Dear Ms. Reyes,\n\nThis is formal notice of a weather delay under the contract’s delay clause. In March, rain closed the site or stopped exterior work on 8 working days. The contract allows 5 normal weather days for that month, so 3 days are beyond the allowance.\n\nThe lost days fell on roof framing and roofing, which are on the critical path. Our updated schedule shows substantial completion moving by 3 days. Our signed daily reports and weather-station records are attached.\n\nWe request an extension of 3 days to the contract time. Please confirm receipt, and we will gladly walk through the analysis with you.',
          review: 'Look for the word notice, the dates and counts, the allowance subtracted so that only the excess is requested, the critical path named, and a calm tone with no blame.',
          after: 'That is the kind of letter that gets answered. Dates, counts, one request.',
        },
      },
      {
        solve: {
          title: 'Rain beyond the allowance',
          prompt: 'A contract allows 6 normal weather days in a month. Rain stops work on 10 working days, all on the critical path, and the daily logs prove it. How many days of extension can be requested?',
          answer: 4,
          unit: 'days',
          hints: [
            'Only weather beyond the allowance counts.',
            '10 days lost minus 6 expected.',
          ],
          solution: '10 − 6 = 4 days beyond the allowance. Because the lost days were on the critical path, the finish moves 4 days, and 4 days are requested. The first 6 were already allowed for.',
          after: 'Four days. The allowance is the first thing to subtract.',
        },
      },
      {
        solve: {
          title: 'Two delays at once',
          prompt: 'The owner adds a door, a new 3-day activity on the critical path. Separately, a supplier is 5 days late with an item that has 7 days of float. By how many days does completion move in all?',
          answer: 3,
          unit: 'days',
          hints: [
            'The new 3-day activity is critical, so it moves the finish 3 days.',
            'The supplier’s 5 days fit inside 7 days of float.',
          ],
          solution: 'The door adds 3 days on the critical path: completion moves 3 days. The supplier’s 5-day delay fits inside 7 days of float and moves nothing. Total: 3 days. Always measure each delay against the float.',
          after: 'Three. Only the delay that reached the critical path counted.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what you keep and send so that a delay can be proved.',
          example: 'I keep a signed daily report each day with weather, crews and hours lost. I send written notice within the contract time, with the days from an impact analysis.',
        },
      },
    ],
    recap: [
      'Excusable delays are not the contractor’s fault. Non-excusable ones are. Time and money are separate questions.',
      'A delay moves the finish only as far as it eats past the float. Measure it with a time impact analysis.',
      'Keep a signed daily report each day, with hours lost and the work hit, and give written notice within the contract’s time.',
      'A good delay letter has dates, counts, the allowance subtracted, the critical path named and one clear request.',
    ],
    words: [
      { term: 'excusable delay', means: 'a delay that is not the contractor’s fault, such as unusually bad weather' },
      { term: 'compensable delay', means: 'an excusable delay for which the owner owes money as well as time' },
      { term: 'time extension', means: 'days added to the contract time' },
      { term: 'time impact analysis', means: 'adding a delay to the schedule and recalculating to see how far the finish moves' },
      { term: 'daily report', means: 'the signed log of weather, crews, work, deliveries and problems for each day' },
      { term: 'notice', means: 'the written statement, sent within the contract’s time, that a delay has happened' },
    ],
    homework: {
      deed: 'Keep a one-week daily report on a real project and write one notice',
      how: '1) For five days, keep a short daily report on something you are doing: date, weather, who worked, hours, what got done, what went wrong. 2) Sign or initial each page that day. 3) Choose one thing that delayed you and work out, from your plan, how many days the finish really moved. 4) Write a notice of about 100 words to a teacher, friend or boss with dates, the days lost and what you ask. Save the log and the letter.',
      link: 'https://www.ncei.noaa.gov/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'cm202-12',
    title: 'Long-lead items, crew loading and the procurement log',
    minutes: 14,
    goals: [
      'Work backward from a need date through delivery, review and preparation',
      'Spot a crew-loading peak and fix it with float',
      'Build the procurement log a project manager checks every week',
    ],
    steps: [
      {
        say: 'Some delays are born in an office, months before anyone swings a hammer. A window that takes eight weeks to make ignores when the framers finish.',
        board: {
          title: 'On the Job: lead times and crews',
          lines: [
            'Case: the windows for the office building',
            'Work backward from the day they are needed',
            'Submittal, review, fabrication, delivery',
            'Crews: the peak no one can staff',
          ],
        },
      },
      { say: 'The fix is a procurement schedule. Each long-lead item gets a need-on-site date.' },
      { say: 'Then you list the earlier dates that make it happen. The lead times here are examples. Get real ones in writing.' },
      { say: 'A chain stands behind every item. You prepare the submittal, the architect reviews it, you order, the factory builds, the truck delivers.' },
      { say: 'Each link is an activity in the schedule.' },
      {
        say: 'Here is the chain for the windows, in working days. The review time usually comes from the spec.',
        board: {
          title: 'The chain behind a window',
          lines: [
            'Prepare the submittal: 5 working days',
            'Architect’s review: 10 working days',
            'Fabrication and delivery: 40 working days',
            'Needed on site: working day 60',
            'Work backward from there',
          ],
        },
      },
      { say: 'Go backward, subtracting. On site by day 60. Fabrication takes 40, so the order goes in by day 20.' },
      { say: 'Review takes 10, so the submittal goes out by day 10. Preparation takes 5.' },
      {
        say: 'Add a cushion, because submittals get returned for revision. A rejected submittal costs you the review time again.',
        board: {
          title: 'Worked backward',
          lines: [
            'On site by day 60',
            'Order released by 60 − 40 = day 20',
            'Submittal out by 20 − 10 = day 10',
            'Start preparing at 10 − 5 = day 5',
            'Add a cushion for a returned submittal',
          ],
        },
      },
      {
        check: {
          ask: 'Doors take 30 working days from approval to delivery, and are needed on site on day 50. By what day must the order be released?',
          replies: ['Day 10', 'Day 20', 'Day 30', 'Day 40'],
          right: 1,
          why: '50 − 30 = day 20. That is the order date. The submittal review and preparation come before it, so the submittal is due earlier still.',
        },
      },
      { say: 'Now the other half: people. A schedule can be perfect on paper and still need twelve carpenters on a day when your firm has eight.' },
      { say: 'Resource loading counts the people each day.' },
      {
        say: 'You list the crew each activity needs, add them up day by day, and look for peaks.',
        board: {
          title: 'Resource loading',
          lines: [
            'List the crew each activity needs per day',
            'Add them up for each day: the histogram',
            'Compare with the people you can really get',
            'A peak above that line is a problem',
            'Fix it by shifting work that has float',
          ],
        },
      },
      { say: 'Moving activities with float to smooth a peak is called leveling.' },
      { say: 'Done with float, it costs nothing. Move an activity with no float and the finish moves too.' },
      {
        check: {
          ask: 'On day 22 the plan needs 12 carpenters and you can field 8. What do you try first?',
          replies: ['Hire four strangers for the day', 'Push the critical path later', 'Shift an activity that has float to another day', 'Ignore it and see'],
          right: 2,
          why: 'Float is free to spend. Shifting an activity that has it lowers the peak without moving the finish. Strangers, delays and hope all cost more.',
        },
      },
      { say: 'The result goes to the project manager as a procurement log.' },
      { say: 'Each line has the item, supplier, need-on-site date, order-by date, submittal date and status. A good PM reads it first each week.' },
      { say: 'Submittals and the paperwork around them are the heart of CM 302.' },
      { say: 'Here you only need the dates, and the habit of working backward from the day the work needs the item.' },
      { pause: 'Questions on working backward or on crew loading? You will build part of a log at the bench next, so ask now.' },
      {
        lab: {
          title: 'Lead times at the bench',
          at: 2,
          intro: 'Come to the materials bench. Amos has taped a lead-time tag to each sample. They are examples for this job. Real ones come from suppliers.',
          steps: [
            {
              do: 'Read the tags',
              see: 'Lumber: 2 days from the yard. Rebar: 5 days. Ready-mix concrete: next day. Shingles: 1 week. Windows: 8 weeks from approved submittal.',
            },
            {
              do: 'Pick the first item to log',
              ask: 'Which item goes at the top of the procurement log?',
              replies: ['Lumber', 'Windows', 'Ready-mix concrete'],
              right: 1,
              why: 'The longest lead time puts its order date earliest, so it needs watching first. Items that arrive in a day rarely need a log line.',
            },
            {
              do: 'Ask the supplier',
              ask: 'Windows are needed on site on day 60. What does Amos ask the supplier?',
              replies: ['What color are the trucks?', 'How many working days from approved submittal to delivery, in writing?', 'Can I get a discount?'],
              right: 1,
              why: 'The clock starts at approval, not at the order. Get the working-day count in writing, and ask whether holidays or a factory shutdown count.',
            },
            {
              do: 'Write the log line',
              see: 'Amos writes: item, supplier, need-on-site date, order-by date, submittal date, status, and a name. “A date with no name beside it is a wish,” he says.',
            },
          ],
          record: 'In your own words: why a procurement log line has a name beside the date.',
          after: 'A log line is a promise with a name on it. A PM can check that every Friday.',
        },
      },
      {
        solve: {
          title: 'Work backward with a cushion',
          prompt: 'Windows are needed on site on working day 70. Fabrication and delivery take 35 working days, review takes 10, preparation takes 5, and you add a cushion of 5 days. On what working day must preparation begin?',
          answer: 15,
          unit: 'working day',
          hints: [
            'Subtract the 35 days of fabrication and delivery from day 70 to find the order day.',
            'Then subtract review, preparation and the cushion, one at a time.',
          ],
          solution: '70 − 35 = day 35 for the order. 35 − 10 = day 25 for the submittal to go out. 25 − 5 = day 20 to start preparing, and 20 − 5 for the cushion = day 15.',
          after: 'Day 15. Starting any later puts the windows at risk.',
        },
      },
      {
        solve: {
          title: 'Leveling beyond the float',
          prompt: 'Activity Y has 3 days of float and is the last activity on its path. Leveling the crews pushes Y back 5 days. By how many days does the project finish move?',
          answer: 2,
          unit: 'days',
          hints: [
            'Y can slip 3 days without moving the finish.',
            'It slips 5 days. How many are left over?',
          ],
          solution: 'Y can absorb 3 days. It is pushed 5, so 5 − 3 = 2 days pass on to the finish. Leveling that uses more than the float is no longer free.',
          after: 'Two days. Leveling is free only up to the float.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you work backward from the day an item is needed, and why a cushion belongs in the chain.',
          example: 'I start at the need date and subtract delivery, review and preparation to get the order and submittal dates. The cushion covers a returned submittal.',
        },
      },
    ],
    recap: [
      'Work backward from the need-on-site date, subtracting delivery, review and preparation, to find the order date and the submittal date.',
      'Add a cushion, because a returned submittal costs the review time again. Get real lead times from suppliers in writing.',
      'Crew loading adds up the people needed each day. A peak above what you can field is fixed by shifting work that has float.',
      'The procurement log lists item, supplier, need date, order date, submittal date, status and a name.',
    ],
    words: [
      { term: 'long-lead item', means: 'something that takes weeks or months to arrive after it is ordered' },
      { term: 'submittal', means: 'a sample, drawing or data sheet sent for approval before ordering' },
      { term: 'procurement log', means: 'the list of items to buy, with the dates each step is due' },
      { term: 'resource loading', means: 'counting the people or machines needed on each day' },
      { term: 'leveling', means: 'moving work with float to smooth out a crew-loading peak' },
    ],
    homework: {
      deed: 'Build a small procurement log for something you really need to order',
      how: '1) Pick a real project that needs items from others, such as materials, a rental or a tool. 2) List three items. 3) For each, ask the seller for the real delivery time, and write it down. 4) Set the day you need each item, then work backward to the day you must order it. 5) Make a table: item, seller, need date, order-by date, status, and who is responsible. Keep it.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'cm202-13',
    title: 'Your project, part 1: scope, WBS and the activity list',
    minutes: 14,
    goals: [
      'Choose a real project that is safe, finishable and worth showing',
      'Write a three-line scope and a WBS that adds up to the whole',
      'List the activities with durations on your own calendar, and their logic',
    ],
    steps: [
      {
        say: 'For four lessons you run one real project of your own, the way a scheduler runs a job. This lesson: planning it.',
        board: {
          title: 'Your Project: plan it',
          lines: [
            'One real project, four lessons, yours to keep',
            'Today: scope, WBS, activities, durations, logic',
            'Next: the CPM sheet and the baseline',
            'Then: updates, recovery, and finishing',
          ],
        },
      },
      { say: 'By the end you will have a schedule, a record of how it went, and something to show an employer. Each homework is that step, done in real life.' },
      { say: 'Pick something you will really do in three to four weeks: a room refresh, a move, a garden bed, a family event or a big school project.' },
      { say: 'Keep it safe and legal. Nothing on a roof or tall ladder, no electrical or gas work, no power tool you are not trained on. A hired pro is an activity.' },
      { say: 'One more safety note. If your home was built before 1978, test old paint for lead before sanding or scraping it. Ask a pro or use a test kit.' },
      {
        say: 'Use this list to choose. If your idea fails one line, change the idea, not the line.',
        board: {
          title: 'Choosing the project',
          lines: [
            'Real, and you will do it in 3 to 4 weeks',
            '12 to 20 activities once it is broken down',
            'Something you can show: a room, a log, a result',
            'Safe: nothing past your training or fitness',
            'Needs a pro? Booking the pro is an activity',
          ],
        },
      },
      { say: 'Start with the scope in three lines: what is done, what is not included, and the finish date. A schedule with no finish line is only a to-do list.' },
      {
        say: 'Here is a sample for refreshing a room. Write yours in the same three lines.',
        board: {
          title: 'Scope in three lines',
          lines: [
            'Done means: walls patched and painted, room put back',
            'Not included: floors, ceiling, trim, windows',
            'Finish: 3 weeks from today, before a visit',
            'Say how you will know it is done',
            'Anything not said here is out of scope',
          ],
        },
      },
      { say: 'Then the WBS. Cut it into three or four branches, then into activities a person can do in a day or two. The pieces must add up to the whole.' },
      {
        check: {
          ask: 'A room-refresh WBS has the branches Prepare, Paint and Put back. Where does “buy paint and supplies” belong?',
          replies: ['Nowhere; it is not work', 'Under Prepare, before the painting', 'Under Put back', 'Under Paint, after the walls are done'],
          right: 1,
          why: 'Buying is work, and it comes before painting, so it belongs under Prepare. Leaving it off is the commonest way a WBS comes up short.',
        },
      },
      { say: 'Give each activity a verb and a duration in the real hours you have. If you work two hours each evening, your working day is two hours, not eight.' },
      { say: 'Build your own calendar first. Maybe only weekends count. Count only the days you can really work, and the hours you have on each.' },
      {
        check: {
          ask: 'You can work only on Saturdays and Sundays, 3 hours each day. A task takes 6 hours. How many of your working days does it need?',
          replies: ['1', '2', '3', '6'],
          right: 1,
          why: 'Three hours a day, six hours of work: 2 of your working days. Counting the task as one eight-hour day would give you hours you do not have.',
        },
      },
      { say: 'Now the logic. Ask lesson two’s question of each activity: what must be done before this can start? Add a lag for drying, delivery or approval.' },
      {
        say: 'A sample for the same room. Copy the form: an ID, a verb, a duration, and what it follows.',
        board: {
          title: 'Logic for a room refresh',
          lines: [
            'A Buy paint and supplies (1)',
            'B Clear and cover the room (1), after A',
            'C Patch and sand walls (2), after B',
            'D Prime and paint (3), after C + 1 day for patch to dry',
            'E Put furniture back (1), after D + 1 day for paint to dry',
          ],
        },
      },
      { pause: 'Questions on choosing the project, the scope or the WBS? Next we practice on cards, so ask now.' },
      {
        lab: {
          title: 'Planning a project on cards',
          at: 0,
          intro: 'Come to the demonstration table. Renata has laid out cards for a room refresh, the way you will plan your own project.',
          steps: [
            {
              do: 'Read the cards',
              see: 'Buy paint. Clear the room. Patch walls. Sand. Prime. Paint. Let the paint dry. Put furniture back. Clean up. One more card sits at the end: “Room ready for visitors.”',
            },
            {
              do: 'Find the milestone',
              ask: 'Which card is a milestone, not an activity?',
              replies: ['Paint walls', 'Room ready for visitors', 'Patch walls'],
              right: 1,
              why: 'A milestone has zero duration. “Room ready for visitors” marks the moment the work is done. The others take time.',
            },
            {
              do: 'Test the logic',
              ask: 'Which order is soft logic, one you could reverse without harm?',
              replies: ['Patch the walls, then paint them', 'Clear the room, then patch the walls', 'Buy the paint, then clear the room'],
              right: 2,
              why: 'Buying paint and clearing the room do not depend on each other, so either order works. Paint cannot go on before the patches, and patching needs the room clear.',
            },
            {
              do: 'Run the checks',
              see: 'Renata checks every card has a predecessor and a successor, every name starts with a verb, and no card is longer than three days. “Good enough to calculate,” she says.',
            },
          ],
          record: 'In your own words: which cards of your own project are hard logic and which are soft.',
          after: 'Scope, WBS, verbs, durations, logic. That is a plan someone else can check.',
        },
      },
      {
        solve: {
          title: 'Does it fit your calendar?',
          prompt: 'Your project is one chain of tasks that takes 30 hours of work in all. You can work 3 hours on each of 2 days a week. How many weeks will it take if the tasks run one after another?',
          answer: 5,
          unit: 'weeks',
          hints: [
            'Hours you can work in a week: 3 × 2 = 6.',
            '30 ÷ 6 = how many weeks?',
          ],
          solution: 'You can work 3 × 2 = 6 hours a week. 30 ÷ 6 = 5 weeks. If you wanted 3 weeks, you would need more hours or tasks that overlap. Better to learn that now than in week four.',
          after: 'Five weeks. Now you know what to change: more hours, a smaller scope or some overlap.',
        },
      },
      {
        note: {
          prompt: 'Write your own project’s scope in three lines: what done means, what is not included, and the finish date.',
          example: 'Done: the bedroom walls are patched and painted and the furniture is back. Not included: floor, ceiling, trim. Finish: Sunday three weeks from today.',
        },
      },
    ],
    recap: [
      'Choose a project that is real, safe, finishable in three to four weeks, and shows something at the end. Booking a pro is an activity.',
      'A three-line scope names what is done, what is not included, and the finish date. Without a finish line a schedule is only a to-do list.',
      'The WBS pieces add up to the whole. Each activity has a verb and a duration counted in the hours you really have.',
      'Ask what must be done before each activity, and add lags for drying, delivery and approvals.',
    ],
    words: [
      { term: 'scope', means: 'what the project includes, and by implication what it does not' },
      { term: 'scope statement', means: 'a short written description of what is done, what is left out and when' },
      { term: 'working hours', means: 'the hours you can truly give a task on each working day' },
      { term: 'activity list', means: 'the table of every activity with its duration and predecessors' },
    ],
    homework: {
      deed: 'Write my project’s scope, WBS and activity list with durations',
      how: '1) Choose your real project, safe and doable in three to four weeks. 2) Write the scope in three lines: done means, not included, finish date. 3) Draw a WBS with 3 or 4 branches and break it into 12 to 20 activities, each starting with a verb. 4) Write each duration in your real hours and days, and list each activity’s predecessors, with lags. 5) Ask someone who has done a similar job if anything is missing. Keep the page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'cm202-14',
    title: 'Your project, part 2: the CPM sheet and the baseline',
    minutes: 14,
    goals: [
      'Build forward and backward pass formulas in a spreadsheet',
      'Save a baseline copy and draw a bar chart with the critical path marked',
      'Start the work and record real dates',
    ],
    steps: [
      {
        say: 'You have the activity list. Now you build the machine. A spreadsheet runs the same passes you ran on paper, and it never tires on activity eighteen.',
        board: {
          title: 'Your Project: build the schedule',
          lines: [
            'Today: the CPM sheet, the baseline, the bar chart',
            'Any spreadsheet will do: Google Sheets or Excel',
            'Then: start the first activity in real life',
            'Homework: your sheet, your baseline, a first day',
          ],
        },
      },
      {
        say: 'Set up nine columns, one activity to a row. Put your headings in row 1.',
        board: {
          title: 'The sheet: nine columns',
          lines: [
            'A ID    B Activity    C Duration (your working days)',
            'D Predecessors (their IDs)',
            'E ES    F EF    G LS    H LF    I Float',
            'Row 1 holds the headings',
            'One activity per row, in logic order',
          ],
        },
      },
      { say: 'Forward pass first. An activity with no predecessor starts at zero. EF is ES plus duration.' },
      { say: 'With one predecessor, ES is that activity’s EF. With two or more, take the MAX.' },
      {
        say: 'These are the formulas to type. Notice how little there is: two ideas, repeated.',
        board: {
          title: 'Forward pass formulas',
          lines: [
            'E2: 0   (the first activity)',
            'F2: =E2+C2   (EF = ES + duration)',
            'E3: =F2   (one predecessor, in row 2)',
            'E5: =MAX(F3,F4)   (two predecessors, rows 3 and 4)',
            'Copy the F formula down the column',
          ],
        },
      },
      {
        check: {
          ask: 'The activity in row 6 follows rows 4 and 5, with their EFs in F4 and F5. Which formula goes in E6?',
          replies: ['=F4+F5', '=MAX(F4,F5)', '=MIN(F4,F5)', '=F4'],
          right: 1,
          why: 'An activity waits for the later of its predecessors, so ES is the MAX of their EFs. MIN would start it before the slower one is done.',
        },
      },
      { say: 'Backward pass. The project finish is the largest EF, and it goes in H for every activity that has no successor.' },
      { say: 'LS is LF minus duration. For earlier activities, LF is the MIN of the LS of the successors.' },
      {
        say: 'The mirror image of the forward pass: MAX becomes MIN, and the work runs bottom to top.',
        board: {
          title: 'Backward pass formulas',
          lines: [
            'H, any activity with no successor: =MAX(F2:F20)  (the finish)',
            'G = H − C   (LS = LF − duration)',
            'H for an earlier row: =MIN(LS of each successor)',
            'I = G − E   (total float)',
            'Float 0 means critical: color those rows red',
          ],
        },
      },
      {
        check: {
          ask: 'Row 3’s activity has two successors, with LS values in G4 and G5. Which formula gives its LF in H3?',
          replies: ['=MAX(G4,G5)', '=G4+G5', '=MIN(G4,G5)', '=G3−C3'],
          right: 2,
          why: 'The earlier deadline wins: its LF is the MIN of the successors’ late starts. MAX would let it finish after a successor needed it.',
        },
      },
      { say: 'Then the checks from lesson seven. EF minus ES equals duration.' },
      { say: 'The critical path adds up to the project length. No float is negative. Every activity is tied in.' },
      { say: 'Now freeze it. Copy the sheet and name the copy “Baseline” with today’s date. Never change it. Your working sheet will move as the project does.' },
      { say: 'A bar chart makes it readable. A stacked bar chart gives you one: ES is the invisible first bar and the duration is the second.' },
      {
        say: 'Make the chart once and it redraws itself each week. Color the critical rows red.',
        board: {
          title: 'Making the bar chart',
          lines: [
            'Chart type: stacked bar',
            'Series 1: ES (give it no fill, so it is invisible)',
            'Series 2: duration (colored)',
            'Reverse the activity order so row 1 sits at the top',
            'Critical activities in red',
          ],
        },
      },
      {
        check: {
          ask: 'In the stacked-bar Gantt trick, why is the ES series made invisible?',
          replies: ['Its numbers are wrong', 'It pushes each duration bar over to where it starts', 'It hides the float', 'A chart cannot draw two series'],
          right: 1,
          why: 'The invisible bar is spacer. It takes up the time before an activity starts, so the colored bar begins at ES and runs for its duration.',
        },
      },
      { say: 'Then start. A schedule only matters once work happens.' },
      { say: 'Do your first activity this week, and write down the date you really began and the date you finished.' },
      { pause: 'Questions on the formulas, the baseline or the chart? Next you build a small sheet with Renata, so ask now.' },
      {
        lab: {
          title: 'Building the sheet with Renata',
          at: 0,
          intro: 'Come to the demonstration table. Renata projects a five-row sheet for the room refresh, with the formulas still to fill in.',
          steps: [
            {
              do: 'Read the rows',
              see: 'A Buy paint (1). B Clear the room (1, after A). C Patch walls (2, after B). D Paint (3, after C). E Put furniture back (1, after D). A single chain.',
            },
            {
              do: 'Fill in a start',
              ask: 'Row 2 is A, row 3 is B. B follows A only. What goes in E3, the ES of B?',
              replies: ['0', '=F2', '=C2'],
              right: 1,
              why: 'B starts when A finishes, so its ES is A’s EF, in F2. Zero is only for the first activity.',
            },
            {
              do: 'Read the finish',
              ask: 'The durations are 1, 1, 2, 3 and 1 in one chain. What is the project finish?',
              replies: ['6', '8', '7'],
              right: 1,
              why: '1 + 1 + 2 + 3 + 1 = 8. In a single chain, the finish is the sum of the durations.',
            },
            {
              do: 'Read the float',
              ask: 'What is the float of each activity in a single chain?',
              replies: ['Zero for every one', 'Different for each one', 'Two days for each'],
              right: 0,
              why: 'With no parallel path, every activity is critical. Float appears only where there are two paths and one is shorter.',
            },
          ],
          record: 'In your own words: which of your own activities will probably have float, and why.',
          after: 'Float lives where paths run side by side. Look for those in your own sheet, they are where you have room.',
        },
      },
      {
        solve: {
          title: 'Early finish in your sheet',
          prompt: 'Your sheet has: A takes 2 days. B takes 3 days, after A. C takes 4 days, after A. D takes 2 days, after both B and C. What is D’s early finish?',
          answer: 8,
          unit: 'days',
          hints: [
            'A runs 0 to 2. B runs 2 to 5 and C runs 2 to 6.',
            'D starts at the MAX of B’s and C’s finishes, then runs 2 days.',
          ],
          solution: 'A: 0 to 2. B: 2 to 5. C: 2 to 6. D starts at MAX(5, 6) = 6 and finishes at 6 + 2 = day 8.',
          after: 'Day 8. The formula =MAX(F3,F4) would have said it for you.',
        },
      },
      {
        solve: {
          title: 'Float in your sheet',
          prompt: 'In the same network (A 2, B 3, C 4, D 2, with D after B and C), what is the total float of B, in days?',
          answer: 1,
          unit: 'days',
          hints: [
            'D must start by day 6, so B must finish by day 6. B’s LS = 6 − 3.',
            'B’s ES is 2. Float = LS − ES.',
          ],
          solution: 'D’s LS is 6, so B’s LF is 6 and its LS is 6 − 3 = 3. B’s ES is 2. Float = 3 − 2 = 1 day. C is critical, with a float of 0.',
          after: 'One day. B has a little room, and C has none.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how MAX in the forward pass and MIN in the backward pass do the work of the two passes.',
          example: 'Forward, an activity waits for the latest predecessor, so I use MAX. Backward, it must finish by the earliest deadline of its successors, so I use MIN.',
        },
      },
    ],
    recap: [
      'Nine columns do the job: ID, activity, duration, predecessors, ES, EF, LS, LF and float.',
      'Forward: ES is the MAX of the predecessors’ EFs, and EF = ES + duration. Backward: LF is the MIN of the successors’ LS, and LS = LF − duration.',
      'Run the checks, then copy the sheet as a dated Baseline and never change that copy.',
      'A stacked bar chart with an invisible ES series draws a bar chart, and it redraws as the sheet changes.',
    ],
    words: [
      { term: 'spreadsheet', means: 'a program with a grid of cells that calculate from formulas, such as Google Sheets or Excel' },
      { term: 'MAX and MIN', means: 'spreadsheet functions that return the largest or smallest of the values given' },
      { term: 'Gantt chart', means: 'a bar chart with a bar for each activity across a calendar' },
      { term: 'baseline copy', means: 'a saved, dated copy of the plan that is never edited' },
    ],
    homework: {
      deed: 'Build my project’s CPM sheet, save a baseline and begin work',
      how: '1) Open a free spreadsheet, such as Google Sheets. 2) Enter your activity list in nine columns. 3) Type the forward and backward pass formulas. 4) Run the checks: EF − ES equals duration, the critical path adds up, no negative float. 5) Copy the sheet and name the copy Baseline with today’s date. 6) Make the stacked bar chart and color the critical rows red. 7) Do your first activity and write the real start and finish dates in your log.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'cm202-15',
    title: 'Your project, part 3: update, compare and recover',
    minutes: 14,
    goals: [
      'Update the working sheet with actual dates and remaining days',
      'Compare the forecast with the baseline and say what moved',
      'Write a three-week look-ahead and recover days honestly if you are late',
    ],
    steps: [
      {
        say: 'A week has gone by. Something took longer than planned, or went faster. Good. Now you do what schedulers do every Friday, to your own schedule.',
        board: {
          title: 'Your Project: check and improve',
          lines: [
            'A week has passed, and something has moved',
            'Update the sheet with actuals and remaining days',
            'Compare it with the Baseline',
            'Look ahead three weeks, and recover if late',
          ],
        },
      },
      { say: 'Open your working sheet, not the baseline. For finished activities, enter what really happened.' },
      { say: 'For activities you started, ask honestly how many working days are left.' },
      {
        say: 'Same routine every week, in the same order. The routine is what keeps the schedule honest.',
        board: {
          title: 'The update routine',
          lines: [
            'Actual start and finish for done work',
            'Remaining days for work in progress',
            'Recalculate: the passes run again',
            'Compare with the Baseline copy',
            'Ask: did the finish move? did the critical path?',
          ],
        },
      },
      { say: 'In a simple sheet, set a finished activity’s duration to what it really took.' },
      { say: 'For one in progress, make its duration the days already spent plus the days left.' },
      {
        check: {
          ask: 'A task planned at 4 days has taken 3 days, and you honestly need 2 more. What duration does the working sheet use?',
          replies: ['4', '5', '2', '3'],
          right: 1,
          why: 'Days spent plus days left: 3 + 2 = 5. Leaving it at 4 would hide a day of slip from every activity that follows.',
        },
      },
      {
        say: 'Now compare. Put the baseline finish beside the new forecast, and write the difference, then hunt for the cause.',
        board: {
          title: 'Comparing with the Baseline',
          lines: [
            'Baseline finish: from the saved copy',
            'Forecast finish: from the working sheet',
            'Difference = forecast − baseline',
            'Was the cause on the critical path?',
            'Write the cause beside the number',
          ],
        },
      },
      {
        check: {
          ask: 'A task with 3 days of float took 2 days longer than planned, and the finish did not move. What changed?',
          replies: ['Nothing changed', 'The critical path moved', 'Its float is now 1 day', 'The baseline changed'],
          right: 2,
          why: 'The slip used 2 of the 3 days of float. The finish held, but the activity has only 1 day of room left, so watch it.',
        },
      },
      { say: 'Then the three-week look-ahead. For each activity in the next three weeks, ask what could stop it starting: a delivery, a person, a decision.' },
      {
        say: 'Fix at least one constraint this week, with a call, an order or a favor asked. And score yourself.',
        board: {
          title: 'Look-ahead and PPC',
          lines: [
            'List the next 3 weeks of activities',
            'Beside each, write what could stop it',
            'Fix at least one constraint this week',
            'PPC = promised activities done ÷ promised',
            'Write the reason for every miss',
          ],
        },
      },
      { say: 'If you are late, use the tools from unit two.' },
      { say: 'Crash with the cheapest help, or fast-track with soft logic. Write down what each costs and what it risks.' },
      {
        check: {
          ask: 'Your project is 2 days behind. Which action actually helps recover the days?',
          replies: ['Speed up a task that has float', 'Move the baseline so you are not late', 'Add help to a task on the critical path', 'Delete the late task'],
          right: 2,
          why: 'Only the critical path brings the finish back. Moving the baseline hides the problem, and deleting work changes the scope without telling anyone.',
        },
      },
      { say: 'Never move the baseline to hide lateness. If the owner approves a change, you may re-baseline in the open, with a note on why. Otherwise it stays.' },
      { pause: 'Questions on the update or the look-ahead? Next you update a little job with Renata, so ask now.' },
      {
        lab: {
          title: 'Updating with Renata',
          at: 1,
          intro: 'Come to the house frame. Renata has the room-refresh chain on her board: 1, 1, 2, 3 and 1 days, finishing on day 8.',
          steps: [
            {
              do: 'Read the week’s news',
              see: 'Buy paint and clear the room went as planned. Patching took 3 days, not 2, because the filler dried slowly. Painting has not started.',
            },
            {
              do: 'Recalculate the finish',
              ask: 'With patching at 3 days, what is the forecast finish?',
              replies: ['8', '9', '10'],
              right: 1,
              why: 'The chain is 1 + 1 + 3 + 3 + 1 = 9. It was 8, so the slip is 1 day.',
            },
            {
              do: 'Check the critical path',
              ask: 'Which activities are critical now?',
              replies: ['Only the patching', 'Only the painting and putting back', 'All of them: it is one chain'],
              right: 2,
              why: 'There is no second path, so every activity is critical and any slip moves the finish.',
            },
            {
              do: 'Answer the temptation',
              ask: 'A friend says: “Change the baseline to 9 days so you are not late.” What do you say?',
              replies: ['Good idea', 'No. The baseline stays, and the forecast shows 9 with the reason', 'Delete the patching'],
              right: 1,
              why: 'The baseline is the measuring stick. Keep it, show the forecast against it, and write down why the patching ran over.',
            },
          ],
          record: 'In your own words: what the first week showed you about your own estimates.',
          after: 'Facts, forecast, reason. That is how a schedule stays something you can trust.',
        },
      },
      {
        solve: {
          title: 'Forecast after a week',
          prompt: 'The baseline finish is day 24, and the critical path is one chain. One critical task planned at 4 days took 5. Another critical task, planned at 3 days, took 2. What is the forecast finish?',
          answer: 24,
          unit: 'days',
          hints: [
            'The first task added a day. The second took one away.',
            'Both are on the same chain, so add the changes: +1 and −1.',
          ],
          solution: 'The first task ran 1 day over and the second ran 1 day under, both on the critical chain, so the net change is 0. The forecast finish stays at day 24. The good news and the bad news cancelled.',
          after: 'Day 24. Always net the changes on the critical path before you worry.',
        },
      },
      {
        solve: {
          title: 'Percent plan complete',
          prompt: 'You promised yourself 8 activities this week and finished 6. What is your percent plan complete, as a percent?',
          answer: 75,
          unit: 'percent',
          hints: [
            'PPC = finished ÷ promised.',
            '6 ÷ 8 = 0.75.',
          ],
          solution: 'PPC = 6 ÷ 8 = 0.75, or 75%. The score is less useful than the reasons for the two that missed. Write each reason down and fix the commonest first.',
          after: '75 percent. Now find the reasons behind the two misses.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what the first week of your project taught you about your own estimates.',
          example: 'I guessed the patching at 2 days and it took 3 because the filler dries slowly. Next time I ask how long drying takes before I set a duration.',
        },
      },
    ],
    recap: [
      'Update every week from facts: real dates for finished work, and days spent plus days left for work in progress.',
      'Compare the forecast with the saved baseline, find whether the critical path moved, and say why.',
      'A three-week look-ahead asks what could stop each activity, and you clear at least one constraint each week.',
      'To recover days, work on the critical path. Never move the baseline to hide lateness.',
    ],
    words: [
      { term: 'working sheet', means: 'the live copy of the schedule that you update as work happens' },
      { term: 'forecast', means: 'the finish the updated schedule now predicts' },
      { term: 're-baseline', means: 'saving a new baseline, done openly and only for an approved change' },
      { term: 'net change', means: 'the total of the slips and gains along one path' },
    ],
    homework: {
      deed: 'Update my project, compare to the baseline and write a look-ahead',
      how: '1) After a week of real work, open your working sheet, not the Baseline. 2) Enter the real dates and remaining days. 3) Compare the new finish with the Baseline and note the difference and the cause. 4) Write a three-week look-ahead and beside each activity, what could stop it. 5) Fix at least one constraint now with a call or an order. 6) Work out your PPC and write the reason for each miss. Save it all.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'cm202-16',
    title: 'Your project, part 4: finish, show it and what comes next',
    minutes: 14,
    goals: [
      'Close out a project by comparing planned with actual and writing the lessons',
      'Turn the project into a one-page summary, a résumé line and an interview story',
      'Name your next steps in scheduling',
    ],
    steps: [
      {
        say: 'Finishing is a skill. Many projects run out of steam in the last ten percent. Today you close yours out and make it something you can show.',
        board: {
          title: 'Your Project: finish and show it',
          lines: [
            'Close out: planned versus actual',
            'What the numbers taught you',
            'A one-page summary, a résumé line, a story',
            'What to learn next',
          ],
        },
      },
      { say: 'Finish the last activities. Mark the milestone only when the work meets your scope.' },
      { say: 'Then compare three numbers: the baseline finish, the forecast at the halfway point and the actual finish.' },
      {
        say: 'The gap between plan and reality is your estimating record. Nobody gets it right the first time, and the record is how you improve.',
        board: {
          title: 'The close-out comparison',
          lines: [
            'Baseline finish versus actual finish',
            'Which activities ran over, and by how much',
            'Why: estimate, weather, supplier, or you',
            'Percent over = (actual − planned) ÷ planned',
            'One thing you will estimate differently',
          ],
        },
      },
      {
        check: {
          ask: 'An activity was planned at 4 days and took 5. By what percent did it run over?',
          replies: ['20%', '25%', '1%', '80%'],
          right: 1,
          why: '(5 − 4) ÷ 4 = 0.25, or 25%. Divide by the planned number, not the actual one, or you will get 20% and understate the overrun.',
        },
      },
      { say: 'Write the lessons learned in four short lines: what went well, what went wrong, why, and what you will change. Unwritten lessons get learned twice.' },
      { say: 'Now make it something you can show. A one-page summary is enough, with a photo of the result. It is the first page of a portfolio.' },
      {
        say: 'Keep it to one page. If a reader cannot see the plan and the outcome in ten seconds, cut something.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Title and scope in two lines',
            'Baseline bar chart and the actual finish',
            'Planned versus actual: days and percent',
            'Three lessons, each with a change',
            'A photo of the finished work',
          ],
        },
      },
      { say: 'Put it on a résumé as one honest line: what you scheduled, how you did it, and the result.' },
      { say: 'Use numbers. Start with a verb. Never claim more than you did.' },
      {
        say: 'Copy the pattern. The scale is small and true, which employers respect more than a big claim that falls apart in an interview.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + method + result',
            'Scheduled and ran a 16-activity, 3-week home project',
            'Built a critical path schedule in Google Sheets',
            'Tracked it weekly; finished within 2 days of baseline',
            'True numbers, honest scale',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for someone who scheduled a 3-week home project?',
          replies: ['Expert scheduler of major projects', 'Did some scheduling stuff', 'Responsible for project management', 'Scheduled a 16-activity home project in a critical path sheet; finished 2 days from plan'],
          right: 3,
          why: 'It says what you did, how, and the result, with numbers and an honest scale. The others are vague, or claim more than a home project supports.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result.' },
      { say: 'Two minutes. Say what went wrong and how you handled it. Interviewers trust people who can name a miss.' },
      { say: 'What next? In this hall, CM 301 teaches contracts and CM 302 project management, where schedules and money meet. Both build on what you did here.' },
      { say: 'Most firms use Microsoft Project or Primavera P6, so learn one.' },
      { say: 'Careers on the planning side start as assistant project manager, field engineer or assistant scheduler.' },
      { say: 'Later, a credential may help. AACE International offers a Planning & Scheduling Professional certification.' },
      { say: 'Check its requirements, which change, before you plan for it.' },
      { pause: 'Questions on closing out, the résumé line or what comes next? Next you present to Renata, so ask now.' },
      {
        lab: {
          title: 'Presenting your schedule to Renata',
          at: 1,
          intro: 'Come to the house frame. Renata is going to read your one-page summary the way a hiring super would.',
          steps: [
            {
              do: 'Hand her the page',
              see: 'Renata flips through it. “Where is the critical path?” she asks. “And where is the planned versus actual?”',
            },
            {
              do: 'Choose what leads',
              ask: 'What should the summary show first?',
              replies: ['Every formula in the sheet', 'The baseline and the actual finish side by side', 'Your favorite photo'],
              right: 1,
              why: 'A reader wants the plan and the outcome first. The formulas and the photo support them, but do not lead.',
            },
            {
              do: 'Answer her question',
              ask: 'Your project finished 2 days late because the painting took longer. She asks why. Which answer is best?',
              replies: ['Bad luck', 'I guessed with no check, so next time I ask someone who has done it and add a drying lag', 'The paint was bad'],
              right: 1,
              why: 'It names the miss, the cause and the fix. “Bad luck” and “the paint” name nothing you can change.',
            },
            {
              do: 'Hear her verdict',
              see: 'She nods. “Names the miss, names the fix,” Renata says. “That is exactly what I hire for.”',
            },
          ],
          record: 'In your own words: the one thing from this project you would tell an interviewer first.',
          after: 'A plan, a number, a miss and a fix. That is a project told well.',
        },
      },
      {
        code: {
          title: 'The interview answer',
          kind: 'write',
          prompt: 'Write your two-minute interview answer about your project in four to six sentences: the situation, the task, what you did, what went wrong, and the result with a number. Use your own project or the sample one.',
          starter: 'I did a project and it went okay.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: 'Names the critical path method', uses: 'critical path', flags: 'i' },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Names something that went wrong', uses: '\\b(late|behind|over|missed|slipped)\\b', flags: 'i' },
            { name: 'No vague words', lacks: '\\b(okay|stuff|things)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the situation and the task in one or two sentences, with the deadline.',
            'Name your method, the critical path schedule, and one thing that ran over, with a number.',
            'Finish with what you changed and the result.',
          ],
          solution: 'Last spring I planned to repaint my bedroom before my parents visited, three weeks away. I broke the job into 14 activities, gave each a duration, and built a critical path schedule in Google Sheets. I saved a baseline and updated it every Friday. The patching ran a day over because the filler needed longer to dry, which pushed the finish from day 14 to day 15. I added a one-day drying lag to my plan and moved the furniture work to a free evening. The room was done the day before the visit, and now I ask how long drying takes before I set a duration.',
          review: 'Look for the situation, the task, the method, a real miss with a number, and the fix. It should sound like a person telling a true story in under two minutes.',
          after: 'That is a story an interviewer remembers: a plan, a miss, a fix and a result.',
        },
      },
      {
        solve: {
          title: 'Your correction factor',
          prompt: 'You planned 40 hours of work in all, and the project took 52 hours. By what percent should you pad your next estimate of the same kind of work?',
          answer: 30,
          unit: 'percent',
          hints: [
            'The overrun is 52 − 40 = 12 hours.',
            'Divide the overrun by the planned 40, then turn it into a percent.',
          ],
          solution: 'Overrun: 52 − 40 = 12 hours. 12 ÷ 40 = 0.30, or 30%. A next estimate of similar work could add about 30%, and each project sharpens that number.',
          after: '30 percent. A few projects from now, that factor will be a good guide.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the biggest thing your project taught you about planning, and one thing you will do differently next time.',
          example: 'Waiting is not working: I forgot drying time and lost a day. Next time I list every lag before I set durations.',
        },
      },
    ],
    recap: [
      'Close out by comparing the baseline, the forecast and the actual finish, and work out percent over as (actual − planned) ÷ planned.',
      'Write four lines of lessons learned, and make a one-page summary with the plan, the outcome and a photo.',
      'A résumé line is a verb, what you did, how, and a true result with numbers. An interview story names a miss and the fix.',
      'Next steps: CM 301 and CM 302 in this hall, practice with Microsoft Project or Primavera P6, and later a scheduling credential.',
    ],
    words: [
      { term: 'close-out', means: 'finishing a project and recording what happened' },
      { term: 'lessons learned', means: 'a short written record of what worked, what did not and what to change' },
      { term: 'portfolio', means: 'a collection of your work that shows what you can do' },
      { term: 'overrun', means: 'the amount by which actual work or time exceeded the plan' },
      { term: 'correction factor', means: 'a percentage added to future estimates to match past results' },
    ],
    homework: {
      deed: 'Close out my project, make the one-page summary and tell the story',
      how: '1) Finish the last activities and mark the milestone only when your scope is met. 2) Make a table of planned versus actual for each activity, with days and percent over. 3) Write four lines of lessons learned. 4) Make a one-page summary with the scope, your baseline bar chart, the actual finish, three lessons and a photo. 5) Write one honest résumé line and a two-minute interview story, then record yourself telling it on your phone and listen back. 6) Save everything in one folder called Portfolio.',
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
  {
    ask: 'You can work 2 hours each evening on a project. A task needs 6 hours of work. How many evenings does it take?',
    replies: ['3 evenings', '6 evenings', '12 evenings', '2 evenings'],
    right: 0,
    why: '6 hours ÷ 2 hours an evening = 3 evenings. A duration must be counted in the hours you really have, not in an eight-hour day.',
  },
  {
    ask: 'One crew lays 400 SF of roofing a day. A second crew adds only 70% as much. How many working days for 2,400 SF with both?',
    replies: ['2', '3', '6', '4'],
    right: 3,
    why: 'Output is 400 + 280 = 680 SF a day. 2,400 ÷ 680 = 3.5, rounded up to 4. Assuming two full crews gives 3 and the job runs late.',
  },
  {
    ask: 'In a CPM sheet, activity E follows B and C, whose EFs are in F3 and F4. Which formula gives E’s ES?',
    replies: ['=F3+F4', '=MIN(F3,F4)', '=MAX(F3,F4)', '=F3'],
    right: 2,
    why: 'E can start only when both are done, so its ES is the later finish: MAX. MIN would let E start before the slower predecessor finishes.',
  },
  {
    ask: 'A takes 5 days from day 0. B takes 3 days, SS + 1 and FF + 4 after A. What is B’s early finish?',
    replies: ['4', '9', '8', '12'],
    right: 1,
    why: 'SS alone gives day 1 to 4, but FF says B cannot finish before 5 + 4 = day 9. The later limit governs, so B finishes at day 9.',
  },
  {
    ask: 'A takes 2 days. B takes 4 days after A. C takes 3 days after A. D takes 2 days after both B and C. What is C’s total float?',
    replies: ['0', '2', '3', '1'],
    right: 3,
    why: 'B finishes at day 6 and C at day 5. D starts at 6, so C can slip 1 day without delaying it. B is critical, and C has 1 day of float.',
  },
  {
    ask: 'The finish is late. Crash options: A saves 1 day for $500, B saves 1 day for $350, both on the critical path; C, off it, saves 1 day for $100. Which do you buy for 1 day?',
    replies: ['C, for $100', 'A, for $500', 'B, for $350', 'All three'],
    right: 2,
    why: 'Only critical work brings the finish back, so C buys nothing. Of A and B, B is cheaper per day: $350.',
  },
  {
    ask: 'An activity planned for 8 days has run 3 days, and the foreman says 7 more days are needed. By how many days is its finish late?',
    replies: ['2', '1', '4', '7'],
    right: 0,
    why: 'The plan had 8 − 3 = 5 days left. The foreman says 7, so the finish is 7 − 5 = 2 days late. “Nearly done” would have hidden it.',
  },
  {
    ask: 'A contract allows 4 normal weather days in a month. Rain stopped critical work on 7 days, and the daily logs prove it. How many days can you request?',
    replies: ['7', '3', '4', '11'],
    right: 1,
    why: 'Only weather beyond the allowance counts: 7 − 4 = 3 days. Because it fell on the critical path, the finish moved 3 days.',
  },
  {
    ask: 'Windows are needed on site on day 80. Fabrication and delivery take 30 working days, review 10 and preparation 5. What is the latest day to start preparing the submittal?',
    replies: ['Day 40', 'Day 45', 'Day 50', 'Day 35'],
    right: 3,
    why: '80 − 30 = day 50 to order, 50 − 10 = day 40 to submit, and 40 − 5 = day 35 to start preparing. Add a cushion for a returned submittal.',
  },
  {
    ask: 'Your project is 3 days behind on the critical path at the halfway point. What do you do with the baseline?',
    replies: ['Change it to show 3 more days', 'Keep it, show the forecast against it and write down why', 'Delete the late activities', 'Wait to see whether it catches up'],
    right: 1,
    why: 'The baseline is the measuring stick, and moving it hides the slip. Show the forecast beside it with the cause, and re-baseline only openly for an approved change.',
  },
];
