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
];
