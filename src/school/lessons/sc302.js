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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sc302-5',
    title: 'Coaching acceleration: faults, drills and fixes',
    minutes: 13,
    goals: [
      'Spot the four most common acceleration faults from the side',
      'Match each fault to a drill and a short cue that fixes it',
      'Use split times to tell whether a fix worked',
    ],
    steps: [
      {
        say: 'Unit one taught you what a good start looks like. Now we practice fixing a bad one, because that is most of a speed coach’s day.',
        board: {
          title: 'SC 302 · Lesson 5: Fixing acceleration',
          lines: [
            'See it: film from the side, at hip height',
            'Name it: one fault at a time, the biggest first',
            'Fix it: one drill and one short cue',
            'Check it: same test, same timing, before and after',
          ],
        },
      },
      { say: 'Meet Tyler, a sixteen-year-old running back. He is strong in the weight room, but slow over the first ten yards. His coach wants to know why.' },
      {
        say: 'Set up the camera first. Stand side-on, level with his hips, about ten meters away, so the whole first five steps are in the frame.',
        board: {
          title: 'Filming a start',
          lines: [
            'From the side, level with the hips',
            'Far enough back to see the first five steps',
            'Slow motion if the phone has it',
            'Film two or three starts; judge the best one',
          ],
        },
      },
      { say: 'Watch the video at full speed once, then frame by frame. At full speed you see rhythm. Frame by frame you see angles.' },
      {
        say: 'Four faults cover most slow starts. Learn to see them, and you can coach almost anyone who walks onto the field.',
        board: {
          title: 'Four common faults',
          lines: [
            'Pops up: tall by step two or three',
            'Reaches: feet land well in front of the hips',
            'Short push: the back leg leaves the ground bent',
            'Arms cross the body and twist the trunk',
          ],
        },
      },
      { say: 'Fix the biggest fault first. Often one fix cleans up another. An athlete who stops popping up usually stops reaching, too.' },
      {
        say: 'Each fault has a drill. Drills slow the movement down, so the athlete can feel the right shape before he has to make it at full speed.',
        board: {
          title: 'Fault → drill → cue',
          lines: [
            'Pops up → falling start, light sled → “stay low, push”',
            'Reaches → wall drill → “step down and back”',
            'Short push → A-march, wall drill → “push the ground away”',
            'Arms cross → seated arm drill → “cheek to hip pocket”',
          ],
        },
      },
      { say: 'A cue is short, and it points outside the body when it can. “Push the ground away” works better for most athletes than “extend your hip”.' },
      {
        check: {
          ask: 'Tyler’s back leg leaves the ground still bent on each push. Which drill and cue fit best?',
          replies: ['Arm drill, “relax your hands”', 'Wall drill and A-march, “push the ground away”', 'Long jog, “just run”'],
          right: 1,
          why: 'A short push means the hip, knee and ankle do not finish straightening. The wall drill lets him feel a full push, and the cue names what to do.',
        },
      },
      {
        lab: {
          title: 'Fixing Tyler’s start',
          at: 2,
          intro: 'Come to the sled track. Mele has Tyler warmed up. We film from the side, fix one thing and time him again.',
          steps: [
            {
              do: 'Watch his first start on the video',
              see: 'Tyler is upright by his second step. His foot lands well ahead of his hips each time, and the timing gates read 1.92 s for 10 m.',
            },
            {
              do: 'Name the first fault to fix',
              ask: 'Which fault should you fix first?',
              replies: ['His arm swing', 'Popping up early, which also makes him reach', 'His shoe laces'],
              right: 1,
              why: 'Popping up is the big one, and it causes the reaching. Fix the lean and the feet usually come back under the hips.',
            },
            {
              do: 'Run three falling starts and a light sled',
              see: 'From a falling start he has to push to catch himself, and his lean holds for three or four steps. With a light sled the lean holds longer still.',
            },
            {
              do: 'Time him again, no sled',
              ask: 'His 10 m now reads 1.86 s on the same gates. What can you say?',
              replies: ['The fix made him 0.06 s faster, on the same test', 'He is now as fast as he will ever be', 'Nothing, because times always vary by a second'],
              right: 0,
              why: 'Same gates, same warm-up, same day: a 0.06 s drop over 10 m is a real gain. Check it again next week to see whether it sticks.',
            },
          ],
          record: 'In your own words: why fix one fault at a time?',
          after: 'Film, name one fault, drill it, time it again. That loop is the whole job of a speed coach.',
        },
      },
      { say: 'Split times show where the gain came from. With a gate at 5 m and one at 10 m, you see the start and the next five meters on their own.' },
      {
        solve: {
          title: 'Splits from two gates',
          prompt: 'Tyler’s 5 m split is 1.10 s, and his 10 m time is 1.86 s. How long did he take to cover the second five meters, from 5 m to 10 m?',
          answer: 0.76,
          tolerance: 0.005,
          unit: 's',
          hints: [
            'The second split is the 10 m time minus the 5 m time.',
            '1.86 − 1.10 = ?',
          ],
          solution: '1.86 s − 1.10 s = 0.76 s for the second five meters. That is 5 m ÷ 0.76 s, an average of about 6.6 m/s in that stretch.',
          after: 'Splits tell you where the time is. The first five meters are usually where a fix shows up.',
        },
      },
      {
        solve: {
          title: 'Average speed in a split',
          prompt: 'In that second split Tyler covered 5 m in 0.76 s. What was his average speed in it, in meters per second? Round to one decimal place.',
          answer: 6.6,
          tolerance: 0.05,
          unit: 'm/s',
          hints: [
            'Average speed = distance ÷ time.',
            '5 ÷ 0.76 = ?',
          ],
          solution: '5 m ÷ 0.76 s = 6.58 m/s, about 6.6 m/s. Still climbing: at top speed he will be faster than this.',
        },
      },
      { say: 'Write what you saw and what you changed in a log. A month later, that log tells you which cues work for which athletes.' },
      { say: 'Be honest about noise. Two starts on the same day can differ by a few hundredths. Take the best of two or three, and trust a trend over one run.' },
      {
        check: {
          ask: 'A coach changes the cue and the warm-up and the shoes on the same day, and the time drops. What can he conclude?',
          replies: ['The cue worked', 'The time dropped, but he cannot tell which change did it', 'Shoes never matter'],
          right: 1,
          why: 'Change one thing at a time if you want to know what worked. Three changes at once give a better time and no lesson.',
        },
      },
      {
        note: {
          prompt: 'Write the four faults, and beside each one its drill and its cue, in your own words.',
          example: 'Pops up: falling start, light sled. Cue: stay low and push.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: top speed. Once the athlete is up and running, the job changes completely.' },
    ],
    recap: [
      'Four faults cover most slow starts: popping up, reaching, a short push and arms that cross the body.',
      'Fix the biggest fault first, with one drill and one short cue that points outside the body.',
      'Use split times on the same timing method to see where a gain came from. Trust trends over single runs.',
      'Change one thing at a time, so you know what worked.',
    ],
    words: [
      { term: 'cue', means: 'a short word or phrase that tells an athlete what to do' },
      { term: 'falling start', means: 'a start from a tall stance, leaning until you must step to catch yourself' },
      { term: 'wall drill', means: 'hands on a wall, body leaning, practicing the push and the knee drive in place' },
      { term: 'split time', means: 'the time for one part of a sprint, such as 0–5 m or 5–10 m' },
      { term: 'A-march', means: 'a marching drill with a high knee and the foot stepping down under the hips' },
    ],
    homework: {
      deed: 'Film your own start, name one fault and drill it for ten minutes',
      how: '1. On flat grass or a track, warm up for ten minutes, easy jog and some skips.\n2. Have a friend film two 10 m starts from the side at hip height.\n3. Pause the video and name your biggest fault from the four.\n4. Do the matching drill for about ten minutes, then film two more starts.\n5. Save both clips and write one line on what changed. Stop if anything hurts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sc302-6',
    title: 'Top speed: flying sprints and timing by video',
    minutes: 13,
    goals: [
      'Describe what upright, top-speed running looks like',
      'Set up and time a flying sprint with a phone video',
      'Convert a flying time to meters per second and miles per hour',
    ],
    steps: [
      {
        say: 'Once acceleration is done, the athlete is upright. Now the job is to hit the ground hard, briefly, right under the body.',
        board: {
          title: 'SC 302 · Lesson 6: Top speed',
          lines: [
            'Tall posture, hips high, eyes level',
            'Foot lands close under the hips',
            'Ground contact: about a tenth of a second in elite sprinters',
            'Knee comes through high and in front',
          ],
        },
      },
      { say: 'Coaches call this front-side mechanics. The legs cycle mostly in front of the body, not behind it. A long kick behind the body is wasted time.' },
      { say: 'Most field athletes reach top speed somewhere between about 30 and 60 meters. Elite sprinters keep building for longer.' },
      { say: 'Watch for two faults at top speed. Sitting back, hips low and feet kicking out behind. And overstriding, with the foot reaching far ahead.' },
      {
        say: 'To train top speed, you remove the start. A flying sprint gives a build-up zone, then times only the fast part.',
        board: {
          title: 'The flying sprint',
          lines: [
            'Build-up zone: 20–30 m, gradually faster',
            'Fly zone: 10–20 m, timed, at full speed',
            'Slow down over 20 m or more, gently',
            'Rest 2–4 minutes; 3–5 reps is plenty',
          ],
        },
      },
      { say: 'No gates? A phone works. Film the fly zone from the side, far enough back to see both cones, and count the frames from cone to cone.' },
      {
        say: 'Each frame is a slice of time. Most phones film at 30 frames a second, and many offer slow motion at 120 or 240.',
        board: {
          title: 'Timing by frames',
          lines: [
            'time = frames ÷ frames per second',
            '30 fps: one frame = 0.033 s',
            '240 fps: one frame = 0.004 s',
            'Count from the same body part crossing each cone',
          ],
        },
      },
      {
        check: {
          ask: 'You film at 30 frames per second and count 36 frames across a 10 m fly zone. What is the time?',
          replies: ['0.36 s', '1.20 s', '3.60 s'],
          right: 1,
          why: 'Time = 36 ÷ 30 = 1.20 s. Then speed = 10 m ÷ 1.20 s = 8.3 m/s.',
        },
      },
      {
        lab: {
          title: 'A flying 20 m on the sled track',
          at: 2,
          intro: 'Come to the sled track. Cones are out at 0, 25 and 45 meters. Mele will run a flying 20, and you will time it two ways.',
          steps: [
            {
              do: 'Watch the build-up',
              see: 'Mele rolls in from the first cone and builds steadily. By the 25 m cone she is upright, tall and relaxed, and her feet land right under her hips.',
            },
            {
              do: 'Read the gates',
              see: 'The gates at 25 m and 45 m read 2.38 s for the 20 m fly zone.',
            },
            {
              do: 'Count the slow-motion video',
              ask: 'The 240 fps video shows 572 frames from cone to cone. What time is that?',
              replies: ['2.38 s', '5.72 s', '0.24 s'],
              right: 0,
              why: '572 ÷ 240 = 2.38 s, the same as the gates. Slow motion lets a phone time almost as well as gates over a fly zone.',
            },
            {
              do: 'Watch rep four',
              see: 'On the fourth rep her time is 2.49 s and her knees no longer come through high. She is tired, though she says she feels fine.',
            },
            {
              do: 'Decide on rep five',
              ask: 'Her time slowed by over four percent. What do you do?',
              replies: ['Stop the set; speed work is done when speed drops', 'Run five more to build toughness', 'Shorten her rest to 30 seconds'],
              right: 0,
              why: 'Speed work trains speed only while the athlete is fast. When times slip a few percent, the rest of the session goes to other work.',
            },
          ],
          after: 'A flying sprint is the purest speed test you have. Keep it fresh, keep it short, and stop when the speed drops.',
        },
      },
      {
        solve: {
          title: 'Speed from a flying 20',
          prompt: 'Mele ran the 20 m fly zone in 2.38 s. What was her speed, in meters per second? Round to two decimal places.',
          answer: 8.4,
          tolerance: 0.02,
          unit: 'm/s',
          hints: [
            'Speed = distance ÷ time.',
            '20 ÷ 2.38 = ?',
          ],
          solution: '20 m ÷ 2.38 s = 8.40 m/s. Because she was already moving fast, this is close to her top speed.',
        },
      },
      {
        solve: {
          title: 'Meters per second to miles per hour',
          prompt: 'One meter per second is about 2.237 miles per hour. Mele ran 8.40 m/s. How fast is that in miles per hour? Round to one decimal place.',
          answer: 18.8,
          tolerance: 0.1,
          unit: 'mph',
          hints: [
            'Multiply the meters per second by 2.237.',
            '8.40 × 2.237 = ?',
          ],
          solution: '8.40 × 2.237 = 18.79, about 18.8 mph. Athletes like hearing their speed in miles per hour, so it is worth knowing.',
          after: 'Report it both ways: m/s for your records, mph for the athlete.',
        },
      },
      {
        say: 'Top speed is where many hamstring strains happen. Build up over weeks, warm up thoroughly, and keep Nordic curls in the plan.',
        board: {
          title: 'Keeping the hamstrings healthy',
          lines: [
            'A full warm-up, with build-ups before any max sprint',
            'Sprint near top speed often, in small doses',
            'Nordic curls or other eccentric hamstring work',
            'Stop at the first tightness; never sprint through it',
          ],
        },
      },
      { say: 'It sounds odd, but running fast a little every week protects the hamstrings. The muscle that never meets top speed is the one that tears there.' },
      { say: 'Write each time in a log with the date, the surface and the timing method. Next month, that is how you see progress.' },
      { say: 'Do not sprint all-out right after a long layoff. Start with build-ups at about 80 to 90 percent and add speed over a couple of weeks.' },
      {
        check: {
          ask: 'An athlete runs flying 20s once a week. Which session plan is sound?',
          replies: ['Ten reps with 30 seconds of rest', 'Four reps with three minutes of rest, after a full warm-up', 'One rep, cold, at the end of a hard practice'],
          right: 1,
          why: 'Top-speed work needs a full warm-up, few reps and long rests. Short rests and fatigue turn it into conditioning, and cold sprints risk the hamstrings.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a flying sprint time a build-up and then only the fast part?',
          look: ['build', 'top speed', 'start', 'time'],
          model: 'The build-up removes the start, so the timed part measures only top speed. A standing start mixes acceleration into the time, so it cannot tell you how fast the athlete really is.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: plyometrics again, this time programmed for a real athlete over several weeks.' },
    ],
    recap: [
      'At top speed the athlete is tall, the foot lands under the hips and contact with the ground is very short.',
      'A flying sprint has a build-up zone, then a timed fly zone of 10–20 m. Few reps, long rests.',
      'Time by video: frames ÷ frames per second. Speed = distance ÷ time; m/s × 2.237 = mph.',
      'Stop speed work when times drop a few percent. Build up speed gradually after any layoff.',
    ],
    words: [
      { term: 'flying sprint', means: 'a sprint timed only after a build-up, so it measures top speed' },
      { term: 'fly zone', means: 'the timed part of a flying sprint' },
      { term: 'front-side mechanics', means: 'running with the legs cycling mostly in front of the body' },
      { term: 'ground contact time', means: 'how long the foot stays on the ground in each step' },
      { term: 'frames per second', means: 'how many pictures a camera takes each second' },
    ],
    homework: {
      deed: 'Time your own flying 10 m by phone video and convert it to mph',
      how: '1. On a flat, safe field, set cones at 0, 20 and 30 m.\n2. Warm up for ten minutes, then do two easy build-ups.\n3. Have a friend film the 20–30 m zone from the side, in slow motion if the phone has it.\n4. Run three flying 10s with three minutes of rest, at a speed that feels fast but controlled.\n5. Count the frames, work out each time, speed and mph, and write them in a log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sc302-7',
    title: 'Programming plyometrics over a training block',
    minutes: 13,
    goals: [
      'Progress jumps over four weeks by intensity, then by volume',
      'Measure reactive strength with the reactive strength index',
      'Pick a drop-jump box height from the numbers, not a guess',
    ],
    steps: [
      {
        say: 'In lesson two you learned single jumps and foot contacts. Today you plan four weeks of jumps for one athlete, and you measure whether they work.',
        board: {
          title: 'SC 302 · Lesson 7: A jump block',
          lines: [
            'Start low: landings, then jumps in place',
            'Then add: bounds and hops, then drop jumps',
            'Change one thing a week: height, speed or contacts',
            'Measure: jump height and reactive strength',
          ],
        },
      },
      { say: 'Our athlete is Priya, a college volleyball player in her off-season. She lands well, squats well, and wants a quicker, higher jump.' },
      { say: 'Before you plan, check the basics. Can she land quietly with her knees in line? Has she done jumps before? If not, the first weeks are landings.' },
      {
        say: 'Here is a simple four-week plan. Notice that the contacts climb only a little, and the hardest jumps come last.',
        board: {
          title: 'Priya’s jump block, two days a week',
          lines: [
            'Week 1: box jumps, squat jumps · 80 contacts a day',
            'Week 2: add hurdle hops · 90 contacts',
            'Week 3: add drop jumps from 12 in · 100 contacts',
            'Week 4: drop jumps from the best height · 80 contacts',
          ],
        },
      },
      { say: 'Week four drops the contacts on purpose. A lighter week lets her body catch up, and her jumps are fresher when we test.' },
      {
        say: 'Quick jumps need a number of their own. The reactive strength index divides jump height by ground contact time.',
        board: {
          title: 'Reactive strength index (RSI)',
          lines: [
            'RSI = jump height (m) ÷ contact time (s)',
            'Higher is better: high jump, short contact',
            'Measured with a jump mat, an app or slow-motion video',
            'Use it to choose a drop-jump height',
          ],
        },
      },
      { say: 'Most coaches today measure RSI with a jump mat or a phone app that reads slow-motion video. Both are cheap enough for a high school.' },
      { say: 'Test drop jumps from a few heights, say 12, 18 and 24 inches. The best height gives the best RSI. Go higher than that, and the quality drops.' },
      {
        lab: {
          title: 'Finding Priya’s drop-jump height',
          at: 1,
          intro: 'Come to the platforms. Mele has a jump mat down and three boxes. Priya will do two drop jumps from each, and we read the mat.',
          steps: [
            {
              do: 'Watch the cue',
              see: 'Priya steps off the box, not jumps off it. Mele says “off the ground like it is hot” and Priya rebounds as fast as she can.',
            },
            {
              do: 'Read the mat at 12 inches',
              see: 'Best jump: 0.33 m high, ground contact 0.20 s. Her landing is quiet and her knees stay in line.',
            },
            {
              do: 'Read 18 and 24 inches',
              see: 'At 18 inches: 0.38 m high, 0.21 s contact. At 24 inches: 0.37 m high, 0.29 s contact, and her heels slam down.',
            },
            {
              do: 'Choose her box',
              ask: 'Which box should Priya train from?',
              replies: ['24 inches, because higher is harder', '18 inches, where her RSI is best', '12 inches, because it is safest'],
              right: 1,
              why: 'RSI is about 1.65 at 12 in, 1.81 at 18 in and 1.28 at 24 in. At 18 she jumps highest without losing speed. At 24 the contact is too long.',
            },
          ],
          record: 'In your own words: what told you that the 24-inch box was too high?',
          after: 'Numbers end the argument. The best box is the one where she is both high and quick.',
        },
      },
      {
        check: {
          ask: 'Priya’s contact time grows from 0.21 s to 0.29 s when the box goes up. What does that mean?',
          replies: ['She is getting stronger', 'She is absorbing the landing instead of rebounding; the box is too high', 'The mat is broken'],
          right: 1,
          why: 'A long contact means she is sinking into the landing. The drop is too much for her to turn around quickly, so it no longer trains reactive strength.',
        },
      },
      {
        solve: {
          title: 'Reactive strength index',
          prompt: 'From the 18-inch box Priya jumps 0.38 m with a ground contact of 0.21 s. What is her RSI? Round to two decimal places.',
          answer: 1.81,
          tolerance: 0.01,
          hints: [
            'RSI = jump height in meters ÷ contact time in seconds.',
            '0.38 ÷ 0.21 = ?',
          ],
          solution: '0.38 ÷ 0.21 = 1.81. At 24 inches it is 0.37 ÷ 0.29 = 1.28, so the 18-inch box is the better one.',
        },
      },
      {
        solve: {
          title: 'Contacts across the block',
          prompt: 'Priya jumps twice a week. Her daily contacts are 80, 90, 100 and 80 across weeks 1 to 4. How many foot contacts is the whole block?',
          answer: 700,
          unit: 'contacts',
          hints: [
            'Add the four daily numbers, then double for two days a week.',
            '80 + 90 + 100 + 80 = 350. Then × 2.',
          ],
          solution: '80 + 90 + 100 + 80 = 350 contacts a week of one day each. Two days a week: 350 × 2 = 700 contacts in four weeks.',
        },
      },
      {
        say: 'The mistake people make most is adding everything at once: higher boxes, more contacts and harder jumps in the same week. Change one dial.',
        board: {
          title: 'Mistakes in a jump plan',
          lines: [
            'Three changes in one week',
            'Drop jumps before she can land well',
            'Jumps done tired, at the end of a session',
            'Practice jumps not counted',
          ],
        },
      },
      { say: 'Write the plan where the athlete can see it, with the jumps, the sets and the contacts. A clear sheet keeps a tired athlete from adding extra.' },
      { say: 'Count jumps in practice too. A volleyball player may jump a hundred times in a practice. Those landings count toward her week.' },
      {
        check: {
          ask: 'Priya’s team adds a heavy jumping practice on Tuesday, a jump day for you. What is the sound change?',
          replies: ['Keep your session as written', 'Cut your session’s contacts, or move it to a lighter day', 'Add a third jump day to keep up'],
          right: 1,
          why: 'Her body counts every landing, from your session and from practice. When practice gets heavier, your jump work gets lighter.',
        },
      },
      {
        note: {
          prompt: 'Write the rule for choosing a drop-jump height, in your own words.',
          example: 'Test a few heights. Pick the one with the best RSI, where she jumps high and her contact stays short.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: conditioning math, and how to catch your own mistakes before an athlete pays for them.' },
    ],
    recap: [
      'Progress jumps from landings to jumps in place, then hops and bounds, then drop jumps. Change one dial a week.',
      'RSI = jump height (m) ÷ contact time (s). It measures how quick and springy a jump is.',
      'Choose a drop-jump height by testing a few: the best RSI wins. A long contact means the box is too high.',
      'Count practice jumps too, and plan a lighter week before a test.',
    ],
    words: [
      { term: 'reactive strength index', means: 'jump height divided by ground contact time; higher means quicker and springier' },
      { term: 'drop jump', means: 'stepping off a box and rebounding upward as fast as possible' },
      { term: 'jump mat', means: 'a mat that times how long an athlete is in the air and on the ground' },
      { term: 'deload week', means: 'a lighter week that lets the body recover and adapt' },
    ],
    homework: {
      deed: 'Write a four-week jump plan with daily contacts and a deload',
      how: '1. Pick an athlete: yourself or a sport you know well.\n2. Write four weeks, two jump days a week, naming the jumps and the contacts each day.\n3. Make the hardest jumps come last and drop the contacts in week four.\n4. Add up the contacts for the whole block.\n5. Write one sentence on how you would count jumps from practice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sc302-8',
    title: 'Conditioning by the numbers, and checking your work',
    minutes: 14,
    goals: [
      'Estimate maximal aerobic speed from a time trial',
      'Set interval distances from that speed',
      'Catch the common mistakes in a conditioning plan before it is used',
    ],
    steps: [
      {
        say: 'In lesson three you set intervals by time and ratio. Today you set them by each athlete’s own speed, so every athlete works equally hard.',
        board: {
          title: 'SC 302 · Lesson 8: Intervals by speed',
          lines: [
            'Test: a time trial gives an aerobic speed',
            'Set: distance = speed × % × seconds',
            'Check: the arithmetic, the order, the total',
          ],
        },
      },
      { say: 'Keep the energy systems from lesson three in mind. Short, hard efforts with short rests mostly train the aerobic system, if the dose is right.' },
      { say: 'Here is the problem with “everyone run 200 m”. The fastest athlete is jogging, and the slowest is dying. Same distance, different effort.' },
      {
        say: 'The fix is maximal aerobic speed, MAS: about the fastest pace an athlete can hold mostly aerobically. A time trial gives a good estimate.',
        board: {
          title: 'Maximal aerobic speed (MAS)',
          lines: [
            'Run a time trial: about 1,500–2,000 m, all out, paced',
            'MAS ≈ distance ÷ time, in m/s',
            'Example: 1,600 m in 6:40 (400 s) → 4.0 m/s',
            'Shuttle tests like the 30-15 read higher: do not mix them',
          ],
        },
      },
      { say: 'Run the time trial on a track, after a full warm-up, and tell athletes to pace it evenly. A sprint start and a crawl at the end give a poor number.' },
      { say: 'Then each athlete gets his own distance. A short interval at 100 to 120 percent of MAS keeps the heart rate high without a slow grind.' },
      {
        say: 'Here is the formula, with a worked example. Write it down. You will use it every time.',
        board: {
          title: 'Interval distance',
          lines: [
            'distance = MAS × percent × seconds of work',
            '4.0 m/s × 110% × 15 s = 66 m',
            'So: run 66 m in 15 s, rest 15 s, repeat',
            'Slower athlete, 3.5 m/s: 3.5 × 1.10 × 15 = 58 m',
          ],
        },
      },
      {
        solve: {
          title: 'MAS from a time trial',
          prompt: 'A soccer player runs 1,800 m in 7 minutes 30 seconds, as fast as she can hold. Estimate her MAS in meters per second.',
          answer: 4,
          unit: 'm/s',
          accept: ['4.0', '4.00'],
          hints: [
            'Change the time to seconds first: 7 × 60 + 30.',
            '1,800 ÷ 450 = ?',
          ],
          solution: '7 min 30 s = 450 s. MAS ≈ 1,800 m ÷ 450 s = 4.0 m/s.',
        },
      },
      {
        solve: {
          title: 'Her interval distance',
          prompt: 'Using her MAS of 4.0 m/s, how far should she run in each 15-second effort at 120% of MAS?',
          answer: 72,
          unit: 'm',
          hints: [
            'distance = MAS × percent × seconds.',
            '4.0 × 1.20 × 15 = ?',
          ],
          solution: '4.0 × 1.20 = 4.8 m/s. 4.8 m/s × 15 s = 72 m. Cones at 72 m, run, rest 15 s, repeat.',
          after: 'Cones at a different spot for each group. Same effort for everyone.',
        },
      },
      {
        lab: {
          title: 'A 15–15 set by MAS groups',
          at: 2,
          intro: 'Come to the sled track. Three groups, three sets of cones. Watch how the set runs, and check Mele’s cone math.',
          steps: [
            {
              do: 'Check the cones',
              see: 'Mele set cones at 54 m, 60 m and 66 m for groups with MAS 3.6, 4.0 and 4.4 m/s, all at 100% for 15 s.',
            },
            {
              do: 'Check one group’s distance',
              ask: 'Which group’s cone is set wrong?',
              replies: ['3.6 m/s at 54 m', '4.0 m/s at 60 m', '4.4 m/s at 66 m', 'None of them is wrong'],
              right: 3,
              why: '3.6 × 15 = 54, 4.0 × 15 = 60, 4.4 × 15 = 66. All three are right. Checking takes ten seconds and saves a wasted session.',
            },
            {
              do: 'Watch the third set',
              see: 'One athlete in the fast group arrives two seconds late on each rep now, and his rest is shrinking to 13 seconds.',
            },
            {
              do: 'Decide',
              ask: 'What is the best change for him?',
              replies: ['Move him to the 60 m cone for the rest of the set', 'Yell louder', 'Make him run extra after practice'],
              right: 0,
              why: 'The goal is the right effort, repeated. Moving him a group down keeps his rest honest. Extra running as punishment is never sound coaching.',
            },
          ],
          after: 'Everyone worked hard, and nobody was jogging or drowning. That is what individual distances buy you.',
        },
      },
      { say: 'Retest MAS every six to eight weeks. As the athlete gets fitter, the cones move out, and the effort stays right.' },
      {
        say: 'Before any plan goes to an athlete, check it. These are the mistakes coaches really make, and a checklist catches nearly all of them.',
        board: {
          title: 'Check a conditioning plan',
          lines: [
            'Arithmetic: work, rest and totals add up',
            'Order: speed and jumps before conditioning, never after',
            'Load: total minutes not far above the last few weeks',
            'Sport: efforts look like the sport’s real demands',
            'Recovery: no hard sessions on back-to-back days',
          ],
        },
      },
      {
        check: {
          ask: 'A plan puts flying sprints right after a hard 15–15 set. What is wrong?',
          replies: ['Nothing; tired sprints build toughness', 'The sprints should come first, while the athlete is fresh', 'There should be no sprints at all'],
          right: 1,
          why: 'Speed is trained fresh. After hard conditioning, the sprints are slow and the hamstrings are at greater risk. Speed first, conditioning last.',
        },
      },
      {
        check: {
          ask: 'A 15–15 set runs 10 minutes. How many 15-second efforts is that?',
          replies: ['10', '20', '40'],
          right: 1,
          why: 'Each effort plus its rest is 30 seconds, so there are two a minute. Ten minutes gives 20 efforts.',
        },
      },
      { say: 'Most coaches build these numbers in a spreadsheet. One column for MAS, one for the percent, one formula for distance. Then check a row by hand.' },
      { say: 'Do the arithmetic twice, once forward and once backward. If 20 efforts of 72 m is 1,440 m, then 1,440 ÷ 72 should be 20 again.' },
      {
        explain: {
          ask: 'In your own words: why set interval distances from each athlete’s MAS instead of one distance for all?',
          look: ['effort', 'MAS', 'same', 'distance'],
          model: 'The same distance is easy for fast athletes and too hard for slow ones. Setting it from each athlete’s MAS makes the effort the same for everyone, so the whole group trains the system you planned.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends Practice. Next unit, On the Job: real clients, real teams and the documents you hand them.' },
    ],
    recap: [
      'MAS ≈ time-trial distance ÷ time. It lets each athlete run intervals at the same relative effort.',
      'Interval distance = MAS × percent × seconds. Group athletes by MAS and set a cone for each group.',
      'Check every plan: arithmetic, order (speed before conditioning), total load, sport fit and recovery days.',
      'Never use running as punishment. Adjust the distance to keep the effort right.',
    ],
    words: [
      { term: 'maximal aerobic speed (MAS)', means: 'about the fastest pace an athlete can hold mostly with the aerobic system' },
      { term: 'time trial', means: 'a set distance run as fast as the athlete can, timed' },
      { term: '15–15', means: 'an interval of 15 seconds of running and 15 seconds of rest, repeated' },
      { term: 'relative intensity', means: 'effort set as a percent of each athlete’s own best' },
    ],
    homework: {
      deed: 'Estimate your MAS from a time trial and set your 15–15 distance',
      how: '1. If you are not used to hard running, do an easy 15-minute jog instead, time it with a running app, and stop here.\n2. Otherwise warm up well, then run 1,600 m on a track (four laps) at the fastest pace you can hold, and time it.\n3. Work out your MAS: 1,600 ÷ your time in seconds.\n4. Work out your 15-second distance at 100% and 110% of MAS.\n5. Write the numbers and check the arithmetic backward.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sc302-9',
    title: 'On the job: a preseason plan for a coach',
    minutes: 14,
    goals: [
      'Turn a head coach’s request into a three-week speed and conditioning plan',
      'Fit the plan to real limits: players, minutes, space and heat',
      'Write a short, clear email that tells the coach the plan',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson this unit is a real request, the kind that lands in a strength coach’s inbox on a Monday.',
        board: {
          title: 'SC 302 · Lesson 9: A preseason plan',
          lines: [
            'The client: a high school head coach',
            'The ask: three weeks to get the team ready',
            'The deliverable: a plan and a short email',
          ],
        },
      },
      {
        say: 'Here is the email. Read it like a coach: what does he want, and what are the limits he did not think to mention?',
        board: {
          title: 'From: Coach Ramos, girls’ soccer',
          lines: [
            '“Season starts in three weeks. 36 players.”',
            '“We get 60 minutes after school, Mon to Fri.”',
            '“One grass field, cones, no timing gates.”',
            '“Last year we lost legs in the second half.”',
          ],
        },
      },
      { say: 'The real need is in the last line. The team faded late in games. That points at repeated sprint ability and aerobic fitness, not one fast sprint.' },
      { say: 'Before you plan, ask him two questions. Who is the athletic trainer, and what did the team do this summer? A team that rested all summer starts lower.' },
      { say: 'The limits matter just as much. Sixty minutes includes his soccer practice. You will likely get fifteen or twenty of them, not all sixty.' },
      {
        say: 'And it is August in most of the U.S. Heat comes first. Many states require a heat-acclimatization period for high school preseason. Check your state.',
        board: {
          title: 'Preseason in the heat',
          lines: [
            'Build up practice length and intensity over about 2 weeks',
            'Water breaks at least every 15–20 minutes',
            'Check the heat index or WBGT before every session',
            'An athletic trainer and a cold tub on site, if at all possible',
          ],
        },
      },
      {
        check: {
          ask: 'Coach Ramos says his team “lost legs in the second half”. What should the conditioning mostly train?',
          replies: ['One max sprint, with very long rests', 'Repeated sprints and aerobic intervals', 'A heavy one-rep max squat'],
          right: 1,
          why: 'Fading late means the athletes cannot repeat efforts. Repeated sprints and aerobic intervals train exactly that.',
        },
      },
      {
        say: 'Start every day with a real injury-prevention warm-up. FIFA 11+ is free, takes about 20 minutes, and teams that use it have fewer injuries.',
        board: {
          title: 'A 20-minute slot, three weeks',
          lines: [
            'Mon, Wed: 11+ warm-up · 4–6 accelerations · light jumps',
            'Tue, Thu: 11+ warm-up · 15–15 intervals by MAS group',
            'Fri: warm-up only, before a scrimmage',
            'Weeks 1→3: add reps slowly; keep speed days short and fresh',
          ],
        },
      },
      { say: 'Notice what is missing: long, slow laps. Soccer practice itself builds plenty of aerobic base. Your short slot goes to what practice does not cover.' },
      { say: 'Use what you practiced. Test MAS once in week one, put the girls in three groups, and set a cone line for each group, as in lesson eight.' },
      {
        lab: {
          title: 'Fitting 36 players on one field',
          at: 0,
          intro: 'Come to the demonstration table. Here is a map of the field and a list of 36 players. Let’s make the minutes work.',
          steps: [
            {
              do: 'Sort the players',
              see: 'Last week’s time trials give three MAS groups: 12 players near 3.6 m/s, 14 near 4.0 m/s and 10 near 4.4 m/s.',
            },
            {
              do: 'Lay out the cones',
              ask: 'For 15-second efforts at 100% MAS, where do the three cone lines go?',
              replies: ['50, 60 and 70 m', '54, 60 and 66 m', 'All at 60 m'],
              right: 1,
              why: '3.6 × 15 = 54, 4.0 × 15 = 60 and 4.4 × 15 = 66. Three lines side by side across the field, with one start line.',
            },
            {
              do: 'Plan the speed days',
              see: 'Accelerations in waves of six across the goal line: each girl runs, walks back and waits while five other waves go. That is a natural rest.',
            },
            {
              do: 'Check the clock',
              ask: 'Six waves of six, each run and walk-back taking about 25 seconds. How long until a girl runs again?',
              replies: ['About 25 seconds', 'About 2 minutes 30 seconds', 'About 10 minutes'],
              right: 1,
              why: 'Six waves × 25 s = 150 s. Each girl rests while the other five waves run, about two and a half minutes. That suits short sprints.',
            },
          ],
          after: 'A real plan fits real space and real minutes. Waves and cone lines let one coach run thirty-six athletes safely.',
        },
      },
      {
        solve: {
          title: 'Minutes in the plan',
          prompt: 'Your slot is 20 minutes a day, four days a week, for three weeks. How many minutes of speed and conditioning work is that in all?',
          answer: 240,
          unit: 'minutes',
          hints: [
            'Days: 4 × 3.',
            '12 days × 20 minutes = ?',
          ],
          solution: '4 days × 3 weeks = 12 days. 12 × 20 = 240 minutes, four hours. Small, but it adds up if no day is wasted.',
        },
      },
      { say: 'Now tell him. A head coach is busy. Your email should fit on a phone screen: the plan, what you need from him and when you will report.' },
      {
        code: {
          title: 'Email to Coach Ramos',
          kind: 'write',
          prompt: 'Write a short email to Coach Ramos. Say what the 20-minute slot will train and on which days, name one thing you need from him, and say when you will report back.',
          starter: 'Hi Coach, I will make them fit. Thanks.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Greets the coach', uses: '^(Hi|Hello|Dear|Coach)', flags: 'i' },
            { name: 'Names the days', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Mon|Tue|Wed|Thu|Fri', flags: '' },
            { name: 'Names what is trained', uses: 'sprint|interval|acceleration|condition', flags: 'i' },
            { name: 'Asks for something', uses: 'need|could you|can you|please', flags: 'i' },
            { name: 'Says when you will report', uses: 'report|update|send you|results', flags: 'i' },
          ],
          hints: [
            'Open with a greeting, then one sentence on the goal: holding speed late in games.',
            'Then the days and what each trains, one thing you need (water, the field, 20 minutes) and when you will send results.',
          ],
          solution: 'Hi Coach Ramos,\n\nThe goal for the next three weeks is to help the team hold its speed late in games. In the first 20 minutes, I will run accelerations on Monday and Wednesday and intervals by fitness group on Tuesday and Thursday, after a FIFA 11+ warm-up. Friday is warm-up only. Could you please make sure water is on the field and the athletic trainer knows our times? I will send you the test results and an update at the end of week one.\n\nThanks,\nAlex',
          review: 'Short, polite, specific days and content, one clear request and a promised report.',
          after: 'He can read that on his phone between classes. That is a good email.',
        },
      },
      {
        check: {
          ask: 'It is August, day two of preseason, and very humid. What should shape today’s conditioning most?',
          replies: ['Testing who is fittest with a long hard run', 'Heat safety: a short, light session with water breaks', 'Making up for the summer the team rested'],
          right: 1,
          why: 'The first days of preseason in the heat are the riskiest. Keep work short and light, allow water freely, and build up over about two weeks.',
        },
      },
      { say: 'Notice the request in the email. A coach controls water, field time and the trainer’s schedule. Ask for what the plan needs, plainly.' },
      { say: 'Keep a copy of every plan you send, with its date. When something goes well or badly, you can see exactly what was done.' },
      {
        note: {
          prompt: 'List the limits that shaped Coach Ramos’s plan, and how the plan answered each one.',
          example: 'Only 20 minutes: no long runs, short hard sets. Heat: build up over two weeks, water breaks.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a testing day for a whole team, run like a professional, with a spreadsheet at the end.' },
    ],
    recap: [
      'Read a request for the real need (here, fading late in games) and the real limits: minutes, space, players and heat.',
      'Preseason in summer starts with heat acclimatization and water. Many states require it for high schools; check your state.',
      'Use waves and cone lines by MAS group to run a big team in a small slot, with a real warm-up like FIFA 11+.',
      'Tell the coach in a short email: what, when, what you need and when you will report.',
    ],
    words: [
      { term: 'heat acclimatization', means: 'a gradual build-up of practice in the heat so the body adapts safely' },
      { term: 'FIFA 11+', means: 'a free, research-backed warm-up program that lowers injury rates in soccer' },
      { term: 'WBGT', means: 'wet bulb globe temperature, a heat measure that counts humidity, sun and wind' },
      { term: 'repeated sprint ability', means: 'the ability to sprint again and again with short recoveries' },
      { term: 'deliverable', means: 'the thing you hand the client at the end: a plan, a report, an email' },
    ],
    homework: {
      deed: 'Write a three-week preseason plan and email for a team you know',
      how: '1. Pick a real team: your old school team, a club or a sport you follow.\n2. Write its limits: players, minutes, space, equipment, weather.\n3. Write a three-week plan for a 20-minute slot, four days a week.\n4. Write a short email to its coach (send it to a friend or save it): what, when, what you need and when you will report.\n5. Look up your state’s heat rules for high school preseason and note one.',
      link: 'https://www.fifamedicalnetwork.com/lessons/prevention-fifa-11/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sc302-10',
    title: 'On the job: running a team testing day',
    minutes: 14,
    goals: [
      'Order a battery of tests so fatigue does not spoil the results',
      'Run stations with clear protocols and clean data entry',
      'Use the smallest worthwhile change to judge a real improvement',
    ],
    steps: [
      {
        say: 'A football coach wants a testing day for sixty players before summer training. Ninety minutes, and he wants a sheet by Friday.',
        board: {
          title: 'SC 302 · Lesson 10: A testing day',
          lines: [
            'The client: a high school football coach',
            'The ask: test 60 players in 90 minutes',
            'The deliverable: a clean spreadsheet and a summary',
          ],
        },
      },
      {
        say: 'Order matters. The NSCA’s order puts the least tiring tests first and the most tiring last, so one test does not spoil the next.',
        board: {
          title: 'Test order (least tiring first)',
          lines: [
            '1. Height, weight, and jumps such as the vertical jump',
            '2. Agility: the pro agility (5-10-5)',
            '3. Max strength or power, if tested',
            '4. Sprints: 10 and 40 yards',
            '5. Muscular endurance, then a hard conditioning test last',
          ],
        },
      },
      { say: 'Ninety minutes for sixty players means stations. Rotate groups only through the short, fresh tests, with full rest, and save the hard one for last.' },
      { say: 'Never put a hard conditioning test before the sprints. A tired athlete runs a slow forty, and the number lies to you for months.' },
      {
        check: {
          ask: 'A coach wants a 300-yard shuttle, a 40-yard dash and a vertical jump on one day. In what order?',
          replies: ['Shuttle, 40, vertical jump', 'Vertical jump, 40, shuttle', '40, shuttle, vertical jump'],
          right: 1,
          why: 'Least tiring first: the jump, then the sprint, then the exhausting shuttle last. Any other order leaves the athletes tired for the fast tests.',
        },
      },
      {
        say: 'Every station needs a written protocol, so every tester does it the same way. One page each, taped to a clipboard.',
        board: {
          title: 'A station protocol card',
          lines: [
            'The warm-up and how many tries (best of two)',
            'Start position and the exact command',
            'How it is timed or measured, to what precision',
            'What counts as a fault, and a redo',
          ],
        },
      },
      { say: 'Warm everyone up together first, the same way every test day. A different warm-up is a different test.' },
      { say: 'Data entry is where good tests go bad. Write on a paper sheet at the station, then one person types it in the same evening and a second checks it.' },
      {
        lab: {
          title: 'Setting up the stations',
          at: 0,
          intro: 'Come to the demonstration table. Here are the field map, four clipboards and the roster. Let’s get sixty players through in ninety minutes.',
          steps: [
            {
              do: 'Split the roster',
              see: 'Four groups of fifteen. Each group starts at a different station: jump, pro agility, 10 and 40 yards. A shuttle test ends the day for everyone.',
            },
            {
              do: 'Look at a clipboard',
              see: 'One tester wrote the 40-yard times as 5.1, 4.87, 5 and 52. Another recorded only the best try, and nobody can tell which try it was.',
            },
            {
              do: 'Find the problem',
              ask: 'What is the fix for the messy sheet?',
              replies: ['Let each tester write however he likes', 'A printed sheet with a box for each try and two decimal places', 'Skip writing; remember the times'],
              right: 1,
              why: 'A printed sheet with a box per try and a set format means the numbers can be typed in and trusted. “52” could be 5.2 or 5.02.',
            },
            {
              do: 'Check the clock',
              ask: '15 players, 2 tries each, about 40 seconds per try. About how long does each station take?',
              replies: ['About 10 minutes', 'About 20 minutes', 'About 45 minutes'],
              right: 1,
              why: '15 × 2 × 40 s = 1,200 s, 20 minutes. Four stations rotate in 80 minutes, leaving ten for a short shuttle test. It is tight, so start on time.',
            },
          ],
          record: 'In your own words: what goes on a station protocol card, and why?',
          after: 'Good test days are won the evening before: cards written, sheets printed, cones measured.',
        },
      },
      {
        say: 'Then the spreadsheet. One row per athlete, one column per test, the date and the method in the header. Never mix hand and gate times in one column.',
        board: {
          title: 'The results sheet',
          lines: [
            'One row per athlete; one column per test',
            'Date, surface and timing method in the header',
            'Best try in its own column, by formula',
            'Change from last test, in seconds and percent',
          ],
        },
      },
      { say: 'How big a change is real? A common answer is the smallest worthwhile change: 0.2 times the spread, the standard deviation, of the group.' },
      {
        solve: {
          title: 'The smallest worthwhile change',
          prompt: 'The team’s vertical jumps have a standard deviation of 6.0 cm. Using 0.2 × the standard deviation, what is the smallest worthwhile change, in cm?',
          answer: 1.2,
          tolerance: 0.01,
          unit: 'cm',
          hints: [
            'Multiply the standard deviation by 0.2.',
            '0.2 × 6.0 = ?',
          ],
          solution: '0.2 × 6.0 cm = 1.2 cm. A change smaller than that may be noise. Also check that it is bigger than the test’s own error from try to try.',
        },
      },
      {
        solve: {
          title: 'Percent change in the 40',
          prompt: 'A player’s 40-yard time, both by gates, went from 5.20 s to 5.05 s. What is the percent change? Give the size of the change, rounded to one decimal place.',
          answer: 2.9,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Percent change = change ÷ old value × 100.',
            '0.15 ÷ 5.20 × 100 = ?',
          ],
          solution: '5.20 − 5.05 = 0.15 s. 0.15 ÷ 5.20 × 100 = 2.9% faster.',
        },
      },
      {
        check: {
          ask: 'One player’s vertical jump rose 0.5 cm, and the smallest worthwhile change is 1.2 cm. What do you tell the coach?',
          replies: ['He clearly improved', 'No clear change yet; it is within the noise', 'He got worse'],
          right: 1,
          why: 'A change smaller than the smallest worthwhile change could easily be noise. Say so plainly, and look again at the next test.',
        },
      },
      { say: 'Then the summary for the coach: the team averages, the biggest gains, and any player who got slower, with a likely reason. Half a page.' },
      { say: 'Athlete data is personal. Keep the sheet in a private folder, share it only with staff who need it, and never post rankings without permission.' },
      { say: 'In the U.S., school records can also be protected by law, such as FERPA. When in doubt, ask the athletic director before you share anything.' },
      {
        explain: {
          ask: 'In your own words: why do the least tiring tests come first on a testing day?',
          look: ['tired', 'fatigue', 'first', 'sprint'],
          model: 'A tiring test leaves the athlete fatigued, so any fast or explosive test after it reads worse than his real ability. Putting the least tiring tests first keeps every number honest.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the season itself, and the weekly report that keeps a coach and an athletic trainer on the same page.' },
    ],
    recap: [
      'Order tests from least to most tiring: jumps, agility, strength, sprints, endurance, a hard conditioning test last.',
      'A written protocol for each station and a printed sheet with a box for each try keep the data clean.',
      'Smallest worthwhile change ≈ 0.2 × the group’s standard deviation. Smaller changes may be noise.',
      'Athlete data is private: share only with staff who need it. In the U.S., laws such as FERPA can apply to school records.',
    ],
    words: [
      { term: 'test battery', means: 'a set of tests given together, in a planned order' },
      { term: 'protocol', means: 'the exact written rules for doing a test the same way every time' },
      { term: 'standard deviation', means: 'a number for how spread out a group’s results are' },
      { term: 'smallest worthwhile change', means: 'the smallest change that probably matters, often 0.2 × the standard deviation' },
      { term: 'pro agility', means: 'a 5-10-5 yard shuttle test of quickness and change of direction' },
    ],
    homework: {
      deed: 'Build a testing spreadsheet with formulas and a protocol card',
      how: '1. In a free spreadsheet program (Google Sheets or similar), make one row per athlete and columns for two tries of three tests.\n2. Add a formula for the best try of each test, and a column for change since the last test.\n3. Fill it with made-up numbers for five athletes and check one row by hand.\n4. Write a one-page protocol card for one of the tests.\n5. Save both files.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sc302-11',
    title: 'On the job: in-season monitoring and the weekly report',
    minutes: 14,
    goals: [
      'Work out a weekly load and compare it with the last four weeks',
      'Read a monitoring sheet and decide who needs a lighter week',
      'Write a short weekly report for the head coach and athletic trainer',
    ],
    steps: [
      {
        say: 'It is week six of a college basketball season. Games twice a week, travel, exams. Your job is to keep the team fresh and say so every Monday.',
        board: {
          title: 'SC 302 · Lesson 11: In-season monitoring',
          lines: [
            'The client: the head coach and the athletic trainer',
            'The tools: session RPE, a wellness check-in, jumps',
            'The deliverable: a weekly report, every Monday',
          ],
        },
      },
      { say: 'In lesson four you learned session RPE and the wellness check-in. In season they become a routine: every player, every day, in under a minute.' },
      {
        say: 'Many teams compare this week’s load with the average of the last four. It is called the acute-to-chronic ratio.',
        board: {
          title: 'Acute-to-chronic workload ratio',
          lines: [
            'Acute: this week’s total load',
            'Chronic: the average weekly load of the last 4 weeks',
            'Ratio = acute ÷ chronic',
            'About 0.8–1.3 is often called normal; well above is a flag',
          ],
        },
      },
      { say: 'The load itself is the same as in lesson four: effort from 0 to 10 times minutes, summed over the week. Games count too, and so does practice.' },
      { say: 'Be honest about this number. Researchers still argue about it, and it does not predict injuries on its own. Use it as one flag, never as a verdict.' },
      {
        solve: {
          title: 'A week against the last four',
          prompt: 'A player’s weekly loads for the last four weeks were 2,000, 2,200, 2,400 and 2,200 AU. This week she reached 3,300 AU. What is the ratio, this week ÷ the four-week average?',
          answer: 1.5,
          tolerance: 0.01,
          hints: [
            'First the average: add the four weeks and divide by 4.',
            '8,800 ÷ 4 = 2,200. Then 3,300 ÷ 2,200.',
          ],
          solution: '2,000 + 2,200 + 2,400 + 2,200 = 8,800. 8,800 ÷ 4 = 2,200 AU. 3,300 ÷ 2,200 = 1.5. Well above her usual: worth a look.',
          after: 'A ratio of 1.5 is not a diagnosis. It is a reason to talk to her and look at the rest of her sheet.',
        },
      },
      {
        say: 'Combine the numbers before you decide. One flag means watch. Two or three together mean act, and talk to the athletic trainer.',
        board: {
          title: 'Reading the sheet',
          lines: [
            'Load ratio well above normal',
            'Wellness scores down for several days',
            'Jump height down more than the usual noise',
            'One flag: watch · Two or more: adjust and talk to the AT',
          ],
        },
      },
      {
        lab: {
          title: 'Monday morning: the monitoring sheet',
          at: 0,
          intro: 'Come to the demonstration table. Here is last week’s sheet for four players. Read it like you will have to defend your call.',
          steps: [
            {
              do: 'Read Player A',
              see: 'Ratio 1.0. Sleep and soreness steady at 4 out of 5. Jump height the same as her average.',
            },
            {
              do: 'Read Player B',
              see: 'Ratio 1.5 after an overtime game and an extra shooting session. Sleep 2 out of 5 for three days. Jump down 3 cm, more than double the noise.',
            },
            {
              do: 'Decide on Player B',
              ask: 'What is the best call for Player B?',
              replies: ['No change; she is a starter', 'Cut her extra work this week and tell the athletic trainer', 'Add conditioning so she toughens up'],
              right: 1,
              why: 'Three flags at once: high load, poor sleep, a falling jump. Lighten what you control, and bring in the athletic trainer, who handles health.',
            },
            {
              do: 'Read Player C',
              ask: 'Player C missed four check-ins. What do you do first?',
              replies: ['Assume she is fine', 'Talk to her: find out why, and make the check-in easier', 'Report her to the head coach for discipline'],
              right: 1,
              why: 'Missing data is information too. A quick, friendly talk usually finds the reason, and a shorter form or a phone reminder fixes most of it.',
            },
          ],
          record: 'In your own words: why did Player B get a change and Player A did not?',
          after: 'Two minutes a day of data, and a ten-minute read on Monday. That is how good staff catch problems early.',
        },
      },
      { say: 'Many college teams use an app or a shared spreadsheet for the check-in. Players tap three numbers on a phone, and the sheet updates itself.' },
      { say: 'Watch the calendar as well as the numbers. Exam weeks, long trips and back-to-back games raise stress even when training load looks normal.' },
      { say: 'Roles matter. You adjust training. The athletic trainer and team doctor handle injury and illness. Never diagnose; refer, and note that you did.' },
      {
        check: {
          ask: 'A player tells you her knee has hurt for a week when she lands. What do you do?',
          replies: ['Tell her to ice it and keep jumping', 'Take her off jumping today and send her to the athletic trainer', 'Ask her to push through until the weekend'],
          right: 1,
          why: 'Pain that lasts is for the medical staff to assess. You remove the stress you control and refer her, and you do not guess at the cause.',
        },
      },
      {
        say: 'Then the weekly report. The head coach wants three things: who is fine, who is at risk and what you changed. Keep it short and factual.',
        board: {
          title: 'A weekly report, in four lines',
          lines: [
            'Team: average load and how it compares with last week',
            'Flags: who, which flags, what you changed',
            'Referrals: who went to the athletic trainer',
            'Next week: the plan around games and travel',
          ],
        },
      },
      {
        code: {
          title: 'The Monday report',
          kind: 'write',
          prompt: 'Write a short weekly report to the head coach and the athletic trainer. Give the team’s load, name one flagged player by initial with her flags and the change you made, and say the plan for next week.',
          starter: 'Everyone is doing great this week.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Names a flag', uses: 'sleep|sore|jump|ratio|load|wellness', flags: 'i' },
            { name: 'Says what was changed', uses: 'cut|reduced|lighter|removed|less|skipped', flags: 'i' },
            { name: 'Says the plan for next week', uses: 'next week', flags: 'i' },
          ],
          hints: [
            'Start with the team: average load this week, and whether it was higher or lower than usual.',
            'Then one player by initial, her flags, what you changed and whether the athletic trainer saw her. End with next week.',
          ],
          solution: 'Team load averaged 2,400 AU this week, about 10% above our four-week average because of the overtime game. Player B is flagged: her load ratio was 1.5, her sleep has been 2 out of 5 for three days and her jump is down 3 cm. I cut her extra shooting and lifting volume, and she saw the athletic trainer on Sunday. Next week we have two games and travel, so lifting will be short and light.',
          review: 'Factual and short, with numbers, one flagged player by initial, the change made and next week’s plan.',
          after: 'A coach can read that in thirty seconds and know exactly where his team stands.',
        },
      },
      {
        check: {
          ask: 'A player’s load ratio is 1.4 this week, but her sleep, soreness and jump are all normal. What is the best call?',
          replies: ['Bench her for the next game', 'Watch her closely and ask how she feels; one flag means watch', 'Ignore the ratio completely'],
          right: 1,
          why: 'One flag alone is a reason to watch and talk, not to act hard. If more flags join it, then you adjust her week.',
        },
      },
      { say: 'Send it at the same time every week. A report that arrives on time, every Monday, is one the coach starts to trust and read.' },
      { say: 'Use initials in anything that might be forwarded, and keep health details for the athletic trainer. That is basic respect, and good practice.' },
      {
        note: {
          prompt: 'Write what you would do with one flag, and with two or more flags together.',
          example: 'One flag: watch closely and ask how she feels. Two or more: lighten her week and tell the athletic trainer.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: safety and ethics, and the conditioning sessions that have put athletes in the hospital.' },
    ],
    recap: [
      'Load ratio = this week’s load ÷ the average of the last four weeks. Well above about 1.3 is a flag, not a verdict.',
      'Combine flags: load, wellness and jump height. One flag means watch; two or more mean adjust and tell the athletic trainer.',
      'You adjust training. Medical staff handle pain, injury and illness. Refer, and write it down.',
      'A weekly report gives the team’s load, the flags and changes, the referrals and next week’s plan, in a few lines.',
    ],
    words: [
      { term: 'acute load', means: 'the total training load in the most recent week' },
      { term: 'chronic load', means: 'the average weekly load over the last few weeks, often four' },
      { term: 'acute-to-chronic ratio', means: 'this week’s load divided by the recent weekly average' },
      { term: 'referral', means: 'sending an athlete to the right professional, such as the athletic trainer' },
      { term: 'weekly report', means: 'a short summary of load, flags and plans sent to the staff' },
    ],
    homework: {
      deed: 'Write a weekly monitoring report from your own training log',
      how: '1. Use your log from lesson four, or log the next seven days: minutes × effort, plus sleep and soreness each morning.\n2. Work out this week’s load and, if you have them, the last four weeks’ average and the ratio.\n3. Mark any flags.\n4. Write a five-line weekly report about yourself, as if to a coach: load, flags, changes, next week.\n5. Save it, or send it to a friend who trains.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sc302-12',
    title: 'On the job: safe conditioning and the ethics of the work',
    minutes: 14,
    goals: [
      'Name the conditions that have killed athletes in conditioning',
      'Plan a safe return to training after a break',
      'Explain why conditioning is never punishment, and what to do instead',
    ],
    steps: [
      {
        say: 'This is the most important lesson here. Every year in the U.S., athletes die or land in the hospital after conditioning. Most cases can be prevented.',
        board: {
          title: 'SC 302 · Lesson 12: Safe conditioning',
          lines: [
            'Exertional heat stroke',
            'Exertional sickling, in athletes with sickle cell trait',
            'Exertional rhabdomyolysis: muscle breakdown',
            'Most happen in conditioning, often early in training',
          ],
        },
      },
      { say: 'Heat stroke first. The body overheats and the brain is affected: confusion, collapse, odd behavior. It is a medical emergency.' },
      {
        say: 'The treatment that saves lives is cooling first, fast, on site, usually by cold-water immersion by the medical staff, while someone calls 911.',
        board: {
          title: 'Exertional heat stroke',
          lines: [
            'Signs: confusion, collapse, odd behavior, very hot',
            'Call 911 and get the athletic trainer at once',
            'Cool first, transport second: cold-water immersion',
            'Prevent: acclimatize, water breaks, WBGT limits',
          ],
        },
      },
      { say: 'Prevention beats treatment. Acclimatize over about two weeks, check the WBGT, allow water freely, and change practice when the heat is too high.' },
      { say: 'Sickle cell trait is common, and usually harmless. But in all-out efforts with little rest, red cells can sickle and an athlete can collapse.' },
      { say: 'The NCAA screens for sickle cell trait. Athletes with it should build up slowly, rest between hard efforts and stop at the first sign of trouble.' },
      {
        say: 'Rhabdomyolysis is muscle breaking down so fast that it can damage the kidneys. It often follows a new, very hard workout after time off.',
        board: {
          title: 'Exertional rhabdomyolysis',
          lines: [
            'Signs: severe pain and swelling, weakness',
            'Dark, cola-colored urine: go to a doctor the same day',
            'Cause: too much new or eccentric work, too soon',
            'Classic case: a huge workout the first week back',
          ],
        },
      },
      {
        check: {
          ask: 'After a hard first practice back, an athlete has very sore, swollen thighs and dark urine. What do you do?',
          replies: ['Tell him to stretch and drink water', 'Get him to medical care today; it may be rhabdomyolysis', 'Let him rest until next week'],
          right: 1,
          why: 'Dark urine with severe soreness after hard exercise can mean muscle breakdown that harms the kidneys. It needs a doctor the same day.',
        },
      },
      {
        say: 'The fix for most of this is a slow return after any break. The CSCCa and NSCA guidelines give simple rules for conditioning volume.',
        board: {
          title: 'Returning after a break (CSCCa and NSCA)',
          lines: [
            'Week 1: no more than 50% of the last full week’s volume',
            'Week 2: no more than 70%',
            'Week 3: no more than 80% · Week 4: no more than 90%',
            'Long rests between efforts in week 1, shrinking weekly',
          ],
        },
      },
      {
        solve: {
          title: 'The first week back',
          prompt: 'Before the break, a team’s last full week of conditioning totaled 6,000 m of running. Under the 50% rule, what is the most running they should do in week one back?',
          answer: 3000,
          unit: 'm',
          hints: [
            'Week one is at most half the last full week.',
            '6,000 × 0.5 = ?',
          ],
          solution: '6,000 m × 50% = 3,000 m at most in week one. Then no more than 70%, 80% and 90% in weeks two to four.',
        },
      },
      {
        lab: {
          title: 'A hot afternoon at the track',
          at: 2,
          intro: 'Come to the sled track. It is the third day of preseason, and a head coach wants a hard conditioning test this afternoon.',
          steps: [
            {
              do: 'Read the heat monitor',
              see: 'The WBGT monitor reads 31 °C, about 88 °F, in full sun. Several players arrived without water bottles.',
            },
            {
              do: 'Consider the request',
              ask: 'What is the sound call?',
              replies: ['Run the test as planned', 'Move it to a cooler time or day, and keep today light with water breaks', 'Run it without breaks to finish fast'],
              right: 1,
              why: 'Day three, high heat, unacclimatized players, no water: that is how heat stroke happens. Many state heat policies limit or stop practice at such readings.',
            },
            {
              do: 'Check the emergency plan',
              see: 'The emergency action plan is on the clipboard: who calls 911, the address for the ambulance, where the cold tub and the AED are.',
            },
            {
              do: 'Hear the coach’s idea',
              ask: 'The coach wants players who were late to run extra sprints. What do you say?',
              replies: ['Fine, it builds discipline', 'No: conditioning is never punishment; use a different consequence', 'Only if they run in the shade'],
              right: 1,
              why: 'Punishment running is unplanned, all-out work done angry or tired, and it has killed athletes. Professional guidelines say never use it.',
            },
          ],
          record: 'In your own words: what would make you stop or change a conditioning session?',
          after: 'Saying no to a head coach is hard. It is also the job. Write down what you advised, and why.',
        },
      },
      { say: 'An emergency action plan is written, posted and practiced before the season. Everyone on staff should know their role without asking.' },
      { say: 'Ethics is broader than safety. Tell athletes the truth about their numbers. Keep their data private. Never pressure a minor to hide pain.' },
      { say: 'Write down what you advised and when. If something goes wrong, a dated note that you raised the risk protects the athletes next time, and you.' },
      { say: 'And know your limits. A strength coach does not diagnose, prescribe supplements as medicine or give medical advice. Refer, every time.' },
      {
        check: {
          ask: 'Which is the safest plan for the first conditioning week after a month off?',
          replies: ['The same test the team ran before the break, to see who stayed fit', 'About half the last full week’s volume, with long rests', 'Double volume to catch up quickly'],
          right: 1,
          why: 'Half the volume, with long rests, follows the CSCCa and NSCA guidance. Hard tests and catch-up weeks after a break are how athletes end up in the hospital.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is conditioning never used as punishment?',
          look: ['unplanned', 'fatigue', 'danger', 'trust'],
          model: 'Punishment running is unplanned and often all-out, done when athletes are tired, hot or angry. That is when heat stroke, sickling and rhabdomyolysis happen. It also teaches athletes to hate training and to stop trusting the coach.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next unit is yours: one real project, from plan to finish, in your own training.' },
    ],
    recap: [
      'Exertional heat stroke, sickling and rhabdomyolysis cause most deaths and hospital stays in conditioning. Most are preventable.',
      'Heat stroke: call 911 and cool first, by cold-water immersion. Dark urine and severe soreness: a doctor the same day.',
      'After a break: no more than 50%, 70%, 80% and 90% of the last full week’s volume, with long rests at first.',
      'Never use conditioning as punishment. Keep an emergency action plan, refer health questions and say no when it is unsafe.',
    ],
    words: [
      { term: 'exertional heat stroke', means: 'dangerous overheating during exercise, with confusion or collapse; a medical emergency' },
      { term: 'sickle cell trait', means: 'carrying one sickle cell gene; usually harmless, but a risk in all-out efforts' },
      { term: 'rhabdomyolysis', means: 'fast muscle breakdown that can harm the kidneys; signs include dark urine' },
      { term: 'emergency action plan', means: 'a written plan of who does what, and where, in a medical emergency' },
      { term: 'transition period', means: 'the return to training after a break, when risk is highest' },
    ],
    homework: {
      deed: 'Write a one-page safety checklist for a conditioning session',
      how: '1. Pick a place where you or a team trains.\n2. Write a checklist to read before any conditioning: weather or WBGT, water, emergency plan, AED location, address for an ambulance.\n3. Add the return-after-a-break rule: 50%, 70%, 80%, 90%.\n4. Add the warning signs of heat illness and rhabdomyolysis, and who to call.\n5. Save it, print it if you can, and look up your state’s heat policy for high schools.',
      link: 'https://ksi.uconn.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sc302-13',
    title: 'Your project: plan a four-week speed block',
    minutes: 14,
    goals: [
      'Set a speed or power goal with a number, a repeatable test and a date',
      'Choose safe baseline tests you can run with a phone',
      'Write a one-page project plan with the risks named',
    ],
    steps: [
      {
        say: 'Four lessons, one project, yours to keep. You will plan, run, check and show a four-week speed and power block, and the homework is the project.',
        board: {
          title: 'SC 302 · Lesson 13: The project',
          lines: [
            'Project: a four-week speed and power block, for you',
            'Lesson 13: plan it and test the baseline',
            'Lesson 14: run it · 15: check and improve it',
            'Lesson 16: retest, report and show it',
          ],
        },
      },
      { say: 'You are the client and the coach. That is the fastest way to learn how a speed plan feels from the inside, and what it gets wrong.' },
      { say: 'A friend may join. Each person fills out his own PAR-Q+, and sees a doctor first if any answer is yes. Share the plan, never medical advice.' },
      {
        say: 'Everything goes on one page. You know every part of it already, from the first twelve lessons.',
        board: {
          title: 'The plan page',
          lines: [
            'Goal: one number, one test, one date',
            'Baseline tests: how, where, timed how',
            'Two sessions a week: sprints, jumps, a little conditioning',
            'Risks: and what you will do about each',
          ],
        },
      },
      {
        say: 'Pick one main test and one second test. A 10 m start and a jump by flight time are good, cheap choices. Both need only a phone.',
        board: {
          title: 'Tests you can run with a phone',
          lines: [
            '10 m from a standing start: slow-motion video',
            'Flying 10 m: slow-motion video from the side',
            'Countermovement jump: flight time, h = 9.81 × t² ÷ 8',
            'Same place, shoes, warm-up and time of day each test',
          ],
        },
      },
      { say: 'Use slow motion if your phone has it. At 240 frames a second, one frame is about four thousandths of a second, close to what gates give.' },
      {
        say: 'Set the camera up the same way every time. Mark the spot, so the retest in four weeks sees exactly what the baseline saw.',
        board: {
          title: 'Camera setup for a 10 m start',
          lines: [
            'Phone on a tripod or a steady bag, level with the hips',
            'Side-on to the finish line, about 5–10 m away',
            'Start line and finish line both in the frame, if possible',
            'Mark the spot on the ground, and write it down',
          ],
        },
      },
      { say: 'For the 10 m start, set one rule and keep it: the clock starts on the first movement of the front foot and stops when the hips cross the line.' },
      {
        check: {
          ask: 'Which goal is strongest for a four-week speed project?',
          replies: ['Get a lot faster', 'Cut my 10 m start from 2.05 s to 1.98 s, same video method, by week 4', 'Sprint every day'],
          right: 1,
          why: 'It has a number, a repeatable test and a date. You can tell at the end whether you reached it. The others cannot be checked.',
        },
      },
      {
        solve: {
          title: 'Timing a start by frames',
          prompt: 'Your phone films at 240 frames per second. From the first movement to the hips crossing 10 m, you count 492 frames. What is your time? Round to two decimal places.',
          answer: 2.05,
          tolerance: 0.005,
          unit: 's',
          hints: [
            'Time = frames ÷ frames per second.',
            '492 ÷ 240 = ?',
          ],
          solution: '492 ÷ 240 = 2.05 s. Count each clip twice. If the counts differ by more than a frame or two, count a third time.',
        },
      },
      {
        solve: {
          title: 'A realistic goal',
          prompt: 'Your baseline 10 m is 2.05 s. A realistic four-week goal for a trained beginner is about 3% faster. What time is that? Round to two decimal places.',
          answer: 1.99,
          tolerance: 0.005,
          unit: 's',
          hints: [
            '3% faster means 97% of the old time.',
            '2.05 × 0.97 = ?',
          ],
          solution: '2.05 × 0.97 = 1.9885, about 1.99 s. A small number, but bigger than the error of a careful video count.',
          after: 'Small, honest goals are the ones you can actually reach and measure in four weeks.',
        },
      },
      {
        lab: {
          title: 'Planning Jordan’s block',
          at: 0,
          intro: 'Come to the demonstration table. Jordan is a student who plays pickup soccer. Let’s write his plan page together before you write yours.',
          steps: [
            {
              do: 'Read his notes',
              see: 'Jordan plays Saturdays. He has a park with a flat grass field, a phone and two free evenings, Tuesday and Thursday. He strained a hamstring a year ago.',
            },
            {
              do: 'Choose his sessions',
              ask: 'Which schedule fits him best?',
              replies: ['Tuesday and Thursday, about 40 minutes each', 'Every day, to get faster quicker', 'Friday and Saturday morning before the game'],
              right: 0,
              why: 'Two sessions with a rest day between and two days before his game. Speed work needs freshness, and so does Saturday.',
            },
            {
              do: 'Note the hamstring',
              ask: 'What belongs in his plan because of the old strain?',
              replies: ['Nothing, it was a year ago', 'A full warm-up, build-ups before fast runs, and Nordic curls twice a week', 'Only max sprints, to toughen it'],
              right: 1,
              why: 'A past strain is the biggest risk factor for a new one. Warm up fully, build speed gradually and strengthen the hamstrings.',
            },
            {
              do: 'Write his goal',
              see: 'Jordan’s goal reads: “Cut my 10 m start from 2.10 s to 2.04 s by week 4, filmed at 240 fps on the same field, and keep my flight-time jump the same or better.”',
            },
          ],
          record: 'In your own words: what are your own goal, your test and your two days?',
          after: 'A number, a test, a date and the risks named. Now you are ready to write yours.',
        },
      },
      {
        check: {
          ask: 'Which baseline routine gives a number you can compare in four weeks?',
          replies: ['One start, whenever you arrive, filmed from wherever', 'A full warm-up, three starts three minutes apart, the phone on a marked spot', 'A start after a hard game, to test you tired'],
          right: 1,
          why: 'Same warm-up, same rests, same camera spot and the best of three: that is a test you can repeat exactly at the end.',
        },
      },
      { say: 'Pick two days with at least one rest day between them, and not the day before a game. Speed work needs fresh legs.' },
      { say: 'Name your risks on the page and decide now what you will do: a tight hamstring, a busy week, wet grass, a cold. Decide before, not while tired.' },
      {
        code: {
          title: 'Write your goal',
          kind: 'write',
          prompt: 'In 2 or 3 sentences, write your project goal. Give a number, name the test and how it is timed, and say your training days.',
          starter: 'I want to be faster.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names a test', uses: 'sprint|10 m|start|jump|flying|dash', flags: 'i' },
            { name: 'Says how it is timed', uses: 'video|frames|fps|gates|stopwatch|timed', flags: 'i' },
            { name: 'Names the days', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday', flags: '' },
          ],
          hints: [
            'Say your baseline and your target, with the test.',
            'Add how you will time it, the same way each time, and which two days you will train.',
          ],
          solution: 'My goal is to cut my 10 m start from 2.05 s to 1.99 s in four weeks. I will time it with slow-motion video at 240 fps on the same field, counting frames from my first movement to my hips crossing the line. I will train on Tuesday and Thursday for about 40 minutes.',
          review: 'A goal with a number, a test, a timing method and training days, in plain sentences.',
          after: 'That goal can be checked to the hundredth of a second. Good.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must the baseline and the final test be done exactly the same way?',
          look: ['same', 'compare', 'warm-up', 'method'],
          model: 'If anything changes, the surface, the shoes, the warm-up or the timing method, the times are not comparable. Then I cannot tell whether a change came from training or from the test.',
        },
      },
      { say: 'Do the baseline this week, fresh, after a full warm-up. Three tries, three minutes apart. Keep the best, and keep all the clips.' },
      { pause: PAUSE },
      { say: 'Next time you write the sessions, with exact reps and rests, and you run the first one.' },
    ],
    recap: [
      'The project is a four-week speed and power block for yourself: plan, run, check and improve, finish and show.',
      'A strong goal has a number, a repeatable test and a date. About 3% faster over 10 m is realistic for four weeks.',
      'Phone timing: frames ÷ fps, with one fixed rule for start and finish. Same field, shoes, warm-up and time of day.',
      'Do a PAR-Q+ first. Name the risks, such as an old hamstring strain, and decide in advance what you will do.',
    ],
    words: [
      { term: 'baseline', means: 'the first measurement, before the training starts' },
      { term: 'PAR-Q+', means: 'a free questionnaire that checks whether you should see a doctor before exercising' },
      { term: 'project plan', means: 'one page with the goal, tests, schedule and risks' },
      { term: 'timing rule', means: 'the fixed point where the clock starts and stops, used every time' },
    ],
    homework: {
      deed: 'Write your speed project plan page and film your baseline tests',
      how: '1. Fill out a PAR-Q+ for yourself. If any answer is yes, see a doctor before you start.\n2. Write your plan page: goal, tests, timing rule, two training days and three risks with what you will do.\n3. On a flat, safe field, warm up fully and film three 10 m starts and three jumps, three minutes apart.\n4. Count the frames, work out your best times and height, and write them on the page. Save the clips.',
      link: 'https://eparmedx.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sc302-14',
    title: 'Your project: write the sessions and run session one',
    minutes: 13,
    goals: [
      'Write a speed session in the right order, with reps, rests and contacts',
      'Plan four weeks that change one thing at a time',
      'Run session one and log it the same day',
    ],
    steps: [
      {
        say: 'Today the plan becomes sessions. By the end of this lesson you will have all eight written, and the homework is to run the first.',
        board: {
          title: 'SC 302 · Lesson 14: Run it',
          lines: [
            'Write one session, in order',
            'Write four weeks: change one thing at a time',
            'Run session one; log it the same day',
          ],
        },
      },
      {
        say: 'Here is a session that fits in about 40 minutes. Notice the order: fresh, fast work first, and the tiring work at the end.',
        board: {
          title: 'One session, in order',
          lines: [
            '1. Warm-up, 12 min: jog, skips, drills, 3 build-ups',
            '2. Sprints, 10 min: 4–6 × 10–20 m starts, 2–3 min rest',
            '3. Jumps, 8 min: 3 × 5 box or broad jumps, full rest',
            '4. Strength, 6 min: Nordic curls, 2 × 3–5',
            '5. Optional: a short 15–15 set, last of all',
          ],
        },
      },
      { say: 'The warm-up is not optional. Before sprinting you want to be warm, loose and already moving fast, with build-ups that climb to about 90 percent.' },
      { say: 'Use your lesson-five drill for your own biggest fault in the warm-up. That way every session fixes something.' },
      {
        say: 'Now the four weeks. Add a little each week, then drop back in week four so you test fresh.',
        board: {
          title: 'Four weeks, two days a week',
          lines: [
            'Week 1: 4 starts × 10 m · 30 jump contacts',
            'Week 2: 5 starts × 10–15 m · 40 contacts',
            'Week 3: 6 starts × 10–20 m · 40 contacts, harder jumps',
            'Week 4: 3 starts · 20 contacts · retest at the end',
          ],
        },
      },
      {
        check: {
          ask: 'Week three adds 20 m starts and harder jumps. What should stay the same?',
          replies: ['The rests; full rest keeps every rep fast', 'Nothing; change everything at once', 'The warm-up can be skipped now'],
          right: 0,
          why: 'Speed work is only speed work when it is fast. Keep full rests and the full warm-up, and change only the distances and the jumps.',
        },
      },
      {
        say: 'Log every session the same day. A log you write a week later is a guess. Keep it short, and keep it in one place.',
        board: {
          title: 'The session log',
          lines: [
            'Date, place, surface, weather, shoes',
            'What you did: reps, distances, rests, contacts',
            'Best time or height, if you filmed',
            'Effort 0–10 × minutes, and anything that felt off',
          ],
        },
      },
      {
        lab: {
          title: 'Session one on the sled track',
          at: 2,
          intro: 'Come to the sled track. Mele will run Jordan’s session one from his page, and you will keep his log.',
          steps: [
            {
              do: 'Watch the warm-up',
              see: 'Jordan jogs, skips, does wall drills and three build-ups to about 80%. Twelve minutes. He is sweating lightly and moving freely.',
            },
            {
              do: 'Time the starts',
              see: 'Four 10 m starts, three minutes apart: 2.09, 2.07, 2.08 and 2.11 s by slow-motion video.',
            },
            {
              do: 'Read the fourth start',
              ask: 'The fourth start is a bit slower and he says his right hamstring feels tight. What now?',
              replies: ['One more start to finish the set', 'Stop sprinting today; easy jumps or nothing, and note it in the log', 'Stretch hard and sprint again'],
              right: 1,
              why: 'Tightness in a hamstring he strained before is a stop sign for sprinting. Note it, keep the rest of the session easy and see whether it is gone by Thursday.',
            },
            {
              do: 'Fill in his log',
              see: 'Tue, park field, dry grass, cleats. 4 × 10 m starts, best 2.07 s. Jumps skipped. Right hamstring tight on rep 4. Effort 5 × 35 min = 175.',
            },
          ],
          record: 'In your own words: what would make you stop a session early?',
          after: 'Stopping early is part of the plan, not a failure of it. The log shows why, and Thursday’s session can adjust.',
        },
      },
      {
        solve: {
          title: 'Sprint volume in the block',
          prompt: 'Two sessions a week. Week 1: 4 starts of 10 m. Week 2: 5 of 15 m. Week 3: 6 of 20 m. Week 4: 3 of 10 m. How many meters of sprinting is the whole block?',
          answer: 530,
          unit: 'm',
          hints: [
            'Per session: 40, 75, 120 and 30 m. Add them, then double.',
            '40 + 75 + 120 + 30 = 265. Then × 2.',
          ],
          solution: '4 × 10 = 40, 5 × 15 = 75, 6 × 20 = 120, 3 × 10 = 30. 265 m a week of one session. Two a week: 530 m of all-out sprinting in a month.',
          after: 'Barely half a kilometer of sprinting in a month. Speed is built with small, perfect doses.',
        },
      },
      { say: 'Film at least two starts each session. You will need them in lesson fifteen, when you compare week one with week three.' },
      { say: 'That surprises people. Speed training is short. The rest of the session is warm-up and rest, and both are part of the work.' },
      { say: 'Train on dry, flat grass or a track, never on a road or a slope you do not know. Wear the same shoes you will test in.' },
      { say: 'Sleep and eat as if it matters, because it does. A short night before a speed day shows up in the times.' },
      { say: 'If you miss a session, do not double the next one. Pick up where you are and move the week back if you need to.' },
      {
        check: {
          ask: 'You missed Thursday because of an exam. What is the sound plan?',
          replies: ['Do two sessions on Saturday', 'Do the next session as written, and shift the plan by a few days if needed', 'Skip the rest of the week and add it to next week'],
          right: 1,
          why: 'Doubling up crowds the work and kills the speed. Keep sessions spaced, and let the calendar slide a little if it must.',
        },
      },
      {
        note: {
          prompt: 'Write your session one, in order, with reps, distances, rests and contacts.',
          example: 'Warm-up 12 min. 4 × 10 m starts, 3 min rest. 3 × 5 box jumps. Nordic curls 2 × 3. Log it tonight.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, two weeks in, you check the log and the video and you change what needs changing.' },
    ],
    recap: [
      'A session runs warm-up, sprints, jumps, strength, then any conditioning last. Full rests keep sprints fast.',
      'Over four weeks add a little each week, change one thing at a time and drop back in week four to test fresh.',
      'Log every session the same day: what you did, the best time, effort × minutes, and anything that felt off.',
      'Stop sprinting at any tightness or pain. Never double up after a missed session.',
    ],
    words: [
      { term: 'build-up', means: 'a run that starts easy and gradually reaches a fast but controlled speed' },
      { term: 'session log', means: 'a short record of each session, written the same day' },
      { term: 'sprint volume', means: 'the total distance of all-out sprinting in a session or block' },
      { term: 'full rest', means: 'enough rest that the next rep is as fast as the last, often 2–3 minutes for short sprints' },
    ],
    homework: {
      deed: 'Write all eight sessions and run and log session one',
      how: '1. Write the eight sessions of your block on your plan page, in order, with reps, distances, rests and contacts.\n2. Run session one on a flat, safe field after the full warm-up.\n3. Film at least two starts and work out the times.\n4. Write the log the same day: what you did, best time, effort × minutes and anything that felt off.\n5. Stop if anything hurts beyond normal effort, and note it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sc302-15',
    title: 'Your project: check the log, get feedback and adjust',
    minutes: 13,
    goals: [
      'Review two weeks of log and video against the plan',
      'Get honest feedback from one other person on your sprint',
      'Change weeks three and four with written reasons',
    ],
    steps: [
      {
        say: 'Two weeks in. Today you stop and look honestly at what happened, the way a coach reviews a block before finishing it.',
        board: {
          title: 'SC 302 · Lesson 15: Check and improve',
          lines: [
            'Adherence: what you did against what you planned',
            'Numbers: times and jumps, against the noise',
            'Video: is the biggest fault better?',
            'Feedback: one honest pair of eyes',
          ],
        },
      },
      { say: 'Start with adherence. How many of the four sessions did you really do, and as written? A plan you did not follow cannot be judged.' },
      {
        solve: {
          title: 'Adherence',
          prompt: 'You planned 4 sessions in two weeks and did 3, one of them cut short. Counting the short one as half, what percent of the planned sessions did you do?',
          answer: 62.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Two full sessions plus a half: 2.5 sessions.',
            '2.5 ÷ 4 × 100 = ?',
          ],
          solution: '2 full + 0.5 = 2.5 sessions. 2.5 ÷ 4 = 0.625, so 62.5%. Before judging the plan, ask why the rest did not happen.',
        },
      },
      {
        say: 'Next, the numbers. Compare your best times, not single runs, and remember the noise. A change of one or two frames may be nothing.',
        board: {
          title: 'Reading your numbers',
          lines: [
            'Best of each session, not single reps',
            'At 240 fps, a frame is 0.004 s; count twice',
            'A trend over 3–4 sessions beats one good day',
            'Times slower and legs heavy? Look at sleep and load',
          ],
        },
      },
      {
        check: {
          ask: 'Your best 10 m went 2.05, 2.04, 2.06, 2.03 s over four sessions. What is the honest reading?',
          replies: ['A clear, big gain', 'A small trend down, near the noise; keep going and retest in week 4', 'No progress, so start over'],
          right: 1,
          why: 'The times bounce by a few hundredths but drift down. That is a modest trend, not proof. The fresh retest in week four decides.',
        },
      },
      {
        say: 'Now the video. Put your first and latest start side by side, paused on the second step. Is your biggest fault better, the same or worse?',
        board: {
          title: 'Side-by-side video check',
          lines: [
            'Same angle, same distance from the camera',
            'Pause on step 2 and step 3',
            'Lean, where the foot lands, the push, the arms',
            'Write: better, same or worse, for your one fault',
          ],
        },
      },
      { say: 'Look at your effort ratings and sleep, too. If times dropped in a week of exams and short nights, the plan may not be the problem.' },
      { say: 'Then get feedback. Show your two clips to one person who coaches, runs or plays a sport, and ask one specific question.' },
      { say: 'Listen without arguing. Thank them, write down what they said, and decide later whether to act on it.' },
      { say: 'A good question is narrow. Not “am I fast?” but “on step two, is my foot landing under my hips or in front?”' },
      {
        lab: {
          title: 'Jordan’s midpoint review',
          at: 0,
          intro: 'Come to the demonstration table. Jordan’s log, clips and a note from his teammate are here. Let’s decide on his weeks three and four.',
          steps: [
            {
              do: 'Read his log',
              see: 'All 4 sessions started; the first cut short for a tight hamstring that was fine by Thursday. Best 10 m: 2.07, 2.06, 2.05, 2.04 s. Sleep fine.',
            },
            {
              do: 'Read the feedback',
              see: 'His teammate wrote: “On step two your foot is still landing a bit in front of you, but you stay low longer than before.”',
            },
            {
              do: 'Decide on week three',
              ask: 'The plan says 6 × 20 m and harder jumps in week three. What is the best change?',
              replies: ['Keep it, and add wall drills to the warm-up for the foot landing', 'Double everything, since it is working', 'Drop the sprints because of the old hamstring'],
              right: 0,
              why: 'The trend is good and the hamstring settled. Keep the plan, and add the drill that targets the fault his teammate saw. One change, with a reason.',
            },
            {
              do: 'Write the reason',
              see: 'Jordan writes: “Week 3: same plan, plus 2 × 20 s wall drill in the warm-up, because my foot still lands in front on step two.”',
            },
          ],
          record: 'In your own words: what one change will you make to your own weeks three and four, and why?',
          after: 'A change with a written reason is coaching. A change without one is guessing.',
        },
      },
      {
        say: 'Now decide. Most midpoint reviews end in one of three calls. Write yours down, with the reason, on your plan page.',
        board: {
          title: 'Three midpoint calls',
          lines: [
            'Going well: keep the plan, maybe one small drill',
            'Stalled: check sleep and load first, then one change',
            'Hurting or far behind: shrink the plan, see a professional',
          ],
        },
      },
      { say: 'If something is clearly wrong, such as pain that comes back, cut the sprints and see a doctor or physical therapist. Do not push through it.' },
      { say: 'If you are well behind on adherence, shrink the plan rather than cramming. A smaller block, done fully, gives you a real answer.' },
      {
        check: {
          ask: 'Feedback says your arms cross your body. Your times are improving. What is the best response?',
          replies: ['Ignore it, since times are improving', 'Add a short arm drill to the warm-up and check it on the next video', 'Rebuild the whole plan around arms'],
          right: 1,
          why: 'Take good feedback, but in proportion. A small drill and a video check fix it without throwing away a plan that is working.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check adherence before judging whether the plan worked?',
          look: ['planned', 'did', 'judge', 'sessions'],
          model: 'If I did only half the sessions, a poor result tells me about my schedule, not about the plan. I have to know what I really did before I can say whether the plan itself worked.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the retest, the report and how to talk about this project to someone who might hire you.' },
    ],
    recap: [
      'Check adherence first: what you really did against what you planned.',
      'Read times by trend over several sessions, using bests, and remember the noise of your timing method.',
      'Compare videos side by side for your one biggest fault, and ask one person a narrow question.',
      'Change weeks three and four with written reasons, one change at a time. Pain that returns means stop and see a professional.',
    ],
    words: [
      { term: 'adherence', means: 'how much of the planned training you actually did' },
      { term: 'midpoint review', means: 'a check halfway through a block, to decide what to change' },
      { term: 'trend', means: 'the direction numbers move over several sessions, not one' },
      { term: 'feedback', means: 'another person’s honest view of your work' },
    ],
    homework: {
      deed: 'Review your log and video, get feedback and revise weeks 3 and 4',
      how: '1. Work out your adherence for the first two weeks.\n2. List your best time each session and write the trend in one line.\n3. Put your first and latest start side by side and judge your one fault.\n4. Send both clips to one person who knows sport and ask one narrow question. Save the reply.\n5. Rewrite weeks three and four with one change and a written reason.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sc302-16',
    title: 'Your project: retest, report and show it',
    minutes: 14,
    goals: [
      'Retest under the same conditions as the baseline',
      'Write a one-page report with honest numbers and lessons',
      'Name the project on a résumé and plan what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. Week four is lighter, so you test fresh. Then you write it up, and you have something real to show.',
        board: {
          title: 'SC 302 · Lesson 16: Finish and show',
          lines: [
            'Retest: same field, shoes, warm-up, time, method',
            'Report: one page, honest numbers',
            'Show: a résumé line and a two-minute story',
            'Next: what to learn and which certificate',
          ],
        },
      },
      { say: 'Before you start, read your baseline notes aloud. Same spot for the phone, same cones, same shoes. Any change goes in the report.' },
      { say: 'Retest at least two days after your last hard session. Same warm-up, same three tries, same rest, same frame-counting rule.' },
      {
        solve: {
          title: 'Your change in percent',
          prompt: 'Jordan’s baseline 10 m was 2.10 s. His retest is 2.03 s. By what percent did his time improve? Round to one decimal place.',
          answer: 3.3,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'Change ÷ baseline × 100.',
            '(2.10 − 2.03) ÷ 2.10 × 100 = ?',
          ],
          solution: '2.10 − 2.03 = 0.07 s. 0.07 ÷ 2.10 × 100 = 3.3% faster. His goal was 2.04 s, so he beat it.',
        },
      },
      {
        solve: {
          title: 'The jump, too',
          prompt: 'His jump flight time went from 0.52 s to 0.54 s. Using h = 9.81 × t² ÷ 8, how many centimeters higher is the retest jump? Round to one decimal place.',
          answer: 2.6,
          tolerance: 0.1,
          unit: 'cm',
          hints: [
            'Work out each height in meters, then subtract and turn it into cm.',
            '9.81 × 0.2704 ÷ 8 = 0.3316 m; 9.81 × 0.2916 ÷ 8 = 0.3576 m.',
          ],
          solution: 'Before: 9.81 × 0.52² ÷ 8 = 0.332 m. After: 9.81 × 0.54² ÷ 8 = 0.358 m. Difference: 0.026 m, about 2.6 cm higher.',
        },
      },
      {
        say: 'Now the report. One page, in plain words. A coach or an employer should understand it in two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Goal and tests, with the timing method',
            'Baseline → retest, in numbers and percent',
            'Adherence, and what you changed at the midpoint',
            'What worked, what did not, what you would do next',
          ],
        },
      },
      { say: 'Add a chart if you can: your best time each session, in order. A free spreadsheet makes one in a minute, and a chart says more than a list.' },
      { say: 'Be honest about the limits: four weeks, one person, video timing. A small gain may be partly practice at the test. Saying so makes you more credible.' },
      {
        check: {
          ask: 'You missed your goal by 0.02 s. What belongs in the report?',
          replies: ['Leave the goal out so it looks better', 'The real numbers, the likely reasons and what you would change', 'Round the time down until it meets the goal'],
          right: 1,
          why: 'Honest numbers with reasons are worth more than a perfect-looking page. Coaches and employers trust people who report what really happened.',
        },
      },
      {
        say: 'Then the résumé line. Name what you did, how and the result, in one line. Verbs first, numbers in.',
        board: {
          title: 'On a résumé',
          lines: [
            'Planned and ran a 4-week speed and power block',
            'Tested by slow-motion video at 240 fps',
            'Cut 10 m start time 3.3%; raised jump 2.6 cm',
            'Wrote a one-page report with a midpoint review',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and summary',
          kind: 'write',
          prompt: 'Write a résumé line for your project, then two or three sentences you could say in an interview about what you learned.',
          starter: 'I did some sprint training.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Says how it was measured', uses: 'video|fps|timed|tested|measured', flags: 'i' },
            { name: 'Names a lesson learned', uses: 'learned|taught me|next time|would change', flags: 'i' },
            { name: 'Starts with a strong verb', uses: '^(Planned|Designed|Ran|Built|Led|Created|Wrote|Coached)', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Planned, Designed, Ran. Put the result in numbers.',
            'Then say in two or three sentences what you learned and what you would do differently.',
          ],
          solution: 'Planned and ran a four-week speed and power block, tested by slow-motion video at 240 fps; cut my 10 m start time by 3.3% and raised my jump by 2.6 cm.\n\nI learned that speed is built with small, fresh doses and full rests. My midpoint review showed my foot still landed in front of me, so I added one drill. Next time I would test with timing gates and coach a friend through the same plan.',
          review: 'A résumé line with a verb, a method and numbers, then an honest, specific lesson learned.',
          after: 'That is a story an interviewer remembers: a plan, a measure, a result and a lesson.',
        },
      },
      {
        lab: {
          title: 'Jordan’s retest day',
          at: 2,
          intro: 'Come to the sled track. Jordan is retesting today. Watch that it matches his baseline exactly.',
          steps: [
            {
              do: 'Check the conditions',
              see: 'Same park field, dry grass, same cleats, same 12-minute warm-up, 6 p.m. as at baseline. The phone is on the same tripod mark, at 240 fps.',
            },
            {
              do: 'Time his three starts',
              see: 'Three starts, three minutes apart: 2.05, 2.03 and 2.04 s by frame count. Best 2.03 s.',
            },
            {
              do: 'Judge the result',
              ask: 'His baseline was 2.10 s, and a frame is 0.004 s. Is the change real?',
              replies: ['Yes: 0.07 s is many frames and held across all three tries', 'No: any change under a second is noise', 'Only if a coach timed it by hand'],
              right: 0,
              why: 'A 0.07 s drop is about 17 frames at 240 fps, and all three retest tries beat his baseline. Same conditions make it a fair comparison.',
            },
          ],
          after: 'Same conditions, same method, three tries. That is a retest anyone can trust.',
        },
      },
      {
        say: 'In an interview, tell it as a story: the goal, how you measured, what went wrong, what you changed and the result. Two minutes, no more.',
        board: {
          title: 'The two-minute story',
          lines: [
            'The goal and why it mattered',
            'How you measured, the same way twice',
            'What went wrong, and what you changed',
            'The result, in numbers, and what you would do next',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did sprint training for a month', 'Planned and ran a 4-week speed block; cut 10 m time 3.3%, measured by video', 'Very passionate about speed'],
          right: 1,
          why: 'It starts with verbs, names what was done and gives a measured result. The others say nothing an employer can check.',
        },
      },
      { say: 'Keep everything in one folder: the plan page, the log, the clips and the report. That folder is the start of a coaching portfolio.' },
      { say: 'What next? If this work is for you, the common U.S. path is a bachelor’s degree, then the NSCA’s CSCS exam. It also requires current CPR and AED.' },
      { say: 'Courses help too: USA Track & Field’s Level 1, which covers sprints, and USA Weightlifting’s for the lifts. And coach real people, under a mentor.' },
      {
        note: {
          prompt: 'Write the one thing you would do differently in your next block, and the next thing you want to learn.',
          example: 'Next block: test with timing gates and add a flying 10. Next to learn: the USATF Level 1 sprint material.',
        },
      },
      { pause: PAUSE },
      { say: 'That is SC 302. You can coach a start, program jumps, set intervals, run a test day, keep athletes safe and show your own results. Well done.' },
    ],
    recap: [
      'Retest fresh, under exactly the baseline conditions, and report the change in numbers and percent.',
      'A one-page report gives the goal, the method, the results, adherence, the midpoint change and honest limits.',
      'A résumé line starts with a verb and carries numbers. Practice telling it as a two-minute story.',
      'Next steps in the U.S.: a bachelor’s degree and the NSCA’s CSCS, plus coaching courses and real coaching under a mentor.',
    ],
    words: [
      { term: 'retest', means: 'the final test, done exactly like the baseline' },
      { term: 'CSCS', means: 'Certified Strength and Conditioning Specialist, the NSCA’s certification for strength coaches' },
      { term: 'report', means: 'a short write-up of what was done, the results and the lessons' },
      { term: 'portfolio', means: 'a collection of your real work to show employers or coaches' },
    ],
    homework: {
      deed: 'Retest, write your one-page report and your résumé line',
      how: '1. Retest exactly as at baseline: same field, shoes, warm-up, time of day and timing method.\n2. Work out your change in seconds, centimeters and percent.\n3. Write a one-page report: goal, tests, results, adherence, midpoint change, limits and next steps.\n4. Write your résumé line and practice saying the project aloud in two minutes.\n5. Save the report, the clips and the log together in one folder.',
      link: 'https://www.nsca.com/certification/cscs/',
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
  {
    ask: 'An athlete pops upright on step two and reaches with his feet. Which fix should a coach try first?',
    replies: ['A heavier sled', 'Falling starts and a light sled, cued “stay low, push”', 'More arm swing', 'Longer rests only'],
    right: 1,
    why: 'Popping up is the biggest fault and causes the reaching. Falling starts and a light sled teach the athlete to hold the lean and push.',
  },
  {
    ask: 'A phone films at 240 frames per second. A flying 20 m zone takes 600 frames. What was the athlete’s speed?',
    replies: ['6.0 m/s', '7.2 m/s', '12.0 m/s', '8.0 m/s'],
    right: 3,
    why: '600 ÷ 240 = 2.5 s. 20 m ÷ 2.5 s = 8.0 m/s.',
  },
  {
    ask: 'A drop jump reaches 0.40 m with a ground contact of 0.20 s. What is the reactive strength index?',
    replies: ['2.0', '0.5', '0.08', '8.0'],
    right: 0,
    why: 'RSI = jump height ÷ contact time = 0.40 ÷ 0.20 = 2.0.',
  },
  {
    ask: 'An athlete’s MAS is 4.0 m/s. How far should she run in a 15-second effort at 110% of MAS?',
    replies: ['44 m', '60 m', '66 m', '75 m'],
    right: 2,
    why: 'Distance = MAS × percent × seconds = 4.0 × 1.10 × 15 = 66 m.',
  },
  {
    ask: 'A testing day has a 40-yard dash, a vertical jump, a pro agility test and a 300-yard shuttle. Which order is best?',
    replies: ['Shuttle, 40, pro agility, vertical jump', '40, vertical jump, shuttle, pro agility', 'Pro agility, shuttle, vertical jump, 40', 'Vertical jump, pro agility, 40, shuttle'],
    right: 3,
    why: 'Least tiring first, as the NSCA orders it: the jump, then agility, then the sprint, and the exhausting shuttle last, so fatigue spoils nothing.',
  },
  {
    ask: 'A team’s jump heights have a standard deviation of 5 cm. Using 0.2 × the standard deviation, what is the smallest worthwhile change?',
    replies: ['0.2 cm', '1 cm', '2.5 cm', '5 cm'],
    right: 1,
    why: '0.2 × 5 cm = 1 cm. A smaller change may be noise.',
  },
  {
    ask: 'A player’s load this week is 3,000 AU. Her last four weeks averaged 2,000 AU, and her sleep and jump are down. What is the best call?',
    replies: ['Lighten her week and tell the athletic trainer', 'Add conditioning to toughen her up', 'Change nothing; the ratio means little', 'Diagnose the problem yourself'],
    right: 0,
    why: 'A ratio of 1.5 with poor sleep and a falling jump is several flags at once. Lighten what you control and bring in the athletic trainer.',
  },
  {
    ask: 'After a month off, a team’s last full week of conditioning was 8,000 m. Under the CSCCa and NSCA guidelines, what is the most in week one back?',
    replies: ['8,000 m', '6,000 m', '4,000 m', '2,000 m'],
    right: 2,
    why: 'Week one back is no more than 50% of the last full week: 8,000 × 0.5 = 4,000 m, with long rests between efforts.',
  },
  {
    ask: 'After a hard first practice back, an athlete has severe thigh pain, swelling and dark, cola-colored urine. What should happen?',
    replies: ['Stretch and drink water, then train tomorrow', 'Ice it and finish practice', 'Rest at home for a week', 'Medical care the same day; it may be rhabdomyolysis'],
    right: 3,
    why: 'Dark urine with severe soreness after hard exercise can mean muscle breakdown that harms the kidneys. It needs a doctor the same day.',
  },
  {
    ask: 'Your baseline 10 m was 2.10 s and your retest, done the same way, is 2.03 s. By about what percent did you improve?',
    replies: ['0.7%', '7%', '3.3%', '33%'],
    right: 2,
    why: '(2.10 − 2.03) ÷ 2.10 × 100 = 0.07 ÷ 2.10 × 100 = 3.3%.',
  },
];
