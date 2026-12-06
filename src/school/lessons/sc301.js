// SC 301 — Program Design & Periodization. Professor Dominic Tuilagi, the Strength
// Room (the Fieldhouse, Laurelcrest). Needs analysis for a sport and an athlete;
// sets, reps, load and rest; periodization and the planned year; programs for a
// whole team with little space, time and money. Its stations: 0 the demonstration
// table (the wall chart of the training year), 1 the lifting platforms (Mele, the
// assistant, screens and coaches), 2 the sled track (a team circuit). The shape of
// a lesson is in ./index.js. Neighbours: SC 201 teaches the lifts and their cues,
// KIN 201 the energy systems, SC 302 sprints, jumps and conditioning in detail.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sc301-1',
    title: 'Needs analysis for a sport and an athlete',
    minutes: 12,
    goals: [
      'Name the movements, energy systems and injuries a sport demands',
      'Describe an athlete by training age, history and schedule',
      'Rank an athlete’s needs so the first block has one clear job',
    ],
    steps: [
      {
        say: 'Welcome back to the Strength Room. In SC 201 you learned the lifts. Now you learn what to do with them: the plan.',
        board: {
          title: 'SC 301 · Lesson 1: Needs analysis',
          lines: [
            'Before a plan comes a question:',
            'What does THIS athlete need, for THIS sport, by THIS date?',
            'That question is the needs analysis',
          ],
        },
      },
      { say: 'When I coached, the worst programs I saw were copies. A plan that worked for a lineman got handed to a distance runner.' },
      {
        say: 'A needs analysis has two halves. First, what the sport asks of a body. Second, what this athlete brings to it.',
        board: {
          title: 'Two halves of a needs analysis',
          lines: [
            'THE SPORT: movements · energy systems · common injuries',
            'THE ATHLETE: training age · injury history · test numbers',
            'THE CALENDAR: days a week, minutes a day, dates that matter',
          ],
        },
      },
      { say: 'Movements first. Watch the sport and ask which joints work hard, in which direction. A volleyball hitter jumps, swings and lands, again and again.' },
      {
        say: 'Energy systems next. Remember the three from Exercise Physiology? Time a typical effort and the rest between, and you know which one matters.',
        board: {
          title: 'Reading the clock of a sport',
          lines: [
            'American football play: about 4–6 s, then 25–40 s of rest',
            '  short bursts, long rests: phosphagen system, power',
            'Soccer: a 90-minute match of jogging, walking, short sprints',
            '  aerobic base, plus the ability to repeat sprints',
          ],
        },
      },
      { say: 'Position changes the answer. A soccer goalkeeper dives and jumps, a midfielder covers the most ground, and a lineman needs bulk and short bursts.' },
      { say: 'Now injuries. Sports hurt people in patterns. Hamstring strains and ankle sprains are common in soccer. Throwers hurt shoulders and elbows.' },
      { say: 'You cannot prevent every injury. But you can strengthen the places a sport tends to break, and that belongs in the plan.' },
      {
        check: {
          ask: 'A sport has plays of 5 seconds with 30 seconds between them. Which energy system does most of the work in each play?',
          replies: ['The aerobic system, because the game is long', 'The phosphagen system, for short, all-out bursts', 'None. Muscles use no energy for five seconds'],
          right: 1,
          why: 'For efforts of a few seconds, stored phosphocreatine and ATP fuel the muscle. The aerobic system matters between plays, for recovery, but not for the burst itself.',
        },
      },
      { say: 'Now the athlete. Training age is how long someone has trained consistently, not how old they are. A 22-year-old with no lifting is a beginner.' },
      { say: 'Ask about injuries, too: past sprains, surgeries, anything that still hurts.' },
      { say: 'New or sharp pain goes to a doctor or an athletic trainer. It does not go into your plan, and you do not diagnose it.' },
      { say: 'And ask about time. Three days a week and fifty minutes a day is a different plan from six days. Build what the athlete can actually do.' },
      {
        lab: {
          title: 'Screening a new athlete',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele is meeting Jada, a college soccer midfielder, and we will do her needs analysis.',
          steps: [
            {
              do: 'Ask Jada about her history',
              see: 'She has played since age six. Two ankle sprains, both on the right. No weight training beyond push-ups. The season starts in 14 weeks, and she can train three days a week.',
            },
            {
              do: 'Watch five bodyweight squats',
              see: 'Her heels lift a little at the bottom, and on the left side her knee drifts inward on the way up. Her ankles look stiff, and she hesitates through the hips.',
            },
            {
              do: 'Decide her training age',
              ask: 'How would you describe her training age for the weight room?',
              replies: ['Fourteen years, since she started playing', 'A beginner. She has never lifted with a plan', 'Advanced, because she is a college athlete'],
              right: 1,
              why: 'Training age is about this kind of training. Jada is fit from soccer, but she is new to lifting, so she starts with learning, not heavy loads.',
            },
            {
              do: 'Choose her first priority',
              ask: 'Fourteen weeks out, what should her first block mainly do?',
              replies: ['Test her one-rep max on the squat', 'Build squat and hinge patterns, with strength in ankles and hamstrings', 'Maximize Olympic lifts'],
              right: 1,
              why: 'A beginner needs movement quality first. Her sprains and her sport point at the ankles and hamstrings. Heavy singles and Olympic lifts can wait.',
            },
          ],
          record: 'In your own words: list Jada’s three biggest needs, in order, and say why.',
          after: 'That is a needs analysis. Watch, ask, then rank. Fifteen minutes with a person can save fourteen weeks of wrong work.',
        },
      },
      {
        say: 'Here is the rule. Rank the needs, and let the first block have one job. A plan that tries to train everything trains nothing well.',
        board: {
          title: 'Ranking Jada’s needs',
          lines: [
            '1. Movement quality: squat, hinge, single leg',
            '2. Strength: ankles, hamstrings, glutes',
            '3. Power and speed, later, once the base is there',
            '4. Aerobic base: her sport already trains it',
          ],
        },
      },
      {
        solve: {
          title: 'Rest to work in a football play',
          prompt: 'A lineman’s play lasts 5 seconds, and he rests 30 seconds before the next one. How many seconds of rest does he get for each second of work?',
          answer: 6,
          unit: 'seconds of rest per second of work',
          hints: [
            'A ratio compares two numbers. Divide the rest by the work.',
            '30 ÷ 5. The ratio is written 1:6 (work to rest).',
          ],
          solution: 'Rest ÷ work = 30 s ÷ 5 s = 6. The work-to-rest ratio is 1:6. Training for it means short, hard efforts with generous rests, not long jogs.',
          after: 'A 1:6 ratio is what the sport demands. Your conditioning should look like it.',
        },
      },
      {
        check: {
          ask: 'Dev is 19, has lifted three days a week for four years, and wants to start your program. What do you check first?',
          replies: ['Nothing. Four years is plenty', 'Whether his injury history and recent numbers fit the plan', 'Whether he can do the same program as a beginner'],
          right: 1,
          why: 'Training age tells you he can handle more, but every athlete still needs an injury history and a current-numbers check before the plan is written.',
        },
      },
      {
        note: {
          prompt: 'Pick a sport you know. Write its main movements, its energy system, and one common injury.',
          example: 'Tennis: sprints and changes of direction, a swing with trunk rotation. Phosphagen and glycolytic. Shoulder and elbow overuse.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: sets, reps, load and rest. Once you know what an athlete needs, those are the dials you turn.' },
    ],
    recap: [
      'A needs analysis asks what the sport demands and what this athlete brings: movements, energy systems, injuries, training age and schedule.',
      'Time a sport’s effort and rest to find its energy systems. A 5-second play with 30 seconds of rest is a phosphagen sport.',
      'Training age counts years of consistent training, not birthdays. Beginners learn patterns first.',
      'Rank the needs. The first block of a plan gets one clear job.',
    ],
    words: [
      { term: 'needs analysis', means: 'the study of what a sport demands and what an athlete needs to meet it' },
      { term: 'training age', means: 'how long a person has trained consistently in a given way' },
      { term: 'work-to-rest ratio', means: 'how long an effort lasts compared with the rest after it, as 1:6' },
      { term: 'phosphagen system', means: 'the stored-fuel system behind efforts of a few seconds' },
      { term: 'athletic trainer', means: 'a healthcare professional who prevents and treats athletes’ injuries' },
    ],
    homework: {
      deed: 'Write a one-page needs analysis for a sport you play or watch',
      how: 'Pick a sport. Watch ten minutes of real play and time several efforts and rests with your phone. Write its main movements, the energy system each effort uses, and two common injuries (look them up in a reliable sports medicine source). End with the three things an athlete in that sport should train first.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sc301-2',
    title: 'Sets, reps, load and rest',
    minutes: 13,
    goals: [
      'Pick sets, reps, load and rest for strength, size, power or endurance',
      'Estimate a one-rep max from a lighter set',
      'Decide when to add weight, and how much',
    ],
    steps: [
      {
        say: 'Four dials: sets, repetitions, load and rest. Turn them and you change what the body gets better at.',
        board: {
          title: 'SC 301 · Lesson 2: Sets, reps, load, rest',
          lines: [
            'Sets: how many groups of reps',
            'Reps: how many lifts in a set',
            'Load: how heavy, as a percent of a one-rep max (1RM)',
            'Rest: the pause between sets',
          ],
        },
      },
      { say: 'Start with load. A one-rep max is the heaviest weight a lifter can do once with good form. Heavy work is described as a percent of it.' },
      { say: 'Nobody should max out every month. So we estimate the max from a lighter set. The classic formula is named for a man called Epley.' },
      {
        say: 'Multiply the weight by one plus the reps divided by thirty. It is an estimate, and it gets shaky past about ten reps.',
        board: {
          title: 'Estimating a 1RM (Epley)',
          lines: [
            '1RM ≈ weight × (1 + reps ÷ 30)',
            'Example: 185 lb × 6 reps',
            '185 × (1 + 6 ÷ 30) = 185 × 1.2 = 222 lb',
            'Then 80% of 222 = 177.6 lb, about 175 on the bar',
          ],
        },
      },
      { say: 'You can also rate a set by feel. Reps in reserve means how many more good reps you could have done when you stopped. Zero is a max.' },
      { say: 'Now the goals. The same dials, set differently, train different qualities. This is the standard guide that strength coaches work from.' },
      {
        say: 'Heavier means fewer reps and longer rests. Lighter, faster work means more reps and shorter rests.',
        board: {
          title: 'Typical ranges by goal',
          lines: [
            'Strength: 2–6 sets · 6 reps or fewer · 85%+ · rest 2–5 min',
            'Size: 3–6 sets · 6–12 reps · 67–85% · rest 30–90 s',
            'Power: 3–5 sets · 1–5 reps · 75–90% · rest 2–5 min',
            'Endurance: 2+ sets · 12+ reps · 67% or less · rest 30 s or less',
          ],
        },
      },
      { say: 'Why rest so long for strength and power? Heavy sets drain the phosphagen system. Lifting again too soon means a weaker, slower, sloppier set.' },
      {
        check: {
          ask: 'A volleyball player wants to get stronger. Which prescription fits best?',
          replies: ['3 sets of 15 at 50% with 30 seconds of rest', '4 sets of 5 at about 85% with 3 minutes of rest', '1 set of 20 at 60% with no rest'],
          right: 1,
          why: 'Strength lives in heavy loads and low reps. Long rests keep each set strong. Light, high-rep sets with short rest train endurance instead.',
        },
      },
      {
        lab: {
          title: 'Finding Dev’s working weight',
          at: 1,
          intro: 'Back at the platforms. Dev is going to find a working weight for the squat. Mele is on the bar, and you are the coach.',
          steps: [
            {
              do: 'Warm up with the empty bar',
              see: 'Dev does ten clean reps with the 45 lb bar. Then 95 for five, then 135 for three. Each jump is smaller, and the bar speed stays crisp.',
            },
            {
              do: 'Have him do 185 lb for five',
              see: 'The fifth rep is slow but clean. Dev puffs and says he could have done a couple more with the same form.',
            },
            {
              do: 'Judge the effort',
              ask: 'About how many reps did Dev have left in reserve?',
              replies: ['None. It was a true max', 'About two', 'About ten'],
              right: 1,
              why: 'He said he could do a couple more with good form. That is two reps in reserve, a handy way to rate a set without a max test.',
            },
            {
              do: 'Estimate his max',
              ask: 'Add the reserve: he could have done 7. By Epley, what is his estimated 1RM?',
              replies: ['About 216 lb', 'About 228 lb', 'About 247 lb'],
              right: 1,
              why: '185 × (1 + 7 ÷ 30) = 185 × 1.233 = about 228 lb. Using only the 5 reps he did gives 216, which underrates him.',
            },
          ],
          record: 'In your own words: why is a set with two reps left a good way to find a weight?',
          after: 'That is how most coaches find a working weight: a ramp, a set near the edge, then a calculation.',
        },
      },
      {
        solve: {
          title: 'Estimate a one-rep max',
          prompt: 'A lifter does 225 lb for 5 reps. Use `weight × (1 + reps ÷ 30)` to estimate her one-rep max, in pounds.',
          answer: 262.5,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            '5 ÷ 30 is about 0.1667. Add 1.',
            '225 × 1.1667. Do it as 225 + (225 × 5 ÷ 30).',
          ],
          solution: '5 ÷ 30 = 0.1667, so the multiplier is 1.1667. 225 × 1.1667 = 262.5 lb. Check: 225 × 5 ÷ 30 = 37.5, and 225 + 37.5 = 262.5.',
          after: 'An estimate, not a promise. Retest now and then so the numbers stay honest.',
        },
      },
      {
        solve: {
          title: 'Eighty percent of that max',
          prompt: 'Her estimated 1RM is 262.5 lb. A day calls for sets at 80% of it. What weight is that, in pounds?',
          answer: 210,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            '80% is 0.80. Multiply.',
            '262.5 × 0.8. You can load 210 exactly: bar, then 45 + 25 + 10 + 2.5 on each side.',
          ],
          solution: '262.5 × 0.80 = 210 lb. On a 45 lb bar, each side carries (210 − 45) ÷ 2 = 82.5 lb.',
          after: 'Round to the plates you have. Five pounds either way will not change the day.',
        },
      },
      {
        say: 'Now progression. A plan must climb. A well-known rule of thumb is the two-for-two rule.',
        board: {
          title: 'When to add weight (2-for-2)',
          lines: [
            'Target: 4 sets of 5. In the last set he gets 7 or more',
            'He does that in two workouts in a row',
            'Add weight next time: the classic range is 2–10%',
            'Upper body: the smaller jump · lower body: the bigger',
          ],
        },
      },
      { say: 'Also, order matters. Do power work first, when fresh, then big multi-joint lifts, then smaller lifts at the end.' },
      { say: 'And how often? Beginners do well training each main lift two or three days a week, with a rest day between hard sessions for the same muscles.' },
      {
        check: {
          ask: 'Her workout calls for 5 reps, and for two sessions in a row she hit 7 on the last set. What do you do?',
          replies: ['Keep the same weight. More reps are always better', 'Add a little weight next session', 'Cut the weight by 20%'],
          right: 1,
          why: 'Two extra reps, twice in a row, says the load is too light to keep driving progress. Add a small amount and aim for the target reps again.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do heavy sets get longer rests than light ones?',
          look: ['phosphagen', 'recover', 'rest', 'strong'],
          model: 'Heavy sets use up the phosphagen system and tire the nervous system. A long rest lets it recover, so the next set is just as strong, instead of weaker and sloppier.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the long view. How to arrange all these sets and reps over a season and a year.' },
    ],
    recap: [
      'Sets, reps, load and rest are the four dials. Strength is heavy, low reps and long rests. Endurance is light and high-rep with short rests.',
      'Estimate a max with 1RM ≈ weight × (1 + reps ÷ 30), and count the reps left in reserve.',
      'Add weight by the two-for-two rule when the athlete beats the target by two reps in two workouts in a row.',
      'Power first, big lifts next, small lifts last.',
    ],
    words: [
      { term: 'one-rep max', means: 'the heaviest weight a lifter can lift once with good form' },
      { term: 'repetition', means: 'one full lift of the weight; a set is a group of them' },
      { term: 'load', means: 'how heavy a lift is, often a percent of the one-rep max' },
      { term: 'reps in reserve', means: 'how many more good reps an athlete could have done at the end of a set' },
      { term: 'progression', means: 'the planned increase of weight, reps or sets over time' },
    ],
    homework: {
      deed: 'Estimate your own 1RM for one lift without maxing out',
      how: 'At a gym or at home with whatever weights you have, pick one simple lift such as a goblet squat or push-up with a backpack. Warm up, then do one hard set of 5–8 reps with about two reps left in reserve. Use weight × (1 + reps ÷ 30) and write down the estimate and how the set felt.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sc301-3',
    title: 'Periodization: planning the year',
    minutes: 13,
    goals: [
      'Name the phases of a training year and what each is for',
      'Tell a macrocycle, mesocycle and microcycle apart',
      'Lay a season out backward from its most important date',
    ],
    steps: [
      {
        say: 'Look at the wall chart. A whole year in one picture. Today you learn to read it, and then to draw one.',
        board: {
          title: 'SC 301 · Lesson 3: Periodization',
          lines: [
            'Periodization: planned change in training over time',
            'Why? The body adapts to stress, then stops',
            'So we change the stress on purpose, and rest on purpose',
          ],
        },
      },
      { say: 'Here is the idea. You train hard, the body gets tired, then it rebuilds a little stronger. That rebound, with rest, is how athletes improve.' },
      { say: 'Do the same thing forever and the gains slow. Do too much and you pile up tiredness and injury. A plan steers between the two.' },
      {
        say: 'The year is cut into nested pieces. Big to small: macrocycle, mesocycle, microcycle.',
        board: {
          title: 'Nested cycles',
          lines: [
            'Macrocycle: the whole plan, often a year or a season',
            'Mesocycle: a block with one focus, usually 3–6 weeks',
            'Microcycle: usually one week of sessions',
          ],
        },
      },
      {
        say: 'The classic order moves from general to specific, from lots of easy work to less, harder, more sport-like work.',
        board: {
          title: 'The classic year',
          lines: [
            'Off-season: general prep · size, base, movement',
            'Then: strength · heavy loads, fewer reps',
            'Pre-season: power · speed with loads',
            'In-season: maintain · short, sharp sessions',
            'After: transition · active rest',
          ],
        },
      },
      { say: 'In the early phase, volume is high and the weights are moderate. As the season nears, volume falls and intensity and speed rise.' },
      { say: 'After the last game comes the transition: a few weeks of light, fun movement. Rest is part of the plan, not a hole in it.' },
      { say: 'In season, the sport is the main training. We keep one or two short lifts a week, with heavy loads and few sets, so the strength does not fade.' },
      { say: 'Before the biggest games comes a taper: for a week or two, volume drops while the weights stay heavy. Tiredness clears and the athlete arrives sharp.' },
      {
        check: {
          ask: 'Two weeks before the biggest game, what change helps most?',
          replies: ['Double the volume to be extra ready', 'Cut volume, keep the weights heavy, and let fatigue clear', 'Stop lifting for two weeks'],
          right: 1,
          why: 'A taper lowers volume while holding intensity. The athlete stays sharp, and tiredness fades. Stopping completely, or piling on volume, both hurt.',
        },
      },
      {
        lab: {
          title: 'Drawing a year on the wall chart',
          at: 0,
          intro: 'Come to the demonstration table. We will plan a year for a college soccer team, and the chart does the arithmetic.',
          steps: [
            {
              do: 'Mark the season',
              see: 'You shade weeks 35 to 47, late August to late November. Everything else on the chart has to lead up to that block.',
            },
            {
              do: 'Place the in-season block',
              ask: 'What is the main job of lifting from week 35 to 47?',
              replies: ['Maintain strength with short, heavy sessions', 'Build maximum size', 'Take a break from lifting'],
              right: 0,
              why: 'The season’s games and practices are already a heavy load. Lifting keeps the strength you built and adds little fatigue.',
            },
            {
              do: 'Place the block before the season',
              ask: 'Weeks 31 to 34 come right before the games. What goes there?',
              replies: ['General prep: high volume, moderate loads', 'Power and speed work, built on the strength before it', 'A one-rep max test'],
              right: 1,
              why: 'The last block before competition is the most specific: power and speed, which build on a base of strength laid down earlier.',
            },
            {
              do: 'Add a lighter week every fourth week',
              see: 'Weeks 4, 8, 12 and on are drawn paler. Volume drops by about half, and the athlete keeps lifting. Fatigue clears, and the next block starts fresh.',
            },
          ],
          record: 'In your own words: why does the plan work backward from the first game?',
          after: 'Start with the date that matters and plan back from it. That is how a coach thinks.',
        },
      },
      {
        check: {
          ask: 'A mesocycle is best described as which of these?',
          replies: ['One workout', 'A block of several weeks with one main focus', 'The whole year of training'],
          right: 1,
          why: 'A mesocycle is a block, usually three to six weeks, with a single focus such as strength. A workout is one session, and the year is the macrocycle.',
        },
      },
      {
        say: 'Three ways to arrange a block. Linear gets heavier week after week. Undulating varies the day. Block puts one focus in each block.',
        board: {
          title: 'Ways to periodize',
          lines: [
            'Linear: volume down, intensity up, week by week',
            'Undulating: Monday heavy, Wednesday light, Friday medium',
            'Block: a block of strength, then a block of power',
            'Research leans toward having a plan; no one way always wins',
          ],
        },
      },
      { say: 'So do not argue about which is best. Choose what fits the athlete and the calendar, and then follow it.' },
      { say: 'One more habit: write down what really happened. Plans meet sick days, exams and bad weather. Adjust the plan, then keep going.' },
      {
        solve: {
          title: 'Hard weeks in an offseason',
          prompt: 'A 24-week offseason is built from 4-week mesocycles. The last week of each is a lighter week. How many hard weeks does it have?',
          answer: 18,
          unit: 'weeks',
          hints: [
            'First find how many 4-week mesocycles fit in 24 weeks.',
            '24 ÷ 4 = 6 mesocycles. One light week in each. 24 minus those.',
          ],
          solution: '24 ÷ 4 = 6 mesocycles, each with one lighter week, so 6 light weeks. 24 − 6 = 18 hard weeks.',
          after: 'Six light weeks sounds like a lot. They are why the other eighteen work.',
        },
      },
      {
        note: {
          prompt: 'Pick your own most important date this year. Write the phases you would use going back from it.',
          example: 'A race on June 1. April–May: specific speed work. Feb–March: strength. Jan: base and movement.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a team, one coach, four racks and forty-five minutes. The plan has to survive a crowd.' },
    ],
    recap: [
      'Periodization is planned change in training. The body adapts to stress and rebounds with rest, so we change the stress on purpose.',
      'A macrocycle is the whole plan, a mesocycle a block of weeks with one focus, a microcycle a week.',
      'The classic year moves from general to specific: base, strength, power, in-season maintenance, then active rest.',
      'Plan backward from the most important date, with a lighter week every few weeks and a taper before the big one.',
    ],
    words: [
      { term: 'periodization', means: 'planning how training changes over a season or year' },
      { term: 'macrocycle', means: 'the whole training plan, often a year' },
      { term: 'mesocycle', means: 'a block of weeks with one main focus' },
      { term: 'microcycle', means: 'a short cycle, usually one week of training' },
      { term: 'taper', means: 'cutting training volume before competition while keeping intensity' },
      { term: 'deload', means: 'a planned lighter week to clear fatigue' },
    ],
    homework: {
      deed: 'Sketch a 12-month plan for one sport on a sheet of paper',
      how: 'Draw 52 boxes in a row on paper. Shade the weeks of one sport’s season. Then label the blocks before it (base, strength, power) and the weeks after (rest). Put a lighter week every fourth week. Show it to someone who plays the sport and ask what you missed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sc301-4',
    title: 'Programs for a team on a budget',
    minutes: 13,
    goals: [
      'Write one template that fits a whole team',
      'Compute how many athletes a rack or station can handle in the time given',
      'Keep a large group safe with simple exercises and clear groups',
    ],
    steps: [
      {
        say: 'Real coaching is rarely one athlete. It is thirty, four racks and forty-five minutes. Plans have to work in a crowd.',
        board: {
          title: 'SC 301 · Lesson 4: Programs for a team',
          lines: [
            'The limits: space · time · equipment · staff',
            'The answer: one template, groups, stations',
            'Never: thirty different programs on a clipboard',
          ],
        },
      },
      { say: 'Begin by writing down the limits. Number of racks. Minutes in the session. Coaches on the floor. Equipment you actually own.' },
      { say: 'Be honest about them. A plan for six racks is useless in a room with two. Design for the room you have, not the one you wish for.' },
      {
        say: 'Then write one template for everyone. Same exercises, same sets and reps. Only the load changes, set by each athlete’s own numbers.',
        board: {
          title: 'One template, personal loads',
          lines: [
            'Everyone: squat 4 × 5 · row 3 × 8 · plank 3 × 30 s',
            'Loads: percent of each athlete’s estimated 1RM',
            'Or by effort: stop with about two reps left in reserve',
            'Beginners and veterans differ by weight, not by plan',
          ],
        },
      },
      { say: 'Next, groups. Split by training age or position, not by name. Beginners in one group, experienced lifters in another, and a different focus for each.' },
      {
        say: 'A rack handles one lifter at a time, so the arithmetic matters. Count minutes per set, then multiply by the athletes and sets.',
        board: {
          title: 'Rack time',
          lines: [
            'time = athletes per rack × sets × minutes per set',
            'Example: 4 athletes × 3 sets × 2 min = 24 min',
            'Too long? Add racks, cut sets, or split the block',
          ],
        },
      },
      {
        check: {
          ask: 'You have 20 athletes and 5 racks, all taking turns. How many athletes use each rack?',
          replies: ['2', '4', '5'],
          right: 1,
          why: '20 athletes ÷ 5 racks = 4 per rack. Divide athletes by racks first, then multiply by sets and minutes per set to find the time needed.',
        },
      },
      {
        solve: {
          title: 'Squat block time',
          prompt: '24 athletes share 4 racks. Each does 3 sets of squats, taking turns, one set at a time. Each set slot takes 2 minutes, change of weight included. How many minutes does the squat block take?',
          answer: 36,
          unit: 'minutes',
          hints: [
            'Athletes per rack first: 24 ÷ 4.',
            '6 athletes × 3 sets = 18 sets at one rack. Each takes 2 minutes.',
          ],
          solution: '24 ÷ 4 = 6 athletes per rack. 6 × 3 sets = 18 sets. 18 × 2 minutes = 36 minutes. With 6 racks it would be 4 athletes each, or 24 minutes.',
          after: 'Thirty-six minutes of a forty-five-minute session. Now you know why coaches add stations.',
        },
      },
      { say: 'A station circuit is the cure. While one group squats, another pushes a sled, another does rows and carries. Everyone moves on a whistle.' },
      {
        lab: {
          title: 'A three-station circuit on the track',
          at: 2,
          intro: 'Come to the sled track. Mele has chalked three stations, and we will run eighteen athletes through them.',
          steps: [
            {
              do: 'Set up three stations',
              see: 'Station A: sled pushes. Station B: dumbbell goblet squats. Station C: push-ups with a band row. No rack needed, and eighteen athletes split into three groups of six.',
            },
            {
              do: 'Start the clock on a whistle',
              see: 'Each group works four minutes, then rotates. Everyone gets a short rest while walking to the next station. Mele watches the sled from one end.',
            },
            {
              do: 'Work out the total time',
              ask: 'Each group visits all three stations for four minutes each. How long is the circuit?',
              replies: ['4 minutes', '12 minutes', '18 minutes'],
              right: 1,
              why: 'Each group spends 4 minutes at each of 3 stations. Groups run at the same time, in different places, so the total is 3 × 4 = 12 minutes.',
            },
            {
              do: 'Spot a safety problem',
              ask: 'One athlete’s hips shoot up on the goblet squat. What is the best coaching move?',
              replies: ['Ignore it; there are too many athletes', 'Lighten the dumbbell and give one short cue', 'Move him to the heaviest sled'],
              right: 1,
              why: 'In a crowd, a lighter weight and one simple cue fix most faults fast. Keep the lift simple enough that one coach can watch everyone.',
            },
          ],
          record: 'In your own words: why do circuits help when you do not have enough racks?',
          after: 'The sled, the bell and the floor cost almost nothing. A coach with a plan beats a gym full of unused machines.',
        },
      },
      { say: 'Use the best athletes as examples. Have a skilled lifter show the lift, and tell the group exactly what to look for.' },
      { say: 'Pairs help too. One lifts while the other watches and counts. It saves a coach’s eyes, and athletes learn to see a lift by watching.' },
      { say: 'On a tight budget, stock simple tools: dumbbells, a few bars, bands, a sled, medicine balls, boxes. Bodyweight work scales by changing the angle.' },
      {
        say: 'Record the loads. A clipboard or a spreadsheet works. If loads are not written down, the plan cannot progress.',
        board: {
          title: 'The tracking sheet',
          lines: [
            'Name · group · date',
            'Exercise · target sets × reps · load used',
            'Reps in reserve on the last set',
            'A note: pain, a missed day, a personal best',
          ],
        },
      },
      {
        check: {
          ask: 'A team’s sessions are 40 minutes with one coach for 30 players. Which exercise choice makes the most sense?',
          replies: ['Complex Olympic lifts for everyone, to be efficient', 'Simple, well-practiced lifts that one coach can watch', 'Each player picks anything he likes'],
          right: 1,
          why: 'With many athletes and one pair of eyes, the lifts must be simple and already learned. Technical lifts need small groups and close coaching.',
        },
      },
      {
        code: {
          title: 'Write the plan for your head coach',
          kind: 'write',
          prompt: 'Your team has 20 players, 3 racks and 40 minutes on Tuesday and Thursday. In 3 to 6 sentences, tell the head coach how you will run it. Name the groups, and say what you will do about a player with a sore shoulder.',
          starter: 'Everyone will lift whatever they like, and we will see how it goes.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names groups or stations', uses: 'group|station|circuit|rotate', flags: 'i' },
            { name: 'Mentions the racks or the 40 minutes', uses: 'rack|40', flags: 'i' },
            { name: 'Says what happens with the sore shoulder', uses: 'shoulder', flags: 'i' },
            { name: 'Sends the sore shoulder to a trainer or doctor', uses: 'trainer|doctor|physician|medical', flags: 'i' },
          ],
          hints: [
            'Say how many groups and where each one starts, with the racks in mind.',
            'For the sore shoulder: he does not train that area, and he goes to the athletic trainer first.',
          ],
          solution: 'I will split the 20 players into two groups of ten by training age. One group squats on the racks while the other works a station circuit of sled pushes, rows and carries, and we swap at the halfway mark of the 40 minutes. Everyone follows the same template with loads set from their own numbers. A player with a sore shoulder sees the athletic trainer first, and meanwhile he does leg and core work only.',
          review: 'A plan that names groups and rotation against the real limits, one template, and a safe, referral-first answer for the sore shoulder.',
          after: 'Clear, short and honest about the limits. A head coach can approve that in one reading.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is one template with personal loads better than twenty different programs?',
          look: ['template', 'time', 'load', 'coach'],
          model: 'One template can be explained, coached and checked in one sitting, and it fits the time and space. Each athlete’s load is set from their own numbers, so the plan is fair and safe without twenty separate sheets to manage.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole class. See the athlete, set the dials, shape the year, and make it fit the room. Next up, speed, power and conditioning.' },
    ],
    recap: [
      'List the limits first: racks, minutes, coaches and equipment. Then write one template for the whole team.',
      'Set loads from each athlete’s own numbers or reps in reserve. Group by training age or position.',
      'Rack time = athletes per rack × sets × minutes per set. When it is too long, add stations, circuits or racks.',
      'With big groups, keep the lifts simple, record loads, and send pain to an athletic trainer.',
    ],
    words: [
      { term: 'template', means: 'one plan of exercises, sets and reps used by a whole group' },
      { term: 'circuit', means: 'a series of stations that groups rotate through' },
      { term: 'station', means: 'one place in a gym set up for one exercise' },
      { term: 'rotation', means: 'the move of each group to the next station on a signal' },
      { term: 'bodyweight exercise', means: 'an exercise that uses the athlete’s own weight as the load' },
    ],
    homework: {
      deed: 'Plan a 45-minute session for ten people with three tools',
      how: 'Choose a space you know, such as a garage or a park, and three tools such as dumbbells, a band and a jump rope. Write one template of five exercises with sets and reps, split ten imaginary people into two groups, and work out the minutes each station takes. Ask a friend whether your plan is clear enough to follow without you.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sc301-5',
    title: 'From needs analysis to a full session',
    minutes: 13,
    goals: [
      'Choose one exercise for each movement pattern in a balanced session',
      'Order a session so the hardest and most technical work comes first',
      'Check that a session fits inside the minutes you really have',
    ],
    steps: [
      {
        say: 'Unit one taught you to see an athlete. Now we practice turning what you saw into a workout you could hand over tomorrow.',
        board: {
          title: 'SC 301 · Lesson 5: Build a session',
          lines: [
            'Start from the needs analysis, not from a favorite exercise',
            'One exercise per pattern: squat · hinge · push · pull · core',
            'Then fit it all inside the minutes you really have',
          ],
        },
      },
      { say: 'We will keep working with Jada, the soccer midfielder from lesson one. Fourteen weeks out, three days a week, fifty minutes a day.' },
      {
        say: 'Here is the recipe for a beginner’s day. Cover the big patterns, one exercise each, and keep every exercise one she can already do well.',
        board: {
          title: 'A balanced session, in order',
          lines: [
            '1. Warm-up and a few light jumps or throws (about 10 min)',
            '2. A squat pattern, then a hinge pattern',
            '3. A press and a pull, paired or alternated',
            '4. A core or single-leg finisher',
          ],
        },
      },
      { say: 'Why that order? Power and fast work first, while she is fresh. Big multi-joint lifts next. Small lifts and core last, when she is tired.' },
      {
        say: 'The usual mistake is a favorite-exercise plan. Coaches love what they love. Ask instead: which need on the list does this exercise answer?',
        board: {
          title: 'Before you add an exercise, ask',
          lines: [
            'Which need on the list does it answer?',
            'Can she already do it with good form?',
            'Does it fit in the minutes left?',
          ],
        },
      },
      { say: 'Keep every exercise simple at first. A beginner who owns ten clean goblet squats is further ahead than one who struggles through a barbell lift.' },
      {
        check: {
          ask: 'A coach adds a fifth leg exercise because he likes it. What is the better question to ask?',
          replies: ['Is it hard enough to be fun?', 'Which need on the athlete’s list does it answer?', 'Does a famous athlete do it?'],
          right: 1,
          why: 'Every exercise should answer a need from the analysis. If none of Jada’s needs does, the exercise only takes up minutes that something else deserves.',
        },
      },
      {
        lab: {
          title: 'Fixing a first draft',
          at: 1,
          intro: 'Come to the platforms. Mele wrote a first draft for Jada. Let’s read it like a coach, and fix it.',
          steps: [
            {
              do: 'Read the draft on the clipboard',
              see: 'Power cleans 5×3, a back squat max test, front squats, leg press, leg extension, leg curl. Nothing for pressing or pulling. Fifty-five minutes of work for a fifty-minute slot.',
            },
            {
              do: 'Spot the biggest mistake',
              ask: 'Which fault matters most for a beginner with fourteen weeks to go?',
              replies: ['It has no music', 'A max test and power cleans on day one, before she owns the patterns', 'It has too many exercises for the upper body'],
              right: 1,
              why: 'A beginner needs clean patterns before heavy singles or technical lifts. The draft also has no push or pull, but the max test and cleans carry the most risk.',
            },
            {
              do: 'Choose one exercise per pattern',
              ask: 'Which list covers the patterns in a balanced day?',
              replies: ['Back squat, front squat, leg press, leg extension, leg curl', 'Goblet squat, Romanian deadlift, dumbbell bench press, one-arm row, side plank', 'Bench press, incline press, dips, push-ups, cable flies'],
              right: 1,
              why: 'The middle list has a squat, a hinge, a push, a pull and a core exercise, all simple. The others pile up on one pattern and leave the rest out.',
            },
            {
              do: 'Order the day',
              ask: 'Where do three or four light, low box jumps belong?',
              replies: ['Right after the warm-up, while she is fresh', 'At the end, when she is tired', 'Between every set of squats'],
              right: 0,
              why: 'Fast work needs a fresh nervous system. A few crisp jumps first, then the strength lifts. Jumping tired is sloppy and risks the ankles.',
            },
          ],
          record: 'In your own words: what did the first draft get wrong, and how did you fix each fault?',
          after: 'Cut, balance, reorder. Most first drafts need exactly those three edits.',
        },
      },
      { say: 'Notice what you just did. You cut, balanced and reordered. You never added a clever exercise. Good programming is mostly taking things out.' },
      { say: 'Now the clock. A session is a budget of minutes. Every set takes its lifting time plus its rest, and that adds up fast.' },
      {
        say: 'A fair rule for planning: count about two and a half minutes for each hard set, including the rest after it. Then add the warm-up.',
        board: {
          title: 'Does the session fit?',
          lines: [
            'Total sets × 2.5 min per set slot',
            '+ warm-up (about 10 min)',
            '= session length. Compare it to the slot you have',
            'Over? Cut sets, or pair exercises. Never just rush the rests',
          ],
        },
      },
      {
        solve: {
          title: 'Does Jada’s plan fit?',
          prompt: 'Jada’s day has 4 exercises of 3 hard sets each. Each set slot takes 2.5 minutes with rest, and the warm-up takes 10 minutes. How many minutes of a 50-minute slot are left over?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Count the sets first: 4 exercises × 3 sets.',
            '12 sets × 2.5 minutes = 30 minutes. Add the 10-minute warm-up, then subtract from 50.',
          ],
          solution: '4 × 3 = 12 sets. 12 × 2.5 = 30 minutes. Add the 10-minute warm-up for 40 minutes. 50 − 40 = 10 minutes left over for a finisher or a slow start.',
          after: 'Ten spare minutes is healthy. Sessions always run long.',
        },
      },
      {
        solve: {
          title: 'How many sets fit?',
          prompt: 'Now on your own. A different team has a 55-minute slot. The warm-up takes 10 minutes and a cool-down takes 5. At 2.5 minutes a set slot, what is the most hard sets that fit?',
          answer: 16,
          unit: 'sets',
          hints: [
            'First take the warm-up and cool-down out of the 55 minutes.',
            '55 − 15 = 40 minutes. Divide by 2.5.',
          ],
          solution: '55 − 10 − 5 = 40 minutes for lifting. 40 ÷ 2.5 = 16 sets. Plan for 14 or 15 so a slow day does not break the session.',
          after: 'Work backward from the minutes you have. That is the coach’s habit.',
        },
      },
      {
        say: 'Three full-body days a week suit her. A beginner trains each pattern often, and practice is what teaches the body the lift.',
        board: {
          title: 'Jada’s week: two alternating days',
          lines: [
            'Day A: goblet squat · Romanian deadlift · bench · row · plank',
            'Day B: split squat · hip thrust · press · pulldown · carry',
            'Mon A · Wed B · Fri A, then B first the next week',
          ],
        },
      },
      { say: 'Alternating the two versions gives each pattern a few different looks, and it keeps her interested for the fourteen weeks.' },
      {
        check: {
          ask: 'Jada trains three days a week and is new to lifting. Which split fits best?',
          replies: ['A different body part each day', 'A full-body session, with two versions that alternate', 'Legs only, three times a week'],
          right: 1,
          why: 'Full-body days let a beginner practice each pattern several times a week. Two alternating versions, A and B, keep it fresh without losing that practice.',
        },
      },
      {
        note: {
          prompt: 'Write a session for yourself or a friend: five exercises, one for each pattern, in the order you would do them.',
          example: 'Warm-up. Goblet squat 3×8, Romanian deadlift 3×8, push-up 3×10, one-arm row 3×8, side plank 2×30 s.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Next time we go from one day to a whole week, and learn to count how much work an athlete is really doing.' },
    ],
    recap: [
      'Start from the needs list. Each exercise has to answer a need, and a favorite exercise does not count.',
      'A balanced day has one exercise for each pattern: squat, hinge, push, pull and core, with fast work first and small lifts last.',
      'Budget the minutes: sets × 2.5 minutes, plus the warm-up. Cut sets or pair exercises before you rush the rests.',
      'A beginner who trains three days a week does well on alternating full-body sessions.',
    ],
    words: [
      { term: 'movement pattern', means: 'a basic way the body moves a load, such as squat, hinge, push or pull' },
      { term: 'full-body session', means: 'a workout that trains every main pattern in one day' },
      { term: 'set slot', means: 'the time one hard set takes, with its rest' },
      { term: 'finisher', means: 'a short last exercise, often for the core or one leg at a time' },
    ],
    homework: {
      deed: 'Write a 50-minute full-body session and time it with a stopwatch',
      how: '1. Choose five simple exercises, one each for squat, hinge, push, pull and core.\n2. Write sets and reps for each and add up the minutes at about 2.5 minutes a set.\n3. Do the session with light weights or bodyweight, timing it on your phone.\n4. Write down the real time and what you would cut or add.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sc301-6',
    title: 'Counting volume and the weekly load',
    minutes: 13,
    goals: [
      'Calculate volume load for a lift and for a whole week',
      'Say why volume load alone can mislead, and what to count with it',
      'Raise weekly volume by a small, planned step',
    ],
    steps: [
      {
        say: 'A plan is a pile of work. This lesson teaches you to weigh the pile, so you know when it is too small, too big, or just right.',
        board: {
          title: 'SC 301 · Lesson 6: Counting the work',
          lines: [
            'Volume load = sets × reps × weight',
            '4 sets of 5 at 185 lb: 4 × 5 × 185 = 3,700 lb',
            'Add the lifts of a week and you have the weekly volume load',
          ],
        },
      },
      { say: 'Volume load is the simplest count that coaches use. It is the total weight moved. Pounds, kilograms, whichever you chose, but never mix them.' },
      { say: 'Why count at all? Because a plan that cannot be measured cannot be adjusted. The number is how you notice a week that was too easy or too hard.' },
      { say: 'It is a tool, not a truth. Two workouts can have the same number and feel nothing alike. Look at this pair.' },
      {
        say: 'Both days move 3,000 pounds. One is a heavy day and one is a light, tiring one. The number cannot tell them apart.',
        board: {
          title: 'The same number, two different days',
          lines: [
            'Day A: 3 sets × 10 reps × 100 lb = 3,000 lb',
            'Day B: 5 sets × 3 reps × 200 lb = 3,000 lb',
            'A is light and long; B is heavy and short',
            'So also write down the load (percent) and reps in reserve',
          ],
        },
      },
      { say: 'Count only hard sets, the ones near the limit. Warm-up sets are there to prepare. If you count them, your totals will flatter you.' },
      { say: 'The other common mistake is a wrong unit. One athlete logs pounds, the next kilograms, and the team average is nonsense. Pick one and write it down.' },
      {
        check: {
          ask: 'A lifter does 3 sets of 8 at 100 lb. What is the volume load?',
          replies: ['800 lb', '2,400 lb', '300 lb'],
          right: 1,
          why: '3 sets × 8 reps = 24 reps, and 24 × 100 lb = 2,400 lb. Multiply sets by reps by weight.',
        },
      },
      {
        solve: {
          title: 'A week of squats',
          prompt: 'Monday: 4 sets of 5 at 200 lb. Friday: 3 sets of 8 at 150 lb. What is the squat volume load for the week, in pounds?',
          answer: 7600,
          unit: 'lb',
          hints: [
            'Do each day alone: sets × reps × weight.',
            'Monday: 4 × 5 × 200 = 4,000. Friday: 3 × 8 × 150 = 3,600. Add them.',
          ],
          solution: 'Monday: 4 × 5 × 200 = 4,000 lb. Friday: 3 × 8 × 150 = 3,600 lb. Together 4,000 + 3,600 = 7,600 lb.',
          after: 'Now you have a number to compare next week against.',
        },
      },
      {
        say: 'Next, the step up. Coaches often limit increases to around ten percent a week. That is a rule of thumb, not a law, but it protects joints.',
        board: {
          title: 'Raising the load safely',
          lines: [
            'Percent change = (new − old) ÷ old × 100',
            'A common guide: up to about 10% more a week',
            'Bigger jumps are for a coach who is watching closely',
            'Beginners and returning athletes: go smaller',
          ],
        },
      },
      {
        solve: {
          title: 'How big was the jump?',
          prompt: 'Week 1 squat volume load was 7,600 lb. Week 2 is planned at 8,360 lb. By what percent does it rise?',
          answer: 10,
          unit: '%',
          hints: [
            'Subtract: how many pounds more is week 2?',
            '8,360 − 7,600 = 760. Divide by 7,600, then multiply by 100.',
          ],
          solution: '8,360 − 7,600 = 760 lb more. 760 ÷ 7,600 = 0.10, so the rise is 10%. That sits right at the common limit, and it is fine for a trained athlete.',
          after: 'Ten percent for a trained athlete, less for a beginner. You choose, with a reason.',
        },
      },
      {
        say: 'Another measure: hard sets per muscle group per week. Many coaches begin a beginner at roughly ten hard sets for each major muscle group.',
        board: {
          title: 'A weekly count a coach keeps',
          lines: [
            'Quads: squat 4 + split squat 3 + lunge 3 = 10 hard sets',
            'Back: row 4 + pulldown 3 + carry 3 = 10 hard sets',
            'Too few: no progress · too many: slow recovery',
          ],
        },
      },
      { say: 'That number is a starting point, not a prescription. If recovery is poor, drop it. If an athlete adapts easily, add one or two sets.' },
      {
        lab: {
          title: 'Reading three weeks on the chart',
          at: 0,
          intro: 'Come to the demonstration table. The wall chart shows three weeks of Dev’s squat work, and we will read it like coaches.',
          steps: [
            {
              do: 'Read the weekly numbers',
              see: 'Week 1: 7,600 lb. Week 2: 8,360 lb. Week 3: 10,500 lb. The last column says reps in reserve: 3, 2, then 0, with a note: “bar speed slow, knees caving”.',
            },
            {
              do: 'Find the jump that is too big',
              ask: 'Which step up is the problem?',
              replies: ['Week 1 to week 2, about 10%', 'Week 2 to week 3, about 26%', 'Both steps are the same'],
              right: 1,
              why: 'From 8,360 to 10,500 is 2,140 more, about 26% of 8,360. Far past the usual guide, and the notes show it: no reps in reserve and form breaking.',
            },
            {
              do: 'Choose the fix',
              ask: 'What should the coach do for week 4?',
              replies: ['Raise it again, to push through', 'Drop back to about the week 2 amount and hold form', 'Stop lifting for a month'],
              right: 1,
              why: 'Pulling back to a load the athlete handled well lets him recover and rebuild a sensible climb. Stopping for a month is too much, and pushing higher invites injury.',
            },
          ],
          record: 'In your own words: which two clues on the chart told you week 3 was too much?',
          after: 'Numbers plus notes. The number says how much, and the note says how it went.',
        },
      },
      {
        check: {
          ask: 'A coach counts a set of 5 reps at 40% as part of the hard volume for the day. What is wrong?',
          replies: ['Nothing, every set counts the same', 'It is a warm-up set, and counting it inflates the total', 'Reps should be counted, not sets'],
          right: 1,
          why: 'Hard sets are the ones close to the limit. A set at 40% prepares the body, but adds very little training, so it stays out of the volume count.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is volume load a useful number, and why can it also mislead?',
          look: ['volume', 'heavy', 'light', 'reps in reserve'],
          model: 'Volume load adds up the work so weeks can be compared. But the same total can come from heavy, short work or light, long work. So I also record the percent load and the reps in reserve.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Whatever she lifts, the plan only works if it is written where she can see it. A sheet with the exercise, sets, reps and weight each day.' },
      { say: 'Next time we put weeks together into a four-week block, with the loads worked out and a lighter week at the end.' },
    ],
    recap: [
      'Volume load is sets × reps × weight. Add days to get a weekly total, and keep the same units.',
      'The same volume load can be a heavy day or a light one, so record the percent load and reps in reserve as well.',
      'Count hard sets only. Many coaches start beginners near ten hard sets per major muscle group each week.',
      'A common guide limits weekly increases to about ten percent, and less for beginners.',
    ],
    words: [
      { term: 'volume load', means: 'sets × reps × weight, the total weight moved' },
      { term: 'hard set', means: 'a set done close to the limit, as opposed to a warm-up set' },
      { term: 'percent change', means: 'how much a number rose or fell, compared with where it started' },
      { term: 'reps in reserve', means: 'how many more good reps you could have done when you stopped' },
    ],
    homework: {
      deed: 'Log one week of your own lifting and work out its volume load',
      how: '1. Do or recall a week of workouts. Write each lift as sets × reps × weight.\n2. Work out the volume load for each lift and for the week, using a spreadsheet or calculator.\n3. Leave out warm-up sets.\n4. Write one line: would a 10% bigger week be a reasonable next step, and why or why not?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sc301-7',
    title: 'Building a four-week block with loads',
    minutes: 14,
    goals: [
      'Write week-by-week sets, reps and percent loads for a four-week block',
      'Turn percent loads into weights you can really put on the bar',
      'Place a lighter week and a retest so the block finishes sharp',
    ],
    steps: [
      {
        say: 'A mesocycle is a block with one job. Today you build one, down to the pounds on the bar. We use Dev, whose max we estimated at 228 pounds.',
        board: {
          title: 'SC 301 · Lesson 7: A four-week block',
          lines: [
            'Job of the block: build squat strength',
            'Weeks 1–3 climb, week 4 is lighter (a deload)',
            'Dev’s estimated 1RM: 228 lb',
          ],
        },
      },
      { say: 'The pattern is called a wave: up, up, up, then down. The body gets three weeks of rising stress and one week to absorb it.' },
      { say: 'Start from the max you trust. An estimate from a recent set of five reps is better than a number remembered from last spring.' },
      {
        say: 'Here is a standard wave for a strength block. Load goes up, volume holds or dips, and the last week is easier on purpose.',
        board: {
          title: 'The wave, squat only',
          lines: [
            'Week 1: 4 sets × 5 reps at 75%',
            'Week 2: 4 sets × 5 reps at 80%',
            'Week 3: 4 sets × 4 reps at 85%',
            'Week 4: 3 sets × 5 reps at 65% (deload)',
          ],
        },
      },
      { say: 'Why does week 3 drop to four reps? Heavier weight means fewer good reps. Four reps at 85% still leaves a rep or two in reserve.' },
      { say: 'The week 4 deload is not a vacation. He still lifts and still moves the bar fast. The fatigue clears, and he comes out stronger.' },
      {
        solve: {
          title: 'Dev’s week 3 weight',
          prompt: 'Dev’s estimated one-rep max is 228 lb. Week 3 calls for 85%. What weight is that, in pounds?',
          answer: 193.8,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            '85% is 0.85. Multiply it by 228.',
            '228 × 0.85. Round to something you can load afterward.',
          ],
          solution: '228 × 0.85 = 193.8 lb. With 5 lb steps, he loads 195 lb.',
          after: 'Calculate exactly, then round to the plates in the room.',
        },
      },
      {
        say: 'Rounding is a real job. Most gyms have 2.5 lb plates, so the bar moves in 5 lb steps. Round to the nearest five and keep going.',
        board: {
          title: 'Rounding to the bar',
          lines: [
            'Smallest plate pair: 2.5 lb on each side = 5 lb steps',
            '171 lb rounds to 170 · 182.4 rounds to 180',
            '193.8 rounds to 195 · 148.2 rounds to 150',
          ],
        },
      },
      {
        check: {
          ask: 'The math says 182.4 lb, and the smallest plates make 5 lb steps. What goes on the bar?',
          replies: ['180 lb', '190 lb', '175 lb'],
          right: 0,
          why: '182.4 is closest to 180. Rounding to the nearest loadable weight changes the day by a hair, and the athlete lifts a number he can actually put on the bar.',
        },
      },
      {
        lab: {
          title: 'Laying out Dev’s block',
          at: 0,
          intro: 'Back at the wall chart. We’ll fill in four weeks for Dev, then check them the way a coach does.',
          steps: [
            {
              do: 'Fill in the percentages',
              see: 'Week 1 at 75% is 171 lb, week 2 at 80% is 182.4, week 3 at 85% is 193.8, week 4 at 65% is 148.2. You round them to 170, 180, 195 and 150.',
            },
            {
              do: 'Check the climb',
              ask: 'Which statement about the first three weeks is right?',
              replies: ['The weight falls each week', 'The weight rises 10 to 15 lb a week, which is steady', 'The weight rises 50 lb a week'],
              right: 1,
              why: '170 to 180 to 195 is a rise of 10, then 15 lb. That is a steady climb. Jumps of 50 lb in a week would be reckless.',
            },
            {
              do: 'Check week 4',
              ask: 'Why is the week 4 weight lower than week 1?',
              replies: ['It is a mistake on the chart', 'It is a planned deload, to clear fatigue before the retest', 'Dev will be injured by then'],
              right: 1,
              why: 'A deload is part of the plan. The lighter week clears fatigue, so a retest in week 5 shows his real strength.',
            },
            {
              do: 'Add the safety rule',
              see: 'You write on the chart: “Stop the set if form breaks, even short of the target. Two or more reps in reserve on top sets.” Mele puts the safety bars in the rack.',
            },
          ],
          record: 'In your own words: how does the wave handle both progress and recovery?',
          after: 'That is a real block: numbers, rounding, a lighter week, and a safety rule.',
        },
      },
      {
        solve: {
          title: 'How much lighter is the deload?',
          prompt: 'Week 1 is 4 sets × 5 reps at 170 lb. Week 4 is 3 sets × 5 reps at 150 lb. How many pounds less is the week 4 volume load than week 1?',
          answer: 1150,
          unit: 'lb',
          hints: [
            'Work out each week: sets × reps × weight.',
            'Week 1: 4 × 5 × 170 = 3,400. Week 4: 3 × 5 × 150 = 2,250. Subtract.',
          ],
          solution: 'Week 1: 4 × 5 × 170 = 3,400 lb. Week 4: 3 × 5 × 150 = 2,250 lb. 3,400 − 2,250 = 1,150 lb less, about a third lighter.',
          after: 'About a third lighter. That is enough to recover and not so little that he loses touch with the weight.',
        },
      },
      {
        say: 'End the block with a retest. A set of five reps at the same weight, or a repeat of the estimate, tells you whether the block worked.',
        board: {
          title: 'The retest, done fairly',
          lines: [
            'Same lift · same bar · same warm-up',
            'Rested: a lighter week 4 first',
            'Compare the estimates, not just the feel',
          ],
        },
      },
      { say: 'Retest in the same way as the first test: same lift, same equipment, same time of day if you can. Otherwise the numbers lie to you.' },
      {
        check: {
          ask: 'A coach retests on a different bar, with a different warm-up. What problem does that cause?',
          replies: ['None; strength is strength', 'The result cannot be fairly compared with the first test', 'The athlete will lose strength'],
          right: 1,
          why: 'A fair comparison changes only one thing: the training. A different bar or warm-up adds another change, so you cannot tell what caused the difference.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-week wave for one lift: sets, reps and percent for each week.',
          example: 'Week 1: 3×8 at 65%. Week 2: 3×8 at 70%. Week 3: 3×6 at 75%. Week 4: 2×8 at 55%.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'One more habit: write the weights on the sheet before the day, not after. A coach who plans ahead is never guessing at the bar.' },
      { say: 'Be ready for the plan to bend. A good block survives a missed Wednesday, and that is the next lesson.' },
      { say: 'Next time: what to do when the plan meets real life. Missed days, stalls and sore knees.' },
    ],
    recap: [
      'A four-week block climbs for three weeks and deloads in the fourth. A typical strength wave: 75%, 80%, 85%, then 65% for lighter volume.',
      'Weight = percent × one-rep max. Calculate exactly, then round to a weight you can load.',
      'The deload is planned and not optional: about a third less volume load, so the athlete recovers and then retests fairly.',
      'Retest the same way as the first test, or the comparison is not fair.',
    ],
    words: [
      { term: 'wave loading', means: 'raising load for several weeks, then dropping it for one' },
      { term: 'working weight', means: 'the weight used for the main sets of a session' },
      { term: 'deload', means: 'a planned easier week that clears fatigue' },
      { term: 'retest', means: 'repeating a test the same way to see what changed' },
    ],
    homework: {
      deed: 'Write a four-week block for one lift with exact weights',
      how: '1. Pick one lift and estimate your own 1RM from a safe set of 5 to 8 reps (stop with at least two reps in reserve).\n2. Write four weeks: sets, reps and percent, with the week 4 deload.\n3. Calculate each weight, then round to the plates you would use.\n4. Keep the page. You will use it in your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sc301-8',
    title: 'When a plan stalls: reading the log',
    minutes: 13,
    goals: [
      'Read a training log for the signs of a stall or of too much work',
      'Apply simple rules for a missed session, a missed target or pain',
      'Re-estimate a max and adjust the next block from the log',
    ],
    steps: [
      {
        say: 'No plan survives real life untouched. Exams, colds and bad weeks arrive. A good coach reads the log, then adjusts without panic.',
        board: {
          title: 'SC 301 · Lesson 8: Reading the log',
          lines: [
            'The log is the plan’s report card',
            'Check: targets hit? reps in reserve? sleep and stress? pain?',
            'Then choose: repeat · lower · shorten · refer',
          ],
        },
      },
      { say: 'A stall means no progress over several sessions. It is not failure. It is information, and it has a short list of usual causes.' },
      { say: 'The log is where you see it. A log with only weights is half a log. Add the reps in reserve and a short note on sleep, stress and pain.' },
      {
        say: 'Look at the causes in this order. The cheap ones come first, because they are the most common.',
        board: {
          title: 'Why a lifter stalls',
          lines: [
            'Sleep, food and stress are off this week',
            'The jump in load or volume was too big',
            'Too little work for too long',
            'Form has slipped, or something hurts',
          ],
        },
      },
      { say: 'Ask the athlete three questions: how are you sleeping, are you eating enough, and what has changed this week? Many stalls end right there.' },
      { say: 'Do this in a friendly way. A stalled athlete is often embarrassed, and a coach who asks with curiosity gets honest answers.' },
      { say: 'Do not answer food questions with a diet. If eating looks like a real problem, a registered dietitian is the right person to send him to.' },
      {
        say: 'Now the rules of thumb for the log. They are not laws, but a coach who has them can decide fast and stay calm.',
        board: {
          title: 'Decision rules',
          lines: [
            'Missed the target reps once: repeat the weight next time',
            'Missed it two sessions in a row: lower the load 5–10%',
            'Missed a week: resume near where you left, not at the peak',
            'Sharp or new pain: stop that lift and refer',
          ],
        },
      },
      {
        check: {
          ask: 'Maya missed her target reps in two sessions in a row. She slept badly all week. What is the best move?',
          replies: ['Add weight, to challenge her', 'Lower the load a little, and check her sleep and stress', 'Skip lifting for a month'],
          right: 1,
          why: 'Two misses call for a smaller load, and the sleep clue says part of the cause is outside the gym. Adding weight would pile more stress on a tired athlete.',
        },
      },
      {
        solve: {
          title: 'Lowering the load',
          prompt: 'Dev missed his reps at 200 lb in two sessions in a row. The rule says lower the load by 10%. What weight does he use next time, in pounds?',
          answer: 180,
          unit: 'lb',
          hints: [
            '10% of 200 is 20.',
            '200 − 20. That is already a weight you can load.',
          ],
          solution: '10% of 200 = 20. 200 − 20 = 180 lb. He lifts 180, keeps good form, and builds back up.',
          after: 'A step back of ten percent costs one week and often saves a month.',
        },
      },
      {
        say: 'And pain? You are a coach, not a doctor. Soreness that fades in a day or two is normal. Sharp, new or lasting pain is for a professional.',
        board: {
          title: 'Soreness or a warning sign?',
          lines: [
            'Usual: dull, both sides, fades in 1–3 days',
            'Warning: sharp, one side, new, or getting worse',
            'Warning: numbness, swelling, or pain at rest',
            'Warning signs: stop and refer. No diagnosis from you',
          ],
        },
      },
      { say: 'A kind way to say it: “I am not the right person to tell you what that is. Let us get a trainer or a doctor to look first.”' },
      {
        lab: {
          title: 'Reading Dev’s log',
          at: 1,
          intro: 'Come to the platforms. Mele has Dev’s log from the last three weeks, and we will decide what to change.',
          steps: [
            {
              do: 'Read the log',
              see: 'Week 1: squat 4×5 at 170, done, 2 reps in reserve. Week 2: 4×5 at 180, done, 1 in reserve. Week 3: planned 4×4 at 195, got 3, 3, 2, 2 reps. His note says: “exam week, slept five hours.”',
            },
            {
              do: 'Find the cause',
              ask: 'What most likely explains week 3?',
              replies: ['The plan is useless', 'A heavy weight plus an exam week with little sleep', 'He forgot how to squat'],
              right: 1,
              why: 'The weight was a planned step, and his note names an outside stress and short sleep. The load was fine on paper, but not for that week.',
            },
            {
              do: 'Choose the fix',
              ask: 'What should he do next session?',
              replies: ['Repeat 195 lb and aim for four reps when rested', 'Jump to 205 lb', 'Quit squats for the rest of the term'],
              right: 0,
              why: 'One bad week is not a trend. He repeats the weight and aims for the target. If he misses again, then the 5–10% rule comes in.',
            },
            {
              do: 'Re-estimate his max',
              ask: 'In week 3 he got 3 reps at 195 lb. By Epley, what is his estimate now?',
              replies: ['About 195 lb', 'About 215 lb', 'About 250 lb'],
              right: 1,
              why: '195 × (1 + 3 ÷ 30) = 195 × 1.1 = 214.5 lb. A tired week gives a lower estimate than the 228 from before, which is a reminder that estimates move.',
            },
          ],
          record: 'In your own words: what are the first three things you check when a lifter stalls?',
          after: 'One bad week is data. Two in a row is a decision. And a person is more than a spreadsheet.',
        },
      },
      {
        check: {
          ask: 'An athlete says a sharp pain started in his knee during squats. What do you do?',
          replies: ['Lower the weight and keep going', 'Stop squats, and send him to an athletic trainer or doctor', 'Tell him what injury it probably is'],
          right: 1,
          why: 'A coach does not diagnose. Sharp, new pain means stopping that movement and getting a professional to look at it before anyone lifts through it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a rule like “lower the load 5–10% after two misses” better than deciding in the moment?',
          look: ['rule', 'calm', 'consistent', 'decide'],
          model: 'A rule gives a calm, consistent answer, so I am not swayed by ego or panic. The athlete can see why the decision was made, and I can check afterward whether it worked.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Keep the log honest. Writing down a bad day as a good one only fools the next block. The log is for the plan, not for the athlete’s pride.' },
      { say: 'That finishes the practice unit. From here, we go to the job: how people do this work for a living, with forms, spreadsheets and rules.' },
    ],
    recap: [
      'A stall is information. Check sleep, food and stress first, then the size of the last jump, then form and pain.',
      'Rules help: repeat after one miss, lower 5–10% after two, resume near where you left after a missed week.',
      'Re-estimate a max from the latest hard set with Epley, and expect it to move up and down with real life.',
      'A coach does not diagnose. Sharp, new or lasting pain goes to an athletic trainer or doctor.',
    ],
    words: [
      { term: 'stall', means: 'several sessions with no progress in load, reps or speed' },
      { term: 'training log', means: 'the written record of what an athlete really did' },
      { term: 'overreaching', means: 'a short stretch of too much work, fixed by rest' },
      { term: 'refer', means: 'to send an athlete to a professional, such as an athletic trainer or doctor' },
    ],
    homework: {
      deed: 'Write decision rules for your own training log',
      how: '1. Take your block page from the last lesson, or any week of your own workouts.\n2. Write three rules in plain words: what you do after one missed target, after two, and after a missed week.\n3. Add a rule for pain, naming who you would see.\n4. Tape the rules inside your log.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sc301-9',
    title: 'The intake: forms, screening and consent',
    minutes: 14,
    goals: [
      'Name the documents a coach gathers before a new client first lifts',
      'Say what a screening answer means and when to ask for medical clearance',
      'Write a clear, kind email that asks a client for clearance',
    ],
    steps: [
      {
        say: 'Welcome to the working world of strength coaching. Before a new client touches a bar, a professional gathers paper. Today we do the intake.',
        board: {
          title: 'SC 301 · Lesson 9: The intake',
          lines: [
            'The case: Marcus, 34, joins a university rec center',
            'The goal: get stronger, lose some weight',
            'The task: decide if he can start, and tell him clearly',
          ],
        },
      },
      { say: 'Why paper? Because strength training is safe for most people, but not for everyone on day one. A few minutes of forms catch the exceptions.' },
      { say: 'Paper also protects privacy. Keep a client’s forms locked up or in a password-protected file, and share them only with people who need them.' },
      {
        say: 'Most coaches collect a short set of documents. The names vary by gym, but the jobs are always the same.',
        board: {
          title: 'The new-client file',
          lines: [
            'Intake form: goals, schedule, history, injuries, contacts',
            'Health screening: the PAR-Q+ or a similar questionnaire',
            'Informed consent and waiver: the employer’s own form',
            'Medical clearance: a note from a doctor, only when needed',
          ],
        },
      },
      { say: 'The PAR-Q+ is a well-known questionnaire, free to use. It asks about heart conditions, blood pressure, chest pain, dizziness and other conditions.' },
      { say: 'Read the answers, not the person. A yes does not mean no training. It means follow-up questions, and often a talk with a doctor before starting.' },
      {
        say: 'The waiver and consent form tell a client the risks and what he agrees to. Your employer writes it, with a lawyer. You use it, you do not invent it.',
        board: {
          title: 'What you do and do not write',
          lines: [
            'You use: the employer’s waiver and consent form',
            'You write: the intake notes and the training plan',
            'You never write: a diagnosis, a medical note or legal advice',
          ],
        },
      },
      {
        check: {
          ask: 'A new client answers yes to the screening question about high blood pressure. What is the right next step?',
          replies: ['Train him anyway, but lighter', 'Complete the follow-up questions and ask for his doctor’s clearance', 'Tell him he has a heart problem'],
          right: 1,
          why: 'A yes means more questions, and often a doctor’s say-so before starting. You do not tell him what condition he has. You ask the person qualified to answer.',
        },
      },
      {
        lab: {
          title: 'Reading Marcus’s file',
          at: 1,
          intro: 'Come to the platforms. Mele has set up a little desk. Marcus filled out his forms, and your job is to read them.',
          steps: [
            {
              do: 'Read the intake form',
              see: 'Marcus is 34 and works at a desk. He wants to get stronger and lose weight. He has never lifted. He can come Tuesday and Thursday for 45 minutes. A bad right shoulder from a fall two years ago, and nothing since.',
            },
            {
              do: 'Read the screening',
              see: 'He answered yes to the question about high blood pressure. He wrote “my doctor said it was a little high, and I take a pill.” All the other answers are no.',
            },
            {
              do: 'Decide the next step',
              ask: 'What is the right move before his first workout?',
              replies: ['Start him on a heavy squat to see how he does', 'Ask for a doctor’s clearance and tell him why, in a friendly way', 'Send him home forever'],
              right: 1,
              why: 'Controlled blood pressure is common and rarely stops training, but that is for his doctor to say. Asking is routine, and it protects him and you.',
            },
            {
              do: 'Handle the shoulder',
              ask: 'What do you do about the old shoulder injury?',
              replies: ['Plan overhead work and push through it', 'Note it, avoid pain in the plan, and refer if it hurts', 'Tell him what the injury probably was'],
              right: 1,
              why: 'You record it, keep movements pain-free and send a new problem to a professional. You never guess at the cause of an old injury.',
            },
          ],
          record: 'In your own words: which two facts in Marcus’s file did you act on, and how?',
          after: 'Read, note, ask. You are not turning anyone away. You are making a safe first day.',
        },
      },
      { say: 'Now the part that surprises new coaches: the message. The forms are only useful if you tell the client what happens next, plainly and warmly.' },
      { say: 'Tone matters here. A client who feels turned away may never come back. A client who feels looked after tells his friends.' },
      {
        say: 'A good clearance email is short. It thanks him, says which answer matters, names the person to ask, and says what happens next.',
        board: {
          title: 'The clearance email',
          lines: [
            '1. Thank him for filling out the forms',
            '2. Name the one answer that needs a doctor’s word',
            '3. Ask him to check with his doctor, and attach the form',
            '4. Say you will book his first session when you hear',
          ],
        },
      },
      { say: 'Notice what it leaves out. No guessing about his health, no scary words. You are a coach with a careful process, not a doctor with a theory.' },
      {
        code: {
          title: 'Email Marcus about clearance',
          kind: 'write',
          prompt: 'Write the email to Marcus in 3 to 6 sentences. Thank him for the questionnaire, ask him to get his doctor’s okay because of his blood pressure answer, and say what happens next. Do not guess at his health.',
          starter: 'Marcus, you might have a heart problem, so do not lift anything yet.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Greets him', uses: '^(hi|hello|dear)\\b', flags: 'i' },
            { name: 'Mentions the questionnaire or form', uses: 'questionnaire|form', flags: 'i' },
            { name: 'Sends him to his doctor or healthcare provider', uses: 'doctor|physician|healthcare', flags: 'i' },
            { name: 'Says what happens next', uses: 'first session|book|schedule|get started|begin', flags: 'i' },
            { name: 'Does not diagnose', lacks: 'diagnos|you (probably|might|may) have', flags: 'i' },
          ],
          hints: [
            'Start with a greeting and a thank-you for filling out the questionnaire.',
            'Say that one answer, about blood pressure, means you need his doctor’s okay, then say you will book his first session once you have it.',
          ],
          solution: 'Hi Marcus, thanks for filling out the questionnaire. One answer, about your blood pressure, means I need a note from your doctor before we begin training. Please ask your doctor or another healthcare provider whether it is safe for you to start a strength program, and send me the form or a short note. As soon as I have it, we will book your first session and build a plan around it. Thanks again, Coach Sam',
          review: 'A warm, short email that names one answer, sends him to his doctor, says what happens next, and never guesses at his health.',
          after: 'Clear, kind and careful. A client who gets that email trusts you more, not less.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a clearance email?',
          replies: ['“Your blood pressure answer worries me, and I think you are at risk.”', '“Please ask your doctor whether it is safe for you to start a strength program.”', '“You can start tomorrow if you feel fine.”'],
          right: 1,
          why: 'The second sentence names the step without judging his health. The first guesses and scares. The third skips the clearance you just said you need.',
        },
      },
      {
        note: {
          prompt: 'List four things you would put on your own intake form, and one question you would never ask on it.',
          example: 'Goals, schedule, injuries, emergency contact. I would never ask about his religion or salary: they are not needed for training.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Next time: a bigger job. A high school team, a head coach, and a season to plan.' },
    ],
    recap: [
      'A new-client file holds an intake form, a health screening such as the PAR-Q+, the employer’s consent form and, when needed, a doctor’s clearance.',
      'A yes on screening means follow-up questions and often a doctor’s okay. It does not mean no training, and it is never a diagnosis from you.',
      'Record old injuries, keep movements pain-free and refer any new or sharp pain.',
      'A clearance email thanks, names the one answer, sends him to his doctor and says what comes next.',
    ],
    words: [
      { term: 'intake form', means: 'the first sheet a client fills out: goals, history, schedule, contacts' },
      { term: 'PAR-Q+', means: 'a free health screening questionnaire used before exercise' },
      { term: 'informed consent', means: 'a signed form saying the client understands the risks and agrees to train' },
      { term: 'medical clearance', means: 'a doctor’s okay for a person to start exercise' },
      { term: 'scope of practice', means: 'the work a professional is trained and allowed to do' },
    ],
    homework: {
      deed: 'Fill out a PAR-Q+ for yourself and draft your own intake form',
      how: '1. Open the PAR-Q+ at the link and read every question. You may fill it in for yourself only.\n2. Note your answers. If any is a yes, talk to your doctor before you train hard.\n3. Draft a one-page intake form for a client: goals, schedule, history, injuries, emergency contact.\n4. Save both as a file or print them.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sc301-10',
    title: 'A season plan for a high school team',
    minutes: 14,
    goals: [
      'Gather the calendar and the limits before writing a school team’s plan',
      'Lay out preseason, in-season and offseason lifting with counted sessions',
      'Send the head coach a one-page plan he can approve',
    ],
    steps: [
      {
        say: 'Your first job might be at a school. The head coach says: “I have sixteen volleyball players and a weight room. Make them better.” Where do you start?',
        board: {
          title: 'SC 301 · Lesson 10: A school team’s season',
          lines: [
            'The case: a girls’ varsity volleyball team of 16',
            'The ask: a lifting plan for the whole year',
            'The first step is questions, not exercises',
          ],
        },
      },
      { say: 'Start with questions for the coach. When is the first match? When are the playoffs? When can the team use the weight room, and who else is in it?' },
      {
        say: 'Gather the calendar and the limits first. Then every choice you make afterward has a reason.',
        board: {
          title: 'What to collect before you plan',
          lines: [
            'Season dates: first match, playoffs, the last game',
            'Weight room times, and who shares them (football, others)',
            'Equipment: racks, bars, dumbbells, bands, a sled',
            'Rules: your state association’s limits on offseason work',
          ],
        },
      },
      { say: 'That last one matters. State athletic associations can limit how a coach works with students out of season. Check your state and school policy.' },
      { say: 'Next, the sport. Volleyball is jumping, landing, swinging an arm overhead and short bursts. Players hurt ankles, shoulders, knees and backs.' },
      { say: 'Now the athletes. In a high school most are beginners to lifting, and some will be new to training altogether. Plan for the beginner first.' },
      {
        check: {
          ask: 'Which of these should you ask the head coach before writing the plan?',
          replies: ['Which exercises he likes best', 'When the first match and the playoffs are, and when the weight room is free', 'Which athlete is the tallest'],
          right: 1,
          why: 'Dates and room times set the shape of the whole plan. Favorites and heights do not decide how you arrange a year.',
        },
      },
      {
        say: 'Here is a simple year, in blocks. The details change with the school, but the shape is the one from lesson three, made real.',
        board: {
          title: 'A year for a fall sport (an example)',
          lines: [
            'Summer prep, 6 weeks: 3 days a week, build patterns and strength',
            'Season, 12 weeks: 2 short days a week, hold strength',
            'Playoff weeks: a lighter load, stay fresh',
            'Offseason: a few weeks of rest, then restart the base',
          ],
        },
      },
      {
        lab: {
          title: 'Filling in the team’s year',
          at: 0,
          intro: 'Come to the wall chart. We will pencil in the volleyball year and test it against the real calendar.',
          steps: [
            {
              do: 'Shade the fixed dates',
              see: 'You shade the 12 weeks of the season and mark the playoffs in the last two. The summer weeks before it are free, but the weight room is shared with football on Monday and Wednesday afternoons.',
            },
            {
              do: 'Place the lifting days',
              ask: 'Football has the room Monday and Wednesday afternoons. Where does volleyball lift in the summer?',
              replies: ['Monday and Wednesday, together with football', 'Tuesday, Thursday and a third day the room is free', 'Nowhere, because the room is busy'],
              right: 1,
              why: 'Plan around the real constraint. Tuesday, Thursday and another open day gives three sessions a week without a crowd on the racks.',
            },
            {
              do: 'Plan the playoffs',
              ask: 'What happens to lifting in the two playoff weeks?',
              replies: ['It doubles, to be ready', 'It lightens: short, heavy, low-volume sessions', 'It stops at once and for good'],
              right: 1,
              why: 'The playoffs are the peak. Light, short sessions keep strength and clear fatigue, like the taper from lesson three.',
            },
            {
              do: 'Check the injury list',
              see: 'You write in the plan: single-leg landings and hamstring work for the knees and ankles, rows and shoulder-blade work for the swing arm, and trunk work for the lower back.',
            },
          ],
          record: 'In your own words: how did the weight room’s schedule change your plan?',
          after: 'A plan that ignores the real calendar is a poster. A plan that fits it is a program.',
        },
      },
      {
        solve: {
          title: 'Counting the sessions',
          prompt: 'The plan has 6 summer weeks at 3 sessions a week and 12 season weeks at 2 sessions a week. Each session is 45 minutes. How many hours of lifting is that in all?',
          answer: 31.5,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Count the sessions: 6 × 3, then 12 × 2. Add them.',
            '18 + 24 = 42 sessions. Multiply by 45 minutes, then divide by 60.',
          ],
          solution: '6 × 3 = 18 summer sessions. 12 × 2 = 24 season sessions. 18 + 24 = 42 sessions. 42 × 45 = 1,890 minutes. 1,890 ÷ 60 = 31.5 hours.',
          after: 'Thirty-one and a half hours. Now you can tell the coach exactly what the plan costs her team.',
        },
      },
      { say: 'Do not forget the athletes’ own lives: classes, jobs, club teams and family. A plan they cannot keep is not a plan.' },
      { say: 'Next, the one page. A head coach has practices, parents and games. She will not read ten pages. Give her one, with the decisions she needs to make.' },
      {
        say: 'Put the plan on a single page that she can read in two minutes. Dates, days, what a session looks like, and what you need from her.',
        board: {
          title: 'The one-page plan',
          lines: [
            'The year in blocks, with dates',
            'Days and times in the weight room',
            'A sample session, and the groups for 16 athletes',
            'What you need: room times, equipment, her approval',
          ],
        },
      },
      { say: 'Send it as an email with the page attached, and a short note. Then ask one question: “What would you change?” She knows her team.' },
      {
        explain: {
          ask: 'In your own words: why do you ask the head coach questions before you write the plan?',
          look: ['calendar', 'room', 'dates', 'fit'],
          model: 'The dates, the room times and the rules decide what the plan can be. If I write first and check later, I will build something that does not fit the season or the weight room.',
        },
      },
      {
        check: {
          ask: 'The head coach asks for “everything” in the plan. What is the best response?',
          replies: ['Send a thirty-page document', 'Send a one-page plan with a clear first block and ask what she would change', 'Wait until she tells you exactly what to write'],
          right: 1,
          why: 'A short, clear plan lets her react. Thirty pages go unread, and waiting wastes the summer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Next time: how you know the plan worked. A spreadsheet, a few formulas, and a report.' },
    ],
    recap: [
      'Before planning, collect the season dates, weight room times, equipment and your state and school rules.',
      'A fall-sport year can run summer prep (3 days), season (2 short days), playoff weeks (lighter) and an offseason.',
      'Count the sessions and the hours. The head coach needs to know exactly what the plan costs.',
      'Give her one page and ask what she would change.',
    ],
    words: [
      { term: 'head coach', means: 'the coach in charge of a team and its season' },
      { term: 'preseason', means: 'the weeks of preparation before the games begin' },
      { term: 'in-season', means: 'the weeks when the team is playing its games' },
      { term: 'state association', means: 'the group that sets rules for school sports in a state' },
    ],
    homework: {
      deed: 'Write a one-page season plan for a team you know',
      how: '1. Pick a real team, a school team, a club or your own sport. Find its season dates online or ask someone on it.\n2. Write the blocks: prep, season, playoffs, offseason, with dates and sessions per week.\n3. Count the sessions and the total hours.\n4. Write three questions you would ask its coach, and show the page to someone who plays.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sc301-11',
    title: 'Tracking and reporting in a spreadsheet',
    minutes: 13,
    goals: [
      'Set up a training log with Excel or Google Sheets formulas',
      'Work out average and percent gains from test results',
      'Write a short, honest report for a head coach',
    ],
    steps: [
      {
        say: 'The head coach asks the question every coach hears: “Are they getting stronger?” You need an answer with numbers, and a spreadsheet gives you one.',
        board: {
          title: 'SC 301 · Lesson 11: Tracking and reporting',
          lines: [
            'The case: five players’ squat estimates, before and after',
            'The tool: Excel or Google Sheets',
            'The result: a short report the coach can use',
          ],
        },
      },
      { say: 'Why bother with a sheet? Because memory lies. Six months from now you will not recall what anyone squatted, but the sheet will.' },
      { say: 'Excel and Google Sheets work the same way for this. A grid of cells, a formula that starts with an equals sign, and a column per fact.' },
      {
        say: 'Set up the sheet so that one row is one athlete and one column is one fact. A tidy sheet is easy to check, and easy to hand over.',
        board: {
          title: 'The sheet, one row per athlete',
          lines: [
            'A: name · B: before · C: after',
            'D: gain, the formula =C2-B2',
            'E: percent gain, =(C2-B2)/B2, formatted as a percent',
            'Last row: =AVERAGE(D2:D6) for the team',
          ],
        },
      },
      {
        say: 'Formulas are the point. If you type the numbers by hand, one slip ruins the page. Type the formula once and drag it down.',
        board: {
          title: 'Three formulas a coach uses daily',
          lines: [
            'Estimated max: =B2*(1+C2/30)',
            'Volume load: =sets*reps*weight, with each in its own cell',
            'Team average: =AVERAGE(D2:D6)',
            'A formula starts with =, and a typed number does not update',
          ],
        },
      },
      { say: 'For test data, store the weight and the reps, and let the sheet estimate the max: =B2*(1+C2/30). The same formula from lesson two, now automatic.' },
      {
        check: {
          ask: 'Which formula gives the gain in cell D2 when the before number is in B2 and the after number is in C2?',
          replies: ['=B2-C2', '=C2-B2', '=C2/B2'],
          right: 1,
          why: 'The gain is after minus before. =B2-C2 would show a negative number for someone who improved, and =C2/B2 gives a ratio, not a gain in pounds.',
        },
      },
      {
        solve: {
          title: 'The team’s average gain',
          prompt: 'Before: 185, 205, 225, 165, 195 lb. After: 205, 225, 235, 185, 210 lb. What was the team’s average gain, in pounds?',
          answer: 17,
          unit: 'lb',
          hints: [
            'Find each athlete’s gain: after minus before.',
            'The gains are 20, 20, 10, 20, 15. Add them, then divide by 5.',
          ],
          solution: 'Gains: 205−185 = 20, 225−205 = 20, 235−225 = 10, 185−165 = 20, 210−195 = 15. The sum is 85, and 85 ÷ 5 = 17 lb.',
          after: 'An average of 17 pounds. In a spreadsheet that is one formula.',
        },
      },
      {
        check: {
          ask: 'A coach reports that the average squat rose 17 lb for five athletes. Which extra sentence makes the report more honest?',
          replies: ['“This proves the program works for everyone.”', '“Five athletes is a small group, so treat this as encouraging, not proven.”', '“Nobody else needs to be tested.”'],
          right: 1,
          why: 'A small group cannot prove anything about everyone. Saying so is honest, and coaches trust reports that admit their limits.',
        },
      },
      {
        solve: {
          title: 'A percent gain',
          prompt: 'The third athlete went from 225 to 235 lb. What was her percent gain, to one decimal place?',
          answer: 4.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Her gain in pounds is 235 − 225.',
            '10 ÷ 225 = 0.0444. Multiply by 100.',
          ],
          solution: 'Gain = 235 − 225 = 10 lb. 10 ÷ 225 = 0.0444, which is 4.4%. The same formula gives the others: 10.8%, 9.8%, 12.1% and 7.7%.',
          after: 'A 4.4% gain is smaller than the rest, but she started highest. Percent shows that.',
        },
      },
      { say: 'Share the sheet carefully. Give the head coach view-only access, so a stray click cannot change a number.' },
      { say: 'Now the mistakes. The common ones: mixing pounds and kilograms, comparing tests done differently, and a formula that points at the wrong cell.' },
      {
        lab: {
          title: 'Checking the coach’s sheet',
          at: 0,
          intro: 'Back at the wall chart. The assistant coach built a sheet, and the head coach has a question. Let’s audit it.',
          steps: [
            {
              do: 'Read the sheet',
              see: 'Five athletes. The “after” column shows 205, 225, 235, 185 and 475. The last number looks odd. The average gain cell reads 70.',
            },
            {
              do: 'Find the problem',
              ask: 'What most likely explains the 475 and the average of 70?',
              replies: ['She really gained 280 pounds in a block', 'One result is a typing slip, such as a wrong digit or a number in the wrong cell', 'The formula is correct, so the data must be too'],
              right: 1,
              why: 'No one gains 280 pounds in a block. An outlier like that is a typing or unit slip and it drags the average up. Check the source before you report.',
            },
            {
              do: 'Decide what to report',
              ask: 'The athlete cannot be reached today. What goes in the report?',
              replies: ['The average with the bad number', 'The average of the four checked results, with a note that one was left out', 'Nothing at all'],
              right: 1,
              why: 'Report what you can stand behind, and say what you left out. Hiding the problem is dishonest, and using the bad number misleads the coach.',
            },
          ],
          record: 'In your own words: how would you check any spreadsheet before you send it?',
          after: 'Look for the number that makes you blink. Nine times in ten it is a typing slip.',
        },
      },
      { say: 'A word on privacy. Give the coach the team’s numbers, and an athlete her own. Follow your school’s rules about student records.' },
      {
        say: 'The report is short and honest. It says what you did, what you found, how sure you are, and what comes next.',
        board: {
          title: 'The four-part report',
          lines: [
            'What we did: the block and the retest',
            'What we found: the average and the range',
            'How sure: a small group means caution',
            'What next: one clear recommendation',
          ],
        },
      },
      {
        code: {
          title: 'Report to the head coach',
          kind: 'write',
          prompt: 'Write the report in 3 to 6 sentences. Use the data: five athletes, an average gain of 17 lb, from about 195 to 212 lb, and gains of 10 to 20 lb. Say how sure you are, and what you suggest next.',
          starter: 'Everybody got way stronger and the program is amazing.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'States the average gain', uses: '17', flags: '' },
            { name: 'Mentions the average or range', uses: 'average|range', flags: 'i' },
            { name: 'Admits the small group', uses: 'small|only five|five athletes|limited|not proven', flags: 'i' },
            { name: 'Says what to do next', uses: 'next|recommend|suggest|plan', flags: 'i' },
            { name: 'Does not oversell', lacks: 'amazing|guarantee|everybody|perfect', flags: 'i' },
          ],
          hints: [
            'Say what was done and give the average gain with the numbers: about 195 to 212 lb.',
            'Admit that five athletes is a small group, then suggest a next step, such as retesting everyone the same way.',
          ],
          solution: 'Coach, here is the squat retest from our block. The five athletes we tested gained 17 lb on average, from about 195 to 212 lb, and the gains ranged from 10 to 20 lb. Five athletes is a small group, so I would call this encouraging, not proven. Next block I suggest we retest everyone the same way and add the new players. Thanks, Sam',
          review: 'A short report that states the average and the range with real numbers, admits the small sample and gives one clear next step.',
          after: 'Numbers, honesty and a next step. A coach can act on that.',
        },
      },
      {
        note: {
          prompt: 'Sketch your own log sheet: the columns you would use for one lift over four weeks.',
          example: 'Date · lift · weight · sets × reps · reps in reserve · estimated max · sleep (1–5) · note.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Keep a copy of the sheet from before the block, too. Saving a dated version each time is how you can show change over a year.' },
      { say: 'Next time: the last lesson of the job unit. Safety, ethics and the limits of what a coach may do.' },
    ],
    recap: [
      'One row per athlete and one column per fact. Use formulas, such as =C2-B2 and =AVERAGE(D2:D6), instead of typing results by hand.',
      'Percent gain is (after − before) ÷ before. It compares athletes who started at different levels.',
      'Audit a sheet before you send it. A number that makes you blink is usually a unit or typing slip.',
      'Report what we did, what we found, how sure we are and what comes next. Share team numbers with the coach and one athlete’s with that athlete.',
    ],
    words: [
      { term: 'spreadsheet', means: 'a grid of cells that holds data and does arithmetic with formulas' },
      { term: 'formula', means: 'a cell instruction that begins with =, such as =C2-B2' },
      { term: 'average', means: 'the sum of the numbers divided by how many there are' },
      { term: 'outlier', means: 'a number far from the rest, often a mistake' },
      { term: 'sample size', means: 'how many athletes or results a conclusion rests on' },
    ],
    homework: {
      deed: 'Build a log sheet with formulas and send a three-line report to a friend',
      how: '1. Open Google Sheets (free) or Excel and make columns for date, lift, weight, reps, estimated max and a note.\n2. Enter at least six results from your own workouts, or practice numbers.\n3. Use a formula for the estimated max and one for the average.\n4. Write a three-line report on what changed and how sure you are, and send it to a friend or save it.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sc301-12',
    title: 'Safety, ethics and the limits of a coach',
    minutes: 14,
    goals: [
      'Run a safety check of a weight room before athletes arrive',
      'Say what a coach does and does not do on health, diet and supplements',
      'Write the key parts of an emergency action plan',
    ],
    steps: [
      {
        say: 'The last lesson on the job is the one that matters most. A coach is trusted with other people’s bodies, and safety is the first duty.',
        board: {
          title: 'SC 301 · Lesson 12: Safety and limits',
          lines: [
            'The case: a school weight room, thirty athletes, one coach',
            'Three duties: check the room · know your limits · have a plan',
            'The rule: when in doubt, refer',
          ],
        },
      },
      { say: 'Start with the room. Walk it before the athletes arrive, every day. It takes five minutes and prevents the accidents that end careers.' },
      {
        say: 'Here is a short walk-through checklist. Real facilities have their own, and a good coach follows it and adds to it.',
        board: {
          title: 'The five-minute room check',
          lines: [
            'Racks: safety bars set, pins in, nothing loose or bent',
            'Bars and plates: racked, collars at hand, loaded evenly',
            'Floor: clear of bags, bands and stray plates',
            'Equipment: no cracked benches, frayed cables or broken clips',
          ],
        },
      },
      { say: 'Report broken equipment in writing and tag it out of use. Never let a team use a bench you would not sit on yourself.' },
      {
        check: {
          ask: 'You find a bench with a cracked weld before practice. What do you do?',
          replies: ['Use it carefully, only for light sets', 'Tag it out of use, tell the person in charge and note it in writing', 'Leave it and hope no one notices'],
          right: 1,
          why: 'A cracked weld can fail under any load. Take it out of use, report it, and write it down so the problem cannot be forgotten or denied later.',
        },
      },
      {
        lab: {
          title: 'Walking the weight room',
          at: 1,
          intro: 'Come to the platforms. Mele has set up a room with a few problems in it, and you are the coach doing the walk-through.',
          steps: [
            {
              do: 'Check the rack',
              see: 'The safety bars in one power rack are set at the top, above the lifter’s hips at the bottom of a squat. A second rack has its pins dangling.',
            },
            {
              do: 'Fix the squat rack',
              ask: 'Where should the safety bars sit for squats?',
              replies: ['At the top, out of the way', 'Just below the lowest point of the squat, so the bar lands on them', 'On the floor'],
              right: 1,
              why: 'Set just below the bar’s lowest point, the bars catch a failed rep without the lifter being trapped under it. At the top they catch nothing.',
            },
            {
              do: 'Look at the bar',
              see: 'A loaded bar has a 45 lb plate on the left and a 35 on the right, with no collars. Mele points out that it might slide off mid-lift.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right fix?',
              replies: ['Leave it. The lifter will notice', 'Load both sides evenly and fit collars before anyone lifts', 'Add another plate to the heavy side'],
              right: 1,
              why: 'An uneven bar tips and an uncollared plate slides. Even loads and collars take ten seconds and prevent a bad accident.',
            },
          ],
          record: 'In your own words: what are the first three things you check in a weight room?',
          after: 'Five minutes with a checklist beats a lifetime of regrets.',
        },
      },
      { say: 'Next, your limits. A strength coach trains healthy people for performance. You do not diagnose, treat, or prescribe. That is the scope of practice.' },
      {
        say: 'Here is how it applies. A good coach refers freely. It is a mark of professionalism and never an admission of failure.',
        board: {
          title: 'Scope of practice, in plain terms',
          lines: [
            'Pain, numbness, swelling, head injury: trainer or doctor',
            'Eating disorders or medical diets: a doctor or a dietitian',
            'Mood, stress and mental health: a counselor or a doctor',
            'You coach training. You do not diagnose or treat',
          ],
        },
      },
      { say: 'Supplements need care. In the U.S., the FDA does not approve them before sale, and some contain what the label does not say.' },
      { say: 'Do not sell or push supplements to athletes, least of all minors. Send the question to a doctor or sports dietitian.' },
      {
        check: {
          ask: 'A parent asks you to recommend a supplement for her 15-year-old. What is the best answer?',
          replies: ['Recommend the one you like', 'Send it to her doctor or a sports dietitian, and offer training help', 'Sell her the one in your locker'],
          right: 1,
          why: 'Supplements for a minor are a medical and nutritional question, and the product may not be what it says. Referring is correct and professional.',
        },
      },
      { say: 'Young athletes can lift safely when well coached. Major medical groups support supervised youth strength training, technique first.' },
      {
        say: 'Last, the plan for the worst day. An emergency action plan is written before it is needed, and every coach and athlete knows it.',
        board: {
          title: 'An emergency action plan, one page',
          lines: [
            'Who calls 911, and who meets the ambulance',
            'The room’s address and the phone you will use',
            'Where the AED and first-aid kit are',
            'Who stays with the athlete, and who tells the family',
          ],
        },
      },
      { say: 'Take a first-aid, CPR and AED course. The Red Cross and the American Heart Association teach them, and many coaching jobs require them.' },
      {
        note: {
          prompt: 'Write the first four lines of an emergency action plan for a place you train: who calls, the address, the phone and where the AED is.',
          example: 'Coach calls 911. The address is on the wall by the door. The office phone is on the desk. The AED is in the hall.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'That is the job unit. Next, your project: four sittings, one real training block, and something you can show.' },
    ],
    recap: [
      'Walk the weight room daily: safety bars below the bar’s lowest point, collars on, even loads, a clear floor, broken gear tagged out.',
      'A coach trains healthy people. Pain, injury, medical diets and mental health go to a doctor, athletic trainer, dietitian or counselor.',
      'Do not recommend supplements to athletes, especially minors. Send the question to a doctor or sports dietitian.',
      'Write an emergency action plan before it is needed, and take a first-aid, CPR and AED course.',
    ],
    words: [
      { term: 'scope of practice', means: 'the work a professional is trained and allowed to do' },
      { term: 'emergency action plan', means: 'a written plan for who does what when someone is badly hurt' },
      { term: 'AED', means: 'a device that can shock a heart back to a normal rhythm in some emergencies' },
      { term: 'safety bars', means: 'adjustable bars on a rack that catch a failed lift' },
      { term: 'referral', means: 'sending a client to a professional who can help' },
    ],
    homework: {
      deed: 'Write a one-page emergency action plan for a place you train',
      how: '1. Pick a place you really train: a gym, a park, a garage or a school field.\n2. Find out where the nearest phone, first-aid kit and AED are, and the address someone would give 911.\n3. Write who calls, who meets the ambulance and who stays with the person.\n4. Show the page to a friend and ask whether they could follow it in a panic.',
      link: 'https://www.redcross.org/take-a-class',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sc301-13',
    title: 'Your project: plan a four-week block',
    minutes: 14,
    goals: [
      'Pick a project goal that is specific, measured and dated',
      'Choose safe baseline tests and a schedule you can keep',
      'Write a one-page project plan with its risks named',
    ],
    steps: [
      {
        say: 'Four lessons, one project, yours to keep. You will plan, run, check and show a real four-week training block, and the homework is the project.',
        board: {
          title: 'SC 301 · Lesson 13: The project',
          lines: [
            'Project: a four-week training block, for you',
            'Lesson 13: plan it · 14: write it and start',
            'Lesson 15: check and improve · 16: finish and show',
          ],
        },
      },
      { say: 'Think of it as a small job with one client: you. You will write the plan, deliver it, track it, and report on it honestly at the end.' },
      { say: 'Why for you? Because the best way to learn programming is to be the athlete. You will feel what your own plan does, and what it gets wrong.' },
      { say: 'A friend may join if he wants to. Each person does his own screening and gets his own doctor’s okay. You share the plan, and never medical advice.' },
      {
        say: 'Everything here is something you already know. The needs analysis, the dials, the wave, the log and the checks. This is where you use them together.',
        board: {
          title: 'The plan page: what goes on it',
          lines: [
            'Goal: one number, one test, one date',
            'Needs analysis: sport or life, history, injuries, schedule',
            'Screening: your PAR-Q+ answers, and a doctor’s okay if needed',
            'Tests: how you will measure at the start and the end',
          ],
        },
      },
      {
        say: 'Start with the goal. A goal needs a number, a test and a date. “Get stronger” is a wish. A goal is something you can fail at.',
        board: {
          title: 'A goal has three parts',
          lines: [
            'A number: how much, from what',
            'A test: the same way at the start and the end',
            'A date: when you will check',
          ],
        },
      },
      {
        say: 'Here are three goals. Notice which ones you could check on a calendar in four weeks, with a test you could repeat exactly.',
        board: {
          title: 'Weak goals and strong goals',
          lines: [
            'Weak: “Get fit”',
            'Weak: “Squat a lot more”',
            'Strong: “15 push-ups in a row, from 12, by week 4”',
            'Strong: “A 5-rep goblet squat at 45 lb, from 35 lb”',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is strongest for a four-week project?',
          replies: ['Get in the best shape of my life', 'Hold a plank for 90 seconds, up from 60, tested the same way at the end', 'Work out a lot more'],
          right: 1,
          why: 'It has a number, a test you can repeat and a date. The others cannot be checked, so you could never tell whether you succeeded.',
        },
      },
      { say: 'Now the baseline. Pick tests that are safe and repeatable. Push-ups, a plank hold, and a set of five clean reps with a light weight all work.' },
      { say: 'Do not max out. A true one-rep max is a risk for someone new, and it is not needed. Stop every test with two reps still left in you.' },
      {
        check: {
          ask: 'You are new to lifting and want a baseline for your squat. Which test is the safest?',
          replies: ['A one-rep max on a barbell, alone', 'A slow set of 5 goblet squats with a light weight, stopping with two reps left', 'As many reps as possible until you cannot stand'],
          right: 1,
          why: 'A light, slow set with reps in reserve is repeatable and low risk. A solo max or a set to collapse is how beginners get hurt.',
        },
      },
      {
        lab: {
          title: 'Choosing a goal for Sam',
          at: 0,
          intro: 'Come to the demonstration table. Sam is a student with two 20-pound dumbbells, a band and a goal. Let’s plan his project.',
          steps: [
            {
              do: 'Read his notes',
              see: 'Sam plays pickup basketball. He has no barbell, no gym membership and about 45 minutes on Monday, Wednesday and Friday. His knees ache after long runs. He wants to jump higher and feel stronger.',
            },
            {
              do: 'Choose a test',
              ask: 'Which test could Sam repeat exactly at the end of four weeks?',
              replies: ['A one-rep max back squat', 'The most push-ups in a row with the chest touching a folded towel', 'How strong he feels'],
              right: 1,
              why: 'Push-ups with a fixed depth can be repeated exactly, cost nothing and carry little risk. Feelings cannot be measured, and a max squat needs equipment and risk Sam does not have.',
            },
            {
              do: 'Note the knees',
              ask: 'What belongs in his plan because of the achy knees?',
              replies: ['Nothing; the knees will get used to it', 'Pain-free single-leg work, and a doctor or trainer if the ache gets worse', 'More running'],
              right: 1,
              why: 'Record it, keep every movement pain-free, and refer if it worsens. You never push through a joint that hurts.',
            },
            {
              do: 'Write his goal',
              see: 'Sam’s goal reads: “Go from 12 push-ups in a row to 15 in four weeks, tested the same way, and hold a 5-rep goblet squat with the 20-pound dumbbell, slow and clean.”',
            },
          ],
          record: 'In your own words: what are your own goal, your test and your date?',
          after: 'A number, a test and a date. Your plan is only as good as the goal that points it.',
        },
      },
      {
        solve: {
          title: 'Sam’s goal in numbers',
          prompt: 'Sam does 12 push-ups in a row today. His goal is 25% more by the end of the block. How many push-ups is that?',
          answer: 15,
          unit: 'push-ups',
          hints: [
            '25% of 12 is a quarter of 12.',
            '12 ÷ 4 = 3. Add it to 12.',
          ],
          solution: '25% of 12 = 3. 12 + 3 = 15 push-ups. A fair goal for four weeks, and it can be counted.',
          after: 'Always turn a percent goal into a count you can see.',
        },
      },
      {
        solve: {
          title: 'How much time the block asks',
          prompt: 'Sam plans 3 sessions a week for 4 weeks, each 45 minutes. How many hours of training is the project?',
          answer: 9,
          unit: 'hours',
          hints: [
            'First count the sessions: 3 × 4.',
            '12 sessions × 45 minutes = 540 minutes. Divide by 60.',
          ],
          solution: '3 × 4 = 12 sessions. 12 × 45 = 540 minutes. 540 ÷ 60 = 9 hours. If a week goes wrong, he can still hit 10 of the 12.',
          after: 'Nine hours in a month. Everyone can find that if the plan is clear.',
        },
      },
      { say: 'Name the risks on the page. Sore knees, a busy exam week, a cold. Then say in advance what you will do, so you are not deciding while tired.' },
      {
        code: {
          title: 'Write your goal',
          kind: 'write',
          prompt: 'In 2 or 3 sentences, write your project goal. Give a number, say how you will test it, and say how many weeks and days a week you will train.',
          starter: 'I want to get fitter.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Has a number', uses: '\\d', flags: '' },
            { name: 'Names a test or a measure', uses: 'test|measure|count|reps|push-up|plank|squat|hold', flags: 'i' },
            { name: 'Gives the weeks or the days', uses: 'week|days|Monday|times a week', flags: 'i' },
            { name: 'Is not just a wish', lacks: 'get fitter|best shape|get strong\\.', flags: 'i' },
          ],
          hints: [
            'Say what number you want to reach, and from what.',
            'Add how you will test it, the same way at the start and the end, and when you will train.',
          ],
          solution: 'My goal is to go from 12 push-ups in a row to 15 in four weeks. I will test it the same way at the start and the end, with my chest touching a folded towel each time. I will train on Monday, Wednesday and Friday for about 45 minutes.',
          review: 'A goal with a number, a repeatable test and a schedule, in plain sentences.',
          after: 'That is a goal you can fail at, and that is why it is a good one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a project goal need a number, a test and a date?',
          look: ['number', 'test', 'date', 'check'],
          model: 'A number and a test let me tell whether I reached it, and the same test at the end makes the comparison fair. A date makes me plan backward. Without all three it is a wish.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Keep the goal small enough to win. A modest goal met teaches you more than a huge one dropped in week two.' },
      { say: 'Next time you write the four weeks, with exact numbers, and you start. Bring your plan page, because the homework is the first step of the project.' },
    ],
    recap: [
      'The project is a four-week block for yourself. Lesson 13 plans it, 14 writes and starts it, 15 checks it, and 16 finishes and shows it.',
      'A strong goal has a number, a repeatable test and a date. Percent goals are turned into counts.',
      'Use safe baselines: push-ups, a plank, or a light five-rep set. Never max out, and stop with two reps left.',
      'Name the risks on the page and decide in advance what you will do about each.',
    ],
    words: [
      { term: 'baseline', means: 'the first measurement, before the training begins' },
      { term: 'repeatable test', means: 'a test done exactly the same way each time, so results compare fairly' },
      { term: 'project plan', means: 'a page with the goal, tests, schedule and risks' },
      { term: 'adherence', means: 'how much of the planned work you really did' },
    ],
    homework: {
      deed: 'Write your project plan page and do your baseline tests',
      how: '1. Write your goal: a number, a test, a date, and the days you will train.\n2. Do a PAR-Q+ for yourself. If any answer is yes, see your doctor before you start.\n3. Do your baseline test, stopping with two reps left. Write the result.\n4. List three risks and what you will do about each. Save the page.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sc301-14',
    title: 'Your project: write the block and begin',
    minutes: 14,
    goals: [
      'Turn a baseline into exact weights or reps for four weeks',
      'Set up a log you will really keep',
      'Run the first session with a ramp warm-up and log it',
    ],
    steps: [
      {
        say: 'You have a goal and a baseline. Today you write the four weeks with real numbers on them, and you train the first session. The block begins.',
        board: {
          title: 'SC 301 · Lesson 14: Write it, start it',
          lines: [
            'From the plan page: goal, test, baseline, schedule',
            'To the training sheet: every session, every set, a number',
            'And a log, ready before the first rep',
          ],
        },
      },
      { say: 'Two ways to set loads. With a barbell and a rough max, use percentages. With only dumbbells and body weight, use reps and effort.' },
      {
        say: 'First, percentages, as in lesson seven. Do a safe set and estimate the max, counting the reps you had in reserve.',
        board: {
          title: 'From a test set to a working weight',
          lines: [
            '135 lb for 8 reps, with 2 reps still in the tank',
            'Add the reserve: about 10 reps to failure',
            '1RM ≈ 135 × (1 + 10 ÷ 30) = 180 lb',
            'Week 1 at 70% of 180 = 126 lb, round to 125',
          ],
        },
      },
      {
        solve: {
          title: 'Estimate the max',
          prompt: 'A lifter does 135 lb for 8 reps and says he had 2 more in reserve. Count 10 reps and use `weight × (1 + reps ÷ 30)`. What is his estimated max?',
          answer: 180,
          unit: 'lb',
          hints: [
            '10 ÷ 30 is one third. Add 1.',
            '135 × 1.3333 = 180.',
          ],
          solution: '10 ÷ 30 = 0.3333, so the multiplier is 1.3333. 135 × 1.3333 = 180 lb. Round estimates to something you can use, and never treat them as exact.',
          after: 'An honest estimate, and a safe one.',
        },
      },
      {
        solve: {
          title: 'The week 1 weight',
          prompt: 'His estimated max is 180 lb. Week 1 calls for 70%. What weight is that, in pounds?',
          answer: 126,
          tolerance: 0.5,
          unit: 'lb',
          hints: [
            '70% is 0.70.',
            '180 × 0.70. Then round to the nearest 5 lb for the bar.',
          ],
          solution: '180 × 0.70 = 126 lb. With 5 lb steps he loads 125 lb. Easy on purpose: the first week is for learning the plan.',
          after: 'Start easier than you think you need to. Week 1 should end with energy left.',
        },
      },
      { say: 'Round to what you can load. If your dumbbells go up in 5 lb steps, a 22 lb answer is really 20 or 25. Pick one and write it.' },
      { say: 'Whichever way you choose, write the number before the day. Deciding the weight while you are warm and keen is how people go too heavy.' },
      { say: 'No barbell? Use double progression. Choose a rep range, say 8 to 12. Stay at one weight until every set hits 12, then add weight and drop back to 8.' },
      {
        say: 'Here is a four-week sheet for a dumbbell and body-weight plan. Notice that the last week drops back, just like a deload.',
        board: {
          title: 'A four-week sheet, no barbell',
          lines: [
            'Week 1: goblet squat 3×8 at 20 lb · push-up 3 sets, 2 left',
            'Week 2: goblet squat 3×10 · push-up one more rep a set',
            'Week 3: goblet squat 3×12 · push-up one more rep a set',
            'Week 4: easier: 2 sets of each, then the retest',
          ],
        },
      },
      {
        check: {
          ask: 'Using double progression with a rep range of 8 to 12, you hit 12 reps on every set. What next?',
          replies: ['Stay at the same weight and add reps forever', 'Add a little weight and drop back toward 8 reps', 'Stop and rest for a week'],
          right: 1,
          why: 'Reaching the top of the range on every set means the weight is ready to go up. Add a little and start again at the bottom of the range.',
        },
      },
      {
        lab: {
          title: 'Sam’s first session',
          at: 1,
          intro: 'Come to the platforms. Sam is about to do his first session of the block, and Mele will watch how a coach starts one.',
          steps: [
            {
              do: 'Warm up with a ramp',
              see: 'Sam does ten arm circles, ten bodyweight squats, then goblet squats with a 10 lb dumbbell for six reps, then 15 lb for four. The 20 lb weight comes next, and each step feels easy.',
            },
            {
              do: 'Do the first work set',
              see: 'Sam does 8 goblet squats at 20 lb with a slow count. The last rep is clean. He says he could have done about three more.',
            },
            {
              do: 'Judge the first week',
              ask: 'Is that a good start for week 1?',
              replies: ['No. It was too easy, so he should add weight right now', 'Yes. About two to three reps in reserve is right for the first week', 'No. He should go to failure'],
              right: 1,
              why: 'Week 1 should leave energy and build the habit. Two or three reps in reserve is the right effort, and progress comes from the weeks that follow.',
            },
            {
              do: 'Fill in the log',
              see: 'Sam writes: date, goblet squat, 20 lb, 3×8, reps in reserve 3, sleep 4 of 5, knees fine. A log takes one minute and saves the whole project.',
            },
          ],
          record: 'In your own words: what goes in your own log after every session?',
          after: 'A ramp, a clean set, an honest note. That is a session, and a record.',
        },
      },
      { say: 'The week 1 mistakes are always the same: too heavy because it feels easy, skipping the warm-up, and forgetting to log. Plan against all three.' },
      { say: 'A page you can find is a page you will use. Print the sheet or keep it open on your phone, and put the log right next to it.' },
      { say: 'Safety stays. Use the safety bars on a rack, or train with weights you could drop. Stop a set when form breaks. Never push through sharp pain.' },
      {
        check: {
          ask: 'It is week 1 and the weight feels easy, so you want to add 20 lb right now. What is the best choice?',
          replies: ['Add it. Easy means the plan is wrong', 'Follow the sheet. The first week is easy on purpose, and week 2 climbs', 'Do twice as many sets'],
          right: 1,
          why: 'An easy first week builds the habit and lets the body adapt. Jumping ahead on feel is how a block ends in sore joints by week 3.',
        },
      },
      {
        note: {
          prompt: 'Write your own week 1 session with exact numbers, and the three things you will log.',
          example: 'Goblet squat 3×8 at 20 lb, push-up 3×8, plank 2×30 s. Log: weight, reps in reserve, sleep.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      {
        say: 'One more habit: when the session is done, write the log before you leave the room. In an hour you will have forgotten the details.',
        board: {
          title: 'The log, before you leave',
          lines: [
            'Date · exercise · weight · sets × reps',
            'Reps in reserve on the last set',
            'Sleep, 1 to 5 · pain: none, mild or sharp',
            'One line: what you would change',
          ],
        },
      },
      { say: 'Next time: you will be a week or two in. We will read your own log and decide what to change.' },
    ],
    recap: [
      'With a barbell, test a safe set, count the reps in reserve and estimate the max. Set week 1 near 70% and round to the bar.',
      'Without one, use double progression: a rep range, add reps first, then weight, and drop back at the end of the block.',
      'Week 1 is easy on purpose. A ramp warm-up, two or three reps in reserve and an honest log are the whole session.',
      'The usual week 1 mistakes: too heavy, no warm-up and no log. Plan against all three.',
    ],
    words: [
      { term: 'double progression', means: 'adding reps within a range first, then adding weight' },
      { term: 'ramp warm-up', means: 'warming up with several steps of rising weight' },
      { term: 'training sheet', means: 'the written list of each session’s exercises, sets, reps and loads' },
      { term: 'rep range', means: 'a span such as 8 to 12 reps that you train within' },
    ],
    homework: {
      deed: 'Write all four weeks of your block and do session one',
      how: '1. Write your four-week sheet: every session, exercise, sets, reps and weight or effort, with a lighter week 4.\n2. Round weights to what you can really load.\n3. Make a log page or sheet with date, exercise, weight, reps, reps in reserve, sleep and a note.\n4. Do session 1 with a ramp warm-up, stopping with two or three reps left, and fill in the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sc301-15',
    title: 'Your project: review and improve it',
    minutes: 13,
    goals: [
      'Read your own log for adherence, effort and warning signs',
      'Ask for a review of your plan and use what comes back',
      'Change the second half of the block with a reason for each change',
    ],
    steps: [
      {
        say: 'You are a week or two into the block. Time to do what coaches do every week: stop, read the log, and decide what to change.',
        board: {
          title: 'SC 301 · Lesson 15: Check and improve',
          lines: [
            'Read the log: sessions done, effort, sleep, pain',
            'Compare it with the plan and the decision rules',
            'Change what the evidence says, nothing else',
          ],
        },
      },
      { say: 'Begin with adherence, the share of planned sessions you actually did. It is the most honest number in a program. A perfect plan you skip does nothing.' },
      {
        say: 'Adherence is simple arithmetic. Then ask what got in the way. The answer is usually about the schedule, not about willpower.',
        board: {
          title: 'Adherence',
          lines: [
            'Adherence = sessions done ÷ sessions planned × 100',
            '5 of 6 sessions is about 83%',
            'Below about 70%: fix the schedule before the exercises',
            'Missed Fridays? Move the day, not the goal',
          ],
        },
      },
      {
        solve: {
          title: 'Sam’s adherence',
          prompt: 'In two weeks Sam planned 6 sessions and did 5. What is his adherence, as a percent to one decimal place?',
          answer: 83.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Divide sessions done by sessions planned.',
            '5 ÷ 6 = 0.8333. Multiply by 100.',
          ],
          solution: '5 ÷ 6 = 0.8333, so the adherence is 83.3%. Good. The plan is working in his week, and the one missed session deserves one question: why?',
          after: 'Over 80% is a plan that fits a life. Under 70%, change the plan.',
        },
      },
      { say: 'Do not punish a missed session. Missing is data. The plan bends to fit the week, and the week does not have to bend to the plan.' },
      { say: 'Next, effort. Look at the reps in reserve you wrote. Always zero means too hard. Always four or five means the plan can climb faster.' },
      {
        check: {
          ask: 'After two weeks your log says 4 or 5 reps in reserve on every set, and you feel fine. What does that suggest?',
          replies: ['The weights are too heavy', 'The loads can go up a little, and the plan can climb faster', 'Training is a waste of time'],
          right: 1,
          why: 'Many reps in reserve means the sets are too easy to drive progress. A small, planned increase puts the stress back where it should be.',
        },
      },
      {
        lab: {
          title: 'Reviewing Sam’s two weeks',
          at: 0,
          intro: 'Back at the table. Sam brought his log, and we will read it the way a coach does, and then decide what changes.',
          steps: [
            {
              do: 'Read the log',
              see: 'Week 1: total work 6,000 lb, all 3 sets done, 3 reps in reserve. Week 2: planned 6,900 lb, but on Friday the last set got only 6 reps instead of 10. Note: “knees tight after Wednesday, midterms, slept 5 hours.”',
            },
            {
              do: 'Judge the step',
              ask: 'Sam’s week 2 plan was 15% more volume than week 1. What does that tell you?',
              replies: ['It was a sensible step', 'It was above the usual limit of about 10%', 'It was too small'],
              right: 1,
              why: '900 lb more on 6,000 is 15%, past the usual 10% guide. The missed reps and the tired knees fit a jump that was a little too big.',
            },
            {
              do: 'Decide the change',
              ask: 'What is the best change for week 3?',
              replies: ['Hold week 2’s load, aim for the missed reps, and add rest around exams', 'Add another 15%', 'Drop the project'],
              right: 0,
              why: 'Hold the load, hit the reps, and respect a hard week. If the target is met, the climb resumes. The knee note also means keeping every move pain-free.',
            },
            {
              do: 'Write the reason',
              see: 'Sam writes in the margin: “Week 3: same load as week 2, because week 2 was a 15% jump during exams. Knees: keep single-leg moves pain-free, and see a doctor if tightness continues.”',
            },
          ],
          record: 'In your own words: what is your plan’s biggest weakness so far, and the evidence for it?',
          after: 'Evidence, a change, a reason. Write it down and you are coaching yourself.',
        },
      },
      {
        solve: {
          title: 'Was the step too big?',
          prompt: 'Week 1 volume was 6,000 lb. Week 2 was planned at 6,900 lb. By what percent did the plan raise it?',
          answer: 15,
          unit: '%',
          hints: [
            'How many pounds more is week 2?',
            '900 more. 900 ÷ 6,000 = 0.15.',
          ],
          solution: '6,900 − 6,000 = 900 lb more. 900 ÷ 6,000 = 0.15, which is 15%. The usual guide is about 10% or less, so a bit too big.',
          after: 'Check the size of every step before you take it, not after.',
        },
      },
      {
        say: 'Now ask someone else. A fresh pair of eyes finds what you cannot see. Pick a friend, a teammate or a coach, and give them your page.',
        board: {
          title: 'Who can review your plan',
          lines: [
            'A friend who trains: is it clear and doable?',
            'A coach or teacher: is it sensible and safe?',
            'A doctor or athletic trainer: for pain, always',
            'Not a stranger online who has never met you',
          ],
        },
      },
      { say: 'Reviewers are kind when you ask them well. Say what you want to know, and say that you will not be hurt by an honest answer.' },
      {
        say: 'Ask three questions, and thank them for the answers. You do not have to take every suggestion, but you do have to listen.',
        board: {
          title: 'Three questions for a reviewer',
          lines: [
            'Is anything on this page unclear?',
            'Would you do this plan yourself? Where would you hesitate?',
            'Is there a risk I did not name?',
            'Then decide what to change, and write down why',
          ],
        },
      },
      { say: 'A reviewer can be a person, not a stranger online. And a doctor or a trainer is the right reviewer for pain. A friend’s guess is not.' },
      {
        check: {
          ask: 'A friend reviewing your plan says your left knee ache sounds like a torn ligament. What do you do?',
          replies: ['Believe him and stop training for a year', 'Thank him, and see a doctor or athletic trainer about the ache', 'Ignore the ache completely'],
          right: 1,
          why: 'A friend’s guess is not a diagnosis. The ache is real, so a professional should look at it. Keep your training pain-free until then.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why change a plan only on evidence from your log?',
          look: ['evidence', 'log', 'guess', 'reason'],
          model: 'Changing on a hunch makes me guess blindly. The log tells me what really happened, so every change has a reason I can check next time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'Review is a habit, not a rescue. Coaches read the log every week, and small changes early beat big repairs late.' },
      { say: 'Make only one or two changes at a time. If you change five things and the block improves, you will never know which one worked.' },
      { say: 'Next time is the finish. The deload, the retest, and how to show what you did so that it counts.' },
    ],
    recap: [
      'Adherence is sessions done ÷ sessions planned × 100. Under about 70%, fix the schedule before the exercises.',
      'Reps in reserve show effort: always zero is too hard, and always four or five means the plan can climb.',
      'Check the size of each step. Volume rising more than about 10% a week is a likely cause of missed reps and sore joints.',
      'Ask a real person to review the plan, change it only on evidence from your log, and write the reason beside each change.',
    ],
    words: [
      { term: 'adherence', means: 'the share of planned sessions you actually did' },
      { term: 'peer review', means: 'asking someone else to read your plan and say what they see' },
      { term: 'evidence', means: 'what the log shows really happened' },
      { term: 'revision', means: 'a change made to the plan, with a reason' },
    ],
    homework: {
      deed: 'Review your own log, get one person’s feedback and revise weeks 3 and 4',
      how: '1. Work out your adherence so far and your average reps in reserve from your log.\n2. Give your plan page to one person and ask the three questions from the board. Write down their answers.\n3. Change weeks 3 and 4 if the evidence says so, and write one line of reason for each change.\n4. Keep both versions, marked old and new.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sc301-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Retest fairly and work out what really changed',
      'Put the project on one page, a résumé line and an interview answer',
      'Name honest next steps toward a coaching career',
    ],
    steps: [
      {
        say: 'This is the finish. You will retest, tell the truth about what happened, and turn the project into something you can show to a coach or an employer.',
        board: {
          title: 'SC 301 · Lesson 16: Finish and show',
          lines: [
            'Retest the same way as the baseline',
            'Work out the change, and say how sure you are',
            'Put it on one page, a résumé line and a short story',
          ],
        },
      },
      { say: 'Do the retest rested. Take an easy day or two before it, sleep well and eat a normal meal. A tired retest only hides what you gained.' },
      { say: 'After the lighter week, retest. Same test, same time of day if you can, same warm-up, same form. If anything differs, say so on the page.' },
      { say: 'Then compare. A number alone is not enough. Work out the change, as a count and as a percent, and say whether it reached your goal.' },
      {
        solve: {
          title: 'How much did it change?',
          prompt: 'The baseline estimate was 180 lb, and the retest estimate is 192 lb. What was the percent gain, to one decimal place?',
          answer: 6.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The gain in pounds is 192 − 180.',
            '12 ÷ 180 = 0.0667. Multiply by 100.',
          ],
          solution: '192 − 180 = 12 lb. 12 ÷ 180 = 0.0667, which is 6.7%. A fair gain for four weeks of steady work from a careful start.',
          after: 'Report the pounds and the percent. Together they tell the story.',
        },
      },
      {
        say: 'Be honest if you missed. A goal missed with a good log teaches more than a goal met by luck. Say what you think happened and what you would change.',
        board: {
          title: 'Reading the result',
          lines: [
            'Goal met: say what you think worked',
            'Goal missed by a little: say what got in the way',
            'No change or worse: check sleep, load jumps and missed sessions',
            'One block is a small sample. Say so',
          ],
        },
      },
      {
        check: {
          ask: 'You missed your goal by two push-ups, and your log shows you skipped four of twelve sessions. What do you write?',
          replies: ['The program does not work', 'I did 8 of 12 sessions, so the schedule probably cost me. Next block I will move Fridays', 'Nothing, to avoid admitting it'],
          right: 1,
          why: 'The log gives you an honest cause and a fix. That is exactly what employers and coaches want to see. Hiding a miss, or blaming the program without evidence, teaches nothing.',
        },
      },
      {
        lab: {
          title: 'Assembling the one-page report',
          at: 0,
          intro: 'Back at the wall chart. Sam’s block is done. Let’s put his project on one page and check each part for honesty.',
          steps: [
            {
              do: 'Lay out the page',
              see: 'Sam’s page has five parts: the goal, the baseline and retest numbers, a small chart from his log, what changed in the plan and why, and one paragraph on what he learned.',
            },
            {
              do: 'Check the claim',
              ask: 'Sam went from 12 to 14 push-ups. Which sentence is honest?',
              replies: ['“I proved the program works for everyone.”', '“I gained 2 push-ups in four weeks, about 17%, short of my goal of 15.”', '“I am now an expert strength coach.”'],
              right: 1,
              why: '2 ÷ 12 is about 17%. The honest sentence states the result and the goal, and claims nothing beyond one person and one block.',
            },
            {
              do: 'Choose what to include',
              ask: 'Which of these belongs on the page?',
              replies: ['His doctor’s note and medical history', 'His goal, numbers, log chart and what he changed and why', 'Photos of his friends without asking'],
              right: 1,
              why: 'Show your work: goal, results and decisions. Keep medical details and other people’s images private unless they agree.',
            },
          ],
          record: 'In your own words: what is the most honest sentence on your own page?',
          after: 'A page like that tells an employer you can plan, measure and be straight about results.',
        },
      },
      { say: 'Now the résumé. A line has a verb, a thing, and a number. Keep it truthful. This was a personal project, and the line should say so.' },
      {
        say: 'Here is the shape. It reads quickly, and an interviewer can ask about every word of it.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Designed and ran a 4-week strength block (personal project)',
            'Raised push-ups from 12 to 14; logged 11 of 12 sessions',
            'Used a needs analysis, a wave plan and a spreadsheet log',
          ],
        },
      },
      {
        say: 'In an interview, tell it as a short story: the situation, the task, what you did and the result. Thirty seconds. Then stop and let them ask.',
        board: {
          title: 'The interview answer, four parts',
          lines: [
            'Situation: I wanted to test a plan on myself',
            'Task: raise push-ups by 25% in four weeks',
            'Action: I planned a wave, logged it and revised week 3',
            'Result: 2 more push-ups, and what I would change',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is truthful and strong?',
          replies: ['Expert strength coach with proven results for all clients', 'Designed and ran a 4-week strength block (personal project); raised push-ups from 12 to 14', 'Certified personal trainer, 4-week program'],
          right: 1,
          why: 'It has a verb, a number and says it was a personal project. The other lines claim expertise, clients or a certification that you do not have.',
        },
      },
      {
        code: {
          title: 'Your project in an interview',
          kind: 'write',
          prompt: 'In 3 to 5 sentences, write what you would say in an interview about your project. Give the goal, what you did, the result with a number, and one thing you would change.',
          starter: 'I made a workout plan and it was awesome.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Has a number', uses: '\\d', flags: '' },
            { name: 'Names the goal', uses: 'goal|wanted|aimed|target', flags: 'i' },
            { name: 'Says what he did', uses: 'plan|block|log|tracked|program', flags: 'i' },
            { name: 'Names a change or lesson', uses: 'change|next time|learned|would', flags: 'i' },
            { name: 'Does not oversell', lacks: 'awesome|amazing|expert|perfect|proved', flags: 'i' },
          ],
          hints: [
            'Start with the goal and the number you chose.',
            'Say what you did, the result with a number, and one thing you would change next time.',
          ],
          solution: 'I wanted to test what I had learned, so my goal was to raise my push-ups from 12 to 15 in four weeks. I planned a four-week block with a lighter last week and kept a spreadsheet log of every session. I did 11 of 12 sessions and reached 14 push-ups, a gain of about 17%. Next time I would add a second test, because one number is a thin picture.',
          review: 'A short, honest story with the goal, the action, a number and one improvement, and no hype.',
          after: 'That is a story an interviewer can believe, because it admits a miss.',
        },
      },
      { say: 'What next? Keep the log going, because a second block beats a first. Then volunteer with a youth team under a certified coach, or shadow one.' },
      { say: 'Keep your page and your log. In a year you can show two blocks, and a coach will see a person who finishes things.' },
      { say: 'Certifications exist. In the U.S. the NSCA’s CSCS is the main one for strength coaches, and it asks for a degree. Check the NSCA’s current rules.' },
      {
        note: {
          prompt: 'Write your own résumé line for the project, and one next step you will take in the next month.',
          example: 'Designed and ran a 4-week strength block; raised push-ups 12 to 14. Next: ask the school’s coach if I can watch a session.',
        },
      },
      { pause: 'Any questions so far? Ask me anything. Hold V to talk, or type it.' },
      { say: 'That is the class. Needs, dials, a year, a team, a job, and a project of your own. Next, SC 302 takes the plan out to the track for speed and power.' },
    ],
    recap: [
      'Retest exactly as you tested at the start, then work out the change in pounds or reps and in percent, and say how sure you are.',
      'Put the project on one page: goal, numbers, a log chart, what changed and why, and what you learned. Keep medical details private.',
      'A résumé line has a verb, a thing and a number, and says it was a personal project. An interview story is situation, task, action, result.',
      'Next steps: keep logging, volunteer or shadow under a certified coach, and look at certifications such as the NSCA’s CSCS.',
    ],
    words: [
      { term: 'retest', means: 'repeating the baseline test the same way to see what changed' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'CSCS', means: 'the Certified Strength and Conditioning Specialist credential from the NSCA' },
      { term: 'shadowing', means: 'watching a professional at work to learn the job' },
    ],
    homework: {
      deed: 'Retest, write your one-page report and your résumé line',
      how: '1. After your lighter week, repeat your baseline test the same way. Write the result.\n2. Work out the change in numbers and percent, and whether you reached your goal.\n3. Make a one-page report: goal, numbers, log chart, what you changed and why, what you learned.\n4. Write one résumé line and a 30-second interview answer, and read them aloud to a friend.',
      link: 'https://www.nsca.com',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Which pair best describes the two halves of a needs analysis?',
    replies: ['The sport’s demands and the athlete’s own profile', 'The warm-up and the cool-down', 'Strength and flexibility', 'The coach’s plan and the athlete’s opinion'],
    right: 0,
    why: 'A needs analysis studies what the sport asks of a body (movements, energy systems, injuries) and what this athlete brings (training age, history, schedule).',
  },
  {
    ask: 'A sport has 6-second efforts, each followed by a minute of rest. Which energy system carries each effort?',
    replies: ['Aerobic', 'Glycolytic only', 'Phosphagen', 'None; the muscle uses no energy'],
    right: 2,
    why: 'Efforts of a few seconds run on stored phosphocreatine and ATP. The aerobic system helps recovery during the rest.',
  },
  {
    ask: 'Maya is 24 and has never lifted with a plan. What is her training age for strength work?',
    replies: ['24 years', 'About 10 years, since high school sports', 'It cannot be known', 'It is zero or close: she is a beginner'],
    right: 3,
    why: 'Training age counts consistent training of the kind being planned. She is new to lifting, so she begins with patterns and light loads.',
  },
  {
    ask: 'A lifter does 200 lb for 6 reps. By the Epley formula, about what is her one-rep max?',
    replies: ['210 lb', '220 lb', '240 lb', '260 lb'],
    right: 2,
    why: '200 × (1 + 6 ÷ 30) = 200 × 1.2 = 240 lb. It is an estimate, and the formula gets less reliable above about ten reps.',
  },
  {
    ask: 'Which set of dials best fits training for maximum strength?',
    replies: ['3 sets of 15 at 50%, rest 30 seconds', '5 sets of 3 at 90%, rest 3 minutes', '2 sets of 20 at 40%, no rest', '1 set of 12 at 60%, rest 10 seconds'],
    right: 1,
    why: 'Strength is trained with heavy loads, low reps and long rests, so each set stays strong. The other sets are lighter and aimed at endurance.',
  },
  {
    ask: 'A weekly block of sessions is best called which of these?',
    replies: ['A macrocycle', 'A mesocycle', 'A taper', 'A microcycle'],
    right: 3,
    why: 'A microcycle is a short cycle, usually one week. A mesocycle is a block of several weeks, and a macrocycle is the whole plan.',
  },
  {
    ask: 'A player’s season runs weeks 35 to 47. What belongs in the weeks right before it?',
    replies: ['General prep with high volume', 'Power and speed work built on earlier strength', 'A complete break from training', 'A new, unfamiliar program'],
    right: 1,
    why: 'The block before competition is the most specific: power and speed on top of a base of strength. A new program right then is a bad idea.',
  },
  {
    ask: 'In season, a coach schedules two short, heavy lifting sessions a week. Why?',
    replies: ['To raise the weekly volume', 'To keep strength without adding much fatigue', 'Because the athletes stop practicing', 'To prepare for the offseason'],
    right: 1,
    why: 'Games and practices already take much of the athlete’s energy. A little heavy work holds strength, and the low volume protects freshness.',
  },
  {
    ask: '30 athletes share 5 racks, taking turns. Each does 4 sets, and each set slot takes 2 minutes. How long is the block?',
    replies: ['24 minutes', '36 minutes', '48 minutes', '60 minutes'],
    right: 2,
    why: '30 ÷ 5 = 6 athletes per rack. 6 × 4 sets = 24 sets, and 24 × 2 minutes = 48 minutes. That is why coaches add stations.',
  },
  {
    ask: 'A team of 28 has one coach and 40 minutes. A teammate’s sore shoulder worries you. What fits best?',
    replies: ['Use simple lifts, and send the sore shoulder to the athletic trainer', 'Let each player do their own program', 'Plan complex Olympic lifts to save time', 'Skip all lifting this week'],
    right: 0,
    why: 'With a crowd, keep lifts simple and well practiced. A sore joint is for a healthcare professional to check, not for a coach to diagnose.',
  },
  {
    ask: 'A lifter does 3 sets of 8 at 100 lb in a workout. What is the volume load for that lift?',
    replies: ['800 lb', '1,800 lb', '2,400 lb', '3,000 lb'],
    right: 2,
    why: '3 sets × 8 reps = 24 reps, and 24 × 100 lb = 2,400 lb. Volume load is sets times reps times weight.',
  },
  {
    ask: 'An athlete’s estimated max is 200 lb. Week 3 of a block calls for 85%. What weight is that?',
    replies: ['170 lb', '180 lb', '185 lb', '195 lb'],
    right: 0,
    why: '200 × 0.85 = 170 lb. Weight is the percent times the one-rep max, then rounded to a weight you can load.',
  },
  {
    ask: 'A session has 12 hard sets at 2.5 minutes each and a 10-minute warm-up. How long is it?',
    replies: ['22 minutes', '30 minutes', '35 minutes', '40 minutes'],
    right: 3,
    why: '12 × 2.5 = 30 minutes, plus 10 for the warm-up, makes 40 minutes. Add the warm-up to the sets.',
  },
  {
    ask: 'A lifter misses his target reps in two sessions in a row and slept badly all week. What is the best first move?',
    replies: ['Add weight to push through', 'Lower the load 5 to 10% and check sleep and stress', 'Stop lifting for a month', 'Ignore it, since one week does not matter'],
    right: 1,
    why: 'Two misses call for a smaller load, and poor sleep is part of the cause. Adding weight piles on more stress, and a month off is too much.',
  },
  {
    ask: 'A new client answers yes to a screening question about high blood pressure. What should you do?',
    replies: ['Tell him he must not train', 'Train him on lighter weights', 'Ask him to check with his doctor before starting', 'Tell him what condition he probably has'],
    right: 2,
    why: 'A yes calls for follow-up and often a doctor’s okay. A coach does not forbid, guess or diagnose, so asking his doctor is correct.',
  },
  {
    ask: 'An athlete says a sharp, new pain started in his knee during squats. What does a strength coach do?',
    replies: ['Stop squats and send him to an athletic trainer or doctor', 'Tell him which injury it is', 'Lower the weight and continue', 'Give him a brace'],
    right: 0,
    why: 'Sharp, new pain means stopping that movement and getting a professional to look at it. A coach does not diagnose or treat.',
  },
  {
    ask: 'A squat estimate went from 200 lb to 214 lb after a block. What was the percent gain?',
    replies: ['5%', '7%', '10%', '14%'],
    right: 1,
    why: '214 − 200 = 14 lb, and 14 ÷ 200 = 0.07, which is 7%. Percent gain is the change divided by the starting number.',
  },
  {
    ask: 'Which item belongs in an emergency action plan for a weight room?',
    replies: ['The week’s squat percentages', 'A list of favorite exercises', 'The coach’s phone number only', 'Who calls 911, the room’s address and where the AED is'],
    right: 3,
    why: 'The plan names who calls, where help is sent and where the equipment is, so that no one has to think in an emergency.',
  },
  {
    ask: 'You are planning a four-week training project for yourself. What should come first?',
    replies: ['A goal with a number, a test and a date, and a safety screening', 'The hardest exercises you know', 'A heavy one-rep max to start', 'A promise to train every day'],
    right: 0,
    why: 'The goal, the test and the screening shape every other choice. A max test is unnecessary risk, and hard exercises or daily training are not a plan.',
  },
  {
    ask: 'To compare your retest with your baseline fairly, what must you do?',
    replies: ['Use a lighter warm-up the second time', 'Change the test so it is more fun', 'Repeat the test exactly the same way, with the same form and conditions', 'Only test on a day you feel strong'],
    right: 2,
    why: 'A fair comparison changes only the training. If the test, warm-up or conditions change too, you cannot tell what caused the difference.',
  },
];
