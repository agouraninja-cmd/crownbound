// SA 302 — Tracking Data & Decisions. Professor Gina Mirabelli, the Press Box, in
// the Clubhouse at Laurelcrest. Sixteen lessons in four units and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'sa302-1',
    title: 'Wearables and tracking: what is measured',
    minutes: 13,
    goals: [
      'Name what GPS, accelerometers, heart rate and camera tracking measure',
      'Turn raw position readings into speed and distance',
      'Spot bad readings and respect the athlete\'s privacy',
    ],
    steps: [
      {
        say: 'Welcome to the last class in the series. Today is the raw material: what the vests, straps and cameras actually record, and what they cannot.',
        board: {
          title: 'Wearables and Tracking',
          lines: [
            'Sensors record signals, not "effort"',
            'Signals become metrics: speed, distance, load',
            'Every sensor has noise and limits',
            'The athlete\'s data is the athlete\'s',
          ],
        },
      },
      { say: 'Three families of devices: wearables on the body, cameras that watch the whole field, and radio tags in equipment, like a football shoulder pad.' },
      {
        say: 'Here is what each one measures and how often. The rates are typical, and they vary by product, so check the spec sheet of the one you use.',
        board: {
          title: 'What each sensor gives',
          lines: [
            'GPS vest: position, speed. Often 10 readings/sec. Outdoors',
            'Accelerometer: how fast motion changes. Often 100/sec',
            'Heart rate: beats per minute. Chest strap or wrist',
            'Optical cameras: x, y of every player. Often 25 frames/sec',
            'Radio tags: position, often about 10/sec',
          ],
        },
      },
      { say: 'Notice that none of these measure effort or skill. They measure position, motion and a pulse. Everything else is built from those signals.' },
      {
        say: 'Speed is built from position. If a tracker reports where a player is now and where she was a moment ago, speed is distance divided by time.',
        board: {
          title: 'Speed from positions',
          lines: [
            'Moves 3 m east and 4 m north in 0.5 s',
            'Distance = √(3² + 4²) = √25 = 5 m',
            'Speed = 5 m ÷ 0.5 s = 10 m/s',
            'm/s × 3.6 = km/h:  10 m/s = 36 km/h',
          ],
        },
      },
      {
        check: {
          ask: 'A player moves 6 m east and 8 m north over 2 seconds. What is her average speed?',
          replies: ['7 m/s', '14 m/s', '5 m/s', '10 m/s'],
          right: 2,
          why: 'The straight-line distance is √(6² + 8²) = √100 = 10 m. 10 m over 2 s is 5 m/s. Adding 6 + 8 is a trap: the path is the diagonal.',
        },
      },
      { say: 'Common metrics: total distance, high-speed running, sprints and accelerations. Teams pick their own speed bands, often near 20 km/h for high speed.' },
      {
        say: 'Heart rate is usually a share of an athlete\'s maximum. Maximum is rarely measured, so people estimate it with 220 minus age.',
        board: {
          title: 'Heart rate zones',
          lines: [
            'Estimated max = 220 − age',
            'Age 20: 220 − 20 = 200 beats per minute',
            '85% of max = 0.85 × 200 = 170 beats per minute',
            'The formula can be off by 10 or more either way',
          ],
        },
      },
      { say: 'Sensors are imperfect. A GPS reading can drift under a roof, a strap can slip, a camera can swap two players who run past each other.' },
      { say: 'Two ideas to carry. Reliable means the same each time. Valid means it measures what you think. A scale 5 pounds light daily is reliable, not valid.' },
      {
        check: {
          ask: 'A tracking file says a lineman ran at 14 m/s (about 31 mph) for one tenth of a second. What should you do?',
          replies: ['Report it as his top speed', 'Treat it as a likely glitch and check or remove it', 'Ignore the file entirely', 'Average it with the team'],
          right: 1,
          why: 'No lineman runs that fast, and one tenth of a second spike surrounded by normal readings is the mark of a glitch. Check the raw data, and clean it rather than report it.',
        },
      },
      { say: 'Privacy matters. A body\'s data is personal: heart rate, sleep and movement can say a lot about a person. Ask first, and say who will see it and why.' },
      { say: 'In pro leagues, the labor agreement often sets what is collected and who may use it. In school, check the policy. Never share data without consent.' },
      { say: 'Let me show you how one bad reading spoils a number. Come to the demonstration table, where Hana has one second of vest data printed out.' },
      {
        lab: {
          title: 'One bad reading',
          at: 0,
          intro: 'Come to the demonstration table. Hana has one second of speed readings from a vest, ten readings at ten a second.',
          steps: [
            {
              do: 'Read the ten speeds',
              see: 'In m/s: 4.1, 4.3, 4.2, 14.9, 4.4, 4.6, 4.5, 4.8, 4.7, 4.9. A player jogging a little faster each tenth of a second, with one odd number.',
            },
            {
              do: 'Find the suspect',
              ask: 'Which reading looks wrong?',
              replies: ['4.1, the first', '14.9, the fourth', '4.9, the last'],
              right: 1,
              why: 'Every other reading is between 4.1 and 4.9, and a player does not triple her speed for a tenth of a second and drop back. The 14.9 is a glitch.',
            },
            {
              do: 'Add up the distance as recorded',
              see: 'Each reading covers a tenth of a second, so distance is speed × 0.1, summed. The readings add to 55.4, so 55.4 × 0.1 = 5.54 m in that second.',
            },
            {
              do: 'Replace the glitch with its neighbors\' average',
              see: 'The neighbors are 4.2 and 4.4, so the fix is 4.3. The readings now add to 44.8, so 4.48 m. One bad reading added more than a meter to a single second.',
            },
            {
              do: 'Think about a whole match',
              ask: 'Why does one glitch matter if there are millions of readings?',
              replies: ['It does not: errors average out', 'Distances are added up, so glitches add up too', 'Glitches are always zero'],
              right: 1,
              why: 'Totals are sums, so a spike inflates the total rather than averaging away. A few hundred glitches in a match can add real distance. Clean first, then total.',
            },
          ],
          record: 'In your own words: what would you check on a tracking file before you trust a total distance?',
          after: 'Clean the data before you compute with it. Garbage in, confident garbage out.',
        },
      },
      {
        solve: {
          title: 'Convert a speed',
          prompt: 'A sprinter reaches 7.5 meters per second. Multiply by 3.6 to convert to kilometers per hour. What is her speed in km/h?',
          answer: 27,
          tolerance: 0.1,
          unit: 'km/h',
          hints: [
            'To go from m/s to km/h, multiply by 3.6 (3,600 seconds an hour, 1,000 meters a kilometer).',
            '7.5 × 3.6 = 27.',
          ],
          solution: '7.5 m/s × 3.6 = 27 km/h. About 16.8 miles an hour.',
        },
      },
      {
        solve: {
          title: 'A heart rate zone',
          prompt: 'An athlete is 20 years old. Using estimated maximum = 220 − age, what heart rate, in beats per minute, is 85% of her estimated maximum?',
          answer: 170,
          tolerance: 0.5,
          unit: 'beats per minute',
          hints: [
            'Estimated maximum is 220 − 20 = 200.',
            '85% of 200 is 0.85 × 200.',
          ],
          solution: '220 − 20 = 200. 0.85 × 200 = 170 beats per minute. Remember the 220 − age formula can be off by 10 or more for a given person.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a sensor being reliable and being valid, with one example from sports tracking.',
          look: ['reliable', 'valid', 'consistent', 'measures', 'same', 'accurate'],
          model: 'Reliable means it gives the same result each time. Valid means it measures what you think it measures. A GPS vest that is always 2 percent off is reliable but not fully valid, so you can compare days with it but not trust the absolute distance.',
        },
      },
      { pause: 'Any questions? Next time we turn these signals into a score for tiredness and a flag for risk.' },
    ],
    recap: [
      'GPS, accelerometers, heart rate, cameras and tags measure position, motion and pulse. Metrics are built from those.',
      'Speed is straight-line distance over time; m/s times 3.6 is km/h.',
      'Sensors drift and glitch. Clean the data before totaling it, because spikes add up.',
      'Athletes\' body data is personal: ask first, and follow the league or school policy.',
    ],
    words: [
      { term: 'GPS vest', means: 'a wearable that logs position and speed about ten times a second, outdoors' },
      { term: 'accelerometer', means: 'a sensor that measures how fast motion is changing, many times a second' },
      { term: 'sampling rate', means: 'how many readings a sensor takes each second' },
      { term: 'high-speed running', means: 'distance covered above a speed band the team chooses, often near 20 km/h' },
      { term: 'reliable vs valid', means: 'reliable is consistent; valid measures what you think it does' },
      { term: 'glitch', means: 'an impossible or spiky reading that should be checked or removed' },
    ],
    homework: {
      deed: 'Turn a made-up set of tracking points into speed and distance',
      how: 'On paper or in a spreadsheet, invent five positions (x, y in meters) for a player, a half second apart. For each pair of points compute the distance with the Pythagorean formula and the speed in m/s, then convert to km/h. Add the distances for the total. Then change one point to an impossible jump and see what it does to the total.',
      link: 'https://www.khanacademy.org/math/geometry/hs-geo-trig/hs-geo-pyth-theorem/v/the-pythagorean-theorem-intro',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'sa302-2',
    title: 'Load, fatigue and injury risk models',
    minutes: 14,
    goals: [
      'Compute a training load and an acute-to-chronic ratio',
      'Read a fatigue signal against an athlete\'s own baseline',
      'Explain why an injury flag is a prompt to check in, not a verdict',
    ],
    steps: [
      {
        say: 'Sports medicine has one idea that analytics can help with: the body adapts to load, up to a point. Too fast a jump is where trouble tends to start.',
        board: {
          title: 'Load, Fatigue and Risk',
          lines: [
            'Load: how much work the body was asked for',
            'Fatigue: what the body says back',
            'Risk model: a flag to check in, not a verdict',
            'Not medical advice: the medical staff decides',
          ],
        },
      },
      { say: 'Load comes in two kinds. External load is what the athlete did: distance, sprints. Internal load is how the body felt it: heart rate, or effort.' },
      {
        say: 'A simple internal load needs no device. Thirty minutes after practice, ask the athlete to rate effort from 0 to 10. Multiply by minutes.',
        board: {
          title: 'Session RPE load',
          lines: [
            'Load = effort rating (0–10) × minutes',
            'Hard practice: 7 × 60 = 420 units',
            'Easy practice: 4 × 45 = 180 units',
            'Week load = add up the sessions',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete rates a 90-minute game 6 out of 10. What is the session load?',
          replies: ['96', '540', '15', '360'],
          right: 1,
          why: 'Load is rating times minutes: 6 × 90 = 540 units. It rewards both hard effort and long duration, which is the point.',
        },
      },
      { say: 'Now compare this week to what the body is used to. Acute load is this week\'s total. Chronic load is the average of the previous four weeks.' },
      {
        say: 'The acute-to-chronic ratio is the first divided by the second. A steady athlete sits near 1. A big jump pushes it up.',
        board: {
          title: 'Acute : chronic ratio',
          lines: [
            'Past four weeks: 2000, 1900, 2100, 2000',
            'Chronic = (2000 + 1900 + 2100 + 2000) ÷ 4 = 2000',
            'This week (acute) = 2800',
            'Ratio = 2800 ÷ 2000 = 1.4',
          ],
        },
      },
      { say: 'Studies have linked sudden spikes with more injuries, and some popular guides call a ratio from 0.8 to 1.3 a safe zone. But the method is debated.' },
      { say: 'The ratio is a rough flag, since a jump can be good if built up in time. Treat it as a reason to look closer. It is not a rule to cut a practice.' },
      {
        check: {
          ask: 'An athlete\'s ratio reaches 1.6 this week. What is the best response?',
          replies: ['Bench her for two weeks', 'Ignore it, ratios are meaningless', 'Treat it as a flag: ask how she feels and look at other signs', 'Double next week\'s load to catch up'],
          right: 2,
          why: 'A high ratio says the load jumped, not that she is hurt. The next step is a conversation and other data. It is a prompt to check, never a verdict.',
        },
      },
      {
        say: 'Fatigue shows up in the body: resting heart rate, sleep, soreness, even jump height. Each is noisy, so compare to the athlete\'s own baseline.',
        board: {
          title: 'Against her own baseline',
          lines: [
            'Resting heart rate baseline: 52 ± 3 (mean ± SD)',
            'Today: 59',
            'z = (59 − 52) ÷ 3 = 2.3',
            'A common flag: more than 2 SDs from her own normal',
          ],
        },
      },
      { say: 'Why her own baseline? People differ. A resting heart rate of 59 is ordinary for one athlete and a warning for another who sits at 48.' },
      { say: 'One signal alone proves little. Two or three pointing the same way, like a load spike, a high resting pulse and short sleep, make a stronger case.' },
      {
        say: 'Now an injury risk model: it turns those signals into a chance of injury soon. But injuries are uncommon, and that changes the math.',
        board: {
          title: 'The base-rate problem',
          lines: [
            '1,000 athletes, 5% get hurt = 50 injured',
            'Model catches 80% of them: 40 caught',
            'False alarms on 20% of the 950 healthy: 190',
            'Flagged = 230. Truly hurt = 40 = 17%',
          ],
        },
      },
      {
        check: {
          ask: 'In that example, about what share of the flagged athletes will not be injured?',
          replies: ['About 20%', 'About 50%', 'About 5%', 'About 83%'],
          right: 3,
          why: 'Of the 230 flagged, 190 are false alarms. 190 ÷ 230 is 83%. Even a good model flags many healthy athletes when the thing it predicts is rare.',
        },
      },
      { say: 'So a flag is a prompt to check in, not a verdict. Too many false alarms and coaches stop listening. Rest and treatment belong to the medical staff.' },
      {
        lab: {
          title: 'A week that jumped',
          at: 0,
          intro: 'Come to the demonstration table. Hana has five weeks of one athlete\'s loads and this morning\'s numbers.',
          steps: [
            {
              do: 'Read the weekly loads',
              see: 'Weeks one to four: 2000, 1900, 2100, 2000. Week five, the one just finished: 2800. The camp ended with a tournament weekend.',
            },
            {
              do: 'Work out the chronic load',
              ask: 'What is the average of weeks one to four?',
              replies: ['1900', '2000', '2200'],
              right: 1,
              why: '(2000 + 1900 + 2100 + 2000) ÷ 4 = 8000 ÷ 4 = 2000. That is the load her body is used to.',
            },
            {
              do: 'Divide this week by it',
              see: 'Acute 2800 over chronic 2000 gives 1.4. Above the 1.3 many guides use as the edge of a comfortable zone, below the 1.5 some use as a stronger warning.',
            },
            {
              do: 'Read this morning\'s data',
              see: 'Her resting heart rate is 59 against a baseline of 52 ± 3, which is a z-score of 2.3. She also logged 5.5 hours of sleep.',
            },
            {
              do: 'Decide what to say',
              ask: 'What should you tell the athletic trainer?',
              replies: ['Cancel her practice', 'Flag her for a check-in, since three signs point the same way', 'Nothing: one number is not enough'],
              right: 1,
              why: 'Load jumped, her pulse is high and she slept little. That is worth a conversation, not a ban. The trainer decides what to do, and you give them the evidence.',
            },
          ],
          record: 'In your own words: why is a flag a reason to talk, not a reason to act on its own?',
          after: 'The data got the trainer to ask the question sooner. The answer is still the trainer\'s.',
        },
      },
      {
        solve: {
          title: 'Session load',
          prompt: 'An athlete rates a 75-minute practice 5 out of 10. Using `load = rating × minutes`, what is the session load?',
          answer: 375,
          tolerance: 0.5,
          unit: 'units',
          hints: [
            'Multiply the rating by the minutes.',
            '5 × 75.',
          ],
          solution: '5 × 75 = 375 units.',
        },
      },
      {
        solve: {
          title: 'How many flags are real?',
          prompt: '2,000 athletes; 4% get hurt (80). A model catches 75% of the injured and falsely flags 10% of the healthy. What percent of all flagged athletes are really injured? Round to one decimal.',
          answer: 23.8,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Caught: 0.75 × 80 = 60. Healthy: 1,920. False alarms: 0.10 × 1,920 = 192.',
            'Flagged = 60 + 192 = 252. Then 60 ÷ 252.',
          ],
          solution: 'Caught = 60. False alarms = 192. Flagged = 252. 60 ÷ 252 = 0.238, or 23.8%. About three of every four flags are false alarms.',
          after: 'Even a decent model mostly raises false alarms for a rare event. Know that before you present a flag.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why should an injury risk flag lead to a conversation, not a decision?',
          example: 'Injuries are rare, so even a good model flags many healthy athletes. The flag says look closer. The trainer and the athlete decide what to do.',
        },
      },
      { pause: 'Any questions? The base-rate idea is the one that trips up even experienced analysts, so ask now.' },
    ],
    recap: [
      'Session load is effort rating times minutes; acute load is this week and chronic is the average of the previous four.',
      'The acute-to-chronic ratio flags sudden jumps, but the method is debated: it is a flag, not a rule.',
      'Compare a fatigue signal with the athlete\'s own baseline, and look for several signals together.',
      'Injuries are rare, so a risk model raises many false alarms. A flag starts a conversation, not a decision.',
    ],
    words: [
      { term: 'session RPE', means: 'a load score: the athlete\'s effort rating (0–10) times the minutes of the session' },
      { term: 'acute load', means: 'the training load of the most recent week' },
      { term: 'chronic load', means: 'the average weekly load over the previous several weeks, what the body is used to' },
      { term: 'acute:chronic ratio', means: 'acute load divided by chronic load; a rough flag for sudden jumps' },
      { term: 'baseline', means: 'an athlete\'s own normal value for a signal, such as resting heart rate' },
      { term: 'false alarm', means: 'a flag on an athlete who turns out not to be injured' },
    ],
    homework: {
      deed: 'Compute your own training load and ratio for five weeks',
      how: 'For one week of your own workouts, write the minutes and a 0–10 effort rating for each and compute load = rating × minutes. Do that for a total each week for four weeks, then compute your acute to chronic ratio for a fifth. If you have no data, make up a plausible five weeks. Write down what you would do if the ratio were 1.6.',
      link: 'https://en.wikipedia.org/wiki/Perceived_exertion',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'sa302-3',
    title: 'Scouting, draft and lineup decisions',
    minutes: 14,
    goals: [
      'Compare prospects fairly using rates, age and level',
      'Build a weighted scorecard and test it against changed weights',
      'Weigh uncertain options by expected value and risk',
    ],
    steps: [
      {
        say: 'A scouting decision has four parts: options, evidence, uncertainty and the choice. Analytics helps with the first three and informs the fourth.',
        board: {
          title: 'Scouting and Lineup Decisions',
          lines: [
            'Compare on equal footing: rates, age, level',
            'A scorecard with weights you can show',
            'Uncertainty: a range of outcomes, not a point',
            'Opportunity cost: against the next best option',
          ],
        },
      },
      { say: 'Start with fair comparison. Two prospects scored the same points, but one played more minutes, in a better league, and is two years younger.' },
      { say: 'So adjust: minutes with a rate, level by asking how strong the competition was, and age. A younger player with equal output has more room to grow.' },
      {
        say: 'A scorecard turns a messy judgment into something you can argue about. Each skill is scored, each gets a weight, and the weights add to 1.',
        board: {
          title: 'Weighted scorecard',
          lines: [
            'Weights: shooting 0.5, defense 0.3, athleticism 0.2',
            'Player A: 8, 6, 7  →  4.0 + 1.8 + 1.4 = 7.2',
            'Player B: 6, 9, 8  →  3.0 + 2.7 + 1.6 = 7.3',
            'B edges A, by one tenth',
          ],
        },
      },
      { say: 'A tenth of a point is a tie. The weights are my opinion of what matters, so what happens if someone else weights things differently?' },
      {
        check: {
          ask: 'The weights become shooting 0.6, defense 0.2, athleticism 0.2. Who comes out ahead, A (8, 6, 7) or B (6, 9, 8)?',
          replies: ['A, 7.4 to 7.0', 'B, 7.3 to 7.2', 'A tie, 7.2 each', 'B, 7.4 to 7.0'],
          right: 0,
          why: 'A: 0.6 × 8 + 0.2 × 6 + 0.2 × 7 = 4.8 + 1.2 + 1.4 = 7.4. B: 3.6 + 1.8 + 1.6 = 7.0. A small change in the weights flipped the answer.',
        },
      },
      {
        say: 'That test is called sensitivity. If the choice flips when weights move a little, call it a toss-up and decide on something else, like fit or health.',
        board: {
          title: 'Sensitivity check',
          lines: [
            'Weights 0.5 / 0.3 / 0.2:  B wins, 7.3 to 7.2',
            'Weights 0.6 / 0.2 / 0.2:  A wins, 7.4 to 7.0',
            'The winner flips, so this is a toss-up',
            'Say so, then decide on fit, health, need',
          ],
        },
      },
      {
        say: 'Prospects are not numbers; they are ranges. Some become stars, some stay role players, some do not make it. Weigh each outcome by its chance.',
        board: {
          title: 'Expected value of a prospect',
          lines: [
            'Prospect X: 30% bust (0 wins a year)',
            '             50% role player (2 wins)',
            '             20% star (6 wins)',
            'EV = 0.3 × 0 + 0.5 × 2 + 0.2 × 6 = 2.2 wins',
            'Prospect Y: a sure solid starter at 2.0',
          ],
        },
      },
      {
        check: {
          ask: 'X has an expected value of 2.2 wins but could bust. Y is a sure 2.0. Which should a team take?',
          replies: ['X, always, it has the higher expected value', 'Y, always, certainty beats everything', 'It depends on how much risk the team can carry; EV is one input', 'Neither can be compared'],
          right: 2,
          why: 'A team with many picks can chase the higher EV and survive busts. A team that needs a starter now may prefer the sure thing. The numbers inform a choice that also depends on goals.',
        },
      },
      { say: 'My numbers were made up, but real teams do this: estimate the chance of each outcome from past prospects like this one. The estimates are rough.' },
      { say: 'Lineups are the same story. On-off numbers compare a team with a player on the court and off it. They are noisy, since teammates and opponents change.' },
      { say: 'Small samples bite hard here. A lineup that has played 60 minutes together has told you little. Shrink, as in 201, and show minutes beside the number.' },
      {
        say: 'One more idea: opportunity cost. A choice is only good compared with what you could have had instead, called replacement level.',
        board: {
          title: 'Opportunity cost',
          lines: [
            'Value of a choice = what you get − what the next best gives',
            'Player gives 5 wins; the replacement gives 2',
            'Real value over replacement = +3 wins',
            'A star on a huge contract may cost more than he adds',
          ],
        },
      },
      { say: 'Let us practice a draft board. Come to the stats board. Hana has two prospects up, and raw stats will mislead us if we are not careful.' },
      {
        lab: {
          title: 'A draft board',
          at: 2,
          intro: 'Come to the stats board. Hana has two prospects up: raw points, minutes and ages, and a note on each one\'s league.',
          steps: [
            {
              do: 'Read the raw lines',
              see: 'Prospect 1: 18.0 points in 30 minutes, age 19. Prospect 2: 21.0 points in 36 minutes, age 22. The second scores more per game.',
            },
            {
              do: 'Convert to per 36 minutes',
              ask: 'What are their points per 36 minutes?',
              replies: ['P1 21.6, P2 21.0', 'P1 18.0, P2 21.0', 'P1 15.0, P2 21.0'],
              right: 0,
              why: 'Prospect 1: 18 ÷ 30 × 36 = 21.6. Prospect 2: 21 ÷ 36 × 36 = 21.0. Per minute, the 19-year-old scores a little faster.',
            },
            {
              do: 'Add age',
              see: 'Prospect 1 is three years younger and scoring at an equal or better rate. Scouts take that as a sign of more growth to come.',
            },
            {
              do: 'Read Hana\'s note about the league',
              ask: 'Prospect 1 played in a weaker league. What does that do to your confidence in him?',
              replies: ['Nothing, points are points', 'It lowers it: the same rate against weaker defenders is less impressive', 'It raises it'],
              right: 1,
              why: 'Easier competition inflates production. You discount his numbers, and the honest label is less certain, not worse.',
            },
            {
              do: 'Write the call',
              see: 'Hana pins a card: "Lean prospect 1. Moderate confidence: younger and better per minute, but a weaker league. Revisit after the next tournament."',
            },
          ],
          record: 'In your own words: three adjustments to make before comparing two prospects.',
          after: 'The card says what you lean toward, how sure you are and what would change your mind. That is a scouting report.',
        },
      },
      {
        solve: {
          title: 'Score a player',
          prompt: 'Weights: shooting 0.4, defense 0.4, athleticism 0.2. Player C scores 7, 8 and 5 on those. What is C\'s weighted score? Round to one decimal.',
          answer: 7,
          tolerance: 0.05,
          hints: [
            'Multiply each score by its weight: 0.4 × 7, 0.4 × 8 and 0.2 × 5.',
            '2.8 + 3.2 + 1.0.',
          ],
          solution: '0.4 × 7 = 2.8. 0.4 × 8 = 3.2. 0.2 × 5 = 1.0. The sum is 7.0.',
        },
      },
      {
        solve: {
          title: 'Expected value of a prospect',
          prompt: 'A prospect has a 25% chance of becoming an 8-win star, a 50% chance of a 3-win starter and a 25% chance of a bust (0 wins). What is the expected value in wins?',
          answer: 3.5,
          tolerance: 0.05,
          unit: 'wins',
          hints: [
            'Multiply each outcome by its chance: 0.25 × 8, 0.5 × 3, 0.25 × 0.',
            '2.0 + 1.5 + 0.',
          ],
          solution: '0.25 × 8 = 2.0. 0.5 × 3 = 1.5. 0.25 × 0 = 0. Sum: 3.5 wins. Whether to pick him still depends on how much risk the team can carry.',
        },
      },
      {
        explain: {
          ask: 'Explain why you should test a scorecard by changing its weights before you recommend a player.',
          look: ['weights', 'flip', 'sensitivity', 'judgment', 'toss-up', 'robust'],
          model: 'The weights are judgments, and a small change can flip the ranking. If the choice flips, it is a toss-up and I should say so and decide on other things. If it holds under different weights, I can recommend it with more confidence.',
        },
      },
      { pause: 'Any questions? Every draft room in the world argues about weights. Showing yours is what makes you useful in that argument.' },
    ],
    recap: [
      'Compare prospects with rates, level of competition and age, never raw totals alone.',
      'A weighted scorecard makes judgment visible; test it by changing the weights.',
      'Weigh uncertain options by expected value, and remember risk and goals also matter.',
      'On-off lineup numbers are noisy; show the minutes and be careful with small samples.',
    ],
    words: [
      { term: 'scorecard', means: 'a list of skills, each scored and weighted, that adds to one number per player' },
      { term: 'sensitivity', means: 'how much a conclusion changes when the weights or assumptions change' },
      { term: 'bust', means: 'a prospect who never reaches a useful level' },
      { term: 'opportunity cost', means: 'what you give up by choosing one option instead of the next best' },
      { term: 'replacement level', means: 'the value of the next best available player you could get instead' },
      { term: 'on-off split', means: 'a team\'s results with a player on the court compared with off it' },
    ],
    homework: {
      deed: 'Build and stress-test a scorecard for two players',
      how: 'Pick two real players you could compare (two point guards, two strikers, two quarterbacks). Choose three skills and weights that add to 1, score each player from 1 to 10 using stats you look up, and compute the totals. Then change the weights twice. Write two sentences on whether your choice held.',
      link: 'https://www.basketball-reference.com/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'sa302-4',
    title: 'Telling a coach what the numbers say',
    minutes: 13,
    goals: [
      'Put the recommendation first and support it with one number',
      'Say uncertainty and sample size in plain words',
      'Write and deliver a 30-second message to a coach',
    ],
    steps: [
      {
        say: 'You can build the best model in the league and it will not matter if the coach does not hear it. This lesson decides whether you are listened to.',
        board: {
          title: 'Telling a Coach',
          lines: [
            'The product is a decision, not a chart',
            'Answer first, then one number, then the caveat',
            'Plain words: no jargon',
            'Thirty seconds, then stop',
          ],
        },
      },
      { say: 'A coach is busy, watching film, managing people, and thinking about tonight. You get thirty seconds and one idea. Make that idea easy to act on.' },
      {
        say: 'Here is the order I use. It is the same one a good reporter uses: the bottom line first.',
        board: {
          title: 'The four parts',
          lines: [
            '1. Recommendation: what to do',
            '2. Why: one number, with a comparison',
            '3. How sure: the sample, in plain words',
            '4. Next step: what to try, what would change your mind',
          ],
        },
      },
      {
        say: 'One number, with a comparison. "We give up 1.3 a possession" means little. "1.3 when we switch, 1.0 when we do not" is a decision.',
        board: {
          title: 'A number needs a comparison',
          lines: [
            'Weak:   "We allow 1.3 points a possession"',
            'Better: "1.3 when we switch, 1.0 when we do not"',
            'The comparison: last year, the league, or the other way',
            'Now the coach can see what to change',
          ],
        },
      },
      {
        say: 'Cut the jargon. Say what it means in the coach\'s language. Here are swaps I make all the time.',
        board: {
          title: 'Say it plainly',
          lines: [
            'Not "p-value of 0.2"  →  "could easily be luck"',
            'Not "standard deviation"  →  "usually within"',
            'Not "regression"  →  "the pattern across teams"',
            'Not "n = 12"  →  "only 12 games"',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening is best for a coach?',
          replies: ['I recommend the second unit start: it is +6 per 100 possessions, the starters −2', 'The data show interesting patterns in lineup efficiency distributions', 'Our regression on lineup net rating has a standard error of 4', 'There are several things I would like to discuss about lineups'],
          right: 0,
          why: 'It leads with the action, gives one number with a comparison and uses no jargon. The others open with a topic, with jargon, or with nothing the coach can use.',
        },
      },
      { say: 'Say uncertainty plainly. "I am fairly sure." "A lean, not a lock." "Only 12 games, so a hint." Coaches respect honesty about what you do not know.' },
      { say: 'Respect what the coach knows. You see numbers. They see the player\'s week, the locker room, the film. Ask what they see first.' },
      {
        check: {
          ask: 'The coach says, "Film says he is playing great," but your numbers say he is slumping. What do you do?',
          replies: ['Insist the numbers are right', 'Drop it, the coach knows best', 'Ask what the film shows, and look at where the two might differ', 'Send a longer report'],
          right: 2,
          why: 'Numbers and film each miss things. Asking what he sees can reveal what the data cannot, or a flaw in your metric. Either way you learn, and you stay in the conversation.',
        },
      },
      { say: 'Say what would change your mind: "If he is still under 30 percent over five more games, move him." That makes your claim testable.' },
      { say: 'A chart helps only if it is one chart, one message, large, on a printed card at the bench. No dashboard. If it needs explaining, simplify.' },
      { say: 'Practice makes it short. Write it, read it aloud with a timer, then cut every word the coach does not need. First drafts run twice too long.' },
      { say: 'Thirty seconds is about 75 words at normal speaking pace: five or six short sentences. If you have more, you have more than one message. Pick one.' },
      { say: 'Let us practice with the real thing. Come to the broadcast desk. Leroy has a headset and a stopwatch, and he will be your coach for a few minutes.' },
      {
        lab: {
          title: 'Thirty seconds on the microphone',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has a stopwatch. He will be the coach and you have thirty seconds.',
          steps: [
            {
              do: 'Read your finding',
              see: 'One lineup has played 140 minutes and has been outscored by 7 points per 100 possessions. The team\'s other lineups are ahead by 2 points per 100.',
            },
            {
              do: 'Choose your opening line',
              ask: 'Which opening do you say to Leroy?',
              replies: ['That lineup has a net rating of −7 with a standard error of 4.1', 'I would cut that lineup\'s minutes: it is down 7 per 100, the rest up 2', 'There are interesting things in the lineup data'],
              right: 1,
              why: 'The second leads with what to do and gives a number with a comparison. The first is jargon, and the third leaves the coach nothing to act on.',
            },
            {
              do: 'Add the caveat',
              see: 'Leroy nods. "Okay, but how sure are you?" You say: "It is 140 minutes, so I call it a strong hint, not proof." He writes it on his card.',
            },
            {
              do: 'Give the next step',
              ask: 'What do you propose?',
              replies: ['Bench the lineup for good', 'Try a different group to open the second quarter for four games, then look again', 'Do nothing and wait for the season to end'],
              right: 1,
              why: 'A small, reversible test fits a hint. Benching it forever overreaches, and waiting wastes the information. A short trial gives a clearer answer soon.',
            },
            {
              do: 'Run the clock',
              see: 'Leroy starts the stopwatch. Your message runs 62 words and ends with five seconds to spare. "That," he says, "I can take to the bench."',
            },
          ],
          record: 'In your own words: how would you open a message to a coach about something you found in the data?',
          after: 'Short, plain, one number, one caveat, one next step. That is a message a coach will use.',
        },
      },
      {
        code: {
          title: 'Write the 30-second message',
          kind: 'write',
          prompt: 'The finding: one lineup played 140 minutes and was outscored by 7 points per 100 possessions; the other lineups were ahead by 2. Write what you would say to the coach: recommendation first, one number with a comparison, a caveat, a next step. About 60 words, no jargon.',
          starter: 'The net rating of lineup L has a regression estimate of −7 with a wide standard error, so the p-value suggests caution.',
          tests: [
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Opens with or includes a recommendation (recommend, suggest, should, try)', uses: '\\b(recommend|suggest|should|try|propose)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Admits uncertainty in plain words (hint, small, only, sample, not sure, lean, not proof)', uses: '\\b(hint|small|only|sample|not sure|lean|not proof|fairly sure)\\b', flags: 'i' },
            { name: 'No jargon (standard error or deviation, p-value, regression, net rating, coefficient)', lacks: 'standard (error|deviation)|p-value|regression|net rating|coefficient|confidence interval', flags: 'i' },
          ],
          hints: [
            'Start with what you want the coach to do, then why in one number against a comparison.',
            'Try: I recommend ___. It has been outscored by ___ per 100 possessions against ___ for the rest. It is only ___ minutes, so ___. Let us try ___.',
          ],
          solution: 'I recommend we cut back that lineup\'s minutes. Over 140 minutes it has been outscored by 7 points per 100 possessions, while our other lineups are ahead by 2. That is a small sample, so treat it as a strong hint, not proof. Let us try a different group to open the second quarter for four games, and I will look at the numbers again after that.',
          review: 'Look for the recommendation first, one number with a comparison, an honest note about the sample, a small next step, and no statistical jargon.',
          after: 'That fits in thirty seconds and gives the coach something to do on Monday.',
        },
      },
      {
        solve: {
          title: 'How many words in 30 seconds?',
          prompt: 'People speak at about 150 words a minute. About how many words fit in a 30-second message?',
          answer: 75,
          tolerance: 0.5,
          unit: 'words',
          hints: [
            '30 seconds is half a minute.',
            'Half of 150.',
          ],
          solution: 'Half a minute is half of 150 words: 75 words. Aim for about 60 to leave room to breathe.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would tell a coach about a finding based on only 12 games, in two or three plain sentences.',
          look: ['recommend', 'only', 'small', 'hint', 'try', 'games'],
          model: 'I would say what I think we should try, give one number with a comparison, and then say it is only 12 games, so it is a hint and not proof. I would propose a small test and say what result would change my mind.',
        },
      },
      { pause: 'Any questions? This is the skill that decides how far everything else in the series can take you.' },
    ],
    recap: [
      'Lead with the recommendation, then one number with a comparison, then how sure you are, then the next step.',
      'Use plain words: "could easily be luck", "only 12 games". Do not use statistical jargon with a coach.',
      'Respect what the coach sees, and say what would change your mind.',
      'Thirty seconds is about 75 words. One message, one chart at most.',
    ],
    words: [
      { term: 'bottom line up front', means: 'putting the recommendation first, before the evidence' },
      { term: 'comparison', means: 'the number you set beside yours (last year, the league, the others) so it means something' },
      { term: 'caveat', means: 'an honest note about what the data cannot tell you, such as a small sample' },
      { term: 'next step', means: 'a small action or test that follows from the finding' },
      { term: 'jargon', means: 'technical words that a coach should not need to decode' },
    ],
    homework: {
      deed: 'Write and say aloud a 30-second message about a real finding',
      how: 'Pick one thing you found in this class series using real data (a lineup, a shooting split, a load number). Write a message of about 60 words: recommendation first, one number with a comparison, a caveat in plain words, a next step. Read it aloud once with a timer. Then read it to a friend who does not follow sports analytics and ask if they could repeat it back.',
      link: 'https://www.plainlanguage.gov/guidelines/',
    },
  },
  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'sa302-5',
    title: 'Practice: from a raw tracking file to clean metrics',
    minutes: 13,
    goals: [
      'Clean a stretch of tracking data: gaps, spikes and swapped players',
      'Compute high-speed distance and count sprint and acceleration efforts',
      'Catch the unit and counting mistakes analysts really make',
    ],
    steps: [
      {
        say: 'Lesson 1 gave you the signals. Now we work a real file: ten readings a second, a whole session, and every snag a real file has.',
        board: {
          title: 'Practice: Raw File to Metrics',
          lines: [
            'Step 1: check the file (time, gaps, spikes)',
            'Step 2: clean, and write down what you changed',
            'Step 3: compute the metrics with clear thresholds',
            'Step 4: check your own totals by a second route',
          ],
        },
      },
      { say: 'First, look before you compute. Are the timestamps evenly spaced? Are there gaps? Does any player jump across the field in a tenth of a second?' },
      {
        say: 'Here are the speed bands many soccer providers use. Your team may choose others; what matters is that you keep the same ones all season.',
        board: {
          title: 'Common speed bands (soccer)',
          lines: [
            'High-speed running: above 5.5 m/s (19.8 km/h)',
            'Sprinting: above 7.0 m/s (25.2 km/h)',
            'An acceleration effort: often above 3 m/s²',
            'An effort usually must last at least 1 second',
          ],
        },
      },
      {
        say: 'High-speed distance adds up only the readings above the band. At ten a second, each reading covers a tenth of a second, so distance is speed × 0.1.',
        board: {
          title: 'Worked: high-speed distance',
          lines: [
            'Readings (m/s): 5.0, 5.6, 6.0, 6.2, 5.4',
            'Above 5.5: 5.6, 6.0, 6.2 → sum 17.8',
            'Distance = 17.8 × 0.1 = 1.78 m',
            'Not 3 readings × 5.5: use the real speeds',
          ],
        },
      },
      {
        check: {
          ask: 'A player is above 7.0 m/s for 25 readings in a row at 10 a second. How many sprints is that?',
          replies: ['25 sprints', 'One sprint lasting 2.5 seconds', 'Zero: it is too short', 'Ten sprints'],
          right: 1,
          why: 'A sprint is an effort: one continuous run above the band. 25 readings at ten a second is one sprint of 2.5 seconds. Counting readings as sprints is a classic mistake.',
        },
      },
      { say: 'Acceleration is the change in speed over the change in time. From 2.0 to 5.0 m/s in one second is 3 m/s², right at a common effort band.' },
      { say: 'Mistakes people really make: mixing m/s and km/h, adding speeds without multiplying by time, and counting every reading above a band as an effort.' },
      { say: 'Another: comparing numbers from two vendors. Each filters speed its own way, so a top speed from one system is not the same as one from another.' },
      {
        say: 'Gaps and swaps need care. Fill a short gap, say half a second, by drawing a straight line. Flag a long gap, and never guess a whole minute.',
        board: {
          title: 'Cleaning rules, written down',
          lines: [
            'Spike: replace with neighbors\' average, log it',
            'Gap ≤ 0.5 s: fill by straight line, log it',
            'Gap > 0.5 s: leave it out, flag the total',
            'Two players swapped: fix IDs from video, log it',
          ],
        },
      },
      { say: 'The log matters as much as the fix. Anyone reading your report should be able to see what you changed and redo it the same way.' },
      {
        check: {
          ask: 'A file has a 40-second gap for one player in the second half. What do you do?',
          replies: ['Fill it with his average speed', 'Leave it out and say his total is missing 40 seconds', 'Delete the player from the session', 'Copy the first half into it'],
          right: 1,
          why: 'Forty seconds is too long to guess. Leave it out and say so beside the total, so nobody compares a short total with a full one by mistake.',
        },
      },
      { say: 'Last, check your own work by a second route. Total distance should roughly equal average speed × time in seconds. If they disagree, look again.' },
      { say: 'Write that check beside the total in your sheet. A reader trusts a number more when they can see how you tested it.' },
      { say: 'Come to the stats board. Hana has a printout of one player\'s high-speed run with two things wrong in it. Find them before you total it.' },
      {
        lab: {
          title: 'Clean, then count',
          at: 2,
          intro: 'Come to the stats board. Hana has two seconds of one winger\'s speeds at ten a second, printed in two rows.',
          steps: [
            {
              do: 'Read the first row',
              see: 'In m/s: 5.2, 5.8, 6.3, 6.9, 7.2, 7.5, 21.0, 7.6, 7.4, 7.1. A winger accelerating into a sprint, with one reading that is impossible.',
            },
            {
              do: 'Fix the spike',
              ask: 'What should replace the 21.0?',
              replies: ['21.0: keep it, it is data', '7.55, the average of 7.5 and 7.6', '0, since it was wrong'],
              right: 1,
              why: 'No human runs 21 m/s. Its neighbors are 7.5 and 7.6, so the fix is 7.55. Zero would be a second error, a sudden stop. Write the fix in the log.',
            },
            {
              do: 'Read the second row',
              see: 'In m/s: 6.8, 6.2, 5.9, 5.3, then four blank cells, then 3.1 and 2.8. The winger slows, and the vest lost signal for four tenths of a second.',
            },
            {
              do: 'Decide about the gap',
              ask: 'The gap is 0.4 seconds. What does the written rule say?',
              replies: ['Fill it by straight line and log it', 'Leave the whole session out', 'Fill it with 7.0 to be safe'],
              right: 0,
              why: 'The rule allows a straight-line fill for gaps of half a second or less. From 5.3 down to 3.1 over five steps gives 4.86, 4.42, 3.98, 3.54. Log it.',
            },
            {
              do: 'Count the sprint',
              see: 'With the fix, the readings above 7.0 run from 7.2 to 7.1: six in a row, 0.6 seconds. Under the 1-second rule, it is not a sprint effort, but it is high-speed running.',
            },
          ],
          record: 'Write the two lines you would put in the cleaning log for this player.',
          after: 'Two fixes, both logged, and a sprint you did not count by mistake. That is careful work.',
        },
      },
      { say: 'Now two on paper. Work them by hand first, and keep your units in every line. The spreadsheet version is your homework.' },
      {
        solve: {
          title: 'High-speed distance',
          prompt: 'Ten readings at ten a second, in m/s: 5.2, 5.8, 6.0, 6.4, 7.1, 7.3, 6.8, 6.1, 5.4, 5.0. The high-speed band is above 5.5 m/s. How many meters of high-speed running is that? (Each reading covers 0.1 s.)',
          answer: 4.55,
          tolerance: 0.01,
          unit: 'meters',
          hints: [
            'Keep only the readings above 5.5: 5.8, 6.0, 6.4, 7.1, 7.3, 6.8, 6.1.',
            'They add to 45.5. Multiply by 0.1.',
          ],
          solution: 'Above 5.5: 5.8 + 6.0 + 6.4 + 7.1 + 7.3 + 6.8 + 6.1 = 45.5. Each covers 0.1 s, so 45.5 × 0.1 = 4.55 m.',
        },
      },
      {
        solve: {
          title: 'An acceleration effort?',
          prompt: 'A player goes from 2.0 m/s to 6.8 m/s in 1.5 seconds. What is her average acceleration in m/s²? (Then ask yourself: is it above a 3 m/s² band?)',
          answer: 3.2,
          tolerance: 0.01,
          unit: 'm/s²',
          hints: [
            'Acceleration = change in speed ÷ change in time.',
            '(6.8 − 2.0) ÷ 1.5 = 4.8 ÷ 1.5.',
          ],
          solution: 'Change in speed = 6.8 − 2.0 = 4.8 m/s. 4.8 ÷ 1.5 = 3.2 m/s². That is above 3 m/s², so it counts as an acceleration effort under that band.',
        },
      },
      {
        note: {
          prompt: 'Write your own cleaning rules for a tracking file: what you fix, what you flag, and what you write in the log.',
          example: 'Spikes: replace with the neighbors\' average. Gaps up to half a second: straight-line fill. Longer gaps: leave out and flag. Every change goes in the log with the time.',
        },
      },
      { pause: 'Any questions? Cleaning is most of the job, so it is worth getting your rules straight now.' },
    ],
    recap: [
      'Check the file first: even timestamps, gaps, spikes, swapped players. Clean, and log every change.',
      'High-speed distance sums speed × 0.1 for readings above the band; an effort is one continuous run, not one reading.',
      'Acceleration is change in speed over time. Keep the same bands all season, and do not compare vendors blindly.',
      'Check a total by a second route, such as average speed × time.',
    ],
    words: [
      { term: 'speed band', means: 'a range of speeds, such as above 5.5 m/s, used to sort running into categories' },
      { term: 'effort', means: 'one continuous stretch above a band, often required to last at least a second' },
      { term: 'acceleration', means: 'change in speed divided by change in time, in m/s²' },
      { term: 'interpolation', means: 'filling a short gap by drawing a straight line between the readings on each side' },
      { term: 'cleaning log', means: 'a written list of every change made to the raw data, so anyone can redo it' },
    ],
    homework: {
      deed: 'Clean a real stretch of public tracking data and log every change',
      how: '1. Open the free sample tracking data from Metrica Sports (the link) and read its README for the units and frame rate. 2. Copy one player\'s positions for about 20 seconds of play into a spreadsheet. 3. Positions are fractions of the pitch: multiply x and y by a pitch size such as 105 × 68 m (check the README), then compute distance and speed between frames. 4. Mark any spike or gap and fix it by your rules. 5. Write a cleaning log of three to five lines and the cleaned total distance. Save the sheet. About 40 minutes.',
      link: 'https://github.com/metrica-sports/sample-data',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'sa302-6',
    title: 'Practice: load over weeks, monotony and strain',
    minutes: 13,
    goals: [
      'Compute weekly monotony and strain from daily loads',
      'Tell a coupled from an uncoupled ratio, and use a rolling average',
      'Catch the blank-cell and rest-day mistakes in a load sheet',
    ],
    steps: [
      {
        say: 'Lesson 2 built session load and the acute-to-chronic ratio. Today we practice them on a full month, and add two more measures coaches use.',
        board: {
          title: 'Practice: Load Over Weeks',
          lines: [
            'Daily load = effort rating × minutes',
            'Monotony = mean daily load ÷ its standard deviation',
            'Strain = weekly load × monotony',
            'Ratios: coupled or uncoupled, say which',
          ],
        },
      },
      { say: 'Monotony asks: is every day the same? Hard, easy and rest days spread the load out. The same load every day gives a small spread and a high monotony.' },
      {
        say: 'The sports scientist Carl Foster proposed these measures in the 1990s. Here is a worked week, rest days counted as zero.',
        board: {
          title: 'Worked: one week',
          lines: [
            'Weekly load 2,100 → mean per day = 300',
            'Standard deviation of the 7 days = 150',
            'Monotony = 300 ÷ 150 = 2.0',
            'Strain = 2,100 × 2.0 = 4,200',
          ],
        },
      },
      { say: 'Many teams watch for monotony above about 2. Like the ratio, it is a prompt to look, not a rule, and the evidence for exact cut-offs is thin.' },
      {
        check: {
          ask: 'Two weeks have the same total load. Week A has two rest days and varied sessions; week B is the same session every day. Which has higher monotony?',
          replies: ['Week A', 'Week B', 'They are equal, since the totals match', 'It cannot be told'],
          right: 1,
          why: 'Week B has almost no spread from day to day, so its standard deviation is small and the mean divided by it is large. Same total, much higher monotony.',
        },
      },
      {
        say: 'Now the biggest spreadsheet trap. A rest day typed as a blank is skipped by AVERAGE. A rest day typed as 0 is counted. The answers differ a lot.',
        board: {
          title: 'Blank or zero?',
          lines: [
            'Loads: 400, 500, _, 450, 300, 600, _',
            'Blanks skipped: 2,250 ÷ 5 = 450 a day',
            'Zeros counted: 2,250 ÷ 7 ≈ 321 a day',
            'Rule: a rest day is 0. A missing day is blank',
          ],
        },
      },
      { say: 'So keep two ideas apart: a rest day, which really was zero, and a missing day, where you do not know. Mark missing days and say how many.' },
      {
        say: 'One more choice. In lesson 2 chronic load was the four weeks before this one. That is uncoupled. Some guides include this week, which is coupled.',
        board: {
          title: 'Coupled vs uncoupled',
          lines: [
            'Weeks: 2000, 1900, 2100, 2000, then 2800',
            'Uncoupled chronic: weeks 1–4 = 2000 → 1.40',
            'Coupled chronic: weeks 2–5 = 2200 → 1.27',
            'Coupling hides part of the spike',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the coupled ratio come out smaller after a spike week?',
          replies: ['Because the spike is also inside the chronic average', 'Because coupled ratios use days', 'Because it drops the oldest week only', 'It does not; they always match'],
          right: 0,
          why: 'When this week sits inside both the top and the bottom of the ratio, a spike raises both, so the ratio rises less. Researchers have criticized that, so say which one you use.',
        },
      },
      { say: 'Some teams use an exponentially weighted average instead: recent days count more. Today\'s value = λ × today\'s load + (1 − λ) × yesterday\'s value.' },
      { say: 'Whichever you pick, write it at the top of the sheet. A ratio of 1.3 means different things under different methods.' },
      { say: 'A common λ is 2 ÷ (days + 1): for a 7-day acute average, 2 ÷ 8 = 0.25. It reacts smoothly, without the cliff when an old week drops out.' },
      { say: 'Check your own work: total the week by hand once, recompute one monotony with a calculator, and look at a chart. A wrong formula usually looks wrong.' },
      { say: 'Come to the demonstration table. Hana\'s load sheet gave a coach a strange monotony, and the error is a common one.' },
      {
        lab: {
          title: 'The rest-day bug',
          at: 0,
          intro: 'Come to the demonstration table. Hana\'s sheet says a player\'s monotony jumped to 32 this week. The coach wants to know why.',
          steps: [
            {
              do: 'Look at the daily cells',
              see: 'Monday to Sunday: 400, 420, (blank), 410, 400, 430, (blank). Two blank cells where the player rested.',
            },
            {
              do: 'Predict what AVERAGE does',
              ask: 'How many days does the spreadsheet average over?',
              replies: ['Seven', 'Five, because blanks are skipped', 'Zero'],
              right: 1,
              why: 'AVERAGE and STDEV skip blank cells, so the sheet saw five near-identical days. Tiny spread, big mean: a monotony that looks alarming.',
            },
            {
              do: 'Type 0 in the rest days',
              see: 'The mean drops from 412 to about 294, and the spread grows a lot, because two zeros sit far from the 400s. Monotony falls from about 32 to about 1.5.',
            },
            {
              do: 'Decide what to tell the coach',
              ask: 'What is the honest message?',
              replies: ['Her week was monotonous: cut it back', 'A sheet error: rest days were blank. Fixed, monotony is normal', 'Monotony is useless'],
              right: 1,
              why: 'The alarm came from the sheet, not the athlete. Say so plainly, fix the template so rest days default to 0, and thank whoever asked.',
            },
          ],
          record: 'In your own words: what is the difference between a rest day and a missing day in a load sheet?',
          after: 'Most strange numbers are sheet errors. Check the cells before you check the athlete.',
        },
      },
      { say: 'Now two on paper. The first uses Foster\'s formulas, the second one step of the weighted average.' },
      {
        solve: {
          title: 'Monotony and strain',
          prompt: 'A week\'s daily loads total 2,450. The mean is 350 a day and the standard deviation of the seven days is 175. What is the strain (weekly load × monotony)?',
          answer: 4900,
          tolerance: 1,
          unit: 'units',
          hints: [
            'Monotony = mean ÷ standard deviation = 350 ÷ 175.',
            'Monotony is 2.0, so strain = 2,450 × 2.0.',
          ],
          solution: 'Monotony = 350 ÷ 175 = 2.0. Strain = 2,450 × 2.0 = 4,900.',
        },
      },
      {
        solve: {
          title: 'One step of a weighted average',
          prompt: 'An exponentially weighted acute load uses λ = 0.25. Yesterday\'s value was 300. Today\'s session load is 500. What is today\'s value? Use `λ × today + (1 − λ) × yesterday`.',
          answer: 350,
          unit: 'units',
          hints: [
            '0.25 × 500 = 125.',
            '0.75 × 300 = 225. Add them.',
          ],
          solution: '0.25 × 500 + 0.75 × 300 = 125 + 225 = 350.',
        },
      },
      {
        explain: {
          ask: 'Explain why a rest day should be typed as 0 and not left blank in a load spreadsheet.',
          look: ['zero', 'blank', 'average', 'skip', 'rest', 'missing'],
          model: 'Spreadsheet averages skip blank cells, so a blank rest day makes the week look like fewer, harder days and inflates the mean and monotony. A rest day really was zero load, so type 0. Leave a cell blank only when the data is missing, and say so.',
        },
      },
      { pause: 'Any questions? Next time we take the same care to scouting numbers.' },
    ],
    recap: [
      'Monotony is the mean daily load over its standard deviation; strain is weekly load times monotony. Both are prompts, not rules.',
      'A rest day is 0; a missing day is blank and flagged. Blanks are skipped by AVERAGE and STDEV.',
      'Uncoupled chronic load leaves this week out; coupled puts it in and hides part of a spike. Say which you use.',
      'A weighted average with λ = 2 ÷ (days + 1) smooths load without a cliff.',
    ],
    words: [
      { term: 'monotony', means: 'mean daily load divided by its standard deviation over a week; high when every day is alike' },
      { term: 'strain', means: 'weekly load times monotony' },
      { term: 'uncoupled ratio', means: 'an acute-to-chronic ratio whose chronic part leaves out the current week' },
      { term: 'coupled ratio', means: 'an acute-to-chronic ratio whose chronic part includes the current week' },
      { term: 'exponentially weighted average', means: 'a running average where recent days count more, set by λ' },
    ],
    homework: {
      deed: 'Build a two-week load sheet with monotony and strain',
      how: '1. In a spreadsheet, list 14 days of your own workouts (or a plausible made-up log): date, minutes, effort 0–10, load = effort × minutes. Type rest days as 0. 2. For each week compute total, mean, standard deviation, monotony and strain. 3. Copy the sheet, blank out the rest days, and note how monotony changes. 4. Write two sentences on what you learned. Save both tabs. About 30 minutes.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'sa302-7',
    title: 'Practice: fair comparisons for scouting',
    minutes: 13,
    goals: [
      'Turn totals into rates per 90 minutes and set a minimum sample',
      'Put different stats on one scale with z-scores',
      'Shrink a small-sample rate toward the league average',
    ],
    steps: [
      {
        say: 'Lesson 3 built a scorecard. Today we feed it fair numbers, because a scorecard built on raw totals will crown whoever played the most.',
        board: {
          title: 'Practice: Fair Comparisons',
          lines: [
            'Rates, not totals: per 90 minutes, per 100 possessions',
            'A minimum sample before a player is ranked',
            'z-scores put different stats on one scale',
            'Shrink small samples toward the average',
          ],
        },
      },
      {
        say: 'Soccer analysts count per 90 minutes: divide the total by minutes played, then times 90. Basketball often uses per 36 minutes or per 100 possessions.',
        board: {
          title: 'Worked: per 90',
          lines: [
            '7 goals in 1,260 minutes',
            '7 ÷ 1,260 = 0.00556 goals a minute',
            '× 90 = 0.50 goals per 90',
            'Same idea per 36 min, or per 100 possessions',
          ],
        },
      },
      { say: 'Rates create a new trap. A bench player with 2 goals in 120 minutes scores 1.5 per 90, better than any star. Set a minimum, often around 900 minutes.' },
      { say: 'Next, a scorecard mixes stats with different units: goals per 90, tackles per 90, pass completion. You cannot add them as they are.' },
      {
        say: 'A z-score puts each stat on the same scale: how many standard deviations a player sits from the average of players at his position.',
        board: {
          title: 'z-scores',
          lines: [
            'z = (player − position average) ÷ standard deviation',
            'Pressures per 90: average 18, SD 4. Player: 26',
            'z = (26 − 18) ÷ 4 = +2.0',
            'Lower is better (turnovers)? Flip the sign',
          ],
        },
      },
      {
        check: {
          ask: 'Turnovers per 90 at his position: average 2.0, standard deviation 0.5. A player has 1.0. What z-score goes into a scorecard where higher is better?',
          replies: ['−2.0', '+2.0', '+1.0', '0.5'],
          right: 1,
          why: '(1.0 − 2.0) ÷ 0.5 = −2.0, but fewer turnovers is good, so flip the sign: +2.0. Forgetting to flip a lower-is-better stat is a very common scorecard bug.',
        },
      },
      { say: 'Once every stat is a z-score, the weights from lesson 3 work as before: multiply each z by its weight and add.' },
      { say: 'Compare within a position. A center back and a winger do not share averages. Ranking them on one list mixes two different jobs.' },
      {
        say: 'Last, shrinkage. A short hot run is mostly luck, so blend the player\'s rate with the league average, trusting the player more as minutes grow.',
        board: {
          title: 'Worked: shrink a hot start',
          lines: [
            'Player: 1.5 goals per 90 in 180 minutes',
            'League average 0.3. Trust constant K = 900 min',
            'Weight = 180 ÷ (180 + 900) = 0.17',
            'Estimate = 0.17 × 1.5 + 0.83 × 0.3 ≈ 0.50',
          ],
        },
      },
      { say: 'Shrinking does not call the player bad. It says we do not know yet, and it gives our best guess until we do.' },
      { say: 'The trust constant is set from past data: how many minutes it takes for a stat to mean something. It differs by stat. Shooting takes a long time.' },
      {
        check: {
          ask: 'Two players both shoot 1.2 goals per 90. One has 400 minutes, one has 2,400. After shrinking toward a league average of 0.3, whose estimate is higher?',
          replies: ['The 400-minute player', 'The 2,400-minute player', 'They stay equal', 'Neither changes'],
          right: 1,
          why: 'More minutes earn more trust, so the 2,400-minute player is pulled less toward 0.3. Same rate, different evidence behind it.',
        },
      },
      { say: 'Check your own work: sort the list and read the top five. If a name surprises you, look at minutes first. It is usually a sample problem.' },
      { say: 'To the stats board. Hana has a forwards\' draft board ranked by goals per 90, and the coach is already excited about the top name.' },
      {
        lab: {
          title: 'The surprising top name',
          at: 2,
          intro: 'Come to the stats board. Hana\'s list of forwards is sorted by goals per 90. A name nobody knows sits on top.',
          steps: [
            {
              do: 'Read the top three',
              see: 'First: 1.35 per 90 in 200 minutes. Second: 0.72 in 2,100 minutes. Third: 0.68 in 2,700 minutes. The first player has played about two full games.',
            },
            {
              do: 'Apply the minimum',
              ask: 'With a 900-minute minimum, who is ranked first?',
              replies: ['The 200-minute player', 'The 2,100-minute player at 0.72', 'The 2,700-minute player'],
              right: 1,
              why: 'The 200-minute player drops off the ranked list. He is not ignored: he goes on a watch list, because two games cannot tell you much.',
            },
            {
              do: 'Shrink the newcomer anyway',
              see: 'With league 0.30 and K = 900: weight 200 ÷ 1,100 = 0.18. Estimate 0.18 × 1.35 + 0.82 × 0.30 ≈ 0.49. Promising, but well below the two regulars.',
            },
            {
              do: 'Write the board note',
              see: 'Hana adds a minutes column beside every rate, and a line at the foot: "Under 900 minutes: watch list, shrunk estimates." The coach reads it and nods.',
            },
          ],
          record: 'Write the line you would put at the foot of a ranking so nobody misreads a small sample.',
          after: 'Minutes beside every rate. It is the cheapest honesty in scouting.',
        },
      },
      { say: 'Two on paper now: one rate, then one shrink. Write the weight down before you blend.' },
      {
        solve: {
          title: 'Assists per 90',
          prompt: 'A midfielder has 5 assists in 1,500 minutes. How many assists per 90 minutes is that?',
          answer: 0.3,
          tolerance: 0.005,
          unit: 'per 90',
          hints: [
            'Divide assists by minutes, then multiply by 90.',
            '5 ÷ 1,500 × 90 = 450 ÷ 1,500.',
          ],
          solution: '5 ÷ 1,500 = 0.00333 a minute. × 90 = 0.30 assists per 90.',
        },
      },
      {
        solve: {
          title: 'Shrink a small sample',
          prompt: 'A forward has 0.9 goals per 90 in 600 minutes. The league average is 0.3 and the trust constant is K = 900 minutes. Using weight = minutes ÷ (minutes + K), what is the shrunk estimate in goals per 90?',
          answer: 0.54,
          tolerance: 0.005,
          unit: 'per 90',
          hints: [
            'Weight = 600 ÷ (600 + 900) = 0.4.',
            'Estimate = 0.4 × 0.9 + 0.6 × 0.3.',
          ],
          solution: 'Weight = 600 ÷ 1,500 = 0.4. Estimate = 0.4 × 0.9 + 0.6 × 0.3 = 0.36 + 0.18 = 0.54 goals per 90.',
        },
      },
      {
        note: {
          prompt: 'Write your checklist for making scouting numbers fair before they go into a scorecard.',
          example: 'Rates not totals. A minutes minimum, with a watch list. Compare within a position. z-scores, sign flipped for lower-is-better. Shrink small samples. Minutes beside every number.',
        },
      },
      { pause: 'Any questions? Next lesson we practice the last step: checking a message before it reaches a coach.' },
    ],
    recap: [
      'Use rates per 90 minutes or per 100 possessions, with a minimum sample and minutes shown beside every rate.',
      'z-scores put different stats on one scale; flip the sign for stats where lower is better, and compare within a position.',
      'Shrink small samples toward the league average, trusting a player more as minutes grow.',
      'When a ranking surprises you, check the minutes first.',
    ],
    words: [
      { term: 'per 90', means: 'a total divided by minutes played, times 90: a rate for one full soccer game' },
      { term: 'minimum sample', means: 'the least playing time a player needs before being ranked' },
      { term: 'z-score', means: 'how many standard deviations a value sits from the average' },
      { term: 'shrinkage', means: 'blending a player\'s rate with the league average, more so when the sample is small' },
      { term: 'watch list', means: 'players below the minimum who are tracked but not ranked' },
    ],
    homework: {
      deed: 'Rank four real players fairly with rates, z-scores and minutes',
      how: '1. On a free stats site such as FBref (the link) or Basketball-Reference, pick four players at one position in one league this season. 2. In a spreadsheet, record minutes and two stats for each, one where lower is better. 3. Convert to per 90 (or per 36), compute z-scores against the four, flipping the lower-is-better one, and add them with weights you choose. 4. Change the weights once and see if the order holds. 5. Write two sentences with the minutes stated. About 40 minutes.',
      link: 'https://fbref.com/en/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'sa302-8',
    title: 'Practice: checking a message before it goes out',
    minutes: 13,
    goals: [
      'Tell percentage points from percent change, and per game from per possession',
      'Spot regression to the mean and a claim of cause without evidence',
      'Rewrite a flawed message so a coach can trust and use it',
    ],
    steps: [
      {
        say: 'Lesson 4 taught the shape of a message. Today we practice catching the mistakes inside one before a coach catches them for us.',
        board: {
          title: 'Practice: Check the Message',
          lines: [
            'Percentage points or percent change?',
            'Per game, or per possession?',
            'A hot streak, or regression to the mean?',
            'Cause, or only a link?',
            'One honest chart',
          ],
        },
      },
      {
        say: 'The most common slip: a shooting rate rises from 33% to 36%. That is up 3 percentage points, but up about 9% relative to where it was.',
        board: {
          title: 'Points vs percent',
          lines: [
            'From 33% to 36%',
            'Change = 3 percentage points',
            'Relative change = 3 ÷ 33 ≈ 9.1%',
            'Say "points" for the first, "%" for the second',
          ],
        },
      },
      {
        check: {
          ask: 'A free throw rate goes from 70% to 77%. Which statement is right?',
          replies: ['It rose 7%', 'It rose 7 percentage points, or 10%', 'It rose 77%', 'It rose 10 percentage points'],
          right: 1,
          why: '77 − 70 = 7 percentage points. Relative to 70, that is 7 ÷ 70 = 10%. Saying "up 7%" mixes the two and undersells it.',
        },
      },
      {
        say: 'Per game hides pace. A fast team gets more possessions, so it scores more per game. Per 100 possessions compares efficiency fairly.',
        board: {
          title: 'Per game vs per 100',
          lines: [
            'Team A: 110 points on 100 possessions = 110.0',
            'Team B: 105 points on 92 possessions',
            'B per 100 = 105 ÷ 92 × 100 ≈ 114.1',
            'B scores less per game, but more efficiently',
          ],
        },
      },
      { say: 'Always say which you use. Per game is fine for fans; per 100 possessions is what a coaching staff should see.' },
      { say: 'Next, regression to the mean. A player who starts 9 of 20 from three is probably not a 45% shooter. Extreme early numbers tend to drift back.' },
      { say: 'So when a slumping player recovers after you changed something, part of the recovery would have come anyway. Do not credit the change for all of it.' },
      {
        say: 'Cause needs more than a link. "We win when he plays more minutes" can mean he plays more when we are already winning. Ask which way it runs.',
        board: {
          title: 'Before you say "because"',
          lines: [
            'Could it run the other way?',
            'Did something else change at the same time?',
            'Would it have drifted back anyway?',
            'How many games is it?',
          ],
        },
      },
      {
        check: {
          ask: 'Your team shot better in the five games after a new shooting drill began. What is the most honest summary?',
          replies: ['The drill works', 'Shooting rose after the drill; 5 games is small and some slumps fix themselves', 'The drill did nothing', 'Shooting is random'],
          right: 1,
          why: 'It reports what happened, then names two other reasons: a small sample and regression to the mean. It neither claims proof nor throws the idea away.',
        },
      },
      { say: 'Some changes really do work. The point is not to doubt everything, but to say how sure you are and how you will find out more.' },
      { say: 'Charts need checking too. A bar chart should start at zero, label its units, name its source and say how many games are inside it.' },
      { say: 'Then check your message the way a skeptical coach would. Read it aloud and ask: compared with what, over how many games, and what do I do?' },
      { say: 'Come to the broadcast desk. Leroy will play the skeptical coach. Bring the drill finding, and be ready for his questions.' },
      {
        lab: {
          title: 'The skeptical coach',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy has the headset on and a coach\'s frown. Your finding: three-point shooting rose after the new drill.',
          steps: [
            {
              do: 'Give your opening line',
              see: 'You say: "Since the drill started, we shoot 36% from three, up from 33%, which is 3 points. It is five games, so it is a hint."',
            },
            {
              do: 'Take his first question',
              ask: '"Three points is 3 percent, right?" What do you answer?',
              replies: ['Yes, 3 percent', 'It is 3 percentage points, about 9% better than before', 'It does not matter'],
              right: 1,
              why: 'Points and percent are different things, and a coach who hears both used loosely stops trusting the rest. Answer plainly and briefly.',
            },
            {
              do: 'Take his second question',
              ask: '"So the drill works?" What do you say?',
              replies: ['Yes, it is proven', 'Maybe. We were in a slump, which tends to end anyway. Ten more games will tell us more', 'No, it is luck'],
              right: 1,
              why: 'Name the other reason, regression to the mean, and offer a way to learn more. That keeps you honest and keeps the drill.',
            },
            {
              do: 'Close with a next step',
              see: '"Keep the drill, and I will report shooting on open looks after ten more games." Leroy writes it down. "That I can live with."',
            },
          ],
          record: 'Write the question from a coach that you would most dread, and the honest one-sentence answer.',
          after: 'He pushed twice and you stayed honest both times. That is how trust is earned.',
        },
      },
      { say: 'Now write it down. Here is a message an eager analyst sent last season. Fix it so it would survive Leroy\'s questions.' },
      {
        code: {
          title: 'Fix a flawed message',
          kind: 'write',
          prompt: 'Rewrite the message so it is honest and useful: shooting went from 30% to 34% over the 6 games since the drill began. Give the change in percentage points, name the small sample, avoid claiming proof, and suggest a next step. 40 to 90 words.',
          starter: 'Our three-point shooting is up 4% since the new drill, which proves the drill works, so we should do it every day.',
          tests: [
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Says "percentage points"', uses: 'percentage points?', flags: 'i' },
            { name: 'Names the small sample (games, sample, only)', uses: '\\b(sample|only|six games|6 games)\\b', flags: 'i' },
            { name: 'Does not claim proof (proves, proven, definitely)', lacks: '\\b(proves?|proven|definitely)\\b', flags: 'i' },
            { name: 'Suggests a next step (recommend, suggest, keep, try, track)', uses: '\\b(recommend|suggest|keep|try|track)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the change in points, then say how many games it covers.',
            'Try: Since the drill began, we shoot ___%, up from ___%: ___ percentage points. That is only ___ games, and slumps often end on their own. I suggest we ___ and look again after ___ games.',
          ],
          solution: 'Since the new drill began, we shoot 34% from three, up from 30%: a gain of 4 percentage points. That is only 6 games, and slumps often end on their own, so it is a hint, not a sure thing. I suggest we keep the drill and track our shooting on open looks for ten more games before we decide.',
          review: 'Look for percentage points used correctly, the small sample named, no claim of proof, and a next step that will produce better evidence.',
          after: 'Same news, but now a coach can repeat it without being wrong.',
        },
      },
      { say: 'Two quick ones on paper to lock in the arithmetic: a relative change, and a rate per 100 possessions.' },
      {
        solve: {
          title: 'Relative change',
          prompt: 'A team\'s three-point rate rose from 30% to 34%. By what percent did it rise relative to where it started? Round to one decimal.',
          answer: 13.3,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The change is 4 percentage points.',
            'Relative change = 4 ÷ 30.',
          ],
          solution: '34 − 30 = 4 percentage points. 4 ÷ 30 = 0.133, so a 13.3% relative rise.',
        },
      },
      {
        solve: {
          title: 'Points per 100 possessions',
          prompt: 'A team scored 98 points on 89 possessions. How many points per 100 possessions is that? Round to one decimal.',
          answer: 110.1,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'Divide points by possessions, then multiply by 100.',
            '98 ÷ 89 = 1.101.',
          ],
          solution: '98 ÷ 89 = 1.1011. × 100 = 110.1 points per 100 possessions.',
        },
      },
      {
        note: {
          prompt: 'Write the four questions you will ask of every message before it goes to a coach.',
          example: 'Points or percent? Per game or per possession? How many games, and could it drift back anyway? Am I saying "because" without evidence?',
        },
      },
      { pause: 'Any questions? Next unit we walk into the building and do this for a real staff.' },
    ],
    recap: [
      'A change from 33% to 36% is 3 percentage points, or about 9% relative. Say which one you mean.',
      'Per 100 possessions removes pace; per game does not.',
      'Extreme early numbers drift back toward average, so do not credit a change for a recovery that might happen anyway.',
      'Before you say "because", ask: could it run the other way, did something else change, and how many games is it?',
    ],
    words: [
      { term: 'percentage point', means: 'the plain difference between two percentages, such as 33% to 36% = 3 points' },
      { term: 'relative change', means: 'a change divided by the starting value, given as a percent' },
      { term: 'pace', means: 'how many possessions a team uses in a game' },
      { term: 'regression to the mean', means: 'the drift of an extreme result back toward average on the next try' },
      { term: 'reverse cause', means: 'when the effect you see is really causing the thing you thought caused it' },
    ],
    homework: {
      deed: 'Fact-check one real sports-number claim and rewrite it honestly',
      how: '1. Find a sports article or broadcast clip this week that makes a claim with a number (a streak, a rate going up, a "because"). 2. Write down the claim and its source. 3. Check it against a free stats site: points or percent, per game or per possession, how many games, and another reason it could be true. 4. Rewrite the claim in two or three honest sentences. 5. Send your version to a friend who follows the sport and note their reply. About 30 minutes.',
      link: 'https://www.basketball-reference.com/about/glossary.html',
    },
  },
  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'sa302-9',
    title: 'On the job: the morning report after training',
    minutes: 13,
    goals: [
      'Follow a performance analyst\'s morning from data export to staff email',
      'Compare each player\'s session with the plan and sort a flag list',
      'Handle athletes\' data with consent, need-to-know access and care',
    ],
    steps: [
      {
        say: 'This unit we go to work. The case: a pro soccer club. You are the performance analyst, and yesterday was a hard training session.',
        board: {
          title: 'On the Job: The Morning Report',
          lines: [
            'The client: the head of performance and the medical staff',
            'The data: GPS vests and heart rate straps',
            'The product: a flag list and a short email',
            'The deadline: the 8:30 staff meeting',
          ],
        },
      },
      { say: 'Clubs buy their vests from vendors. Catapult and STATSports are two big names. Each has its own cloud software, and each exports a spreadsheet file.' },
      {
        say: 'Here is a real-looking morning. It is the same every day, which is the point: the staff learn to trust a report that always comes the same way.',
        board: {
          title: 'The morning, hour by hour',
          lines: [
            '6:30  export yesterday\'s session from the vendor',
            '7:00  run the cleaning template and log changes',
            '7:30  compare each player with plan and baseline',
            '8:00  send the flag list and a five-line email',
            '8:30  staff meeting: answer questions',
          ],
        },
      },
      { say: 'The plan matters as much as the data. The coaches planned this session for a target load. Your first question is: did each player do what was planned?' },
      {
        say: 'Percent of plan is simple and staff understand it at a glance.',
        board: {
          title: 'Percent of plan',
          lines: [
            'Planned total distance: 6,000 m',
            'Player did 4,800 m',
            '4,800 ÷ 6,000 = 80% of plan',
            'Then ask why: subbed off early? A knock?',
          ],
        },
      },
      {
        check: {
          ask: 'A player did 80% of the planned distance. What do you do before the email?',
          replies: ['Flag him as unfit', 'Check the notes: was he pulled early by plan, or did he stop on his own?', 'Leave him off the report', 'Round it up to 100%'],
          right: 1,
          why: 'A number below plan has many causes. A planned early exit is fine; stopping on his own may matter. Find the reason before you flag, or the report cries wolf.',
        },
      },
      {
        say: 'Most clubs sort players with traffic lights. The rules are agreed with the medical staff ahead of time and written down, so nobody argues at 8:30.',
        board: {
          title: 'Traffic lights (one club\'s rules)',
          lines: [
            'Green: within 10% of plan (or short by design), readiness normal',
            'Amber: one sign off (load, resting HR, sleep)',
            'Red: two or more signs point the same way',
            'Red means: the trainer checks in today',
          ],
        },
      },
      { say: 'The analyst sorts. The medical staff decide. You never write "injury risk" next to a name in a group chat. You write the signals and let them judge.' },
      {
        say: 'Now privacy, which is a working standard, not a nicety. Body data goes only to people who need it for the athlete\'s care and training.',
        board: {
          title: 'Who sees what',
          lines: [
            'Medical and performance staff: the full report',
            'Coaches: the flag list and the plan numbers',
            'The athlete: their own data, explained',
            'Nobody else, and never on social media',
          ],
        },
      },
      { say: 'In U.S. pro leagues the labor agreement often limits wearable data. The NBA\'s, for one, keeps it out of contract talks. Learn your league\'s rules.' },
      { say: 'At a U.S. college, ask the compliance office and the sports medicine staff what the school\'s policy is before you store or share anything.' },
      {
        check: {
          ask: 'A coach asks you to post the team\'s heart rate chart on the club\'s social media to show how hard they work. What do you do?',
          replies: ['Post it; it is team data', 'Decline: it is personal data. Offer a nameless version, only if the athletes agree', 'Post it with names blurred', 'Send it to a reporter instead'],
          right: 1,
          why: 'Heart rate is personal data. It goes out only with the athletes\' consent and the club\'s policy behind it. Offer a safe alternative so you are helpful, not just a "no".',
        },
      },
      { say: 'The email is short: what happened, who is flagged and why, what the staff might want to ask. It goes before 8:00 so they can read it with coffee.' },
      { say: 'Come to the stats board. Hana has this morning\'s export for three players. Sort them, then we will write the email in your head.' },
      {
        lab: {
          title: 'Sort the morning flag list',
          at: 2,
          intro: 'Come to the stats board. Hana has yesterday\'s session for three players, the plan of 6,000 m, and this morning\'s readiness data.',
          steps: [
            {
              do: 'Read player A',
              see: 'A ran 5,850 m, 98% of plan. Resting heart rate 51 against a baseline of 50. Slept 8 hours. Nothing is off.',
            },
            {
              do: 'Read player B',
              see: 'B ran 4,500 m, 75% of plan. The coach\'s note: "Subbed off at 60 minutes as planned, returning from a cold." Resting heart rate and sleep are normal.',
            },
            {
              do: 'Read player C',
              see: 'C ran 6,300 m, 105% of plan. Resting heart rate 61 against a baseline of 52 ± 3. She logged 5 hours of sleep and rated soreness 8 of 10.',
            },
            {
              do: 'Color the three',
              ask: 'Which colors do they get under the club\'s rules?',
              replies: ['A green, B red, C green', 'A green, B green (planned), C red', 'All three amber'],
              right: 1,
              why: 'B was below plan by design and every sign is normal, so green with a note. C hit her plan but has three signs off: pulse, sleep and soreness. That is red: the trainer checks in.',
            },
            {
              do: 'Write the subject line',
              see: 'You write: "Tuesday session: 1 red (C), others green. Details below." The head of performance reads it first and knows where to look.',
            },
          ],
          record: 'Write the three lines of your email body: what happened, who is flagged and why, and one question for the staff.',
          after: 'The trainer will see C before she warms up. That is the whole point of getting up at 6:30.',
        },
      },
      {
        solve: {
          title: 'Percent of plan',
          prompt: 'The coaches planned 5,500 m of total distance for a session. A player ran 4,950 m. What percent of plan is that?',
          answer: 90,
          unit: 'percent',
          hints: [
            'Divide what he did by what was planned.',
            '4,950 ÷ 5,500, then × 100.',
          ],
          solution: '4,950 ÷ 5,500 = 0.90, so 90% of plan. Inside a "within 10%" green band, just barely.',
        },
      },
      {
        note: {
          prompt: 'Write the rules you would agree with the medical staff for green, amber and red, and who sees the report.',
          example: 'Green: within 10% of plan, all readiness normal. Amber: one sign off. Red: two or more. Full report to medical and performance staff, flag list to coaches, nobody else.',
        },
      },
      { pause: 'Any questions? This report is most of what a club analyst does on an ordinary day, so ask about any part of it.' },
    ],
    recap: [
      'The morning runs the same every day: export, clean, compare with plan and baseline, flag list, short email, meeting.',
      'Percent of plan comes first; find the reason before you flag a number below it.',
      'Traffic-light rules are agreed with the medical staff ahead of time. The analyst sorts; the medical staff decide.',
      'Body data goes only to those who need it. Check the league\'s labor agreement or the school\'s policy.',
    ],
    words: [
      { term: 'performance analyst', means: 'the staff member who turns training and match data into reports for coaches and medical staff' },
      { term: 'percent of plan', means: 'what a player did divided by what the session was planned to ask' },
      { term: 'readiness', means: 'morning signs of how prepared an athlete is to train: resting heart rate, sleep, soreness' },
      { term: 'flag list', means: 'the sorted list of players whose numbers the staff should look at today' },
      { term: 'need to know', means: 'the rule that personal data goes only to people who need it for their work' },
    ],
    homework: {
      deed: 'Write a one-page morning report template and a sample email',
      how: '1. In a document or spreadsheet, make a template for a morning report: a table with player, planned and actual distance, percent of plan, resting heart rate against baseline, sleep, a color and a note. 2. Write your green, amber and red rules at the top. 3. Fill it in for four made-up players, with at least one planned early exit. 4. Write the five-line email you would send. 5. Add a "Who sees this" line. Save it as a PDF. About 30 minutes.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'sa302-10',
    title: 'On the job: supporting a return to play',
    minutes: 13,
    goals: [
      'Describe the analyst\'s part in a return to play, and the medical staff\'s',
      'Track an athlete\'s running against her own pre-injury numbers',
      'Write a factual handoff note that leaves the decision to the clinicians',
    ],
    steps: [
      {
        say: 'The case: a college midfielder is back from a hamstring strain. The sports medicine team has a plan. You have her numbers from before she was hurt.',
        board: {
          title: 'On the Job: Return to Play',
          lines: [
            'The medical staff set the plan and decide',
            'The analyst measures progress against it',
            'Her own pre-injury numbers are the yardstick',
            'The handoff: facts, not a verdict',
          ],
        },
      },
      { say: 'In the U.S., the team physician and the athletic trainers lead this. Athletic trainers are licensed or certified health workers in nearly every state.' },
      { say: 'Your job is narrow and useful. They ask "how close is she to her normal running?" and you answer with measured numbers. You do not clear anyone.' },
      {
        say: 'Before the injury, the vests recorded her normal. That baseline is gold now: you compare her return to her own best, not to the team.',
        board: {
          title: 'Her own yardstick',
          lines: [
            'Pre-injury top speed (best of 4 weeks): 8.4 m/s',
            'Usual high-speed running in a match week: 1,600 m',
            'Today: top speed 7.6 m/s → about 90% of her best',
            'This week: high-speed running 1,200 m → 75%',
          ],
        },
      },
      {
        check: {
          ask: 'Why compare her to her own pre-injury numbers and not to the team average?',
          replies: ['The team average is secret', 'People differ: her normal is the honest target for her', 'It makes her look better', 'Team averages are always wrong'],
          right: 1,
          why: 'A naturally quick player at 90% of her best might still beat the team average, and a slower one never would. Her own baseline shows how far she has come back.',
        },
      },
      {
        say: 'Return-to-run plans move in stages. Each stage has criteria the clinicians set. Your report says which numbers she has reached, stage by stage.',
        board: {
          title: 'A staged plan (set by the medical staff)',
          lines: [
            'Stage 1: running drills, below 70% of top speed',
            'Stage 2: up to 85%, more volume',
            'Stage 3: up to 95%, sprints in drills',
            'Stage 4: full training, then match minutes',
          ],
        },
      },
      { say: 'Those percentages are an example. Real plans vary by injury and clinician. Always use the plan the medical staff hand you, never one you invent.' },
      { say: 'Watch the measurement, too. Top speed from one drill can be a fluke. Report the best of several efforts, and name the drill it came from.' },
      { say: 'Pressure is the ethical trap here. A coach may want her back for a big game. Your numbers must not bend toward what anyone hopes.' },
      {
        check: {
          ask: 'The head coach asks you, "Is she ready for Saturday?" What do you say?',
          replies: ['Yes, she hit 90% of her top speed', 'No, she is only at 75% of her running', 'It is the medical staff\'s call. Here are her numbers against the plan; they have them too', 'Whatever helps the team'],
          right: 2,
          why: 'Clearance is a medical decision. You answer with facts and point to who decides. Saying yes or no yourself would step outside your job and could hurt the athlete.',
        },
      },
      {
        say: 'The handoff note goes to the athletic trainer. It is short, factual and dated, and it has no opinion on clearance.',
        board: {
          title: 'The handoff note',
          lines: [
            'Date, athlete, session, drill',
            'Numbers vs her baseline, with percents',
            'Which stage criteria are met, per the plan',
            'Any data problem (a lost signal, a short drill)',
          ],
        },
      },
      { say: 'Medical data is more sensitive than training data. Store it where the medical staff say, share it only with them, and never in a group chat.' },
      { say: 'Write percents to whole numbers. Nobody decides anything on 90.5 versus 90, and false precision suggests more certainty than you have.' },
      { say: 'Let us do it. Two numbers on paper first, then you will write the note.' },
      {
        solve: {
          title: 'Top speed against her best',
          prompt: 'Before her injury, a player\'s best top speed was 9.0 m/s. In today\'s drill her best effort was 8.1 m/s. What percent of her pre-injury best is that?',
          answer: 90,
          unit: 'percent',
          hints: [
            'Divide today\'s speed by her best.',
            '8.1 ÷ 9.0, then × 100.',
          ],
          solution: '8.1 ÷ 9.0 = 0.90, so 90% of her pre-injury best.',
        },
      },
      {
        solve: {
          title: 'High-speed running against her normal',
          prompt: 'Her usual high-speed running in a match week was 1,750 m. This week she has done 1,225 m. What percent of her normal is that?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Divide this week by her usual week.',
            '1,225 ÷ 1,750.',
          ],
          solution: '1,225 ÷ 1,750 = 0.70, so 70% of her normal match-week high-speed running.',
        },
      },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write the note to the athletic trainer: top speed 8.1 m/s against a best of 9.0 (90%), high-speed running 1,225 m against 1,750 (70%), from Tuesday\'s drills. Give facts and percents, name any data limit, and leave clearance to the medical staff. 40 to 100 words.',
          starter: 'She looks great and is basically back. I think she is ready to play Saturday.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Gives the percents', count: '\\d+\\s?%', min: 2 },
            { name: 'Names the athletic trainer or medical staff', uses: 'athletic trainer|medical|trainer', flags: 'i' },
            { name: 'Names a data limit (one drill, signal, sample, only)', uses: '\\b(one drill|signal|sample|only|single)\\b', flags: 'i' },
            { name: 'Gives no verdict on clearance (ready to play, cleared, good to go)', lacks: 'ready to play|\\bcleared\\b|good to go|basically back', flags: 'i' },
          ],
          hints: [
            'Start with the date and the drills, then the two numbers against her baseline.',
            'Try: Tuesday drills. Top speed ___ m/s, ___% of her pre-injury best. High-speed running ___ m, ___% of her usual week. Limit: ___. Sent for your review against the plan.',
          ],
          solution: 'Tuesday drills, for the athletic trainer. Top speed 8.1 m/s, 90% of her pre-injury best of 9.0. High-speed running this week 1,225 m, 70% of her usual 1,750. The top speed comes from one drill only, the best of four efforts. Sent for your review against the medical staff\'s plan; I can pull any other numbers you need.',
          review: 'Look for facts with percents against her own baseline, the drill and date, an honest data limit, and no opinion on whether she can play.',
          after: 'Facts, a limit, and the decision left where it belongs.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what the analyst does in a return to play, and what the analyst must not do.',
          look: ['baseline', 'numbers', 'medical', 'decide', 'clear', 'plan'],
          model: 'The analyst measures how close the athlete is to her own pre-injury numbers and reports them against the plan the medical staff set. The analyst must not decide or hint that she is cleared, must not bend numbers for anyone, and shares them only with the medical staff.',
        },
      },
      { pause: 'Any questions? This is where analysts most often get pulled outside their job, so it is worth being clear.' },
    ],
    recap: [
      'In a return to play the medical staff set the plan and decide. The analyst measures and reports.',
      'Compare the athlete with her own pre-injury numbers, as percents, using the best of several efforts.',
      'Never answer "is she ready?" yourself. Give the facts and point to who decides.',
      'The handoff note is short, dated and factual, names its limits, and goes only to the medical staff.',
    ],
    words: [
      { term: 'return to play', means: 'the staged process of bringing an injured athlete back to full training and games' },
      { term: 'athletic trainer', means: 'in the U.S., a licensed or certified health care worker who cares for athletes\' injuries' },
      { term: 'pre-injury baseline', means: 'an athlete\'s own normal numbers recorded before the injury' },
      { term: 'stage criteria', means: 'the targets the medical staff set for moving to the next step' },
      { term: 'handoff note', means: 'a short factual message passing your data to the person who decides' },
    ],
    homework: {
      deed: 'Build a return-to-run tracking sheet for a made-up athlete',
      how: '1. Invent a player with a pre-injury top speed and usual weekly high-speed running. 2. In a spreadsheet, make columns for date, drill, best top speed, weekly high-speed running, and each as a percent of baseline. 3. Fill in eight sessions that climb unevenly, with one lost-signal day. 4. Add the stage targets from a made-up medical plan and mark which are met. 5. Write the handoff note for the last session, with no verdict. This is practice only: real decisions belong to medical staff. About 35 minutes.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'sa302-11',
    title: 'On the job: a prospect memo for the front office',
    minutes: 13,
    goals: [
      'Compare two draft prospects with combine tests and production rates',
      'Turn timed tests into position z-scores, sign flipped where lower is better',
      'Write a one-page memo that leads with a recommendation and its risks',
    ],
    steps: [
      {
        say: 'The case: an NFL front office. The general manager emails: "Two edge rushers might be there at our pick. Give me one page by Thursday."',
        board: {
          title: 'On the Job: The Prospect Memo',
          lines: [
            'The client: the general manager',
            'The question: prospect A or prospect B?',
            'The evidence: combine tests, college production',
            'The product: one page, recommendation first',
          ],
        },
      },
      { say: 'Two kinds of evidence. Athletic testing says what a body can do. Production says what the player did in games. You want both.' },
      {
        say: 'The NFL Scouting Combine times and measures prospects every winter. Results are public, so anyone can practice on them.',
        board: {
          title: 'Combine tests (lower or higher better?)',
          lines: [
            '40-yard dash, with a 10-yard split: lower',
            'Three-cone drill and short shuttle: lower',
            'Vertical jump and broad jump: higher',
            'Height, weight, arm length: context',
          ],
        },
      },
      { say: 'A time means little alone. A 4.60 forty is slow for a cornerback and fast for an edge rusher. So compare each prospect with players at his position.' },
      {
        say: 'Use a z-score from lesson 7. For a timed test, lower is better, so flip the sign.',
        board: {
          title: 'Worked: a forty against his position',
          lines: [
            'Edge rushers at past combines: average 4.75, SD 0.10',
            'Prospect A runs 4.62',
            'z = (4.62 − 4.75) ÷ 0.10 = −1.3',
            'Lower is better, so flip: +1.3',
          ],
        },
      },
      { say: 'Public composites exist too. Relative Athletic Score puts a player\'s tests on a 0 to 10 scale by position. Know how one is built before you quote it.' },
      { say: 'Production comes as rates, like lesson 7. Pass rushers are judged by pressures per pass-rush snap. Paid charting services count those from game film.' },
      {
        check: {
          ask: 'A posted 9 sacks on 300 pass-rush snaps; B posted 11 sacks on 480. Who got sacks at the higher rate?',
          replies: ['B, with more sacks', 'A: 3.0% against about 2.3%', 'They are equal', 'It cannot be told'],
          right: 1,
          why: '9 ÷ 300 = 3.0%. 11 ÷ 480 ≈ 2.3%. B has more sacks only because he played more snaps. And sacks are rare, so check pressures too: a bigger sample.',
        },
      },
      { say: 'Adjust for level. Production against weaker opponents counts for less. Say what you did and why, so the general manager can disagree with it.' },
      {
        say: 'The memo has a fixed shape, so a busy reader knows where to look.',
        board: {
          title: 'One page',
          lines: [
            'Bottom line: who, and how sure',
            'A small table: tests as z-scores, rates, snaps',
            'Risks: sample size, level, what film shows',
            'What would change my mind',
          ],
        },
      },
      { say: 'Standards and ethics. Score players on football things. Never use race, religion or anything like it, and never guess at health from a photo.' },
      { say: 'Medical results from the combine are confidential. They go to the team doctors, not into your memo unless they say so. Leave them out when in doubt.' },
      {
        check: {
          ask: 'Your scorecard puts A ahead by a hair, and changing one weight flips it. What goes in the bottom line?',
          replies: ['A, clearly', 'B, clearly', 'A slight lean to A, but it is close: the film and the doctors\' reports should decide', 'No recommendation at all'],
          right: 2,
          why: 'Lesson 3 called this a toss-up. You still give a lean, but you name the closeness and point to the evidence that can break the tie. That respects the reader\'s time and judgment.',
        },
      },
      { say: 'Two problems on paper: one z-score for a timed test, one rate. Then we write the bottom line.' },
      {
        solve: {
          title: 'A three-cone z-score',
          prompt: 'At past combines, edge rushers averaged 7.20 seconds in the three-cone drill, with a standard deviation of 0.20. Prospect B ran 6.90. What z-score goes on the memo, where higher means better? (Lower times are better.)',
          answer: 1.5,
          tolerance: 0.01,
          hints: [
            'z = (6.90 − 7.20) ÷ 0.20 = −1.5.',
            'Lower is better, so flip the sign.',
          ],
          solution: '(6.90 − 7.20) ÷ 0.20 = −0.30 ÷ 0.20 = −1.5. Flipped, because lower times are better: +1.5. B is quick in a test of agility.',
        },
      },
      {
        solve: {
          title: 'Pressure rate',
          prompt: 'Prospect A had 66 pressures on 440 pass-rush snaps last season. What percent of his pass-rush snaps ended in a pressure?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Divide pressures by snaps.',
            '66 ÷ 440, then × 100.',
          ],
          solution: '66 ÷ 440 = 0.15, so a 15% pressure rate.',
        },
      },
      {
        code: {
          title: 'The memo\'s bottom line',
          kind: 'write',
          prompt: 'Write the top of the memo for the general manager: A has a 15% pressure rate on 440 snaps and a +1.3 forty; B is quicker in agility (+1.5 three-cone) but has fewer snaps. Lead with a recommendation, give two numbers, name a risk and say what would change your mind. 50 to 110 words.',
          starter: 'Prospect A: 66 pressures, 440 snaps, 4.62 forty. Prospect B: 6.90 three-cone. Both are good.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Leads with a recommendation (recommend, lean, take, prefer)', uses: '\\b(recommend|lean|take|prefer)\\b', flags: 'i' },
            { name: 'Gives at least two numbers', count: '\\d', min: 2 },
            { name: 'Names a risk (risk, sample, snaps, level, concern)', uses: '\\b(risk|sample|snaps|level|concern)\\b', flags: 'i' },
            { name: 'Says what would change your mind', uses: 'change my mind|would flip|would switch|unless', flags: 'i' },
          ],
          hints: [
            'One sentence of recommendation, then the strongest number for each player.',
            'Try: I lean toward ___. He pressured the passer on ___% of ___ snaps and ran a ___ forty for his position. B is ___. The risk is ___. I would change my mind if ___.',
          ],
          solution: 'I lean toward A, but it is close. A pressured the passer on 15% of 440 pass-rush snaps and ran a forty 1.3 standard deviations faster than the average edge rusher. B is quicker in agility, with a +1.5 three-cone, but has played fewer snaps, so his production is less certain. The main risk with A is the level of opponents he faced. I would change my mind if the film shows B winning against stronger tackles.',
          review: 'Look for a clear lean in the first sentence, numbers with context, an honest risk, and a stated condition that would change the recommendation.',
          after: 'A general manager can read that between meetings and know what you think and why.',
        },
      },
      {
        explain: {
          ask: 'Explain why you compare a prospect\'s combine times with players at his own position, and why you flip the sign for timed tests.',
          look: ['position', 'average', 'faster', 'lower', 'better', 'z-score'],
          model: 'Positions differ in size and job, so a time that is fast for a lineman is slow for a cornerback; comparing with his position shows how unusual he is. For timed tests a lower time is better, so the raw z-score is negative for a good result, and flipping it lets higher mean better on every row.',
        },
      },
      { pause: 'Any questions? Next lesson is game week, the busiest one for an analyst.' },
    ],
    recap: [
      'Use both athletic testing and production, each compared with players at the same position.',
      'Turn tests into z-scores, flipping the sign for timed tests, and turn production into rates per snap.',
      'The memo leads with a lean and how sure you are, then a small table, risks, and what would change your mind.',
      'Score football things only. Medical results stay with the doctors.',
    ],
    words: [
      { term: 'NFL Scouting Combine', means: 'the yearly event where draft prospects are timed, measured and examined' },
      { term: 'forty-yard dash', means: 'a timed sprint of 40 yards, with a split at 10 yards' },
      { term: 'three-cone drill', means: 'a timed agility test around three cones' },
      { term: 'pressure rate', means: 'pressures on the passer divided by pass-rush snaps' },
      { term: 'prospect memo', means: 'a one-page recommendation on a player for the decision maker' },
    ],
    homework: {
      deed: 'Write a one-page memo comparing two real draft prospects',
      how: '1. On Pro Football Reference\'s combine pages (the link), pick two prospects at one position from a recent combine. 2. Find the position\'s average and spread from the same page by putting a dozen players in a spreadsheet. 3. Compute z-scores for three tests, flipping timed ones. 4. Add one public production number for each if you can find it, with its sample. 5. Write a one-page memo: bottom line, small table, a risk, what would change your mind. Use only public information. About 45 minutes.',
      link: 'https://www.pro-football-reference.com/draft/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'sa302-12',
    title: 'On the job: the game-week one-pager',
    minutes: 13,
    goals: [
      'Estimate possessions and points per 100 from a box score',
      'Build a one-page opponent and lineup report a staff can use in minutes',
      'Present it in a short staff meeting and take questions',
    ],
    steps: [
      {
        say: 'The case: a college basketball staff, Tuesday morning. Saturday\'s opponent is a good one. The head coach wants one page by Thursday\'s practice.',
        board: {
          title: 'On the Job: Game Week',
          lines: [
            'The client: the head coach and assistants',
            'The question: how do they play, and how do we match up?',
            'The tools: box scores, play-by-play, tagged video',
            'The product: one page and three minutes of talk',
          ],
        },
      },
      { say: 'The raw material is public: box scores and play-by-play. Many programs also pay for tagged video, from services like Synergy, to find plays fast.' },
      {
        say: 'First, pace and efficiency. Box scores do not count possessions, so analysts estimate them with a standard formula.',
        board: {
          title: 'Estimating possessions',
          lines: [
            'Possessions ≈ FGA − OREB + TOV + 0.44 × FTA',
            'FGA field goal tries, OREB offensive rebounds',
            'TOV turnovers, FTA free throw tries',
            '0.44: about how many FTA end a possession',
            'NBA sites use 0.44; college sites often 0.475',
          ],
        },
      },
      {
        check: {
          ask: 'Why subtract offensive rebounds when counting possessions?',
          replies: ['They are not real plays', 'An offensive rebound keeps the same possession going', 'They count twice in the box score', 'To make the number smaller'],
          right: 1,
          why: 'A miss and an offensive rebound do not hand the ball over, so the same possession continues. Counting each field goal try would count that possession twice.',
        },
      },
      { say: 'With possessions you get points per 100 possessions on offense and on defense, and pace. Those three numbers frame the whole page.' },
      {
        say: 'Then their tendencies: what they do most and how well. Keep it to three things, each with a number and a "so what" for practice.',
        board: {
          title: 'Three things about them',
          lines: [
            '1. Pace: top quarter of the league. Get back.',
            '2. 42% of shots are threes; they hit 37%',
            '3. They foul a lot: we should attack the rim',
            'Each line: a number, then what we do about it',
          ],
        },
      },
      { say: 'Use their last ten or twelve games, not the whole season. Teams change in a season: injuries, a new starter, a new defense.' },
      { say: 'Then our side: which of our lineups have done best, with minutes beside each, as in lesson 7. A great lineup in 30 minutes is a hint, not a plan.' },
      { say: 'Name your sources and dates at the foot of the page. A coach who sees "through Saturday\'s games, play-by-play from the conference site" can trust it.' },
      {
        check: {
          ask: 'An assistant wants your page to list fifteen things about the opponent. What do you say?',
          replies: ['Fine, more is better', 'I will put three on the page and keep the rest in an appendix for whoever wants it', 'Cut it to one', 'Leave the opponent off'],
          right: 1,
          why: 'Players and coaches can act on three things in a week; fifteen get lost. The appendix keeps the work without crowding the page.',
        },
      },
      {
        say: 'The staff meeting is short. You get about three minutes. You say the three things, one lineup note, and stop for questions.',
        board: {
          title: 'Three minutes in the meeting',
          lines: [
            'Open: the one thing that matters most',
            'Then the other two, a number each',
            'One lineup note with its minutes',
            'Stop. Ask: what do you need from me?',
          ],
        },
      },
      { say: 'Ethics here are about fairness and rules. Scout from game video and public data. Never use stolen signals or another team\'s private information.' },
      { say: 'Print it. Coaches write on paper during film sessions, and a page in the pocket gets read more than a link in an inbox.' },
      { say: 'Let us work the numbers on paper first. Then you will present to Leroy, who is playing the head coach today.' },
      {
        solve: {
          title: 'Possessions from a box score',
          prompt: 'In a game the opponent had 62 field goal tries, 11 offensive rebounds, 13 turnovers and 20 free throw tries. Estimate their possessions with `FGA − OREB + TOV + 0.44 × FTA`.',
          answer: 72.8,
          tolerance: 0.05,
          unit: 'possessions',
          hints: [
            '62 − 11 + 13 = 64.',
            '0.44 × 20 = 8.8. Add it.',
          ],
          solution: '62 − 11 + 13 + 0.44 × 20 = 64 + 8.8 = 72.8 possessions.',
        },
      },
      {
        solve: {
          title: 'Their offense per 100',
          prompt: 'They scored 80 points in that game, on the 72.8 possessions you found. How many points per 100 possessions is that? Round to one decimal.',
          answer: 109.9,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'Divide points by possessions, then multiply by 100.',
            '80 ÷ 72.8 ≈ 1.099.',
          ],
          solution: '80 ÷ 72.8 = 1.0989. × 100 ≈ 109.9 points per 100 possessions.',
        },
      },
      {
        lab: {
          title: 'Three minutes with the head coach',
          at: 1,
          intro: 'Come to the broadcast desk. Leroy is the head coach today, with your page in his hand and the clock running.',
          steps: [
            {
              do: 'Open with the one thing',
              ask: 'Which opening do you choose?',
              replies: ['Here are their season stats, top to bottom', 'They take 42% of their shots from three and make 37%: guard the line', 'I made a lot of charts this week'],
              right: 1,
              why: 'Start with what matters most, as a number and an action. Reading the stats top to bottom spends your three minutes on things nobody will act on.',
            },
            {
              do: 'Give the lineup note',
              see: 'You say: "Our small lineup is up 9 per 100, but in only 34 minutes, so it is a hint. Worth a look if their bigs are in foul trouble."',
            },
            {
              do: 'Take his question',
              ask: 'Leroy asks, "Where did the three-point number come from?" What do you say?',
              replies: ['Trust me', 'Their last 12 games of play-by-play, through Saturday, on the foot of the page', 'I do not remember'],
              right: 1,
              why: 'Sources and dates make a number checkable. Having them on the page lets you answer in one breath and keeps the meeting moving.',
            },
            {
              do: 'Stop and ask',
              see: 'You stop at two minutes forty and ask, "What do you need from me before Thursday?" Leroy asks for their late-game sets. You write it down.',
            },
          ],
          record: 'Write the first sentence you would say in a three-minute staff meeting about Saturday\'s opponent.',
          after: 'You finished early and left with a job. That is a good staff meeting.',
        },
      },
      { say: 'After Saturday, look back: which of your three things showed up in the game? Keeping score of your own reports is how you get better at them.' },
      {
        explain: {
          ask: 'Explain why a game-week report uses points per 100 possessions instead of points per game.',
          look: ['pace', 'possessions', 'fast', 'slow', 'efficiency', 'fair'],
          model: 'Fast teams get more possessions, so they score more per game even if they are not better at scoring. Points per 100 possessions removes pace and shows how efficient a team is, which is what the staff needs to compare offenses and defenses fairly.',
        },
      },
      { pause: 'Any questions? Next unit is your own project, carried from plan to finish.' },
    ],
    recap: [
      'Possessions ≈ FGA − OREB + TOV + 0.44 × FTA; from them come pace and points per 100 on each end.',
      'One page: three things about them, each with a number and an action, one lineup note with minutes, and sources with dates.',
      'In the staff meeting, open with what matters most, keep to three minutes, and ask what they need.',
      'Scout fairly: game video and public data, never private information.',
    ],
    words: [
      { term: 'possession', means: 'one team\'s turn with the ball, ending in a score, a miss they lose, or a turnover' },
      { term: 'offensive rating', means: 'points scored per 100 possessions' },
      { term: 'defensive rating', means: 'points allowed per 100 possessions' },
      { term: 'play-by-play', means: 'the log of every event in a game, in order, with the time' },
      { term: 'scouting report', means: 'a short document on an opponent\'s habits and how to respond' },
      { term: 'appendix', means: 'extra detail kept after the main page for whoever wants it' },
    ],
    homework: {
      deed: 'Make a one-page scouting report for a real upcoming game',
      how: '1. Pick a real upcoming game for a team you follow. 2. From a free site such as Basketball-Reference (the link) or the league\'s own site, collect the opponent\'s recent box scores. 3. Estimate their possessions, pace and points per 100 on offense and defense. 4. Write one page: three things about them, each with a number and an action, one note on your team, and sources with dates. 5. Time yourself giving it in three minutes. After the game, write one line on what you got right. About 45 minutes.',
      link: 'https://www.basketball-reference.com/',
    },
  },
  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'sa302-13',
    title: 'Project, step 1: plan your training-load tracker',
    minutes: 13,
    goals: [
      'Choose a project question your own training data can answer',
      'Design the log: columns, units, rest days and missing days',
      'Write a one-page plan with a success rule and a privacy line',
    ],
    steps: [
      {
        say: 'This unit is one project, yours to keep: a training-load tracker built on your own workouts, checked honestly and shown to someone. Today we plan it.',
        board: {
          title: 'Your Project: A Training-Load Tracker',
          lines: [
            'Six weeks of your own sessions, in a spreadsheet',
            'Weekly load, acute-to-chronic ratio, monotony',
            'Compared with how you felt',
            'Finished as a one-page report and a 30-second talk',
          ],
        },
      },
      { say: 'Any training counts: runs, gym sessions, a sport, brisk walks. If you do not train now, log your daily walks. The method is the same.' },
      { say: 'You need six weeks of data. Many phones and watches already hold your past workouts. If not, start a log today and use a notebook for the gaps.' },
      {
        say: 'Start with a question the data can answer. A good one is narrow, honest and checkable.',
        board: {
          title: 'A good project question',
          lines: [
            'Weak: "Am I fit?"',
            'Weak: "Will I get hurt?"',
            'Good: "Does my weekly load build steadily?"',
            'Good: "Do my high-ratio weeks match tired days?"',
          ],
        },
      },
      {
        check: {
          ask: 'Why is "Will I get hurt?" a weak project question?',
          replies: ['It is too personal', 'Injuries are rare and many-caused; six weeks of one person cannot answer it', 'Spreadsheets cannot do injuries', 'It is too easy'],
          right: 1,
          why: 'Lesson 2 showed even good team models raise many false alarms. One person over six weeks cannot test injury risk. A question about patterns in your own load can be answered.',
        },
      },
      {
        say: 'Next, design the log. Decide the columns and units now, before you collect, so every row is the same.',
        board: {
          title: 'The log, one row a day',
          lines: [
            'Date · activity · minutes · effort 0–10',
            'Load = effort × minutes',
            'Sleep hours · how I felt 1–5 · a note',
            'Rest day: 0. Missing day: blank, and marked',
          ],
        },
      },
      { say: 'Rate effort about 30 minutes after a session, as in lesson 2. Rate the whole session, not the hardest moment. Use the same scale every time.' },
      { say: 'Next, the measures, all from earlier lessons: weekly load, an uncoupled acute-to-chronic ratio, and monotony and strain. Write which method you use.' },
      {
        say: 'Then a success rule, written now, before you see any results. It keeps you honest later.',
        board: {
          title: 'Success rule and schedule',
          lines: [
            'Done: six weeks logged, under 10% days missing',
            'Every formula checked by hand once',
            'One chart, one page, one 30-second talk',
            'Steps: plan, build, check, finish',
          ],
        },
      },
      { say: 'A safety line too. This tracker describes your training. It is not medical advice. If something hurts, stop and see a doctor or a physical therapist.' },
      { say: 'And do not train harder to make the chart interesting. Train as you would anyway. The project is the measurement, not the workout.' },
      {
        check: {
          ask: 'Your data includes sleep and how you felt. Who should see it when you show the project?',
          replies: ['Anyone: it is only a project', 'Only what you choose to share; you can drop personal columns from the shared copy', 'Nobody, ever', 'Your coach must see it all'],
          right: 1,
          why: 'It is your data, so you decide, just as an athlete should on a team. Share a copy without columns you would rather keep private. That is the same rule from lesson 9, applied to you.',
        },
      },
      { say: 'Give each step a date. Four sittings, about a week apart, fits most lives. Put them in your calendar now.' },
      { say: 'Come to the demonstration table. Hana has a first-draft plan from last year\'s student. Let us mend it together.' },
      {
        lab: {
          title: 'Mend a project plan',
          at: 0,
          intro: 'Come to the demonstration table. Hana has a one-page plan from a past student, with three problems in it.',
          steps: [
            {
              do: 'Read the question',
              see: 'It says: "Find out if I am overtraining." Under it, a log with columns for date, minutes and "how hard", with no scale given.',
            },
            {
              do: 'Fix the question',
              ask: 'Which version can six weeks of data answer?',
              replies: ['Am I overtraining?', 'Which weeks had a ratio above 1.3, and how did I feel those weeks?', 'Will I get injured this year?'],
              right: 1,
              why: 'It names a measure, a threshold and a comparison, all from data the log will hold. "Overtraining" is a medical idea the log cannot diagnose.',
            },
            {
              do: 'Fix the effort column',
              see: 'You change "how hard" to "effort 0–10, rated 30 minutes after", and add a rule: rest days are 0, missing days are blank and marked.',
            },
            {
              do: 'Read the success line',
              see: 'It says: "Success: the chart looks good." You replace it with numbers: six weeks, under 10% missing, every formula hand-checked, one page.',
            },
          ],
          record: 'Write your own project question, the log\'s columns and your success rule.',
          after: 'A plan with numbers in it is a plan you can finish. Now it is your turn.',
        },
      },
      { say: 'One quick number for your success rule, so you know exactly how many missing days you can allow.' },
      {
        solve: {
          title: 'How big is the log?',
          prompt: 'Your plan is six weeks, one row a day. Your success rule allows under 10% of days missing. What is the largest whole number of days you may miss and still pass?',
          answer: 4,
          hints: [
            'Six weeks is 6 × 7 = 42 days.',
            '10% of 42 is 4.2. "Under 10%" means fewer than 4.2 whole days.',
          ],
          solution: '6 × 7 = 42 days. 10% of 42 = 4.2. The largest whole number under 4.2 is 4 days.',
        },
      },
      {
        note: {
          prompt: 'Write your one-page plan in short: question, data source, columns and units, measures, success rule, safety line, privacy line.',
          example: 'Question: does my weekly load build steadily, and do high-ratio weeks match tired days? Data: my watch plus a notebook. Columns: date, activity, minutes, effort 0–10, sleep, felt 1–5. Success: 42 days, ≤ 4 missing.',
        },
      },
      { pause: 'Any questions about your plan? Settle the question and the columns now; they are hard to change later.' },
    ],
    recap: [
      'The project: six weeks of your own training in a tracker, with load, ratio and monotony, compared with how you felt.',
      'Ask a narrow question your data can answer, not "will I get hurt?"',
      'Fix the columns and units first: effort 0–10, rest days as 0, missing days blank and marked.',
      'Write a success rule now, a safety line and a privacy line, and train as you would anyway.',
    ],
    words: [
      { term: 'project question', means: 'the narrow, checkable question the whole project sets out to answer' },
      { term: 'data source', means: 'where the numbers come from: a watch, a phone app, a notebook' },
      { term: 'success rule', means: 'the bar for calling the project done, written before any results' },
      { term: 'privacy line', means: 'a written rule for what personal data is shared, with whom' },
    ],
    homework: {
      deed: 'Write the one-page plan for your training-load tracker',
      how: '1. Write your project question in one sentence. 2. Name your data source and check that it holds, or will hold, six weeks. 3. List the columns with units, and the rules for rest days and missing days. 4. Name the measures and methods (uncoupled ratio, monotony). 5. Write your success rule, a safety line and a privacy line. 6. Start the spreadsheet with its column headers and today\'s row. Keep the page; every lesson in this unit uses it. About 30 minutes.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'sa302-14',
    title: 'Project, step 2: build the tracker sheet',
    minutes: 13,
    goals: [
      'Fill the daily log and compute each day\'s load with a formula',
      'Roll days into weeks and compute the ratio, monotony and strain',
      'Make one clear chart of weekly load and the ratio',
    ],
    steps: [
      {
        say: 'Today you build. By the end the sheet holds your six weeks and computes every measure from your plan on its own.',
        board: {
          title: 'Build the Tracker',
          lines: [
            'Tab 1: Log, one row a day',
            'Tab 2: Weeks, one row a week',
            'Tab 3: Chart',
            'Tab 4: Notes, with methods and a change log',
          ],
        },
      },
      { say: 'Tabs keep jobs apart. The Log is raw data you only type into. The Weeks tab only computes. Nobody should ever type over a formula.' },
      {
        say: 'Here are the Log formulas. They work in Google Sheets and in Excel.',
        board: {
          title: 'The Log tab',
          lines: [
            'A date · B activity · C minutes · D effort',
            'E load:  =C2*D2',
            'F week:  =ISOWEEKNUM(A2)',
            'Fill down. Rest days: C and D are 0',
          ],
        },
      },
      { say: 'ISOWEEKNUM gives a week number that starts on Monday. If you train across New Year, the numbers restart, so add the year beside it.' },
      {
        say: 'On the Weeks tab, add up each week\'s loads with SUMIF, then compute the ratio from the four weeks before.',
        board: {
          title: 'The Weeks tab',
          lines: [
            'B total:   =SUMIF(Log!F:F, A2, Log!E:E)',
            'C6 chronic: =AVERAGE(B2:B5)  (weeks 1–4)',
            'D6 ratio:   =B6/C6  (week 5)',
            'Ratio starts in week 5; weeks 1–4 have none',
          ],
        },
      },
      {
        check: {
          ask: 'Week 5\'s ratio uses the four weeks before it. Which cells should its chronic average cover, if weeks 1 to 5 are in rows 2 to 6?',
          replies: ['B2:B6', 'B2:B5', 'B3:B6', 'B6 only'],
          right: 1,
          why: 'Rows 2 to 5 hold weeks 1 to 4, the four before week 5. Including B6 would make it coupled. That one cell is the whole difference from lesson 6.',
        },
      },
      {
        say: 'Monotony needs the daily loads of one week. Average them and divide by their spread. Pick one spread formula and write it in Notes.',
        board: {
          title: 'Monotony and strain',
          lines: [
            'Mean:  =AVERAGEIF(Log!F:F, A2, Log!E:E)',
            'Spread: STDEV.P of that week\'s 7 loads',
            'Monotony = mean ÷ spread',
            'Strain = weekly total × monotony',
          ],
        },
      },
      { say: 'STDEV.P treats the seven days as the whole week. STDEV.S treats them as a sample and gives a slightly bigger spread. Either is fine; say which.' },
      { say: 'The chart: weekly load as columns, the ratio as a line on a second axis. Label both axes with units, and put the dates on the bottom.' },
      { say: 'Keep the chart plain. One color for load, one for the ratio, a light band from 0.8 to 1.3 if you want a guide. No 3-D, no shadows.' },
      {
        check: {
          ask: 'Your monotony shows #DIV/0! for one week. What is the most likely cause?',
          replies: ['Every day that week had the same load, so the spread is 0', 'The week had too much load', 'ISOWEEKNUM is broken', 'Monotony cannot be computed'],
          right: 0,
          why: 'Dividing by a spread of zero fails. Seven identical days, or a week of all blanks, will do it. Check that week\'s rows, and note in the sheet what you did about it.',
        },
      },
      { say: 'Write the Notes tab as you go: the date you built it, each method, and where the data came from. Future you will need it next lesson.' },
      { say: 'Save a dated copy at the end of each sitting. If a change goes wrong next week, you can always go back.' },
      { say: 'Two worked numbers on paper, so you can check your sheet against them.' },
      {
        solve: {
          title: 'Week 5\'s ratio',
          prompt: 'Your weekly loads for weeks 1 to 4 are 1,200, 1,500, 1,300 and 1,400. Week 5 is 2,100. What is week 5\'s uncoupled acute-to-chronic ratio? Round to two decimals.',
          answer: 1.56,
          tolerance: 0.005,
          hints: [
            'Chronic = the average of weeks 1 to 4 = 5,400 ÷ 4 = 1,350.',
            'Ratio = 2,100 ÷ 1,350.',
          ],
          solution: 'Chronic = (1,200 + 1,500 + 1,300 + 1,400) ÷ 4 = 1,350. Ratio = 2,100 ÷ 1,350 = 1.556, so 1.56.',
          after: 'If your sheet gives the same with these numbers typed in, your formulas are right.',
        },
      },
      {
        solve: {
          title: 'A day\'s load',
          prompt: 'You ran for 48 minutes and rated it 6 out of 10 thirty minutes later. What load goes in column E?',
          answer: 288,
          unit: 'units',
          hints: [
            'Load = effort × minutes.',
            '6 × 48.',
          ],
          solution: '6 × 48 = 288 units.',
        },
      },
      {
        explain: {
          ask: 'Explain why the tracker keeps the raw log on one tab and the computed weeks on another.',
          look: ['raw', 'formula', 'type', 'separate', 'check', 'overwrite'],
          model: 'The Log holds only what I typed, so I can always go back to the raw numbers. The Weeks tab only computes from it, so I never type over a formula by mistake, and if a number looks wrong I can trace it back to the rows it came from.',
        },
      },
      { pause: 'Any questions on the formulas? Bring your sheet to the next lesson, where we try to break it.' },
    ],
    recap: [
      'Four tabs: Log (typed), Weeks (computed), Chart, Notes. Never type over a formula.',
      'Load = effort × minutes; ISOWEEKNUM groups days into weeks; SUMIF totals each week.',
      'The uncoupled ratio divides a week by the average of the four before; monotony is mean over spread.',
      'One plain chart: load as columns, ratio as a line, units on both axes.',
    ],
    words: [
      { term: 'ISOWEEKNUM', means: 'a spreadsheet function giving the week number, weeks starting on Monday' },
      { term: 'SUMIF', means: 'a spreadsheet function that adds the cells whose matching cell meets a condition' },
      { term: 'STDEV.P', means: 'the spreadsheet\'s standard deviation for a whole set, not a sample' },
      { term: 'second axis', means: 'a chart\'s extra scale on the right, for a measure in other units' },
      { term: '#DIV/0!', means: 'the error a spreadsheet shows when a formula divides by zero' },
    ],
    homework: {
      deed: 'Build the tracker: log, weeks, measures and one chart',
      how: '1. Put every session you have so far, up to six weeks, into the Log tab (keep adding rows until you reach six): date, activity, minutes, effort, load, week. Rest days are 0; missing days blank and marked. 2. On the Weeks tab, total each week, then compute the uncoupled ratio from week 5, and monotony and strain. 3. Make one chart: weekly load as columns, the ratio as a line. 4. Write the methods and sources on the Notes tab. Save the sheet with today\'s date in its name. About 45 minutes.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'sa302-15',
    title: 'Project, step 3: check and improve the tracker',
    minutes: 13,
    goals: [
      'Audit the tracker: hand-check formulas, hunt typos, blanks and spikes',
      'Compare your load with how you felt, honest about a small sample',
      'Make one improvement and record it in a change log',
    ],
    steps: [
      {
        say: 'Today you try to break your own tracker. Every analyst\'s first version has a mistake in it. The good ones find it before anyone else does.',
        board: {
          title: 'Check and Improve',
          lines: [
            '1. Hand-check one row of every formula',
            '2. Hunt typos, blanks and spikes in the Log',
            '3. Compare load with how you felt',
            '4. Improve one thing, and log the change',
          ],
        },
      },
      { say: 'First, hand-checks. Pick one day, one week and one ratio. Work each with a calculator and compare it with the sheet. Write the check in Notes.' },
      {
        say: 'Second, the Log. Sort by load, biggest first. Typos hide at the top: 450 minutes where you meant 45 makes one day look like a marathon.',
        board: {
          title: 'Typos sort to the top',
          lines: [
            'Sort the Log by load, largest first',
            '45 min typed as 450 → load × 10',
            'Effort typed as 70 instead of 7',
            'Then count blanks: how many days missing?',
          ],
        },
      },
      {
        check: {
          ask: 'One week\'s monotony is far higher than all the others. What do you check first?',
          replies: ['Whether you trained too much', 'Whether rest days in that week were typed as blanks instead of 0', 'Whether the chart color is right', 'Nothing; it is real'],
          right: 1,
          why: 'Lesson 6\'s bug: blanks are skipped, so the week looks like fewer, identical days. Check the cells before you believe the athlete changed, even when the athlete is you.',
        },
      },
      { say: 'Fix each typo in the Log, never on the Weeks tab. The fix then flows through every formula, and the raw data stays the one true copy.' },
      { say: 'Third, does your load tell you anything? Put the ratio beside your average "how I felt" each week, and look at the two together.' },
      {
        say: 'Be honest about what six weeks can show. That is only two ratios, weeks 5 and 6. You can describe them. You cannot prove a pattern from two.',
        board: {
          title: 'Load and feel: what you may say',
          lines: [
            'Six weeks = two ratios, weeks 5 and 6',
            'You may say: "Week 5 jumped, and I felt worse"',
            'You may not say: "High ratios make me tired"',
            'Keep logging to learn more',
          ],
        },
      },
      { say: 'Day by day you have more points: 42 days of load and feel. A scatter of load against the next morning\'s feel is fair to make, with its count shown.' },
      {
        check: {
          ask: 'Your scatter of daily load against next-day feel shows a slight downward slope across 42 days. What is the honest summary?',
          replies: ['Hard days make me feel worse the next day, proven', 'A slight hint that hard days come before worse ones; 42 days of one person is small', 'There is no link', 'Feel is not data'],
          right: 1,
          why: 'It reports the hint and its limit. Sleep, work and weather also change how you feel, and one person over six weeks cannot rule them out.',
        },
      },
      {
        say: 'Fourth, improve one thing. One. Then write a change log entry: the date, what you changed, why, and what it did to the numbers.',
        board: {
          title: 'One improvement, logged',
          lines: [
            'Ideas: a weighted average beside the ratio',
            'Mark missing days in red automatically',
            'A cleaner chart with a 0.8–1.3 band',
            'Log: date · change · why · effect',
          ],
        },
      },
      { say: 'A weighted average from lesson 6 is a good choice: put it beside the ratio and see where the two disagree.' },
      { say: 'Why only one? Change three things at once and you cannot tell which one moved the numbers. That is true in a club\'s system, too.' },
      { say: 'Fixing a typo changes your past results. That is fine. Write it down, and never quietly change data to make a chart look better.' },
      { say: 'Let us work one typo through on paper, and then write a change log entry.' },
      {
        solve: {
          title: 'The cost of a typo',
          prompt: 'A week\'s total reads 4,330. You find one run typed as 450 minutes at effort 6; it was really 45 minutes. What is the corrected weekly total?',
          answer: 1900,
          tolerance: 1,
          unit: 'units',
          hints: [
            'The wrong load was 6 × 450 = 2,700. The right one is 6 × 45 = 270.',
            '4,330 − 2,700 + 270.',
          ],
          solution: 'Wrong load 6 × 450 = 2,700; right load 6 × 45 = 270. 4,330 − 2,700 + 270 = 1,900. One typo had more than doubled the week.',
          after: 'And every ratio whose four-week average holds that week changes too. One typo travels.',
        },
      },
      { say: 'Now the change log entry for a fix like that one. Short, dated and exact.' },
      {
        code: {
          title: 'A change log entry',
          kind: 'write',
          prompt: 'Write one change log entry for your tracker: the date, what you changed, why, and the effect on a number. Two to five sentences.',
          starter: 'Fixed stuff.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Has a date (a month name or numbers like 12/6)', uses: '\\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\b|\\d{1,2}/\\d{1,2}', flags: 'i' },
            { name: 'Says why (because, since, so that)', uses: '\\b(because|since|so that)\\b', flags: 'i' },
            { name: 'Gives the effect on a number', uses: '\\d.*\\b(from|to)\\b.*\\d', flags: 'i' },
          ],
          hints: [
            'Start with the date and the change in one sentence.',
            'Try: December 6: corrected the run on ___ from ___ to ___ minutes, because ___. Week ___\'s total fell from ___ to ___.',
          ],
          solution: 'December 6: corrected the run on November 18 from 450 to 45 minutes, because I typed an extra zero. Week 3\'s total fell from 4,330 to 1,900, and week 5\'s ratio rose from 0.98 to 1.21.',
          review: 'Look for a date, the exact change, the reason, and the effect on at least one number, short enough to scan.',
          after: 'Anyone can now see what you changed and why. That is how professionals keep a model honest.',
        },
      },
      {
        note: {
          prompt: 'List what your audit found: each hand-check, each typo or blank fixed, and the one improvement you made.',
          example: 'Hand-checked day 12, week 3 and week 5\'s ratio: all matched. Fixed one 450-minute typo and two blank rest days. Improvement: missing days now turn red.',
        },
      },
      { pause: 'Any questions? Next time we finish it and show it to someone.' },
    ],
    recap: [
      'Hand-check one row of every formula, sort the Log to find typos, and count missing days.',
      'Six weeks gives two ratios: describe them, do not claim a pattern. A daily scatter is fair with its count shown.',
      'Improve one thing at a time, and write each change in a dated change log.',
      'Fixing an error is good; quietly changing data to look better is never allowed.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of a sheet or model for errors before anyone relies on it' },
      { term: 'hand-check', means: 'working one result by calculator to confirm a formula' },
      { term: 'scatter chart', means: 'a chart with one dot per pair of values, to look for a link' },
      { term: 'change log', means: 'a dated list of every change made, why, and its effect' },
    ],
    homework: {
      deed: 'Audit your tracker, fix what you find and log one improvement',
      how: '1. Hand-check one day\'s load, one week\'s total and one ratio, and write the results in Notes. 2. Sort the Log by load and fix any typos; count blanks and mark missing days. 3. Make a scatter of daily load against next-day feel, with the number of days in its title. 4. Write two honest sentences on what it shows and cannot show. 5. Make one improvement and write a change log entry. Save a new dated copy. About 40 minutes.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'sa302-16',
    title: 'Project, step 4: finish, show it and what next',
    minutes: 14,
    goals: [
      'Finish a one-page report with one chart and honest limits',
      'Say the finding in thirty seconds and name the project on a résumé',
      'Choose the next skill and the next data set to learn on',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today your tracker becomes something you can show: a page, a thirty-second talk and a line on your résumé.',
        board: {
          title: 'Finish and Show',
          lines: [
            'One page: question, data, method, result, limits',
            'One chart, labeled, with its count of days',
            'Thirty seconds, said aloud',
            'A résumé line, a portfolio link, an interview story',
          ],
        },
      },
      {
        say: 'The page has the same parts every analyst report has. Keep each part short. White space helps a reader.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question: one sentence',
            'Data: source, days, missing days, how cleaned',
            'Method: load, uncoupled ratio, monotony',
            'Result: two or three sentences, one chart',
            'Limits and next step',
          ],
        },
      },
      { say: 'The limits line is where you earn trust: one person, six weeks, effort ratings are subjective, two ratios only. Say it plainly, not in tiny type.' },
      { say: 'Then the thirty seconds, exactly as in lesson 4: the bottom line, one number with a comparison, how sure you are, and the next step.' },
      {
        check: {
          ask: 'Which is the best opening for your thirty-second talk?',
          replies: ['I used ISOWEEKNUM and SUMIF', 'My load built steadily except week 5, 56% above my usual, and I felt it', 'Training load is a very interesting field', 'I logged a lot of data'],
          right: 1,
          why: 'It leads with the finding, gives one number with a comparison, and ties it to something real. Tools and enthusiasm come later, if at all.',
        },
      },
      {
        say: 'A résumé line names what you built, the tools, how you checked it and a real number. No hype words.',
        board: {
          title: 'A résumé line',
          lines: [
            'Built a training-load tracker in Google Sheets',
            'from 42 days of my own workout data:',
            'weekly load, acute-to-chronic ratio, monotony;',
            'audited formulas by hand and kept a change log',
          ],
        },
      },
      { say: 'Keep it true. "Built" and "audited" are fine. "Predicted injuries" is not, because the project did not do that.' },
      { say: 'For a portfolio, share a copy of the sheet as view-only, with any private columns removed, and attach the one-page report as a PDF.' },
      {
        say: 'In an interview, tell it as a short story: the situation, the task, what you did, the result. Interviewers call that STAR.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: I wanted to see if my training built steadily',
            'Task: track six weeks and measure load',
            'Action: built, audited, fixed a typo that doubled a week',
            'Result: found one spike, changed how I plan weeks',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "What went wrong?" Which answer helps you most?',
          replies: ['Nothing went wrong', 'A typo doubled a week; I found it by sorting, fixed it and now hand-check formulas', 'The spreadsheet was bad', 'I ran out of time'],
          right: 1,
          why: 'A real mistake, how you found it and what you changed shows exactly the habit teams hire for: checking your own work.',
        },
      },
      { say: 'Now, what next. Spreadsheets take you far. The next tools most teams use are Python with pandas, or R, and SQL to pull data from a database.' },
      { say: 'Free real data to learn on: Metrica Sports\' sample tracking games, StatsBomb\'s open event data, and the NFL\'s Big Data Bowl tracking data on Kaggle.' },
      { say: 'A good first code project: redo lesson 5 in Python, computing speed and high-speed distance from one of those tracking files.' },
      { say: 'And keep reading sports science with care. Load research is lively and still argued over. Read the methods, not just the headline.' },
      { say: 'Let us finish with two short pieces of work: how many words your talk can hold, and your résumé line.' },
      {
        solve: {
          title: 'How long is thirty seconds?',
          prompt: 'Your project talk must fit in thirty seconds. People speak at about 150 words a minute. About how many words can the talk hold?',
          answer: 75,
          unit: 'words',
          hints: [
            'Thirty seconds is half a minute.',
            '150 × 0.5.',
          ],
          solution: '150 words a minute × 0.5 minute = 75 words. Aim a little under, about 65, to leave room to breathe. Write it out and count.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your tracker project: start with a past-tense verb, name the tool, give a real number, and say how you checked your work. One or two sentences, 20 to 45 words, no hype words.',
          starter: 'Passionate, highly motivated data lover who is amazing with spreadsheets and analytics.',
          tests: [
            { name: '20 to 45 words', words: [20, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a past-tense verb (Built, Created, Designed, Tracked …)', uses: '^\\s*(Built|Created|Designed|Tracked|Developed|Made|Logged|Analyzed)\\b' },
            { name: 'Names a tool (Sheets, Excel, spreadsheet)', uses: 'sheets|excel|spreadsheet', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says how you checked it (audit, checked, verified, change log)', uses: 'audit|check|verif|change log', flags: 'i' },
            { name: 'No hype words (passionate, amazing, highly motivated, guru, ninja)', lacks: 'passionate|amazing|highly motivated|guru|ninja|rockstar', flags: 'i' },
          ],
          hints: [
            'Begin with "Built" and name what you built and where.',
            'Try: Built a training-load tracker in ___ from ___ days of my own workout data, computing ___; audited every formula by hand and kept a change log.',
          ],
          solution: 'Built a training-load tracker in Google Sheets from 42 days of my own workout data, computing weekly load, acute-to-chronic ratio and monotony; audited every formula by hand and kept a dated change log.',
          review: 'Look for a past-tense verb first, the tool, a real number, the check, and no hype.',
          after: 'That line is true, specific and checkable. It will start a good conversation.',
        },
      },
      {
        explain: {
          ask: 'Explain what you would learn next after this class, and which free data set you would practice it on, and why.',
          look: ['Python', 'pandas', 'R', 'SQL', 'data', 'tracking'],
          model: 'I would learn Python with pandas, because most club analysts use it to clean and total tracking files far bigger than a spreadsheet can hold. I would practice on Metrica Sports\' free sample games, redoing my speed and distance work from this class in code.',
        },
      },
      { pause: 'Any last questions? You came in reading numbers and you leave able to explain them to a coach. Now go and tell the truth about the game.' },
    ],
    recap: [
      'The one-page report: question, data, method, result with one chart, and plain limits.',
      'Thirty seconds: bottom line, one number with a comparison, how sure, next step.',
      'A résumé line names what you built, the tool, a real number and how you checked it; tell it in an interview as STAR.',
      'Next: Python with pandas or R, SQL, and free tracking data such as Metrica\'s samples or the Big Data Bowl.',
    ],
    words: [
      { term: 'limits line', means: 'a plain statement of what the project cannot show' },
      { term: 'portfolio', means: 'a shareable collection of your work for employers' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for telling a work story in an interview' },
      { term: 'pandas', means: 'a free Python library for working with tables of data' },
      { term: 'Big Data Bowl', means: 'a yearly NFL analytics competition on Kaggle with free player tracking data' },
    ],
    homework: {
      deed: 'Finish the report, record your 30-second talk and write the résumé line',
      how: '1. Write the one-page report: question, data, method, result with one chart, limits and next step. Export it as a PDF. 2. Make a view-only copy of the sheet without any columns you want private. 3. Write your résumé bullet. 4. Record yourself on your phone giving the thirty-second talk; keep the best take. 5. Send the PDF to one person and ask what was unclear. 6. Write one line on what you will learn next. About 45 minutes.',
      link: 'https://www.kaggle.com/competitions?search=big+data+bowl',
    },
  },
];

export const EXAM = [
  {
    ask: 'A tracker shows a player moving 9 m east and 12 m north in 3 seconds. What is her average speed?',
    replies: ['5 m/s', '7 m/s', '3 m/s', '21 m/s'],
    right: 0,
    why: 'The straight-line distance is √(9² + 12²) = √225 = 15 m. 15 m in 3 s is 5 m/s. Adding 9 + 12 would give the wrong path.',
  },
  {
    ask: 'A player\'s speed is 9 m/s. Which is her speed in kilometers an hour?',
    replies: ['2.5 km/h', '9 km/h', '25 km/h', '32.4 km/h'],
    right: 3,
    why: 'To convert meters per second to km/h, multiply by 3.6: 9 × 3.6 = 32.4. Dividing by 3.6 would go the other way.',
  },
  {
    ask: 'One speed reading in a stream of ten shows an impossible spike. Why not just total the distance anyway?',
    replies: ['Totals ignore speed', 'Errors average out to zero', 'A spike adds to the sum and inflates the total', 'A spike lowers the total'],
    right: 2,
    why: 'Total distance is a sum of speed times time. A glitch adds a false amount to the sum instead of cancelling, so clean the data first.',
  },
  {
    ask: 'A watch measures one runner\'s distance as exactly 5% too long every time. What is true of it?',
    replies: ['It is reliable but not fully valid', 'It is valid but not reliable', 'It is neither reliable nor valid', 'It is both reliable and valid'],
    right: 0,
    why: 'Always the same error means it is consistent (reliable). But it does not give the true distance (not fully valid). You can compare runs with it, not trust the number.',
  },
  {
    ask: 'An athlete rates a 50-minute session 8 out of 10. What is the session load?',
    replies: ['58', '6.25', '400', '160'],
    right: 2,
    why: 'Session load is effort rating times minutes: 8 × 50 = 400 units.',
  },
  {
    ask: 'The previous four weeks\' loads were 1800, 2000, 2200 and 2000. This week is 2600. What is the acute-to-chronic ratio?',
    replies: ['0.77', '1.3', '1.1', '1.5'],
    right: 1,
    why: 'Chronic is the four-week average: 8000 ÷ 4 = 2000. Acute is 2600. 2600 ÷ 2000 = 1.3.',
  },
  {
    ask: 'An athlete\'s resting heart rate baseline is 50 ± 2. This morning it is 56. Which is true?',
    replies: ['It is normal, the variation is small', 'Resting heart rate cannot be compared', 'It is 6 SDs below her usual', 'It is 3 SDs above her usual, worth a check-in'],
    right: 3,
    why: 'z = (56 − 50) ÷ 2 = 3, three standard deviations above her own normal. That is a reason to ask how she feels, not a diagnosis.',
  },
  {
    ask: 'A risk model flags many athletes, and most of the flagged turn out healthy. Injuries are rare. Which explains it?',
    replies: ['The model is certainly broken', 'Even a good model has many false alarms when the event is rare', 'Healthy athletes are always flagged', 'The flags prove injuries are hidden'],
    right: 1,
    why: 'When few athletes get hurt, the healthy outnumber the injured, so even a small false-alarm rate yields many false flags. That is why a flag is a prompt, not a verdict.',
  },
  {
    ask: 'With weights 0.5 for shooting and 0.5 for defense, A scores 8 and 6 and B scores 7 and 7. If a small weight change flips who wins, what should you conclude?',
    replies: ['A is much better', 'B is much better', 'The weights are wrong', 'It is a toss-up; decide on other factors'],
    right: 3,
    why: 'A and B tie at 7.0 on those weights. A choice that flips with small weight changes is not robust. Say it is a toss-up and decide on things like fit or health.',
  },
  {
    ask: 'You will tell a coach about a lineup finding from only 15 games. Which message is best?',
    replies: ['It is proven: bench them', 'The regression coefficient is significant', 'I recommend a short trial: they are down 6 per 100 possessions, but it is only 15 games, so call it a hint', 'Nothing can be said from 15 games'],
    right: 2,
    why: 'It gives a recommendation, one number with a comparison, an honest note about the small sample and a small next step. The others overclaim, use jargon or say nothing useful.',
  },
  {
    ask: 'A winger is above the 7.0 m/s sprint band for 18 readings in a row at ten readings a second. How should it be counted?',
    replies: ['18 sprints', '1.8 sprints', 'One sprint effort lasting 1.8 seconds', 'No sprint, since 18 is under 25'],
    right: 2,
    why: 'An effort is one continuous run above the band. Eighteen readings at ten a second is one sprint of 1.8 seconds. Counting readings as sprints is a classic error.',
  },
  {
    ask: 'In a load spreadsheet, two rest days were left blank instead of typed as 0. What happens to that week\'s monotony?',
    replies: ['It comes out too high, because AVERAGE and STDEV skip the blanks', 'It comes out too low', 'Nothing changes', 'The sheet refuses to compute it'],
    right: 0,
    why: 'Blanks are skipped, so the sheet sees fewer, more similar days: a higher mean and a smaller spread. A rest day is 0; only a missing day is blank.',
  },
  {
    ask: 'A forward has 1.4 goals per 90 in 250 minutes; the league average is 0.3. What is the best way to rank him?',
    replies: ['First, since his rate is highest', 'Last, since he played least', 'Leave him out of the data entirely', 'Put him on a watch list and shrink his rate toward the league average'],
    right: 3,
    why: 'Two and a half games say little. Under a minutes minimum he is watched, not ranked, and a shrunk estimate gives a fair best guess until more minutes come in.',
  },
  {
    ask: 'A team\'s three-point rate rises from 32% to 36%. Which statement is correct?',
    replies: ['It rose 4%', 'It rose 4 percentage points, or 12.5% relative', 'It rose 36%', 'It rose 12.5 percentage points'],
    right: 1,
    why: '36 − 32 = 4 percentage points. Relative to 32, that is 4 ÷ 32 = 12.5%. Saying "up 4%" mixes the two.',
  },
  {
    ask: 'Week 5\'s chronic load is computed by including week 5 itself. What is this called, and what does it do to a spike?',
    replies: ['A coupled ratio; it hides part of the spike', 'An uncoupled ratio; it hides the spike', 'A coupled ratio; it doubles the spike', 'A weighted average; it removes the spike'],
    right: 0,
    why: 'Putting this week in both the top and the bottom of the ratio makes a spike raise both, so the ratio rises less. Say which method you use.',
  },
  {
    ask: 'In the morning report, a player ran 75% of the planned distance. The coach\'s note says he was subbed off early as planned. His readiness data is normal. What color?',
    replies: ['Red: far below plan', 'Amber: one sign off', 'Green, with a note that the early exit was planned', 'Leave him off the report'],
    right: 2,
    why: 'The shortfall has a planned reason and every readiness sign is normal. Find the reason before flagging, or the report cries wolf and the staff stop reading it.',
  },
  {
    ask: 'During a return to play, the head coach asks the analyst, "Is she ready for Saturday?" What is the right answer?',
    replies: ['Yes, her top speed is at 90%', 'That is the medical staff\'s decision; here are her numbers against their plan', 'No, she is not ready', 'Whatever the team needs'],
    right: 1,
    why: 'Clearance belongs to the team physician and athletic trainers. The analyst reports facts against the medical plan and points to who decides.',
  },
  {
    ask: 'An edge rusher runs the forty in 4.60. Edge rushers average 4.75 with a standard deviation of 0.10. What z-score goes on a memo where higher means better?',
    replies: ['−1.5', '+0.15', '−0.15', '+1.5'],
    right: 3,
    why: '(4.60 − 4.75) ÷ 0.10 = −1.5. Lower times are better, so flip the sign: +1.5, a forty well faster than the position average.',
  },
  {
    ask: 'A team had 70 field goal tries, 12 offensive rebounds, 14 turnovers and 25 free throw tries. About how many possessions did it have?',
    replies: ['83', '72', '96', '121'],
    right: 0,
    why: 'Possessions ≈ FGA − OREB + TOV + 0.44 × FTA = 70 − 12 + 14 + 11 = 83.',
  },
  {
    ask: 'Six weeks of your own training give two acute-to-chronic ratios, and you felt worse in the week with the higher one. What may you honestly say?',
    replies: ['High ratios make me tired, proven', 'Ratios mean nothing', 'In week 5 my load jumped and I felt worse; two weeks is too few to call it a pattern', 'I am overtraining'],
    right: 2,
    why: 'Describe what happened and name the limit. Two ratios from one person cannot prove a pattern, and a training log cannot diagnose anything medical.',
  },
];
