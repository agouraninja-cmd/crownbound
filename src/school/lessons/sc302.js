// SC 302 — Speed, Power & Conditioning. Professor Dominic Tuilagi, the Strength
// Room (the Fieldhouse, Laurelcrest). Sprint mechanics and acceleration; jumps,
// plyometrics and power; interval conditioning by energy system; testing,
// monitoring and overtraining. Its stations: 0 the demonstration table (tests and
// the monitoring sheet), 1 the lifting platforms (landings, with Mele), 2 the sled
// track (sprints and intervals). The shape of a lesson is in ./index.js.
// Neighbours: SC 301 sets the plan, the dials and the year; SC 201 the lifts;
// KIN 201 the energy systems; KIN 205 fueling and hydration.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sc302-1',
    title: 'Sprint mechanics and acceleration',
    minutes: 13,
    goals: [
      'Name the phases of a sprint and what each one needs',
      'Compute running speed from step length and step frequency',
      'Coach the body angles of a good start and drive phase',
    ],
    steps: [
      {
        say: 'Welcome to the speed half of strength coaching. In many sports the first few steps decide who gets there first.',
        board: {
          title: 'SC 302 · Lesson 1: Sprint mechanics',
          lines: [
            'Speed = step length × step frequency',
            'Phases: start · acceleration · top speed · speed endurance',
            'Today: the first two, and how to coach them',
          ],
        },
      },
      { say: 'Speed is not magic. Every step, a runner pushes on the ground. How hard, how fast and in which direction decides everything.' },
      {
        say: 'Start with the arithmetic. A runner’s speed is how far each step carries them, times how many steps they take each second.',
        board: {
          title: 'Speed from two numbers',
          lines: [
            'speed (m/s) = step length (m) × steps per second',
            'Example: 2.0 m × 4.0 steps/s = 8.0 m/s',
            '8.0 m/s = about 18 miles per hour',
            'To run faster: longer steps, quicker steps, or both',
          ],
        },
      },
      { say: 'Research on sprinters has a clear finding. The fastest runners do not swing their legs faster. They put more force into the ground in less time.' },
      {
        say: 'A sprint has phases. At the start you are slow and the job is to build speed. Later the job is to hold the speed you have built.',
        board: {
          title: 'Phases of a sprint',
          lines: [
            'Start: first 1–3 steps, explosive push from rest',
            'Acceleration: about 10–30 m, speed climbs every step',
            'Top speed: tall, fast, short contact with the ground',
            'Speed endurance: holding top speed as fatigue builds',
          ],
        },
      },
      { say: 'Acceleration is a lean. The body leans forward like a falling plank, and the legs push the ground backward to keep it from falling.' },
      {
        say: 'Look for these angles in the first steps. A straight line from the ankle of the pushing leg up through the hip to the head.',
        board: {
          title: 'The drive phase, in angles',
          lines: [
            'Body: a straight line from ankle to head, leaning forward',
            'Shin: tilted forward, foot lands near or behind the hips',
            'Push: extend the hip, knee and ankle together, fully',
            'Arms: drive back and forward hard, elbows near 90°',
            'Head: eyes down and ahead, rising slowly as speed builds',
          ],
        },
      },
      { say: 'The common fault is standing up too soon. The athlete pops tall at the third step, steps out in front of the body, and the ground pushes back.' },
      {
        check: {
          ask: 'An athlete pops upright on step two and his feet land far in front of his hips. What is the likely effect?',
          replies: ['He accelerates faster, because tall is fast', 'His feet brake him; the push goes up instead of forward', 'None; posture does not affect sprinting'],
          right: 1,
          why: 'Landing far ahead of the hips plants the foot like a brake. Upright early also sends the push upward. In the drive phase the lean carries the force forward.',
        },
      },
      {
        lab: {
          title: 'Coaching the drive phase on the sled',
          at: 2,
          intro: 'Come to the sled track. Mele is going to run ten-meter starts, and you are watching angles from the side.',
          steps: [
            {
              do: 'Watch a start with no sled',
              see: 'Mele pushes out of a crouch with a long forward lean. Her ankle, knee and hip straighten together on every push. She rises gradually, a little more with each step.',
            },
            {
              do: 'Watch a second start, standing tall',
              see: 'This time she starts from a high stance. The first steps are shorter, quicker and choppy. She is moving, but she takes more steps to reach the same speed.',
            },
            {
              do: 'Load a light sled and run again',
              see: 'With a light sled behind her, her lean is held longer. The sled makes it hard to pop up. Her strides stay powerful, and the track fills with the sound of hard pushes.',
            },
            {
              do: 'Choose the right load',
              ask: 'Mele’s body angle falls apart and her steps shorten when the sled gets heavier. What do you do?',
              replies: ['Add more weight to build toughness', 'Take weight off so the angles stay right', 'Stop sprint work for the day'],
              right: 1,
              why: 'The goal is a strong, correct push. If the angles break, the load is too heavy for the purpose. Coaches add load only while the lean and stride stay good.',
            },
          ],
          record: 'In your own words: what three things did you look for from the side as Mele started?',
          after: 'Angles first, load second. A sled is only a tool, and a bad pattern run heavy is just a bad pattern.',
        },
      },
      { say: 'The arms matter, too. They drive back and forward in time with the legs, and a loose, swinging arm wastes energy and twists the trunk.' },
      { say: 'Beginners are given plenty of rest between starts. A start is an all-out effort. If the athlete is tired, the drill turns into a jog.' },
      { say: 'Sprinting strains the hamstrings. In studies the Nordic hamstring curl lowered injury rates, so strong hamstrings belong in a speed plan.' },
      {
        solve: {
          title: 'Speed from step length and frequency',
          prompt: 'A sprinter takes steps 2.1 m long, 4.4 steps each second, at top speed. What is her speed, in meters per second?',
          answer: 9.24,
          tolerance: 0.05,
          unit: 'm/s',
          hints: [
            'Speed = step length × steps per second.',
            '2.1 × 4.4. First 2 × 4.4 = 8.8, then 0.1 × 4.4 = 0.44.',
          ],
          solution: 'Speed = 2.1 m × 4.4 steps/s = 9.24 m/s. That is about 20.7 miles per hour.',
          after: 'Speed from two numbers. Change either one and her speed changes.',
        },
      },
      {
        solve: {
          title: 'Average speed in a 40-yard dash',
          prompt: 'An athlete runs a 40-yard dash in 5.00 s. One yard is 0.9144 m. What is his average speed, in meters per second?',
          answer: 7.3,
          tolerance: 0.05,
          unit: 'm/s',
          hints: [
            'First convert 40 yards to meters: 40 × 0.9144.',
            '40 yards is 36.58 m. Divide by 5.00 s.',
          ],
          solution: '40 × 0.9144 = 36.58 m. 36.58 m ÷ 5.00 s = 7.3 m/s on average. His top speed is higher, because he starts at zero.',
          after: 'An average includes the slow start. His top speed was well above that.',
        },
      },
      {
        check: {
          ask: 'A runner’s steps are 1.9 m long and she takes 4.0 steps each second. How fast is she going?',
          replies: ['5.9 m/s', '7.6 m/s', '9.5 m/s'],
          right: 1,
          why: 'Speed = step length × frequency = 1.9 × 4.0 = 7.6 m/s. Adding the two numbers instead of multiplying gives 5.9, a unit giveaway: meters times steps per second.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a sprinter lean forward at the start and rise gradually?',
          look: ['lean', 'push', 'ground', 'forward'],
          model: 'The lean lets the legs push the ground backward, which drives the body forward. As speed builds, the body rises gradually to a tall, upright posture, which suits high speed. Standing up too early sends the push upward and wastes it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: jumps and plyometrics. That is the same push, made quicker and more explosive.' },
    ],
    recap: [
      'Speed = step length × steps per second. The fastest sprinters put more force into the ground in less time.',
      'A sprint has a start, an acceleration phase of about 10–30 m, a top-speed phase and a speed-endurance phase.',
      'In acceleration the body leans forward in a straight line, the push is full and the feet land under or behind the hips.',
      'Add sled load only while the angles and stride stay good. Rest well between sprints, and strengthen the hamstrings.',
    ],
    words: [
      { term: 'acceleration', means: 'the phase of a sprint in which speed is still climbing' },
      { term: 'step frequency', means: 'how many steps a runner takes each second' },
      { term: 'step length', means: 'the distance covered by one step' },
      { term: 'drive phase', means: 'the first steps of a sprint, with a forward lean and long pushes' },
      { term: 'top speed', means: 'the fastest speed a runner reaches, held for a few seconds' },
    ],
    homework: {
      deed: 'Film a ten-meter start from the side and mark three angles',
      how: 'Mark 10 m on a flat, safe stretch of grass or track. Warm up well, then have a friend film two starts from the side with a phone. Pause the video on the second and third steps. Note the lean, where the foot lands compared with the hips, and whether the push is complete. Write one thing to fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sc302-2',
    title: 'Jumps, plyometrics and power',
    minutes: 13,
    goals: [
      'Explain the stretch-shortening cycle and why quick contacts matter',
      'Count foot contacts and keep a session within a safe volume',
      'Estimate jump height from time in the air',
    ],
    steps: [
      {
        say: 'Strength is how much force you can make. Power is how fast you make it. Jumps are where the two meet.',
        board: {
          title: 'SC 302 · Lesson 2: Jumps and plyometrics',
          lines: [
            'Power = force × velocity',
            'Plyometrics: jumps and bounds that use the SSC',
            'SSC: the stretch-shortening cycle',
          ],
        },
      },
      { say: 'A basketball player cannot pause at the bottom of a jump. The faster the push comes after the dip, the higher he goes.' },
      {
        say: 'That is the stretch-shortening cycle. A muscle is stretched, stops for a moment, then shortens at once. Done quickly, it stores and returns energy.',
        board: {
          title: 'The stretch-shortening cycle',
          lines: [
            '1. Lowering: the muscle stretches under load',
            '2. Amortization: the brief pause between lowering and push',
            '3. Pushing: the muscle shortens and the jump begins',
            'The shorter the pause, the greater the benefit',
          ],
        },
      },
      { say: 'Think of a spring. Press and release at once, and it snaps. Press and hold, and the energy is lost as heat.' },
      { say: 'Power also needs strength. A stronger athlete has more force to put into every jump, so the strength room and the jump mat work together.' },
      { say: 'Two kinds of jumps follow. A fast one has a ground contact under about a quarter of a second, as in a hop. A slow one is a countermovement jump.' },
      {
        say: 'Intensity runs from gentle to hard. Start at the bottom of the ladder. Landing well matters more than height.',
        board: {
          title: 'Plyometric intensity, low to high',
          lines: [
            'Low: skips, jump rope, pogo hops',
            'Medium: box jumps, hurdle hops, standing long jumps',
            'High: bounding, depth jumps from a box',
            'Progress only when landings stay quiet and controlled',
          ],
        },
      },
      {
        check: {
          ask: 'Which jump would a coach give a beginner on day one?',
          replies: ['Depth jumps from a 40 inch box', 'Pogo hops and skips on a soft surface, landing quietly', 'Maximum bounding for 100 meters'],
          right: 1,
          why: 'Beginners start with low-intensity jumps and learn to land. Depth jumps and long bounds put large forces through the joints and come later.',
        },
      },
      {
        lab: {
          title: 'The landing check',
          at: 1,
          intro: 'Come over to the lifting platforms. Mele has a low box and a mat. Before anyone jumps high, they land well.',
          steps: [
            {
              do: 'Watch a good landing from a 12 inch box',
              see: 'Mele steps off, lands softly on both feet at once, hips back, knees over the toes, chest tall. The landing is nearly silent.',
            },
            {
              do: 'Watch a poor landing',
              see: 'Now a stiff landing: straight legs, feet slap, and her knees drift inward. You hear a loud thump.',
            },
            {
              do: 'Choose the cue that helps',
              ask: 'Which cue best fixes a loud, stiff landing?',
              replies: ['Jump higher', 'Land quietly, hips back, and bend like you are catching the floor', 'Keep your legs straight'],
              right: 1,
              why: 'A quiet landing means the legs are absorbing force. Bending at the hips and knees spreads the load over big muscles instead of the joints.',
            },
            {
              do: 'Decide who may progress',
              ask: 'An athlete lands quietly from 12 inches, with knees steady. What next?',
              replies: ['Move straight to a 40 inch depth jump', 'Add a small step: a slightly higher box or a short hop series', 'Never jump again'],
              right: 1,
              why: 'Progress in small steps, while the landing stays quiet and the knees steady. A big leap in height is how landing injuries happen.',
            },
          ],
          record: 'In your own words: how do you know an athlete is ready to jump higher?',
          after: 'No one needs a high box to get good at jumping. A great landing from a low one is already power training.',
        },
      },
      {
        say: 'Count foot contacts. Every landing is a contact, and the total number in a session is the main dose. More is not better.',
        board: {
          title: 'Foot contacts per session (a common guide)',
          lines: [
            'Beginner: about 80–100',
            'Intermediate: about 100–120',
            'Advanced: about 120–140',
            'Rest 48–72 hours between sessions of the same kind',
          ],
        },
      },
      { say: 'Quality beats quantity. Rest fully between sets, so every jump is fast. A tired jump is a slow, sloppy jump and an injury risk.' },
      {
        check: {
          ask: 'A coach runs a hard jump session on Monday. When is the earliest sensible time for the next hard one?',
          replies: ['Tuesday, because jumps are quick', 'Wednesday or Thursday, 48 to 72 hours later', 'The same day, in the evening'],
          right: 1,
          why: 'Hard jumping loads muscles, tendons and joints, which need about 48 to 72 hours to recover. Monday to Wednesday or Thursday fits.',
        },
      },
      { say: 'The old rule said an athlete must squat one and a half times his body weight first. That is only a rule of thumb. Landing control matters more.' },
      {
        solve: {
          title: 'Foot contacts in a session',
          prompt: 'A beginner does 6 jump exercises, each for 3 sets of 5 jumps. How many foot contacts is that in the session?',
          answer: 90,
          unit: 'contacts',
          hints: [
            'Jumps in one exercise: sets times jumps.',
            '3 × 5 = 15 per exercise. Times the 6 exercises. Compare with 80 to 100.',
          ],
          solution: '3 sets × 5 jumps = 15 contacts per exercise. 6 exercises × 15 = 90 contacts. That fits the beginner range of about 80 to 100.',
          after: 'Ninety contacts is plenty for a beginner. Resist the urge to add more.',
        },
      },
      {
        say: 'Here is a real way to measure a jump with nothing but a stopwatch or a phone video. Time how long the athlete is in the air.',
        board: {
          title: 'Jump height from flight time',
          lines: [
            'h = g × t² ÷ 8   (g = 9.81 m/s², t = time in the air)',
            'Example: t = 0.60 s',
            'h = 9.81 × 0.36 ÷ 8 = 0.441 m, about 44 cm',
            'Land in the same posture you took off in',
          ],
        },
      },
      {
        solve: {
          title: 'Jump height from time in the air',
          prompt: 'An athlete is in the air for 0.50 s in a vertical jump. Use `h = 9.81 × t² ÷ 8` to find the height of the jump in centimeters.',
          answer: 30.7,
          tolerance: 0.3,
          unit: 'cm',
          hints: [
            'Square the time first: 0.50 × 0.50.',
            '9.81 × 0.25 = 2.4525. Divide by 8, then multiply by 100 for centimeters.',
          ],
          solution: 't² = 0.25. 9.81 × 0.25 = 2.4525. Divide by 8: 0.3066 m, or about 30.7 cm (12 inches).',
          after: 'Half a second in the air is a 12 inch jump. A phone video at 60 frames per second can get you close.',
        },
      },
      {
        note: {
          prompt: 'Write how you would teach a beginner to land, in three short cues, and one jump you would not give on day one.',
          example: 'Land quietly. Hips back. Knees over toes. Not on day one: depth jumps.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: conditioning. How to train the engine, so the speed and power are still there in the fourth quarter.' },
    ],
    recap: [
      'Power is force times velocity. The stretch-shortening cycle stores and returns energy when the pause between lowering and pushing is short.',
      'Progress jumps from low to high intensity, only while landings stay quiet and controlled.',
      'Count foot contacts: about 80–100 for a beginner, up to 120–140 for an advanced athlete, with 48–72 hours between sessions.',
      'Jump height ≈ 9.81 × t² ÷ 8, where t is the time in the air.',
    ],
    words: [
      { term: 'plyometrics', means: 'jumps and bounds that use the stretch-shortening cycle to build power' },
      { term: 'stretch-shortening cycle', means: 'a stretch of the muscle followed at once by its shortening' },
      { term: 'amortization phase', means: 'the brief pause between lowering and pushing in a jump' },
      { term: 'foot contact', means: 'one landing on the ground, the unit used to count jump volume' },
      { term: 'power', means: 'force times velocity: how fast you can produce force' },
    ],
    homework: {
      deed: 'Measure your own jump height from a phone video',
      how: 'Warm up, then film three vertical jumps from the side on a firm, safe floor with your phone, at its highest frame rate. Step through the video and count the frames from takeoff to landing. Divide by the frames per second to get the time in the air, then use h = 9.81 × t² ÷ 8. Write your best height.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sc302-3',
    title: 'Energy-system conditioning: intervals',
    minutes: 13,
    goals: [
      'Match an interval workout to the energy system a sport uses',
      'Compute the rest from a work-to-rest ratio',
      'Set a target intensity from a measured heart rate, not a formula alone',
    ],
    steps: [
      {
        say: 'Conditioning is training the engine. The engine is not one engine, though. Different efforts burn different fuel, in different ways.',
        board: {
          title: 'SC 302 · Lesson 3: Interval conditioning',
          lines: [
            'Interval: a hard effort, then a planned rest, repeated',
            'The system trained depends on the length of the effort',
            'And the rest decides how fast the system recovers',
          ],
        },
      },
      { say: 'Back to the energy systems. Bursts of seconds use the phosphagen system. Up to a couple of minutes leans on glycolysis. Longer, the aerobic system.' },
      {
        say: 'Here is a standard guide. As the effort gets longer, the rest shrinks compared with the work. The ratio is work to rest.',
        board: {
          title: 'Intervals by energy system (typical)',
          lines: [
            'Phosphagen: 5–10 s work · rest 1:12 to 1:20',
            'Fast glycolysis: 15–30 s work · rest 1:3 to 1:5',
            'Glycolytic + aerobic: 1–3 min · rest 1:3 to 1:4',
            'Aerobic: 3 min or more · rest 1:1 to 1:3',
          ],
        },
      },
      { say: 'A ratio of 1:15 means fifteen seconds of rest for each second of work. Read the left number as the work, the right as the rest.' },
      { say: 'Why long rests for short sprints? The phosphagen system needs minutes to refill. Rush it and the next sprint is slower, and no longer trains speed.' },
      {
        say: 'Here is how a soccer player’s fall might look. Notice that each effort is chosen to match a part of the game.',
        board: {
          title: 'Sample conditioning week, soccer',
          lines: [
            'Mon: 10 × 6 s sprints, rest 90 s (speed)',
            'Wed: 6 × 30 s hard runs, rest 2 min (repeat efforts)',
            'Fri: 8 × 15 s hard / 15 s easy, 3 sets (aerobic power)',
            'Weekends: the game, and real rest',
          ],
        },
      },
      { say: 'Notice there are no long, slow runs. A game has a long aerobic base, but it is built by the practices, the games and the aerobic interval days.' },
      { say: 'Choose intervals that look like the sport. A soccer player repeats short sprints with short recoveries. A distance runner needs long, steady efforts.' },
      {
        check: {
          ask: 'A hockey shift lasts about 45 seconds of hard skating, followed by minutes on the bench. Which interval fits that best?',
          replies: ['8-second sprints, 2-minute rests', '30–60 second hard skates, rest 3 to 4 times the work', 'One 40-minute steady jog'],
          right: 1,
          why: 'A shift is a hard effort of under a minute or two, leaning on fast glycolysis with some aerobic help. Rest is a few times the work, as it is on the bench.',
        },
      },
      {
        check: {
          ask: 'A 20-second hard effort calls for a 1:4 work-to-rest ratio. How long is the rest?',
          replies: ['5 seconds', '80 seconds', '4 minutes'],
          right: 1,
          why: 'Rest = 20 × 4 = 80 seconds. The ratio’s second number multiplies the work. A 1:4 ratio is a rest four times as long as the effort.',
        },
      },
      {
        lab: {
          title: 'Sprint intervals on the track',
          at: 2,
          intro: 'Come to the sled track. Mele will run an interval set with a heart rate strap, and you will read it, and set the rest.',
          steps: [
            {
              do: 'Run a 6-second sprint',
              see: 'Mele sprints all out for six seconds. Her heart rate has barely climbed when she stops. The work was too short for the heart to follow.',
            },
            {
              do: 'Decide the rest',
              ask: 'The sprint was 6 seconds, and you want a 1:15 work-to-rest ratio. How long is the rest?',
              replies: ['15 seconds', '90 seconds', '15 minutes'],
              right: 1,
              why: 'Rest = 6 × 15 = 90 seconds. About a minute and a half lets the phosphagen system refill enough for the next sprint to be fast.',
            },
            {
              do: 'Run a 30-second hard effort',
              see: 'Now thirty seconds, hard. Her legs burn and her breathing is loud. Her heart rate climbs quickly during the effort and keeps rising a moment after she stops.',
            },
            {
              do: 'Read her recovery',
              ask: 'After two minutes of walking, her heart rate is still very high. What does that tell you?',
              replies: ['She is ready for the next effort now', 'She needs more rest, or the effort was too hard for the set', 'Nothing; heart rate does not matter'],
              right: 1,
              why: 'A heart rate that has not come down means she has not recovered. Give more rest, or shorten or soften the efforts, so quality holds.',
            },
          ],
          record: 'In your own words: how does the length of the effort change how long you rest?',
          after: 'A short sprint needs a long rest and a long effort needs a shorter one. The clock does the coaching.',
        },
      },
      {
        say: 'To set an effort by heart rate, you need a max. The formula 220 minus age is easy but rough. Real maximums can be off by ten beats or more.',
        board: {
          title: 'Estimating max heart rate',
          lines: [
            '220 − age is a crude guess: off by ±10–12 beats or more',
            'Better: a measured max from a hard, safe, all-out effort',
            'Even better: use effort too (hard, but you can say a few words)',
            'Anyone with chest pain or dizziness: stop and see a doctor',
          ],
        },
      },
      { say: 'A popular interval is fifteen seconds hard, fifteen easy, repeated for minutes. Short rests keep the heart rate up, so the aerobic system works hard.' },
      { say: 'Once you have a measured max, aim intervals at a percent of it. Hard aerobic intervals often target about 85 to 95 percent of max heart rate.' },
      {
        solve: {
          title: 'Rest for a sprint set',
          prompt: 'A coach prescribes 8-second sprints at a work-to-rest ratio of 1:12. How many seconds of rest follow each sprint?',
          answer: 96,
          unit: 'seconds',
          hints: [
            'The ratio is 1 to 12, so rest is 12 times the work.',
            '8 × 12. That is a minute and a half and a bit.',
          ],
          solution: 'Rest = 8 s × 12 = 96 seconds, about 1 minute 36. Eight sprints with that rest take 8 × 8 + 7 × 96 = 736 seconds, a little over 12 minutes.',
          after: 'Eight of those sprints are a short, fast, honest workout. Do not shorten the rest.',
        },
      },
      { say: 'Progress by adding reps, then shortening rests a little, or lengthening the efforts. Change one thing at a time, and keep a record.' },
      {
        explain: {
          ask: 'In your own words: why does a 5–10 second sprint get a rest ten or more times its length, but a 3-minute run only one to three times?',
          look: ['phosphagen', 'recover', 'aerobic', 'ratio'],
          model: 'A short sprint drains the phosphagen system, which is slow to recover, so the rest must be many times the length of the work. A 3-minute run is aerobic and leaves that store mostly intact, so a smaller work-to-rest ratio is enough.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how to tell whether any of it is working, and how to catch an athlete who is doing too much.' },
    ],
    recap: [
      'The energy system you train depends on the length of the effort. Intervals pair a hard effort with a planned rest.',
      'Typical work-to-rest ratios: phosphagen 1:12 to 1:20, fast glycolysis 1:3 to 1:5, longer efforts 1:1 to 1:4.',
      'Rest in seconds = work in seconds × the rest number of the ratio.',
      '220 minus age is only a rough guess at max heart rate, so use effort and recovery as well.',
    ],
    words: [
      { term: 'interval training', means: 'repeated hard efforts separated by planned rest' },
      { term: 'work-to-rest ratio', means: 'the length of an effort compared with the rest after it' },
      { term: 'fast glycolysis', means: 'the system that makes energy from sugar without oxygen, for efforts of seconds to a couple of minutes' },
      { term: 'max heart rate', means: 'the highest heart rate a person can reach in an all-out effort' },
      { term: 'repeat sprint ability', means: 'the ability to run sprint after sprint with little drop in speed' },
    ],
    homework: {
      deed: 'Run a 6-set interval workout and record the rest',
      how: 'On a flat, safe path, warm up for 10 minutes. Do 6 sprints of about 8 seconds at a hard but smooth pace, resting 90 seconds between them by walking. Time each one with your phone, if you can. Note whether the last was as fast as the first. If your speed drops a lot, next time lengthen the rest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sc302-4',
    title: 'Testing, monitoring and avoiding overtraining',
    minutes: 13,
    goals: [
      'Run a fair field test and read it against the athlete’s own baseline',
      'Compute a session load from time and effort',
      'Spot the early signs of too much training and know when to refer',
    ],
    steps: [
      {
        say: 'You can write the best plan in the world. If you never measure, you do not know if it works. If you never watch, you miss who is breaking down.',
        board: {
          title: 'SC 302 · Lesson 4: Testing and monitoring',
          lines: [
            'Testing: is the plan working?',
            'Monitoring: is the athlete coping with it?',
            'Both: small, simple and the same every time',
          ],
        },
      },
      { say: 'Choose a few tests that match the sport. Too many tests wear athletes out and teach you nothing extra.' },
      {
        say: 'A short list covers most sports. Every test needs a clear rule, so the number means the same thing on the next test day.',
        board: {
          title: 'Common field tests',
          lines: [
            'Speed: 10, 20 or 40 yard sprint',
            'Agility: pro agility (5-10-5) shuttle',
            'Power: vertical jump, standing broad jump',
            'Strength: a 3-5 rep estimate, not a max for every athlete',
          ],
        },
      },
      { say: 'Make the test fair: same warm-up, surface, shoes, time of day and timing method. Change any of these and the numbers are not comparable.' },
      { say: 'Timing method matters most. Hand timing runs faster than timing gates, by a tenth of a second or more. Never compare across methods.' },
      { say: 'And compare the athlete to himself first. A teammate’s number is interesting. His own number last month is what tells you if the plan is working.' },
      {
        check: {
          ask: 'A coach tests the 40 by hand in October and with gates in January, and the time seems to worsen. What is the best conclusion?',
          replies: ['The training failed', 'The methods differ, so the two numbers are not comparable', 'The athlete lost speed in the cold'],
          right: 1,
          why: 'Hand timing and gates measure differently, and hand times usually come out faster. You must use the same method, or you cannot tell what changed.',
        },
      },
      {
        lab: {
          title: 'A field test and a wellness sheet',
          at: 0,
          intro: 'Come to the demonstration table. Mele has Kai’s last four weeks on the sheet, and we are going to read it together.',
          steps: [
            {
              do: 'Read Kai’s jump scores',
              see: 'His vertical jump over four weeks, in inches: 24, 24, 23, 21. The last test was Monday after a heavy practice weekend.',
            },
            {
              do: 'Read his daily notes',
              see: 'Kai’s check-in, from 1 (bad) to 5 (great): sleep 2, soreness 2, mood 2, and a note, “legs heavy, not hungry.” Six days ago each of those was a 4.',
            },
            {
              do: 'Interpret the pattern',
              ask: 'What do the falling jump and the low scores together suggest?',
              replies: ['He is fresh and ready for a max test', 'Fatigue is building; he needs less load and more recovery', 'The vertical jump test is broken'],
              right: 1,
              why: 'A falling jump height, with poor sleep, soreness and mood, is a typical early sign of too much load. One number is a hint. Several together are a pattern.',
            },
            {
              do: 'Choose the response',
              ask: 'What is the best next step?',
              replies: ['Add a hard session to push through it', 'Cut volume for a few days, and re-check his sleep, food and stress', 'Tell him to rest for a month'],
              right: 1,
              why: 'Reduce training for a few days and look at the whole picture: sleep, food, school or work stress. If it lasts or worsens, bring in the athletic trainer or a doctor.',
            },
          ],
          record: 'In your own words: which two things on the sheet worried you first, and why?',
          after: 'Numbers plus a conversation. The sheet gave you the question, and Kai’s answers will give you the plan.',
        },
      },
      {
        say: 'To measure load without equipment, use session RPE. After each session the athlete rates the effort from 0 to 10. Multiply by the minutes.',
        board: {
          title: 'Session load (session RPE)',
          lines: [
            'load = rating of effort (0–10) × minutes',
            'Example: 45 min × effort 6 = 270 arbitrary units (AU)',
            'Add the days for a weekly load',
            'Watch for sudden jumps compared with recent weeks',
          ],
        },
      },
      { say: 'There is no magic number for a safe jump in load. Watch the pattern. A week far above the last few weeks needs care, especially for beginners.' },
      {
        solve: {
          title: 'Session load',
          prompt: 'A practice lasts 60 minutes, and the athlete rates it 7 out of 10. What is the session load, in arbitrary units?',
          answer: 420,
          unit: 'AU',
          hints: [
            'Session load = effort rating × minutes.',
            '7 × 60.',
          ],
          solution: 'Load = 7 × 60 = 420 arbitrary units. The same 60 minutes at an effort of 4 is only 240.',
          after: 'One number a day, from a one-minute question. It is a cheap way to see the shape of a week.',
        },
      },
      {
        say: 'Now overtraining. Getting tired from hard training is normal, and a short heavy stretch can even help. The trouble is when recovery never catches up.',
        board: {
          title: 'From tired to overtrained',
          lines: [
            'Short overreaching: tired for days, then better than before',
            'Long overreaching: weeks to recover, performance down',
            'Overtraining syndrome: months, a medical problem',
            'First steps for all of them: rest, food, sleep, less load',
          ],
        },
      },
      { say: 'Watch for a drop in performance that does not bounce back, poor sleep, low mood, unusual soreness, frequent illness and an odd resting heart rate.' },
      { say: 'Heart rate at rest, taken each morning, can help. A rate several beats above an athlete’s usual, day after day, is a flag.' },
      { say: 'You are a coach, not a doctor. A lasting pattern, unplanned weight loss, chest pain, fainting or missed periods goes to a medical professional.' },
      {
        check: {
          ask: 'An athlete’s sprint times have slowed for three weeks, he sleeps badly, and he keeps getting colds. What is the best plan?',
          replies: ['Double his sprint volume to push through', 'Lower the load, check recovery, and refer him if it does not clear', 'Tell him he is just lazy'],
          right: 1,
          why: 'Slower times, poor sleep and frequent illness together are warning signs. Reduce load, look at sleep and food, and refer if the pattern persists.',
        },
      },
      {
        code: {
          title: 'A note to an athlete',
          kind: 'write',
          prompt: 'Kai’s jump dropped from 24 to 21 inches in four weeks, and he reports poor sleep and heavy legs. In 3 to 5 sentences, write what you will tell him. Be kind, name what you saw, and say what changes.',
          starter: 'Your numbers are bad, so work harder this week.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the jump or the numbers', uses: 'jump|inches|24|21', flags: 'i' },
            { name: 'Mentions sleep or recovery', uses: 'sleep|rest|recover', flags: 'i' },
            { name: 'Says the load will be reduced or lightened', uses: 'lighter|less|reduce|cut|lower|ease', flags: 'i' },
            { name: 'Sets a time to check again', uses: 'week|days|check|re-?test|again', flags: 'i' },
            { name: 'Does not blame him', lacks: 'lazy|fault|slack|not trying', flags: 'i' },
          ],
          hints: [
            'Start with what you noticed: his jump, his sleep.',
            'Then say what you will change this week, and when you will check again.',
          ],
          solution: 'Kai, I noticed your vertical jump fell from 24 to 21 inches over four weeks, and you told me your sleep has been poor and your legs feel heavy. That is a sign you need more recovery, not more work. This week I am cutting your volume and keeping the sessions short. Let’s check your jump again in one week, and if the sleep does not improve we will talk to the athletic trainer.',
          review: 'Names the specific numbers and signs, takes the load down, plans a re-check and refers if it does not clear, without blame.',
          after: 'Kind, specific and with a plan. An athlete who hears that will tell you the truth next week too.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-line check-in: three questions you would ask every athlete before training.',
          example: 'How did you sleep, 1 to 5? How sore are you, 1 to 5? Is anything hurting that is not normal soreness?',
        },
      },
      { pause: PAUSE },
      { say: 'That is speed, power and conditioning. Build on strength, plan with care, test and watch your athletes. The healthy team in the last month wins.' },
    ],
    recap: [
      'Test a few things that match the sport, with the same rules every time, and compare each athlete with himself.',
      'Hand timing and gate timing are not comparable. Same method, same warm-up, same surface.',
      'Session load = effort rating (0–10) × minutes. Watch the weekly pattern, not one number.',
      'Falling performance with bad sleep, mood and soreness means less load and more recovery. Persistent problems go to a medical professional.',
    ],
    words: [
      { term: 'baseline', means: 'an athlete’s own starting test numbers, used to judge change' },
      { term: 'session RPE', means: 'an effort rating from 0 to 10 after a session, multiplied by its minutes to give a load' },
      { term: 'overreaching', means: 'training hard enough that performance drops for days or weeks before recovery' },
      { term: 'overtraining syndrome', means: 'a long-lasting drop in performance and health from training without enough recovery' },
      { term: 'wellness check-in', means: 'a short daily rating of sleep, soreness and mood' },
    ],
    homework: {
      deed: 'Keep a one-week log of effort, sleep and soreness',
      how: 'For seven days, after any workout write minutes and an effort rating from 0 to 10 and multiply them. Each morning rate sleep and soreness from 1 to 5. At the end of the week add up the loads and look for a day with a big load and a poor morning after. Write one thing you would change.',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'A sprinter’s steps are 2.0 m long, and she takes 4.5 steps each second. About how fast is she running?',
    replies: ['6.5 m/s', '8.0 m/s', '9.0 m/s', '10.5 m/s'],
    right: 2,
    why: 'Speed = step length × step frequency = 2.0 × 4.5 = 9.0 m/s.',
  },
  {
    ask: 'During the drive phase of a sprint, where should the feet land?',
    replies: ['Well in front of the hips, to reach far', 'Near or behind the hips, under a forward-leaning body', 'Directly under a tall, upright body, as at top speed', 'Wherever feels comfortable'],
    right: 1,
    why: 'In acceleration the body leans, and the foot lands near or behind the hips so the push goes backward. Reaching in front acts as a brake.',
  },
  {
    ask: 'A coach adds sled weight, and the athlete’s body angle falls apart. What should the coach do?',
    replies: ['Reduce the load until the angle and stride are good again', 'Add more weight to build toughness', 'Skip the warm-up', 'Switch to long distance running'],
    right: 0,
    why: 'Load is for building a strong, correct push. When the angles break, the load is too heavy for the purpose.',
  },
  {
    ask: 'Why does a quick jump off the ground go higher than one with a long pause at the bottom?',
    replies: ['Muscles are stronger when held still', 'Short jumps use fewer muscles', 'Gravity pulls less on a fast jump', 'The stretch-shortening cycle returns stored energy when the pause is short'],
    right: 3,
    why: 'A stretched muscle and tendon store energy and give it back in the push, but a long pause lets that energy fade as heat.',
  },
  {
    ask: 'An intermediate athlete does 5 jump exercises, 4 sets of 6 jumps each. How many foot contacts is that?',
    replies: ['60', '100', '120', '150'],
    right: 2,
    why: '4 × 6 = 24 contacts per exercise, and 5 × 24 = 120. That sits at the top of the usual intermediate range of about 100–120.',
  },
  {
    ask: 'A jump video shows 0.60 s in the air. Using h = 9.81 × t² ÷ 8, about how high was it?',
    replies: ['18 cm', '30 cm', '88 cm', '44 cm'],
    right: 3,
    why: 't² = 0.36. 9.81 × 0.36 ÷ 8 = 0.441 m, about 44 cm.',
  },
  {
    ask: 'A coach prescribes 10-second sprints at a work-to-rest ratio of 1:15. How long is the rest after each?',
    replies: ['15 seconds', '60 seconds', '150 seconds', '15 minutes'],
    right: 2,
    why: 'Rest = 10 × 15 = 150 seconds, two and a half minutes, to let the phosphagen system refill so the next sprint is fast.',
  },
  {
    ask: 'Which interval best trains the system a hockey shift of about 45 seconds relies on?',
    replies: ['30–60 second hard efforts with rests of 3 to 4 times the work', '6-second sprints with 90 seconds of rest', '40 minutes of easy jogging', 'One 10-minute race pace run'],
    right: 0,
    why: 'Hard efforts of about half a minute to a minute lean on fast glycolysis, trained with rests of a few times the work.',
  },
  {
    ask: 'A coach times the 40-yard dash by hand in the fall and by gates in the spring. The times look slower in spring. What is true?',
    replies: ['The athlete certainly slowed down', 'The two methods are not comparable, so the change is unclear', 'Gates always give faster times', 'Spring training did not work'],
    right: 1,
    why: 'Hand timing usually reads faster than gates by a tenth of a second or more. Compare only times taken the same way.',
  },
  {
    ask: 'A player trains 90 minutes and rates it 8 out of 10. By session RPE, what was the load?',
    replies: ['98 AU', '480 AU', '900 AU', '720 AU'],
    right: 3,
    why: 'Session load = effort × minutes = 8 × 90 = 720 arbitrary units.',
  },
];
