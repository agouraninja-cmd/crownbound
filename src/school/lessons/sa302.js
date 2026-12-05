// SA 302 — Tracking Data & Decisions. Professor Gina Mirabelli, the Press Box, in
// the Clubhouse at Laurelcrest. Four lessons and the final test; the shape is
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
];
