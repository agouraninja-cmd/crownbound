// KIN 202 — Biomechanics. Professor Ingrid Haugstad, the Performance Lab (the
// Fieldhouse, Laurelcrest). Forces, levers and torque; walking and running
// gait; jumping, throwing and impact; injury, equipment and movement analysis.
// Its stations: 0 the demonstration table (a model forearm with a spring
// scale), 1 the running frame (Dana's gait), 2 the force plates (Kofi's
// jumps). Needs KIN 101 and Anatomy & Physiology I. The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kin202-1',
    title: 'Forces, levers and torque in the body',
    minutes: 13,
    goals: [
      'Convert a mass to a weight in newtons and say what a torque is',
      'Name the three classes of lever and give a body example of each',
      'Work out the muscle force needed to hold a weight in the hand',
    ],
    steps: [
      {
        say: "Welcome to Biomechanics. Here we treat the body the way an engineer treats a machine: with forces, levers and numbers. Let's begin.",
        board: {
          title: 'KIN 202 · Lesson 1: Forces, levers, torque',
          lines: [
            'Force in newtons: weight and ground push',
            'Torque: a force that turns a joint',
            'Levers: bone, joint and muscle',
            'Why muscles pull so much harder than the load',
          ],
        },
      },
      {
        say: 'A force is a push or a pull, measured in newtons (N). Weight is a force: your mass times gravity, which is 9.81 meters per second squared.',
        board: {
          title: 'Force and weight',
          lines: [
            'Weight (N) = mass (kg) × 9.81',
            '80 kg person: 80 × 9.81 ≈ 785 N',
            'Newton’s third law: the ground pushes back as hard',
            'That push is the ground reaction force',
          ],
        },
      },
      { say: 'Feel for scale: a medium apple weighs about 1 newton. Your own weight is several hundred.' },
      { say: 'Mass is how much matter you have, and weight is the pull on it. Your mass is the same on the moon, and your weight there is much less.' },
      { say: 'A force that acts straight through a joint does not turn it. A force that acts off to one side spins it. That turning effect is torque.' },
      {
        say: 'Think of a door. Push near the hinge and it barely moves. Push at the handle with the same force and it swings.',
        board: {
          title: 'Torque',
          lines: [
            'Torque = force × moment arm',
            'Moment arm: perpendicular distance, joint to the force line',
            'Unit: newton-meters (N·m)',
            '30 N at 0.40 m = 12 N·m',
          ],
        },
      },
      {
        check: {
          ask: 'At the top of a biceps curl the forearm is nearly vertical, and the dumbbell feels much lighter than at the bottom. Why?',
          replies: ['The weight of the dumbbell has dropped', 'The dumbbell’s moment arm at the elbow has become short', 'The biceps has become stronger'],
          right: 1,
          why: 'Gravity pulls straight down. With the forearm vertical, that line passes right through the elbow, so the moment arm and the torque are nearly zero.',
        },
      },
      { say: 'A joint stays still when the torques are balanced. The torque of the load turning it one way equals the torque of the muscle turning it the other.' },
      {
        say: 'Bones act as levers. A lever has a fulcrum (the joint), an effort (the muscle’s pull) and a load. Where they sit gives three classes.',
        board: {
          title: 'The three classes of lever',
          lines: [
            '1st: fulcrum in the middle (nodding the head)',
            '2nd: load in the middle (a calf raise)',
            '3rd: effort in the middle (a biceps curl)',
            'Mechanical advantage = effort arm ÷ load arm',
          ],
        },
      },
      { say: 'Most muscles in the body work as third-class levers. They attach close to the joint, which gives up force and gains speed and range.' },
      { say: 'A mechanical advantage under 1 sounds bad. But a few centimeters of muscle shortening swing the hand through a long arc, fast. That is the trade.' },
      {
        lab: {
          title: 'A model forearm with a spring scale',
          at: 0,
          intro: 'Come over to the demonstration table. This board is hinged like an elbow, and a spring scale stands in for the biceps.',
          steps: [
            {
              do: 'Hang a 2 kg mass at the model’s hand',
              see: 'The mass sits 35 cm from the hinge. The scale pulls at a spot only 4 cm from the hinge, and it reads about 172 N to hold the board level.',
            },
            {
              do: 'Read the load’s weight',
              ask: 'The 2 kg mass weighs about 20 N, but the scale reads about 170 N. Why so much more?',
              replies: [
                'The muscle’s moment arm is short, so it must pull harder',
                'The hinge is full of friction',
                'The scale is broken',
              ],
              right: 0,
              why: 'The scale pulls 4 cm from the hinge and the load sits 35 cm out. For the torques to balance, the short arm needs about nine times the force.',
            },
            {
              do: 'Slide the mass halfway to the hinge',
              ask: 'The mass moves to 17.5 cm. What will the scale read now?',
              replies: ['About 86 N', 'About 172 N', 'About 344 N'],
              right: 0,
              why: 'The load’s moment arm is half as long, so its torque is half as big, and the pull needed is half too: about 86 N.',
            },
            {
              do: 'Move the scale’s attachment out to 8 cm',
              see: 'With the mass back at the hand, the scale now reads about 86 N. A longer moment arm for the muscle means less force for the same job.',
            },
          ],
          record: 'In your own words: why do muscles pull so hard compared with the weights they hold?',
          after: 'Short muscle arms, long load arms. That is why a 5 kg curl asks the biceps for hundreds of newtons.',
        },
      },
      { say: 'That large muscle force also squeezes the joint surfaces together. So a joint carries far more than the weight in your hand.' },
      {
        solve: {
          title: 'Force in the biceps',
          prompt: 'A person holds a 5.0 kg dumbbell in the hand, 0.35 m from the elbow. The biceps pulls 0.04 m from the elbow. Ignore the forearm’s own weight. What force does the biceps need? Use `weight = m × 9.81` and balance the torques.',
          answer: 429,
          tolerance: 5,
          unit: 'N',
          hints: [
            'Weight of the dumbbell: 5.0 × 9.81 = 49.05 N. Its torque at the elbow is 49.05 × 0.35.',
            'That torque is 17.17 N·m. The biceps must match it: force × 0.04 m = 17.17 N·m.',
          ],
          solution: 'Weight = 5.0 × 9.81 = 49.05 N. Load torque = 49.05 × 0.35 = 17.17 N·m. Muscle torque must equal it: F × 0.04 = 17.17, so F = 17.17 ÷ 0.04 = 429 N. That is nearly nine times the weight held.',
          after: 'About 430 newtons for a 5 kg weight. Muscles and tendons are built for that.',
        },
      },
      {
        check: {
          ask: 'In a calf raise, the ball of the foot is the fulcrum, body weight is in the middle and the Achilles tendon pulls at the heel. Which class?',
          replies: ['First', 'Third', 'Fourth', 'Second'],
          right: 3,
          why: 'The load (your body weight) is between the fulcrum (ball of the foot) and the effort (the Achilles tendon). A lever with the load in the middle is second class.',
        },
      },
      { say: 'In a squat the bar’s weight acts ahead of your hips. Lean farther and the hip’s torque grows while the knee’s shrinks.' },
      {
        explain: {
          ask: 'In your own words: why does the biceps need to pull much harder than the weight of the dumbbell it holds?',
          look: ['moment arm', 'short', 'torque', 'balance', 'joint'],
          model: 'The biceps attaches close to the elbow, so its moment arm is short, while the dumbbell is far from the elbow. To balance the torques, the muscle needs a much larger force than the weight it holds.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Weight in newtons is mass × 9.81. A force that acts off a joint’s center makes a torque: force × moment arm.',
      'A joint holds still when the torques balance, and a short muscle arm means a large muscle force.',
      'Levers have three classes. Most body levers are third class, which trades force for speed and range.',
      'Posture changes moment arms. Lean in a squat and the torque moves from the knee to the hip.',
    ],
    words: [
      { term: 'newton', means: 'the unit of force; 1 N will speed a 1 kg mass up by 1 m/s each second' },
      { term: 'torque', means: 'the turning effect of a force about a joint: force times moment arm' },
      { term: 'moment arm', means: 'the perpendicular distance from the joint to the line of the force' },
      { term: 'lever', means: 'a rigid bar that turns about a fulcrum; bones act as levers' },
      { term: 'mechanical advantage', means: 'the effort arm divided by the load arm' },
      { term: 'ground reaction force', means: 'the push of the ground back on the body' },
    ],
    homework: {
      deed: 'Find your own levers and work one torque',
      how: 'Hold a heavy book or a full water bottle in one hand with the arm straight out to the side, then with the elbow bent close to the body. Note which feels heavier and why in terms of moment arm. Then measure the distance from your elbow to your palm in meters and work out the torque of the object’s weight at your elbow in each position.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kin202-2',
    title: 'Walking and running gait',
    minutes: 13,
    goals: [
      'Name the phases of the walking gait cycle and what makes running different',
      'Work out walking speed from cadence and step length',
      'Describe how ground reaction force differs in walking and running',
    ],
    steps: [
      {
        say: 'You have walked millions of steps without thinking. Today we take one apart, frame by frame.',
        board: {
          title: 'KIN 202 · Lesson 2: Gait',
          lines: [
            'One gait cycle = one stride = two steps',
            'Stance and swing phases',
            'Walking vs running: the flight phase',
            'Cadence, step length and speed',
          ],
        },
      },
      { say: 'A gait cycle runs from one foot hitting the ground until that same foot hits again. That is a stride, and it holds two steps, one with each foot.' },
      {
        say: 'Each leg takes turns. While it is on the ground it is in stance. While it swings forward it is in swing.',
        board: {
          title: 'Walking gait cycle',
          lines: [
            'Stance (~60%): contact, loading, midstance, push-off',
            'Swing (~40%): the leg lifts and swings through',
            'Double support: both feet down, at each end of stance',
            'Always at least one foot on the ground',
          ],
        },
      },
      { say: 'Double support is the signature of walking. Speed up, and it shrinks. The moment it vanishes, and both feet leave the ground, you are running.' },
      { say: 'Walking works like an inverted pendulum: the body vaults over a stiff leg. Running works like a bouncing spring: tendons store and return energy.' },
      {
        say: 'Running adds a flight phase, a moment when neither foot touches. Stance gets shorter, and the forces get bigger.',
        board: {
          title: 'Running gait',
          lines: [
            'No double support',
            'Flight phase: both feet in the air',
            'Stance time shortens as speed rises',
            'Foot strike: heel, midfoot or forefoot first',
          ],
        },
      },
      {
        check: {
          ask: 'In a video of someone moving, you freeze every frame and find no frame with both feet off the ground. Which gait is it?',
          replies: ['Walking, since there is always a foot down', 'Running, since the legs swing fast', 'Neither'],
          right: 0,
          why: 'A flight phase with both feet in the air defines running. A gait that always has at least one foot down is walking, however brisk.',
        },
      },
      { say: 'People land on the heel, midfoot or forefoot. None is best for all. Many recreational runners land on the heel; elite runners vary.' },
      {
        say: 'Two numbers describe a walk: cadence is steps per minute, and step length is the distance of one step. Together they give speed.',
        board: {
          title: 'Speed from cadence and step length',
          lines: [
            'Speed = cadence × step length',
            'Cadence in steps per minute ÷ 60 = steps per second',
            'Example: 120 steps/min × 0.65 m = 78 m/min',
            '78 ÷ 60 = 1.3 m/s (about 2.9 mph)',
          ],
        },
      },
      { say: 'Easy walking is often about 100 to 120 steps a minute. Recreational runners often fall between 160 and 180.' },
      { say: 'A small bump in running cadence, about 5 to 10 percent, tends to shorten each step and lower the loads at the knee and hip.' },
      {
        lab: {
          title: 'Gait on the running frame',
          at: 1,
          intro: 'Come to the running frame. Dana will walk and then run, and we will count and watch for the flight phase.',
          steps: [
            {
              do: 'Start Dana at a walk, 3 mph',
              see: 'One foot is always on the belt. For a short moment at each footfall, both feet touch down together.',
            },
            {
              do: 'Count her walking cadence for 30 seconds',
              ask: 'Her left foot lands 28 times in 30 seconds. What is her cadence in steps per minute?',
              replies: ['56 steps/min', '112 steps/min', '224 steps/min', '28 steps/min'],
              right: 1,
              why: 'Her left foot lands 56 times a minute (28 × 2), and her right foot lands as often. Both feet together: 112 steps a minute, a normal walking cadence.',
            },
            {
              do: 'Slow the replay of her run, 6 mph',
              see: 'Frame by frame, there are moments with both of her feet clear of the belt. Her stance is brief and her landing is firm.',
            },
            {
              do: 'Find the gait change',
              ask: 'What separates Dana’s walk from her run in the frames?',
              replies: ['A flight phase with both feet in the air', 'The speed of her arms', 'The color of her shoes'],
              right: 0,
              why: 'Walking always keeps one foot down, with a double-support moment. Running has a flight phase in which neither foot is down.',
            },
          ],
          record: 'In your own words: what would you look for in a video to tell a brisk walk from a slow jog?',
          after: 'The flight phase is the sign. That is why running loads the body so much more.',
        },
      },
      { say: 'Around 4.5 to 5 mph most people switch from walking to running by themselves, because past that speed running costs less effort.' },
      {
        solve: {
          title: 'How fast is she walking?',
          prompt: 'A person walks with a cadence of 110 steps per minute and a step length of 0.70 m. What is her speed in meters per second? Use `speed = cadence × step length`, then divide by 60.',
          answer: 1.28,
          tolerance: 0.02,
          unit: 'm/s',
          hints: [
            'Multiply first: 110 steps per minute × 0.70 m per step.',
            '110 × 0.70 = 77 meters per minute. Divide by 60 seconds to get meters per second.',
          ],
          solution: '110 steps/min × 0.70 m = 77 m/min. Divide by 60: 77 ÷ 60 = 1.28 m/s, about 2.9 mph. That is a normal comfortable walking speed.',
          after: 'About 1.3 meters a second. Most healthy adults prefer something close to that.',
        },
      },
      { say: 'Why are running forces bigger? The body falls through the flight phase and must be caught in a short stance. Less time means more force.' },
      {
        say: 'Now the force on the ground. A force plate records vertical ground reaction force, shown as a multiple of body weight. The shapes tell the story.',
        board: {
          title: 'Ground reaction force, vertical',
          lines: [
            'Walking: two humps, ~1.1–1.2 × body weight, a dip between',
            'Running: one hump, roughly 2–3 × body weight',
            'Flight phase: the force is zero',
            'Faster running: higher and shorter peaks',
          ],
        },
      },
      {
        check: {
          ask: 'A force plate trace shows two humps of about 1.2 times body weight with a shallow dip between. What movement is it?',
          replies: ['A vertical jump', 'A sprint', 'A walk', 'Standing still'],
          right: 2,
          why: 'Two humps with a dip between them are the signature of walking: one for loading the leg and one for pushing off. Running has one taller hump.',
        },
      },
      {
        note: {
          prompt: 'Count your own steps for 30 seconds on a walk, then on a jog. Write both cadences and which one surprised you.',
          example: 'Walk: 54 steps in 30 s, so 108 a minute. Jog: 80 in 30 s, so 160 a minute.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'One gait cycle (a stride) is two steps. Walking has stance (about 60%) and swing (about 40%), with double support between.',
      'Running has a flight phase and no double support. Stance time shortens as speed rises.',
      'Speed = cadence × step length. 110 steps a minute at 0.70 m is about 1.28 m/s.',
      'Walking shows two humps of vertical force near 1.2 × body weight. Running shows one hump of roughly 2–3 × body weight.',
    ],
    words: [
      { term: 'gait cycle', means: 'from one foot’s landing to that same foot’s next landing' },
      { term: 'stance phase', means: 'the part of the cycle when the foot is on the ground' },
      { term: 'swing phase', means: 'the part when the foot is in the air, moving forward' },
      { term: 'double support', means: 'the brief time in walking when both feet are on the ground' },
      { term: 'flight phase', means: 'the time in running when both feet are off the ground' },
      { term: 'cadence', means: 'the number of steps taken per minute' },
      { term: 'step length', means: 'the distance from one foot’s landing to the other’s' },
    ],
    homework: {
      deed: 'Film your walk and your run and count the difference',
      how: 'Ask a friend to film you from the side, at a walk and then a jog, along a flat path for about 10 meters, with the phone held still. Play the video slowly. Count your steps for 10 meters and divide into the distance to get step length. Find a frame with both feet in the air in the jog. Write what you notice.',
      link: 'https://www.kinovea.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kin202-3',
    title: 'Jumping, throwing and impact',
    minutes: 13,
    goals: [
      'Use impulse and momentum to explain how a jump or a landing works',
      'Work out jump height from the time spent in the air',
      'Explain why a longer stopping time lowers impact force',
    ],
    steps: [
      {
        say: 'Jumping, throwing and landing are all one idea from Newton: to change how something moves, you need a force acting for some time.',
        board: {
          title: 'KIN 202 · Lesson 3: Jumping, throwing, impact',
          lines: [
            'Impulse = force × time',
            'Impulse changes momentum',
            'Jump height from flight time',
            'Soft landings: more time, less force',
          ],
        },
      },
      {
        say: 'Momentum is mass times velocity. An impulse is the force times how long it acts. They are linked: impulse equals the change in momentum.',
        board: {
          title: 'Impulse and momentum',
          lines: [
            'Momentum = mass × velocity',
            'Impulse = force × time',
            'Force × time = mass × change in velocity',
            'More time with the same push gives a bigger change',
          ],
        },
      },
      {
        say: 'A jump is an impulse against the ground. Pushing harder or longer gives a faster takeoff, and a faster takeoff gives a higher jump.',
        board: {
          title: 'The phases of a jump',
          lines: [
            'Unweighting: the dip begins, force falls below weight',
            'Braking: the body slows its drop',
            'Push: force far above body weight, then takeoff',
            'Flight: no force, time in the air',
            'Landing: a spike as the body is stopped',
          ],
        },
      },
      { say: 'The quick drop before a jump is a countermovement. It stretches muscles and tendons, which spring back, so you jump higher than from a still crouch.' },
      { say: 'Once in the air, nothing you do changes the arc of your center of mass. So how high you go depends only on your takeoff speed.' },
      {
        say: 'That gives a neat trick: measure the time in the air, and you can find the height. It works when takeoff and landing are in the same position.',
        board: {
          title: 'Jump height from flight time',
          lines: [
            'h = g × t² ÷ 8   (g = 9.81, t = total flight time)',
            't = 0.50 s: 9.81 × 0.25 ÷ 8 = 0.31 m',
            't = 0.70 s: 9.81 × 0.49 ÷ 8 = 0.60 m',
            'Longer in the air means higher',
          ],
        },
      },
      { say: 'A force plate draws force against time. The area under that line is the impulse, so the trace holds the whole story of the jump.' },
      {
        lab: {
          title: 'A countermovement jump, phase by phase',
          at: 2,
          intro: 'Come to the force plates. Kofi will do a countermovement jump, and we will read the shape of the trace.',
          steps: [
            {
              do: 'Have Kofi stand still',
              see: 'The trace sits flat at about 800 N. That is his body weight, the baseline for the rest of the jump.',
            },
            {
              do: 'Have him jump as high as he can',
              see: 'The trace dips to about 500 N as he drops, climbs to about 1,900 N in the push, falls to zero in the air, then spikes to about 2,800 N at landing.',
            },
            {
              do: 'Find the height in the trace',
              ask: 'Which part of the trace tells you how high he jumped?',
              replies: ['The flat gap at zero, which gives his flight time', 'The first dip below body weight', 'The flat line before the jump'],
              right: 0,
              why: 'The time spent at zero is the flight time, and h = g × t² ÷ 8 turns it into a height. The other parts show how he got there.',
            },
            {
              do: 'Compare the takeoff and landing peaks',
              ask: 'The landing spike is taller than the push peak. What does that say?',
              replies: [
                'He was stopped in less time than he took to push off',
                'The plate read wrongly after the jump',
                'He weighs more in the air',
              ],
              right: 0,
              why: 'The momentum he gained falling must be removed by the landing impulse. Over a shorter time that takes a bigger force, so the peak is taller.',
            },
            {
              do: 'Have him land with deep bent knees',
              see: 'The spike is lower, about 2,000 N, and wider. The same momentum is removed over a longer time, so each moment carries less force.',
            },
          ],
          record: 'In your own words: how does bending the knees on landing change the force you feel, and why?',
          after: 'Same stop, longer time, smaller force. That is the whole secret of a soft landing.',
        },
      },
      {
        solve: {
          title: 'How high did she jump?',
          prompt: 'A force plate shows an athlete in the air for 0.60 seconds. Use `h = g × t² ÷ 8` with g = 9.81 m/s². How high did she jump, in meters?',
          answer: 0.441,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'Square the time first: 0.60 × 0.60.',
            '0.60² = 0.36. Multiply by 9.81, then divide by 8.',
          ],
          solution: 't² = 0.60 × 0.60 = 0.36. Then 9.81 × 0.36 = 3.532, and 3.532 ÷ 8 = 0.441 m, or about 44 cm. Her takeoff speed was g × t ÷ 2 = 2.9 m/s.',
          after: 'About 44 centimeters, a good vertical jump, from nothing but a stopwatch reading.',
        },
      },
      {
        say: 'Now the landing, worked twice. A 70 kg person hits the ground at 2.5 meters a second and stops. Compare two stopping times.',
        board: {
          title: 'Stopping force (average, above body weight)',
          lines: [
            'Force = mass × change in velocity ÷ time',
            'Stiff stop, 0.1 s: 70 × 2.5 ÷ 0.1 = 1,750 N',
            'Bent-knee stop, 0.3 s: 70 × 2.5 ÷ 0.3 ≈ 583 N',
            'Three times the time, one-third the force',
          ],
        },
      },
      { say: 'Your joints help too. The ankle, knee and hip bend while the muscles lengthen under load, which spreads the stop over more time and more tissue.' },
      {
        check: {
          ask: 'A gymnast lands on a thick mat instead of a hard floor. The impact force on her legs is much lower because the mat…',
          replies: ['Lowers her speed before she lands', 'Makes her lighter', 'Lengthens the time over which she stops', 'Adds momentum'],
          right: 2,
          why: 'Her momentum before landing is the same, and the mat spreads the stop over a longer time. The same impulse over more time means a smaller force.',
        },
      },
      {
        say: 'Throwing uses the same physics, with a twist. Speed is built up one body segment at a time, from the big, slow ones to the small, fast ones.',
        board: {
          title: 'The kinetic chain in a throw',
          lines: [
            'Legs and hips drive first',
            'Then trunk, shoulder, elbow, wrist, fingers',
            'Each link speeds up as the one before it slows',
            'Timing matters more than raw arm strength',
          ],
        },
      },
      { say: 'Release speed and release angle decide how far a ball goes. From the ground the best angle is 45 degrees. Thrown from above the ground, it is lower.' },
      { say: 'Hard overhead throwing loads the shoulder and elbow again and again. That is why youth leagues set pitch counts and require rest days.' },
      {
        check: {
          ask: 'A coach says a young pitcher should throw harder using only his arm. What does the kinetic chain suggest instead?',
          replies: ['Use the legs and trunk first, and let the arm whip through at the end', 'Keep the legs still to steady the arm', 'Throw only at a slow speed'],
          right: 0,
          why: 'Speed builds from the big segments to the small ones. A pitcher who powers the throw with his legs and hips gets a faster ball with less strain on the arm.',
        },
      },
      {
        note: {
          prompt: 'Describe in your own words how to land from a jump safely, and give the physics reason in one sentence.',
          example: 'Land softly on the balls of my feet and bend my knees and hips. This makes the stop take longer, so the force is lower.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Impulse (force × time) equals the change in momentum. A longer push or a harder push means a faster takeoff.',
      'Jump height from flight time: h = g × t² ÷ 8. A flight time of 0.60 s means about 44 cm.',
      'Stopping the same momentum over a longer time needs less force: bent knees and soft mats lower impact.',
      'Throws are built up through a kinetic chain, from legs and hips to hand, and timing matters most.',
    ],
    words: [
      { term: 'momentum', means: 'mass times velocity: how hard something is to stop' },
      { term: 'impulse', means: 'force times the time it acts; it equals the change in momentum' },
      { term: 'countermovement', means: 'the quick downward dip before a jump that lets muscles and tendons spring' },
      { term: 'flight time', means: 'the total time spent in the air during a jump' },
      { term: 'kinetic chain', means: 'the order in which body segments speed up in a throw or kick' },
      { term: 'impact force', means: 'the force when the body hits the ground or another object' },
    ],
    homework: {
      deed: 'Measure your own jump height with a phone',
      how: 'Have a friend film you from the side at slow-motion speed (120 or 240 frames per second if your phone offers it) doing a standing jump, keeping the phone still. Count the frames from your feet leaving to your feet landing and divide by the frame rate to get flight time. Then use h = g × t² ÷ 8. Do three jumps and write down your best height.',
      link: 'https://www.kinovea.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kin202-4',
    title: 'Injury, equipment and movement analysis',
    minutes: 13,
    goals: [
      'Say how loads and tissue capacity explain injuries',
      'Name movement patterns tied to injury and ways to lower the risk',
      'Plan a simple video analysis of a movement',
    ],
    steps: [
      {
        say: 'Biomechanics lets us ask why people get hurt, and what to change. Last lesson of the class: injury, gear and how to look at a movement.',
        board: {
          title: 'KIN 202 · Lesson 4: Injury and analysis',
          lines: [
            'Injury: load beyond what the tissue can take',
            'Movement patterns that raise risk',
            'Shoes and equipment',
            'How to analyze a movement on video',
          ],
        },
      },
      {
        say: 'Tissue has a limit. When the load placed on it goes past what it can take, it is injured. That can happen in one hit or through a thousand small ones.',
        board: {
          title: 'Load and capacity',
          lines: [
            'Stress = force ÷ area',
            'Acute injury: one load beyond capacity (a sprain)',
            'Overuse injury: many loads, too little recovery',
            'Capacity grows with training, if it is built gradually',
          ],
        },
      },
      { say: 'Overuse injuries often come from raising the load too fast. People quote a "10 percent rule," but there is little evidence for it. Build slowly.' },
      { say: 'Bone and tendon adapt more slowly than muscle. That is why a new runner can feel strong while the shins and heels complain.' },
      { say: 'Some movement patterns put more load on the body. Landing with a stiff leg, or with the knee collapsing inward, loads the knee’s ligaments heavily.' },
      { say: 'That knee-inward pattern is tied to non-contact ACL tears, which are more common in female athletes. Landing and cutting training lowers risk.' },
      {
        check: {
          ask: 'A coach sees an athlete’s knee collapse inward each time she lands from a jump. What is the best response?',
          replies: ['Tell her to land harder so she learns', 'Teach soft, bent-knee landings with the knee over the toes, and practice them', 'Ignore it, since every knee does this'],
          right: 1,
          why: 'Landing technique can be trained, and programs built on it reduce knee injuries. A stiff, hard landing makes the load larger, and ignoring the pattern wastes the chance to fix it.',
        },
      },
      {
        lab: {
          title: 'Comparing the two legs on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi stands with one foot on each plate and jumps. We will compare his legs.',
          steps: [
            {
              do: 'Have Kofi jump from two plates',
              see: 'The left plate reaches a peak push of 960 N. The right plate peaks at 840 N. He says his right ankle was sprained a year ago.',
            },
            {
              do: 'Compare the legs',
              ask: 'What percent of the left leg’s push is the right leg’s? (840 ÷ 960)',
              replies: ['75%', '87.5%', '98%'],
              right: 1,
              why: '840 ÷ 960 = 0.875, or 87.5%. The right leg pushes about 12.5% less than the left.',
            },
            {
              do: 'Apply the rule of thumb',
              ask: 'A gap of more than about 10% between legs is worth a look. What do you do with this result?',
              replies: [
                'Flag it, check it again and look at the old injury and his landing',
                'Declare an injury and stop all his training',
                'Say it is perfect and ignore it',
              ],
              right: 0,
              why: 'A test result is a flag, not a diagnosis. Repeat it, look at how he moves, and plan work to even the legs out.',
            },
            {
              do: 'Watch his landing on slow replay',
              see: 'On his right side the knee dips inward, and the foot hits the plate first with a stiff leg. The right peak force on landing is higher.',
            },
            {
              do: 'Choose a cue for his next jumps',
              ask: 'Which cue best helps his landing?',
              replies: [
                'Land softly, bend hips and knees, and keep the knee over the toes',
                'Land stiff-legged, so you bounce away quickly',
                'Land on both heels',
              ],
              right: 0,
              why: 'Soft landing with the knee tracking over the toes spreads the stop over a longer time and keeps the knee from collapsing inward.',
            },
          ],
          record: 'In your own words: why is a number like 87.5% a reason to look closer, but not proof of an injury?',
          after: 'Numbers raise questions. The next step is a careful look at the movement.',
        },
      },
      {
        solve: {
          title: 'Limb symmetry',
          prompt: 'On a single-leg hop test, an athlete’s left leg produces 620 N and her right leg 558 N. Limb symmetry index = weaker ÷ stronger × 100. What is it, in percent?',
          answer: 90,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The weaker leg is the right one, 558 N. The stronger is the left, 620 N.',
            '558 ÷ 620 = 0.90. Multiply by 100.',
          ],
          solution: 'Weaker leg = 558 N, stronger = 620 N. 558 ÷ 620 = 0.90, and × 100 = 90%. That is a 10% gap, right at the edge of the common flag.',
          after: 'Ninety percent. Clinicians often want 90% or more before a return to sport, though the target varies.',
        },
      },
      { say: 'Return-to-sport decisions use several tests, such as hop strength on both legs and movement quality, plus a clinician’s judgment. Never one number.' },
      {
        say: 'Equipment changes loads. Shoes add cushion or support, helmets lengthen the stop, and a chair at the right height eases the back.',
        board: {
          title: 'Equipment and loads',
          lines: [
            'Helmets and pads: longer stop, lower peak force',
            'Shoes: cushion, stability, weight, energy return',
            'Match shoe to the arch? Studies show little injury benefit',
            'Comfort is a good filter for choosing a shoe',
            'Workstation: neutral posture, screen at eye level',
          ],
        },
      },
      { say: 'Some new carbon-plated racing shoes improve running economy by a few percent on average. Gains differ among runners, so they are not a magic fix.' },
      {
        say: 'To analyze a movement, you do not need a lab. A phone, a tripod or a steady friend, and a plan will do.',
        board: {
          title: 'A simple video analysis',
          lines: [
            'Choose one movement and one question',
            'Camera still, at hip height, square to the plane',
            'Side view: depth, trunk lean · front view: knees',
            'Slow motion, 120 frames per second if you can',
            'Compare left and right, and before and after a change',
          ],
        },
      },
      {
        check: {
          ask: 'You want to see whether a lifter’s knees cave inward on a squat. Where should the camera be?',
          replies: ['Beside her, to see depth', 'Above her head', 'In front of her, at about hip height', 'Behind a wall'],
          right: 2,
          why: 'Knee collapse happens side to side, so you need a view from the front (or back). The side view is better for depth and trunk lean.',
        },
      },
      { say: 'Wearable sensors and 3-D motion capture do this more precisely. The questions stay the same: what moved, how much, how fast, what loaded it.' },
      {
        note: {
          prompt: 'Pick a movement you do (a squat, a serve, a sprint start). Write the one question you would ask about it on video, and where you would put the camera.',
          example: 'Question: does my back round at the bottom of my deadlift? Camera: from the side, at hip height, about three meters away.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Biomechanics. You can read a force, find a torque, tell a walk from a run and look at a movement for what puts the body at risk.' },
    ],
    recap: [
      'Injury happens when load exceeds tissue capacity, in one hit or from repeated loads. There is no magic 10% rule, so build gradually.',
      'Stiff landings and a knee collapsing inward load the knee’s ligaments; training soft, well-aligned landings lowers risk.',
      'A longer stop lowers peak force, as with helmets and mats. Matching shoes to arch type shows little injury benefit; comfort is a fair filter.',
      'For video analysis: one movement, one question, a still camera at the right angle, slow motion, and left versus right.',
    ],
    words: [
      { term: 'stress', means: 'force divided by the area it acts on' },
      { term: 'overuse injury', means: 'damage from many repeated loads without enough recovery' },
      { term: 'knee valgus', means: 'the knee collapsing inward toward the midline of the body' },
      { term: 'limb symmetry index', means: 'the weaker leg’s result divided by the stronger leg’s, times 100' },
      { term: 'running economy', means: 'how much oxygen it costs to run at a given speed' },
      { term: 'motion capture', means: 'recording the position of body markers or sensors to measure movement' },
    ],
    homework: {
      deed: 'Film one movement and write a short analysis',
      how: 'Choose a movement such as a bodyweight squat, a jump landing or a throw. Film it from the right angle with the phone still, at slow motion if you can. Watch it five times. Write three sentences: what you saw, one thing that might raise the load on a joint, and one change you will try. Film again after the change and compare.',
      link: 'https://www.kinovea.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kin202-5',
    title: 'Joint torque with the limb’s own weight',
    minutes: 13,
    goals: [
      'Draw a simple free-body diagram of a limb and name every force on it',
      'Balance torques with both the limb’s weight and a held load',
      'Catch the three usual mistakes: units, distances and angles',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Unit two is practice, on the messier cases real bodies give you. Today: torque at the elbow, done properly.',
        board: {
          title: 'KIN 202 · Lesson 5: Joint torque, done properly',
          lines: [
            'Draw first, calculate second',
            'Include the limb’s own weight',
            'Use perpendicular distances, in meters',
            'Check the answer against the weight held',
          ],
        },
      },
      { say: 'In lesson one we ignored the forearm’s weight. A forearm and hand really weigh something, and it pulls down at its own center, not at the hand.' },
      {
        say: 'Start with a free-body diagram. Draw the joint as a dot, then an arrow for every force, each with its distance from the dot.',
        board: {
          title: 'Free-body diagram of the forearm',
          lines: [
            'Dot = elbow, the point we turn about',
            'Arrow down at the forearm’s center: its weight',
            'Arrow down at the hand: the dumbbell’s weight',
            'Arrow up near the elbow: the biceps',
          ],
        },
      },
      { say: 'Why bother with the diagram? Most wrong answers come from a missing arrow or a wrong distance, and both show on the page before any arithmetic.' },
      { say: 'One rule keeps you honest: every torque that turns the joint one way must be matched by torques the other way. Load torques add up on one side.' },
      {
        say: 'A worked case. Forearm and hand 1.5 kg, center 0.15 m out. A 4 kg dumbbell 0.35 m out. Biceps 0.04 m from the elbow. Forearm level.',
        board: {
          title: 'Worked case: forearm level',
          lines: [
            'Forearm: 1.5 × 9.81 × 0.15 = 2.21 N·m',
            'Dumbbell: 4 × 9.81 × 0.35 = 13.73 N·m',
            'Total load torque = 15.94 N·m',
            'F × 0.04 = 15.94, so F ≈ 399 N',
          ],
        },
      },
      { say: 'Read that board line by line. Each load gets its own multiplication, and the muscle’s force is found only at the very end.' },
      { say: 'Notice the dumbbell makes most of the torque, but the forearm adds about 14 percent. Leave it out and you underestimate what the muscle does.' },
      {
        check: {
          ask: 'You find a muscle force of 43 for a 5 kg dumbbell at 0.35 m with a muscle arm of 0.04 m. What went wrong?',
          replies: ['You forgot to multiply the mass by 9.81 to get newtons', 'You used the wrong lever class', 'The muscle arm should be longer than the load arm'],
          right: 0,
          why: 'Torque needs a force in newtons. 5 × 0.35 ÷ 0.04 = 43.75 uses kilograms. With 9.81 included it is about 429 N.',
        },
      },
      { say: 'The second mistake is the distance. It must be the perpendicular distance from the joint to the line of the force, not the length of the bone.' },
      { say: 'Gravity pulls straight down, so the distance that counts is the horizontal one. Raise the forearm and that distance shrinks, and so does the torque.' },
      {
        say: 'If the forearm points up at an angle from horizontal, the horizontal distance is length × cos(angle). At 60 degrees, cosine is 0.5, so it halves.',
        board: {
          title: 'When the forearm is tilted',
          lines: [
            'Moment arm = length × cos(angle from horizontal)',
            'Level (0°): cos = 1, full arm',
            '60° up: cos = 0.5, half the arm',
            'Vertical (90°): cos = 0, no torque',
          ],
        },
      },
      {
        lab: {
          title: 'The model forearm, tilted and loaded',
          at: 0,
          intro: 'Back to the demonstration table. The model forearm now has weight of its own, and we can tilt it and read the scale.',
          steps: [
            {
              do: 'Level the board with a 2 kg mass at 35 cm',
              see: 'The board weighs 0.5 kg with its center 15 cm out. The scale, 4 cm from the hinge, reads about 190 N.',
            },
            {
              do: 'Compare with lesson one’s reading',
              ask: 'Without the board’s weight the scale read about 172 N. Why does it read more now?',
              replies: ['The board’s own weight adds torque', 'The scale drifted', 'The mass got heavier'],
              right: 0,
              why: 'The board’s weight acts 15 cm out and adds about 0.74 N·m. The scale must balance that too, about 18 N more.',
            },
            {
              do: 'Raise the board to 60 degrees above level',
              ask: 'The horizontal distances halve. About what does the scale read?',
              replies: ['About 95 N', 'About 190 N', 'About 380 N'],
              right: 0,
              why: 'Every moment arm is multiplied by cos 60° = 0.5, so the torque and the needed pull both halve: about 95 N.',
            },
            {
              do: 'Raise it to vertical',
              see: 'The scale reads almost nothing. Gravity now pulls straight through the hinge, so nothing is turning it.',
            },
          ],
          record: 'In your own words: why does a weight feel lighter when your forearm points up?',
          after: 'Same weight, shorter horizontal arm. Check the angle before you trust a number.',
        },
      },
      {
        solve: {
          title: 'Your turn: the biceps with a lighter dumbbell',
          prompt: 'Forearm and hand 1.3 kg, center 0.14 m from the elbow. Dumbbell 3.0 kg at 0.33 m. Biceps 0.045 m from the elbow. Forearm level. What force does the biceps need? Use g = 9.81.',
          answer: 255.5,
          tolerance: 3,
          unit: 'N',
          hints: [
            'Two load torques: the forearm, 1.3 × 9.81 × 0.14, and the dumbbell, 3.0 × 9.81 × 0.33.',
            'They are 1.785 and 9.712 N·m, for 11.50 N·m in all. Divide by the muscle arm, 0.045 m.',
          ],
          solution: 'Forearm: 1.3 × 9.81 × 0.14 = 1.785 N·m. Dumbbell: 3.0 × 9.81 × 0.33 = 9.712 N·m. Total 11.497 N·m. F = 11.497 ÷ 0.045 = about 255 N.',
          after: 'About 255 newtons. You balanced two torques against one muscle.',
        },
      },
      { say: 'Sanity-check it. The muscle pulls about nine times the dumbbell’s weight, fitting a load arm over seven times its own. Off by tenfold? Find the slip.' },
      {
        solve: {
          title: 'One more, with the forearm raised',
          prompt: 'A 5.0 kg dumbbell is held at the end of a 0.35 m forearm raised 60° above level. Ignore the forearm’s weight. The muscle arm stays 0.04 m. What force must the biceps make?',
          answer: 215,
          tolerance: 3,
          unit: 'N',
          hints: [
            'The horizontal arm is 0.35 × cos 60° = 0.175 m.',
            'Torque = 49.05 × 0.175 = 8.58 N·m. Divide by 0.04.',
          ],
          solution: 'Weight = 5.0 × 9.81 = 49.05 N. Horizontal arm = 0.35 × 0.5 = 0.175 m. Torque = 8.584 N·m. F = 8.584 ÷ 0.04 = about 215 N, half of the level case.',
          after: 'About 215 newtons, half of the level case. The angle did the work.',
        },
      },
      {
        check: {
          ask: 'A student divides a load torque of 49.05 N × 35 cm by a muscle arm of 0.04 m and gets about 42,900 N. What went wrong?',
          replies: ['The muscle really is that strong', 'The weight was left in kilograms', 'Centimeters and meters were mixed in one calculation'],
          right: 2,
          why: 'The load arm is in centimeters and the muscle arm in meters, so the answer is 100 times too big. Convert everything to meters first: 0.35 and 0.04 give about 429 N.',
        },
      },
      {
        explain: {
          ask: 'In your own words: list the three checks you run on a joint torque answer before you trust it.',
          look: ['units', 'newtons', 'meters', 'perpendicular', 'angle', 'sanity'],
          model: 'Check that the mass was turned into newtons, that the distances are perpendicular and in meters, and that the angle was used. Then compare with the load held: the muscle force should be several times the weight, not a hundred times.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Draw the free-body diagram first: a dot for the joint and an arrow for every force, each with its distance.',
      'Add every torque on the load side, including the limb’s own weight, then divide by the muscle’s arm.',
      'Three mistakes: kilograms instead of newtons, bone length instead of perpendicular distance, and centimeters mixed with meters.',
      'Tilt changes the moment arm by cos(angle from horizontal). Sanity-check by comparing with the weight held.',
    ],
    words: [
      { term: 'free-body diagram', means: 'a sketch of one body part with an arrow for every force acting on it' },
      { term: 'equilibrium', means: 'the state where all the torques (and forces) balance and nothing accelerates' },
      { term: 'center of mass', means: 'the point where a body’s weight acts as if it were all there' },
      { term: 'perpendicular', means: 'at a right angle; the distance that counts for torque is perpendicular to the force' },
      { term: 'sanity check', means: 'a quick comparison that tells you whether an answer is the right size' },
    ],
    homework: {
      deed: 'Work out the biceps force for your own arm and a water bottle',
      how: '1) Measure from your elbow point to the middle of your palm with a tape, in meters. 2) Weigh a full water bottle, or use 1 kg for a one-liter bottle. 3) Write the load torque with your forearm level: bottle weight in newtons × your forearm length. 4) Assume the biceps pulls 0.04 m from the elbow and work out its force. 5) Redo it with the forearm raised 60° and write one sentence on why the answer changed. Keep the page.',
      link: 'https://www.khanacademy.org/science/physics',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kin202-6',
    title: 'Reading gait numbers from a video',
    minutes: 13,
    goals: [
      'Get cadence, step length and speed from a counted walk',
      'Turn contact time and flight time into a running cadence',
      'Spot the counting mistakes that spoil gait numbers',
    ],
    steps: [
      {
        say: 'Gait numbers are only useful if you can get them right from ordinary footage. Today you practice that, with a hallway video and a stopwatch.',
        board: {
          title: 'KIN 202 · Lesson 6: Gait numbers from a video',
          lines: [
            'Count steps, not strides',
            'Time a fixed distance',
            'Cadence, step length and speed must agree',
            'Contact time and flight time give running cadence',
          ],
        },
      },
      { say: 'You do not need a lab for this. A phone, a stopwatch and a tape are enough, as long as you count carefully.' },
      { say: 'You need only three raw readings: how far the person traveled, how long it took, and how many steps they took. Everything else is arithmetic.' },
      {
        say: 'Here is a case. Someone walks 10 meters in 8 seconds and you count 14 steps. Work out all three gait numbers, and then cross-check them.',
        board: {
          title: 'Worked case: 10 m, 8 s, 14 steps',
          lines: [
            'Speed = 10 ÷ 8 = 1.25 m/s',
            'Cadence = 14 ÷ 8 × 60 = 105 steps/min',
            'Step length = 10 ÷ 14 = 0.71 m',
            'Check: 105 × 0.71 ÷ 60 = 1.25 m/s ✓',
          ],
        },
      },
      { say: 'Look at the board once more: three numbers, and each one can be rebuilt from the other two. That is what makes the check work.' },
      { say: 'That last line is your own-work check. Cadence times step length divided by sixty must give back the speed. If it does not, something was miscounted.' },
      { say: 'The most common mistake is counting strides as steps. Count only left-foot landings and your cadence comes out half what it should.' },
      { say: 'Count out loud as the foot lands, or tap a tally on your phone. Counting in your head over ten meters is where people lose a step or two.' },
      { say: 'The second is a sloppy start and finish. Start the timer when a particular foot lands at the first mark, and stop it when that foot lands at the last.' },
      {
        check: {
          ask: 'You count 8 left-foot landings while someone walks 10 m in 8 seconds. How many steps did they take?',
          replies: ['8 steps', '16 steps', '4 steps'],
          right: 1,
          why: 'Each left landing is one stride, and a stride is two steps. 8 strides make 16 steps, so cadence is 16 ÷ 8 × 60 = 120 steps a minute.',
        },
      },
      {
        solve: {
          title: 'Your turn: cadence from a count',
          prompt: 'A person walks 10 m in 9 seconds. You count 15 steps. What is the cadence in steps per minute?',
          answer: 100,
          unit: 'steps/min',
          hints: [
            'Steps per second first: 15 ÷ 9.',
            '15 ÷ 9 = 1.667 steps a second. Multiply by 60.',
          ],
          solution: '15 steps ÷ 9 s = 1.667 steps per second. × 60 = 100 steps per minute. Step length is 10 ÷ 15 = 0.67 m, and speed is 1.11 m/s.',
          after: 'A cadence of 100, an easy walk. Step length 0.67 m and speed 1.11 m/s agree with it.',
        },
      },
      {
        say: 'Running adds a second way to get cadence. A step is one ground contact plus one flight, so step time is contact time plus flight time.',
        board: {
          title: 'Running cadence from contact and flight',
          lines: [
            'Step time = contact time + flight time',
            'Cadence = 60 ÷ step time',
            'Example: 0.25 s + 0.12 s = 0.37 s',
            '60 ÷ 0.37 ≈ 162 steps/min',
          ],
        },
      },
      {
        lab: {
          title: 'Dana at two running speeds',
          at: 1,
          intro: 'Come to the running frame. Dana will run at two speeds and we will see how she gets faster: longer steps or quicker ones.',
          steps: [
            {
              do: 'Run Dana at 6 mph (2.68 m/s)',
              see: 'Her cadence is about 164 steps a minute. Each ground contact lasts about 0.25 seconds.',
            },
            {
              do: 'Find her flight time',
              ask: 'A step takes 60 ÷ 164 = 0.37 s. Contact is 0.25 s. About how long is each flight?',
              replies: ['About 0.12 s', 'About 0.25 s', 'About 0.37 s'],
              right: 0,
              why: 'Step time is contact plus flight, so flight = 0.37 − 0.25 = 0.12 seconds, the time both feet are off the belt.',
            },
            {
              do: 'Speed her up to 7 mph (3.13 m/s)',
              see: 'Her cadence is about 172, and her step length grew from about 0.98 m to about 1.09 m. Contact time drops to about 0.22 s.',
            },
            {
              do: 'Compare the changes',
              ask: 'Speed rose about 17 percent. What changed more, cadence or step length?',
              replies: ['Cadence, by about 5 percent', 'Step length, by about 11 percent', 'Neither changed'],
              right: 1,
              why: 'Cadence went from 164 to 172, about 5 percent. Step length went from 0.98 to 1.09 m, about 11 percent. Most runners gain speed mainly through longer steps.',
            },
          ],
          record: 'In your own words: how did Dana get faster, and what happened to her contact time?',
          after: 'Longer steps, a little quicker, and less time on the ground. That is a typical pattern.',
        },
      },
      {
        solve: {
          title: 'Cadence from the force plate',
          prompt: 'A runner’s foot is on the ground for 0.24 s, then in the air for 0.11 s, then lands again with the other foot. What is her cadence in steps per minute?',
          answer: 171.4,
          tolerance: 1,
          unit: 'steps/min',
          hints: [
            'One step is one contact plus one flight: 0.24 + 0.11.',
            'Step time is 0.35 s. Cadence = 60 ÷ 0.35.',
          ],
          solution: 'Step time = 0.24 + 0.11 = 0.35 s. Cadence = 60 ÷ 0.35 = about 171 steps per minute, typical for a recreational runner.',
          after: 'About 171 steps a minute, right in the usual range.',
        },
      },
      {
        say: 'One more number: symmetry. Compare the time of a left step with a right step. Larger gaps than a few percent are worth another look, not a verdict.',
        board: {
          title: 'Left-right symmetry',
          lines: [
            'Symmetry = smaller step time ÷ larger × 100',
            'Left 0.52 s, right 0.58 s: 0.52 ÷ 0.58 = 90%',
            'Gap beyond about 10%: a flag, not a diagnosis',
            'Repeat it, then ask about pain or old injury',
          ],
        },
      },
      { say: 'Whoever films a gait for someone else should say so first and ask permission. Keep the video to yourselves, because it is personal data.' },
      {
        check: {
          ask: 'Left steps average 0.52 s and right steps 0.58 s. What is the best next move?',
          replies: ['Declare an injury', 'Say nothing, since walking is never symmetric', 'Film again to see if it repeats, and ask about pain or old injuries'],
          right: 2,
          why: 'A gap of about 10 percent is a flag. Repeat the measure, ask the person how they feel, and refer on if there is pain. A video number alone is not a diagnosis.',
        },
      },
      {
        note: {
          prompt: 'Write your own checking routine for a gait video in three short lines, in the order you would do them.',
          example: '1) Count steps, not strides. 2) Compute cadence, step length and speed. 3) Check that cadence × step length ÷ 60 gives the speed back.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Three readings give everything: distance, time and a step count. Cadence = steps ÷ time × 60, step length = distance ÷ steps.',
      'Check your work: cadence × step length ÷ 60 must return the speed. Count steps, not strides, and time between matching foot landings.',
      'In running, step time = contact + flight, and cadence = 60 ÷ step time. Runners gain speed mostly through longer steps.',
      'A left-right gap beyond about 10 percent is a flag to repeat and ask about, not a diagnosis.',
    ],
    words: [
      { term: 'stride', means: 'two steps: one gait cycle, from a foot’s landing to its next landing' },
      { term: 'contact time', means: 'how long the foot stays on the ground in each step' },
      { term: 'step time', means: 'the time from one foot’s landing to the other foot’s landing' },
      { term: 'asymmetry', means: 'a difference between the left and right sides' },
      { term: 'frame rate', means: 'how many pictures per second a video records' },
    ],
    homework: {
      deed: 'Log your cadence and step length at three walking speeds',
      how: '1) Mark out 20 meters on a flat path with a tape or by pacing it off against a known length. 2) Walk it three times: slow, normal and brisk. 3) For each, start a stopwatch when a foot lands at the start line, count your steps, and stop it at the end. 4) In a notebook or spreadsheet, work out time, cadence, step length and speed. 5) Check that cadence × step length ÷ 60 gives your speed each time. Write one sentence on which changed most as you sped up.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kin202-7',
    title: 'Jump heights from frames and force',
    minutes: 13,
    goals: [
      'Get flight time from counted video frames and know how the frame rate limits the answer',
      'Work out jump height from takeoff impulse',
      'Compare a squat jump with a countermovement jump',
    ],
    steps: [
      {
        say: 'In unit one you found jump height from flight time. Today you learn how far to trust that number, and a second way to get it from force.',
        board: {
          title: 'KIN 202 · Lesson 7: Jump heights, two ways',
          lines: [
            'Flight time from counted frames',
            'The frame rate sets your precision',
            'Height from the takeoff impulse',
            'Squat jump versus countermovement jump',
          ],
        },
      },
      { say: 'Two methods, one jump. First the video, because every coach and student has a phone. Then the force plate, which the lab has.' },
      { say: 'On video, flight time is frames in the air divided by the frame rate. At 240 frames a second, 120 frames is half a second.' },
      {
        say: 'Now look at how coarse a phone video can be. One frame at 30 per second is a thirty-third of a second. That error is not small.',
        board: {
          title: 'A one-frame mistake, at two frame rates',
          lines: [
            '30 fps: 15 frames = 0.500 s → 0.31 m',
            '30 fps: 16 frames = 0.533 s → 0.35 m',
            '240 fps: one frame = 0.004 s, about 0.005 m',
            'Slow motion makes the number trustworthy',
          ],
        },
      },
      { say: 'At 30 frames a second, one frame of miscounting changes the height by about 4 centimeters. At 240, it changes by half a centimeter or less.' },
      {
        check: {
          ask: 'You film a jump at 30 frames per second and count 18 frames in the air. About what is the flight time?',
          replies: ['0.6 s', '1.8 s', '0.06 s', '0.54 s'],
          right: 0,
          why: '18 ÷ 30 = 0.6 seconds. Always divide the frames by the frame rate. Then use h = g × t² ÷ 8, which gives about 0.44 m.',
        },
      },
      {
        say: 'The second route uses the force plate. The athlete’s speed at takeoff comes from the net impulse, the area between the force line and body weight.',
        board: {
          title: 'Height from the takeoff impulse',
          lines: [
            'Net force = average force − body weight',
            'Net impulse = net force × push time',
            'Takeoff speed = net impulse ÷ mass',
            'Height = speed² ÷ (2 × 9.81)',
          ],
        },
      },
      { say: 'Push time is the stretch of the trace from the bottom of the dip to the moment the feet leave the plate. A coach reads it off the time axis.' },
      { say: 'Why does one road need a plate and the other a phone? The plate measures force directly. The phone sees only the result, the time in the air.' },
      { say: 'Why subtract weight? Because gravity is pulling down all the while. Only the force above body weight speeds you upward.' },
      {
        solve: {
          title: 'Height from a push',
          prompt: 'A 70 kg athlete pushes with an average force of 1,300 N for 0.30 s before takeoff. Weight is 70 × 9.81 N. How high does she jump, in meters? Use height = v² ÷ (2 × 9.81).',
          answer: 0.352,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Weight is 686.7 N. Net force = 1,300 − 686.7. Net impulse = net force × 0.30.',
            'Net impulse is about 184 N·s. Divide by 70 kg for the takeoff speed, then use v² ÷ 19.62.',
          ],
          solution: 'Net force = 1,300 − 686.7 = 613.3 N. Impulse = 613.3 × 0.30 = 184.0 N·s. Speed = 184.0 ÷ 70 = 2.63 m/s. Height = 2.63² ÷ 19.62 = 0.352 m.',
          after: 'About 35 centimeters. Same answer you would get from flight time, by a different road.',
        },
      },
      {
        say: 'Before the lab, two kinds of jump. They are the same movement with one difference, and the difference is the dip.',
        board: {
          title: 'Two jumps to compare',
          lines: [
            'Squat jump: hold the crouch, then go',
            'Countermovement jump: dip, then go',
            'The dip stretches muscle and tendon first',
            'Ratio = countermovement ÷ squat height',
          ],
        },
      },
      { say: 'Here is why that last height is a believable one: a 0.35 m jump needs a takeoff of about 2.6 m/s, an ordinary figure for a fit adult.' },
      { say: 'Two routes giving the same answer is the best check there is. In the lab we do both, and see how a coach compares two kinds of jump.' },
      {
        lab: {
          title: 'Squat jump and countermovement jump',
          at: 2,
          intro: 'Come to the force plates. Kofi will do two jumps, one from a still crouch and one with the quick dip, and we read both traces.',
          steps: [
            {
              do: 'Have Kofi stand still on the plates',
              see: 'The trace reads about 800 N, his body weight, which means his mass is about 82 kg.',
            },
            {
              do: 'Squat jump: hold the crouch, then jump',
              see: 'No dip, so no stretch of the muscles. His flight time, the gap at zero, is 0.49 seconds.',
            },
            {
              do: 'Work out the squat jump height',
              ask: 'Flight time is 0.49 s. Using h = g × t² ÷ 8, how high did he jump?',
              replies: ['About 0.29 m', 'About 1.18 m', 'About 0.60 m'],
              right: 0,
              why: '0.49² = 0.24, and 9.81 × 0.24 ÷ 8 = 0.29 m. Using g × t² ÷ 2 gives 1.18 m, a common slip, since t is the total time up and down.',
            },
            {
              do: 'Countermovement jump: dip, then jump',
              see: 'The quick dip stretches the muscles and tendons first. This time his flight time is 0.53 seconds, which gives about 0.34 m.',
            },
            {
              do: 'Compare the two jumps',
              ask: 'Countermovement jump 0.34 m, squat jump 0.29 m. What is the ratio of the first to the second?',
              replies: ['About 1.17', 'About 0.85', 'About 5'],
              right: 0,
              why: '0.34 ÷ 0.29 = 1.17. The extra 17 percent shows how much Kofi gains from the stretch-and-spring of the dip. Coaches use it to tell what to train.',
            },
          ],
          record: 'In your own words: why would a coach compare a squat jump and a countermovement jump?',
          after: 'The gap between the two jumps shows how well an athlete uses the spring in the tendons.',
        },
      },
      {
        solve: {
          title: 'Your turn: a landing',
          prompt: 'A 60 kg athlete lands at 3.0 m/s and stops in 0.15 s. What is the average stopping force above body weight, in newtons? Use force = mass × change in speed ÷ time.',
          answer: 1200,
          unit: 'N',
          hints: [
            'Change in speed is 3.0 m/s, all the way to zero.',
            '60 × 3.0 = 180. Divide by 0.15.',
          ],
          solution: 'Force = 60 × 3.0 ÷ 0.15 = 180 ÷ 0.15 = 1,200 N above body weight. Her weight adds 589 N, so the total pushing on her legs averages near 1,800 N.',
          after: '1,200 newtons above weight. Stopping in half the time would double it.',
        },
      },
      {
        check: {
          ask: 'A coach films jumps at 30 frames per second and sees athletes’ heights differ by 3 centimeters. What should she conclude?',
          replies: ['The athletes truly differ by 3 cm', 'One frame of error could cause that, so she should film at a higher frame rate', 'The athletes should be dropped'],
          right: 1,
          why: 'At 30 fps one frame is about 4 cm of height. A 3 cm gap is inside the measurement error. Slow motion at 120 or 240 fps shrinks the error.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a rule of thumb for how a coach decides whether a difference in jump heights is real.',
          example: 'If the difference is smaller than the error from one frame, or from three repeat jumps by the same person, I will not call it real.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Flight time = frames ÷ frame rate. One frame at 30 fps is worth about 4 cm of height, so film at 120 or 240 fps if you can.',
      'Another route to height: net impulse (force above weight × push time) ÷ mass gives takeoff speed, then height = v² ÷ (2 × 9.81).',
      'Two methods that agree are the best check on a number. Squat versus countermovement jumps show how well an athlete uses the tendons’ spring.',
      'Stopping force = mass × speed change ÷ time, and halving the stopping time doubles the force.',
    ],
    words: [
      { term: 'frame rate', means: 'how many pictures a video records each second' },
      { term: 'net impulse', means: 'the force above body weight, times how long it acts' },
      { term: 'takeoff speed', means: 'how fast the body is moving upward when the feet leave the ground' },
      { term: 'squat jump', means: 'a jump that starts from a held crouch, with no dip beforehand' },
      { term: 'measurement error', means: 'the amount by which a measurement can be off through no fault of the athlete' },
    ],
    homework: {
      deed: 'Compare your squat jump and countermovement jump',
      how: '1) Warm up for five minutes first, and stop at any pain. Use flat, non-slip ground. 2) Prop a phone still, side-on, in slow motion (120 or 240 fps if offered). 3) Film three squat jumps (hold the crouch two seconds, then jump) and three countermovement jumps (dip, then jump). 4) Count frames in the air, divide by the frame rate, and use h = g × t² ÷ 8 for each. 5) Write your best of each, the ratio between them, and one sentence on what a one-frame miscount would change.',
      link: 'https://www.kinovea.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kin202-8',
    title: 'Stress, pressure and checking your numbers',
    minutes: 13,
    goals: [
      'Work out stress or pressure as force over area and compare two cases',
      'Sanity-check a result against what is physically plausible',
      'Tell a real change from ordinary measurement noise',
    ],
    steps: [
      {
        say: 'The last practice lesson is about trust. How big a load is it, is the number plausible, and is a change real or just noise?',
        board: {
          title: 'KIN 202 · Lesson 8: Trusting your numbers',
          lines: [
            'Stress and pressure = force ÷ area',
            'Units: cm² to m² means × 0.0001',
            'Plausible ranges catch big mistakes',
            'Repeat trials show the noise',
          ],
        },
      },
      { say: 'Two ideas to hold together: how big a force is, and how it is spread. Both decide whether tissue copes with a load.' },
      { say: 'The same force can be harmless or damaging depending on the area it acts over. A thumb on a pillow does little. The same thumb on a nail does a lot.' },
      {
        say: 'Pressure, or stress, is force divided by area, in pascals. One newton on one square meter is one pascal, so real values are in kilopascals.',
        board: {
          title: 'Pressure under a foot (example)',
          lines: [
            'Stress = force ÷ area (Pa = N ÷ m²)',
            '800 N on 20 cm² = 800 ÷ 0.0020 = 400 kPa',
            '800 N on 100 cm² = 800 ÷ 0.0100 = 80 kPa',
            'Five times the area, one-fifth the pressure',
          ],
        },
      },
      { say: 'Your body already uses this. Your heel bone, wide and padded, takes impact that a thin spike of the same force would punch through.' },
      { say: 'This is why snowshoes work, and why shoes with a wider contact area and a cushioned insole spread pressure on the foot.' },
      {
        solve: {
          title: 'Pressure on a small contact',
          prompt: 'A 900 N force acts through a contact of 30 cm². Convert the area to m² (1 cm² = 0.0001 m²). What is the pressure in kilopascals?',
          answer: 300,
          unit: 'kPa',
          hints: [
            '30 cm² is 30 × 0.0001 = 0.0030 m².',
            '900 ÷ 0.0030 = 300,000 Pa. Divide by 1,000 for kilopascals.',
          ],
          solution: '30 cm² = 0.0030 m². Pressure = 900 ÷ 0.0030 = 300,000 Pa = 300 kPa.',
          after: '300 kilopascals. The conversion from square centimeters is where most slips happen.',
        },
      },
      {
        check: {
          ask: 'A student gets 6 million kPa for the pressure under a shoe. What is the best first reaction?',
          replies: ['It must be a heavy runner', 'The area was probably left in cm² or the units got mixed', 'Report it, since math does not lie'],
          right: 1,
          why: 'Foot pressures run from tens to a few hundred kilopascals. A number millions of times bigger is a unit slip. Plausible ranges catch it quickly.',
        },
      },
      { say: 'Learn a few anchor values so a slip stands out. Check them on the board.' },
      {
        say: 'These are the ranges worth memorizing for the work we do in this class.',
        board: {
          title: 'Plausible ranges',
          lines: [
            'Vertical jump: about 0.15 to 0.70 m',
            'Walking speed: about 0.8 to 1.8 m/s',
            'Running force peak: 2 to 3.5 × body weight',
            'Running cadence: about 150 to 190 steps/min',
          ],
        },
      },
      { say: 'If your jump height is 2.4 m, or your running force is half of body weight, stop and look for the slip before you write anything down.' },
      {
        say: 'Load changes matter as well as size. A big jump in what you ask the body to do is riskier than a steady climb, even if the new level is the same.',
        board: {
          title: 'Percent change in load',
          lines: [
            'Change = (new − old) ÷ old × 100',
            'Weekly run: 18 km to 27 km = +50%',
            'A sudden spike is a risk, as lesson 4 said',
            'No magic percent: build gradually',
          ],
        },
      },
      {
        solve: {
          title: 'How big was the jump in load?',
          prompt: 'A runner’s week goes from 18 km to 27 km. What is the percent change? Use change = (new − old) ÷ old × 100.',
          answer: 50,
          unit: '%',
          hints: [
            'The increase is 27 − 18 = 9 km.',
            'Divide 9 by the old week, 18, and multiply by 100.',
          ],
          solution: 'Increase = 27 − 18 = 9 km. 9 ÷ 18 = 0.5, so +50 percent. A sudden rise that size is a spike.',
          after: 'Fifty percent in a week is a spike. Spread the same rise over a month and the body can adapt.',
        },
      },
      {
        lab: {
          title: 'Is it noise or a real change?',
          at: 2,
          intro: 'Come to the force plates. Kofi will jump five times today, and we will see how much he varies from one jump to the next.',
          steps: [
            {
              do: 'Have Kofi do five countermovement jumps',
              see: 'His heights are 0.34, 0.36, 0.33, 0.35 and 0.37 m. The mean is 0.35 m, and the range from lowest to highest is 0.04 m.',
            },
            {
              do: 'Read the spread',
              ask: 'His jumps vary by 0.04 m from best to worst. What does that tell you?',
              replies: ['His ordinary day-to-day noise is about 4 cm', 'He is injured', 'The plates are broken'],
              right: 0,
              why: 'Five trials by the same healthy person differ by about 4 cm. That spread is the noise any later change has to beat.',
            },
            {
              do: 'Test him again after a month of training',
              see: 'His mean is now 0.37 m, from five jumps ranging 0.35 to 0.39 m.',
            },
            {
              do: 'Decide if it is real',
              ask: 'The mean rose 2 cm. His range of noise is about 4 cm. What is the fair statement?',
              replies: ['He is 2 cm better, case closed', 'The change is inside the noise, so it is not yet clear', 'He got worse'],
              right: 1,
              why: 'A 2 cm rise is smaller than his normal 4 cm spread. It may be real, but a few more weeks and more trials would tell you.',
            },
          ],
          record: 'In your own words: why do you take several trials before you claim a change?',
          after: 'Several trials show the noise. Without that, a measurement is only a guess.',
        },
      },
      { say: 'Noise comes from many places: the camera angle, the athlete’s energy, even where you place the markers. Keep all of that the same each time.' },
      { say: 'When you write a result, give the number, its unit, how many trials, and how you got it. Someone else should be able to repeat it.' },
      {
        check: {
          ask: 'Which report is most useful? A: “Jump went up.” B: “Mean of 5 jumps, filmed at 240 fps: 0.35 m before, 0.37 m after.” C: “Jumped 37.”',
          replies: ['A', 'C', 'B'],
          right: 2,
          why: 'B gives numbers with units, how many trials and how they were measured, so someone can check or repeat it. A has no size and C has no unit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what would you do before telling an athlete that her jump improved?',
          look: ['repeat', 'trials', 'noise', 'same', 'frame'],
          model: 'I would take several trials each time, filmed the same way, and compare the change with the normal spread between trials. Only a change bigger than that noise is worth reporting.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Stress or pressure = force ÷ area. Convert cm² to m² by multiplying by 0.0001; 800 N on 20 cm² is 400 kPa.',
      'Learn plausible ranges: jumps 0.15–0.70 m, walking 0.8–1.8 m/s, running force 2–3.5 × body weight. A number far outside is a slip.',
      'Percent change in load = (new − old) ÷ old × 100. Sudden spikes, such as 18 km to 27 km, carry more risk than steady build-ups.',
      'Take several trials, find the spread, and call a change real only when it beats the noise. Report units and method.',
    ],
    words: [
      { term: 'pressure', means: 'force divided by the area it acts on, measured in pascals' },
      { term: 'kilopascal', means: 'a thousand pascals, a handy unit for pressures on the body' },
      { term: 'plausible range', means: 'the span of values that make physical sense for a measurement' },
      { term: 'noise', means: 'the ordinary trial-to-trial variation in a measurement' },
      { term: 'repeatability', means: 'how closely repeated measurements of the same thing agree' },
    ],
    homework: {
      deed: 'Work out the pressure under your own feet',
      how: '1) Trace around one shoe sole, or your bare foot, on graph paper with 1 cm squares. 2) Count the squares inside, counting a half or more as a full one, for the area in cm². 3) Convert to m² (× 0.0001). 4) Take your weight in newtons (kg × 9.81). 5) Work out the average pressure standing on both feet (half your weight on each) and then on one foot, in kilopascals. 6) Write one sentence on whether each answer is plausible.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kin202-9',
    title: 'The job: a lifting assessment for a warehouse',
    minutes: 13,
    goals: [
      'Work out a recommended weight limit with the NIOSH lifting equation',
      'Turn it into a lifting index and say what the index means',
      'Write a short, clear recommendation to a supervisor',
    ],
    steps: [
      {
        say: 'Unit three is about the job. Maya runs a small warehouse. Pickers lift 12 kg totes from a shelf, and some have back pain. She asks you to look.',
        board: {
          title: 'KIN 202 · Lesson 9: A lifting assessment',
          lines: [
            'The case: 12 kg totes from a shelf',
            'The tool: the NIOSH lifting equation',
            'The result: a lifting index',
            'The deliverable: a short note to the supervisor',
          ],
        },
      },
      { say: 'You are not a doctor, and you will not diagnose anyone’s back. Your job is the task: how the lift is built, and whether it can be built better.' },
      { say: 'Start by watching, with permission. Stand where you can see the lift from the side, and measure it. Phone video helps, and so does a tape measure.' },
      { say: 'The standard tool is the NIOSH lifting equation, from the U.S. institute for workplace safety. It gives a weight most healthy workers can lift safely.' },
      {
        say: 'It starts with 23 kilograms, the most one person should lift under ideal conditions, and reduces it for each way the lift is less than ideal.',
        board: {
          title: 'The NIOSH lifting equation (metric)',
          lines: [
            'RWL = 23 kg × HM × VM × DM × AM × FM × CM',
            'HM = 25 ÷ H   (H: load’s horizontal distance, cm)',
            'VM = 1 − 0.003 × |V − 75|   (V: hand height, cm)',
            'DM = 0.82 + 4.5 ÷ D   (D: distance lifted, cm)',
            'AM = 1 − 0.0032 × A   (A: twist, degrees)',
          ],
        },
      },
      { say: 'FM covers how often you lift and CM how good the grip is. Both come from published tables. For rare lifts with good handles, both are 1.' },
      { say: 'The biggest factor here is H, the load’s distance from the body. Far out is much harder on the back. H is never counted below 25 cm.' },
      {
        say: 'The worked case. Shelf at knuckle height, so V is 75 cm. The tote starts 50 cm out and rises 25 cm. No twist, good handles, a few lifts an hour.',
        board: {
          title: 'Maya’s warehouse: first look',
          lines: [
            'H = 50 cm: HM = 25 ÷ 50 = 0.50',
            'V = 75 cm: VM = 1.00,  D = 25 cm: DM = 1.00',
            'AM = FM = CM = 1.00',
            'RWL = 23 × 0.50 = 11.5 kg',
          ],
        },
      },
      { say: 'The recommended limit is 11.5 kilograms, and the totes weigh 12. Divide the real load by the limit to get a number that means something.' },
      {
        say: 'That number is the lifting index. Under 1 is acceptable for most people. Above 1 carries more risk, and above 3 is high risk for many.',
        board: {
          title: 'The lifting index',
          lines: [
            'LI = load ÷ RWL',
            '12 ÷ 11.5 = 1.04: just over the limit',
            'LI ≤ 1: acceptable for most workers',
            'LI above 3: high risk, change the job',
          ],
        },
      },
      {
        check: {
          ask: 'The lifting index for a task is 2.1. Which is the best response?',
          replies: ['It is under 3, so ignore it', 'Redesign the lift: bring the load closer, raise it, or lighten it', 'Tell the workers to be careful'],
          right: 1,
          why: 'An index above 1 means the task carries risk. Changing the task, with the load closer or at a better height, helps more than telling people to be careful.',
        },
      },
      {
        lab: {
          title: 'A box lifted close and far',
          at: 0,
          intro: 'Come to the demonstration table. The model torso is hinged at the hip, with a spring scale standing in for the back muscles.',
          steps: [
            {
              do: 'Hold a 20 N box 20 cm from the hip',
              see: 'The scale, 5 cm from the hinge, reads about 80 N to keep the torso steady.',
            },
            {
              do: 'Move the box out to 50 cm',
              ask: 'The load’s arm grows from 20 to 50 cm. About what will the scale read?',
              replies: ['About 80 N', 'About 120 N', 'About 200 N'],
              right: 2,
              why: 'Torque = 20 N × 0.50 m = 10 N·m, and 10 ÷ 0.05 = 200 N. A load held 2.5 times as far needs 2.5 times the muscle force.',
            },
            {
              do: 'Compare with the equation’s rule',
              ask: 'The equation says HM = 25 ÷ H. For H = 50 cm, how does the limit compare with H = 25 cm?',
              replies: ['It is half as big', 'It is the same', 'It is twice as big'],
              right: 0,
              why: 'HM falls from 1.0 to 0.5 as the load moves from 25 to 50 cm, so the recommended limit halves. The torque on the model said the same.',
            },
          ],
          record: 'In your own words: what is the single most useful thing a warehouse can do to make a lift safer?',
          after: 'Closer is easier. The model has no trunk weight, so real back forces are larger still.',
        },
      },
      {
        solve: {
          title: 'Your turn: a closer shelf',
          prompt: 'Maya moves the shelf so the tote is 40 cm out. V = 75 cm, D = 25 cm, no twist, FM = CM = 1. Use HM = 25 ÷ H. What is the recommended weight limit (RWL) in kilograms?',
          answer: 14.4,
          tolerance: 0.1,
          unit: 'kg',
          hints: [
            'HM = 25 ÷ 40 = 0.625. VM, DM and the rest are 1.',
            'RWL = 23 × 0.625.',
          ],
          solution: 'HM = 25 ÷ 40 = 0.625. All other factors are 1.00. RWL = 23 × 0.625 = 14.4 kg.',
          after: '14.4 kilograms. The 12 kg tote is now under the limit.',
        },
      },
      {
        solve: {
          title: 'The new lifting index',
          prompt: 'The shelf is now just 35 cm out, so HM = 25 ÷ 35. With the other factors at 1, the limit is 23 × HM. What is the lifting index for a 12 kg tote? Give it to two decimals.',
          answer: 0.73,
          tolerance: 0.01,
          hints: [
            'RWL = 23 × 25 ÷ 35 = 16.43 kg.',
            'LI = 12 ÷ 16.43.',
          ],
          solution: 'HM = 25 ÷ 35 = 0.714. RWL = 23 × 0.714 = 16.4 kg. LI = 12 ÷ 16.4 = 0.73, under 1.',
          after: '0.73, an acceptable task for most workers. That is an improvement you can show.',
        },
      },
      {
        say: 'The equation has limits. It is for two-handed, smooth lifts while standing, not for one-handed work, carrying or pushing.',
      },
      {
        check: {
          ask: 'Which task can you assess with the NIOSH lifting equation?',
          replies: ['A worker pushing a loaded cart', 'A one-handed lift while kneeling', 'A two-handed box lift from a shelf while standing', 'A person carrying a box up stairs'],
          right: 2,
          why: 'The equation covers two-handed manual lifting and lowering while standing. Pushing, kneeling, one-handed work and carrying need other methods.',
        },
      },
      {
        say: 'Last, the note. Maya reads many emails, so lead with the result and the change, then the numbers in a line. Do not lecture about the back.',
        board: {
          title: 'A note an employer can use',
          lines: [
            'Subject: Tote lift, shelf B: change suggested',
            'Finding: LI 1.04 at 50 cm; limit is 11.5 kg',
            'Change: move totes 15 cm closer; LI becomes 0.73',
            'Next: recheck after a week; call a clinician for pain',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three-line note to Maya in your own words: the finding, one change, and when you will recheck.',
          example: 'The 12 kg totes on shelf B rate 1.04 on the lifting index. Moving the shelf 15 cm closer brings it to 0.73. I will recheck in a week.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The NIOSH lifting equation starts at 23 kg and reduces it for distance out, height, distance lifted, twist, frequency and grip.',
      'Lifting index = load ÷ recommended limit. Under 1 is acceptable for most workers, and above 3 is high risk.',
      'The load’s distance from the body matters most: halve H and the limit doubles, down to H = 25 cm.',
      'The equation covers two-handed standing lifts only. Lead the note with the finding and one change.',
    ],
    words: [
      { term: 'NIOSH lifting equation', means: 'a U.S. method that gives a recommended weight limit for a two-handed lift' },
      { term: 'recommended weight limit', means: 'the weight most healthy workers can lift under a task’s conditions' },
      { term: 'lifting index', means: 'the load divided by the recommended limit' },
      { term: 'ergonomics', means: 'fitting the job to the person, so work does not overload the body' },
      { term: 'horizontal distance', means: 'how far out from the body the load is held' },
    ],
    homework: {
      deed: 'Assess one light lift at home with the lifting equation',
      how: '1) Choose a light, two-handed lift, such as a laundry basket or a bag of groceries, no more than 5 kg. Do not lift anything heavy for this. 2) With a tape, measure how far out the grip is, level, from the midpoint between your ankles (H, cm; use 25 if less), and the distance it rises (D, cm), and your hand height at the start (V, cm). 3) Work out HM, VM and DM with the formulas, set the others to 1, and get the limit and the lifting index for the load. 4) Write a three-line note to a real or imagined supervisor: finding, one change, recheck.',
      link: 'https://www.cdc.gov/niosh/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kin202-10',
    title: 'The job: a gait review for a recreational runner',
    minutes: 13,
    goals: [
      'Plan and film a gait review the way a running coach would',
      'Work out a small, safe cadence experiment',
      'Write a report that stays inside what a coach can say',
    ],
    steps: [
      {
        say: 'A runner, Tessa, comes to a running store clinic. She is 35, runs three times a week, and says her knee aches on longer runs. She asks what you see.',
        board: {
          title: 'KIN 202 · Lesson 10: A gait review',
          lines: [
            'The case: a runner with an aching knee',
            'Tools: phone video, a free player, a spreadsheet',
            'The test: cadence, landing, a small experiment',
            'The report: findings, a trial, a referral',
          ],
        },
      },
      { say: 'First, your limits. You can look at how she moves and suggest low-risk changes. You cannot say what is wrong with her knee. That is a clinician’s job.' },
      { say: 'So say this first: if the knee pain is sharp, swollen, wakes her at night or keeps getting worse, she should see a clinician before anything else.' },
      { say: 'Next, set it up. Ask permission to film and say what you will do with the video. A treadmill at her easy pace gives steady, repeatable footage.' },
      {
        say: 'Film from the side and from behind, at 120 frames per second if the phone allows, at hip height. Use a free player such as Kinovea to step through it.',
        board: {
          title: 'Setting up the gait video',
          lines: [
            'Her easy pace on a treadmill, 3–5 minutes in',
            'Side view: foot landing against her hips',
            'Rear view: knees and pelvis, left and right',
            'Phone still, at hip height, 120 fps or more',
          ],
        },
      },
      { say: 'Count her steps for 30 seconds, from the video. You count 79 steps in all, so her cadence is 79 times 2, or 158 steps a minute.' },
      { say: 'Then look at the side video at the instant her foot lands. In an overstride the foot lands well ahead of the hips, with the leg out stiff.' },
      {
        say: 'A common, low-risk idea for runners who overstride is a slightly higher cadence. It tends to shorten the step and bring the foot nearer the body.',
        board: {
          title: 'A small cadence experiment',
          lines: [
            'Baseline cadence: 158 steps/min',
            '+5%: 158 × 1.05 ≈ 166',
            '+10%: 158 × 1.10 ≈ 174',
            'Try +5% for two weeks, with a metronome app',
          ],
        },
      },
      { say: 'You can also ask her how it feels: the effort, her breathing and the knee. Her own report matters as much as any number from the video.' },
      { say: 'Why a metronome? It is free, and she can hear it. And why a small step up? A big jump in cadence feels odd and costs more effort.' },
      {
        check: {
          ask: 'Tessa’s cadence is 158. A 5 percent increase is closest to which target?',
          replies: ['163', '166', '179', '158'],
          right: 1,
          why: '5 percent of 158 is about 8, so the target is about 166. Adding five steps, to 163, is a smaller change than 5 percent.',
        },
      },
      {
        lab: {
          title: 'Dana runs to a metronome',
          at: 1,
          intro: 'Come to the running frame. Dana will run at 6 mph at her natural cadence, then to a beat 5 percent faster, so we can watch what changes.',
          steps: [
            {
              do: 'Run Dana at 6 mph, her own pace',
              see: 'Her cadence is 164 steps a minute and her step length is about 0.98 m. On video her foot lands slightly ahead of her hips.',
            },
            {
              do: 'Work out a 5 percent faster beat',
              ask: 'What metronome setting is about 5 percent above 164?',
              replies: ['169', '172', '180'],
              right: 1,
              why: '164 × 1.05 is about 172. Adding a flat five steps would be only 3 percent.',
            },
            {
              do: 'Run her to a beat of 172',
              see: 'At the same belt speed her step length shrinks to about 0.93 m, and her foot lands a little closer under her hips.',
            },
            {
              do: 'Decide what to tell her',
              ask: 'Which is the best thing to tell Tessa after such a test?',
              replies: [
                'Your knee problem is overstriding, so fix it',
                'A small cadence change is low-risk to try, and see a clinician if the pain stays',
                'Stop running for good',
              ],
              right: 1,
              why: 'A coach can suggest low-risk changes and say what was seen. A coach cannot name the cause of knee pain, which needs a clinician’s exam.',
            },
          ],
          record: 'In your own words: what can a coach say about a runner’s knee, and what must be left to a clinician?',
          after: 'Say what you saw, suggest what is safe to try, and refer on what is not yours to decide.',
        },
      },
      {
        solve: {
          title: 'Your turn: the cadence target',
          prompt: 'Tessa’s cadence is 158 steps per minute. What is a 7 percent increase, in steps per minute?',
          answer: 169,
          tolerance: 1,
          unit: 'steps/min',
          hints: [
            '7 percent as a multiplier is 1.07.',
            '158 × 1.07 = 169.06.',
          ],
          solution: '158 × 1.07 = 169.06, so about 169 steps per minute.',
          after: 'About 169. In practice she would choose a beat of 168 or 170 on the app.',
        },
      },
      {
        solve: {
          title: 'What happens to her step',
          prompt: 'Tessa runs at 2.8 m/s. At a cadence of 169 steps a minute, how long is each step in meters? Use step length = speed × 60 ÷ cadence.',
          answer: 0.994,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Speed × 60 is 2.8 × 60 = 168 meters per minute.',
            '168 ÷ 169 steps.',
          ],
          solution: '2.8 × 60 = 168 m/min. 168 ÷ 169 = 0.994 m. At 158 steps it was 1.063 m, so each step is about 7 percent shorter.',
          after: 'About 0.99 m, down from 1.06. Faster feet, shorter steps, the same speed.',
        },
      },
      {
        check: {
          ask: 'Tessa asks you to say exactly what is wrong with her knee. What do you do?',
          replies: ['Tell her it is probably her running form', 'Explain you cannot say, describe what you saw and refer her to a clinician', 'Tell her to rest for a month'],
          right: 1,
          why: 'Naming the cause of pain needs an examination by a clinician. A coach describes the movement, suggests safe changes and refers on.',
        },
      },
      { say: 'Do not expect a miracle. Evidence for cadence changes is modest, and the effect varies from runner to runner. It is a reasonable try, not a cure.' },
      {
        say: 'Now the report. Keep it to one page. Tessa should know what you saw, what to try, how to know if it helps, and when to see a clinician.',
        board: {
          title: 'The runner’s report',
          lines: [
            'What I saw: cadence 158, foot lands ahead of hips',
            'What to try: metronome at 166, two weeks',
            'How we will know: same video, cadence, how it feels',
            'See a clinician: sharp, swelling, night pain, worsening',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you explain to Tessa why you will not tell her what is wrong with her knee?',
          look: ['clinician', 'diagnose', 'exam', 'safe', 'coach'],
          model: 'I can show you how you move and suggest safe changes, but I cannot examine the knee or say what is wrong. A physician or physical therapist can, and you should see one if the pain is sharp, swollen or getting worse.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A coach reviews movement and suggests low-risk changes. Naming the cause of pain is a clinician’s job, so refer on.',
      'Film side and rear at hip height, 120 fps if you can, with her permission, at a steady easy pace.',
      'A small cadence experiment: +5 percent (158 to 166) for two weeks, with a metronome. Step length shrinks to keep the same speed.',
      'The report says what you saw, what to try, how you will know, and when to see a clinician.',
    ],
    words: [
      { term: 'overstride', means: 'landing with the foot well ahead of the hips, the leg stiff' },
      { term: 'metronome', means: 'a device or app that clicks at a set number of beats per minute' },
      { term: 'scope of practice', means: 'what a profession is allowed and trained to do' },
      { term: 'referral', means: 'sending a person on to a professional better placed to help' },
      { term: 'baseline', means: 'the starting measurement you compare later results against' },
    ],
    homework: {
      deed: 'Do a gait review of yourself and write the one-page report',
      how: '1) Film your own easy jog or brisk walk from the side for 30 seconds, phone still at hip height, slow motion if offered. 2) Count your steps for 30 seconds from the video and double it for cadence. 3) Find one frame where your foot first lands, and note whether it is ahead of your hips. 4) Work out a +5 percent cadence target. 5) Write a one-page report: what you saw, what you will try, how you will know, and when you would see a clinician. If you have pain, ask a clinician first.',
      link: 'https://www.kinovea.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kin202-11',
    title: 'The job: jump testing for a team',
    minutes: 13,
    goals: [
      'Plan a jump test that is fair, safe and repeatable',
      'Summarize results with a spreadsheet and a reactive strength index',
      'Report results without ranking people unfairly',
    ],
    steps: [
      {
        say: 'A coach, Dev, runs a club volleyball team of twelve. He wants to know who jumps well, and whether the team is improving. He asks you to test them.',
        board: {
          title: 'KIN 202 · Lesson 11: Jump testing for a team',
          lines: [
            'The case: twelve players, one test day',
            'Tools: force plates or slow-motion phones',
            'The sheet: averages, best, repeat trials',
            'The report: results that help, not label',
          ],
        },
      },
      { say: 'Start with the purpose. A test is only worth running if the result changes what the coach does. Ask Dev what decision this will help him make.' },
      { say: 'It helps to explain the test to the team in one minute: what happens, how long it takes, and that it is not a tryout.' },
      { say: 'Next, consent. Players should know what is measured, who sees it, and that they can say no. For anyone under 18, a parent or guardian agrees as well.' },
      {
        say: 'Fix the method before test day, so every player gets the same test. Write it down. Any change in method makes the numbers hard to compare.',
        board: {
          title: 'The method card',
          lines: [
            'Same warm-up and the same shoes for everyone',
            'Same surface and same camera spot, 120 fps or more',
            'Three trials each, a rest between, record all three',
            'Same tester counting the frames every time',
          ],
        },
      },
      { say: 'Why three trials? One jump can be a fluke. Three show how steady the athlete is, and you can report the best or the average, as long as you say which.' },
      { say: 'In a spreadsheet, such as Excel or Google Sheets, put one player on each row. Use AVERAGE for the mean of three trials, and MAX for the best.' },
      {
        say: 'To compare left leg with right, divide the smaller result by the larger. MIN over MAX times 100 gives the percent you met in unit one.',
        board: {
          title: 'Spreadsheet formulas for the test',
          lines: [
            'Mean of three trials: =AVERAGE(B2:D2)',
            'Best trial: =MAX(B2:D2)',
            'Left-right symmetry: =MIN(F2,G2)/MAX(F2,G2)*100',
            'Team mean of the means: =AVERAGE(E2:E13)',
          ],
        },
      },
      {
        solve: {
          title: 'The team’s average',
          prompt: 'Six players’ best countermovement jump heights are 0.38, 0.41, 0.35, 0.44, 0.37 and 0.36 meters. What is the team mean, in meters? Give three decimals.',
          answer: 0.385,
          tolerance: 0.002,
          unit: 'm',
          hints: [
            'Add the six heights first.',
            'The sum is 2.31. Divide by 6.',
          ],
          solution: '0.38 + 0.41 + 0.35 + 0.44 + 0.37 + 0.36 = 2.31. Divided by 6, the mean is 0.385 m.',
          after: 'A mean of 0.385 meters. In a spreadsheet, AVERAGE does this in an instant.',
        },
      },
      {
        check: {
          ask: 'Dev wants to post a ranked list of his players’ jump heights on the gym wall. What is the best advice?',
          replies: ['Do it, since a ranking motivates everyone', 'Share each player’s results privately, with their own earlier results for comparison', 'Post only the lowest scores'],
          right: 1,
          why: 'Results are personal data. Sharing each player’s numbers against their own past helps them. A public ranking can embarrass players and mislead, since jump height is only part of volleyball.',
        },
      },
      {
        lab: {
          title: 'A drop jump on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi will do a drop jump: step off a low box, land, and jump at once. We will look at his reactive strength.',
          steps: [
            {
              do: 'Have Kofi step off a 30 cm box and jump at once',
              see: 'His feet are on the plates for 0.20 s, and he jumps 0.40 m, from the flight time.',
            },
            {
              do: 'Work out his reactive strength index',
              ask: 'The index is jump height ÷ ground contact time. What is it for 0.40 m and 0.20 s?',
              replies: ['2.0', '0.5', '0.08'],
              right: 0,
              why: '0.40 ÷ 0.20 = 2.0. A higher number means a higher jump from a shorter time on the ground, which is quick, springy movement.',
            },
            {
              do: 'Test him again after many repeats, when he is tired',
              see: 'Now his contact time is 0.26 s and his jump is 0.34 m.',
            },
            {
              do: 'Read the change',
              ask: 'His index is now 0.34 ÷ 0.26 = 1.31. What might a coach take from that?',
              replies: ['He is more springy now', 'He is tired, so end the test and rest him', 'The plates are wrong'],
              right: 1,
              why: 'A falling index means longer contacts and lower jumps, a sign of fatigue. End the test, since tired landings load the body more.',
            },
          ],
          record: 'In your own words: what does a reactive strength index tell a coach that jump height alone does not?',
          after: 'The index shows speed as well as height. A falling one is one honest sign of fatigue.',
        },
      },
      {
        solve: {
          title: 'Your turn: reactive strength',
          prompt: 'A player’s drop jump rises 0.45 m with a ground contact time of 0.25 s. What is her reactive strength index (height ÷ contact time)?',
          answer: 1.8,
          tolerance: 0.02,
          hints: [
            'Divide the jump height by the contact time.',
            '0.45 ÷ 0.25.',
          ],
          solution: 'RSI = 0.45 ÷ 0.25 = 1.8. The units are meters per second.',
          after: '1.8, a decent number for a club athlete. Compare her with her own past results.',
        },
      },
      { say: 'When the sheet is done, check it before you share it. Look for a number far outside the ranges from lesson eight, which usually means a typing slip.' },
      { say: 'Be careful with the drop jump itself. It loads the body a lot, so it needs low boxes, trained athletes and a coach who knows it. Not a home trial.' },
      { say: 'Drop jumps are one test among several. A coach may also use a single-leg hop or a strength test, because no one number tells the whole story.' },
      {
        say: 'Now the report. Dev needs a page, not the whole sheet. Put each player’s own change first, then a line for the team, then what you suggest.',
        board: {
          title: 'Dev’s one-page report',
          lines: [
            'Top: team mean and what changed since last test',
            'Middle: each player against her own past',
            'Flags: legs differing by over 10 percent',
            'End: one next step and a retest date',
          ],
        },
      },
      {
        check: {
          ask: 'Player A’s mean jump rose from 0.36 to 0.37 m. Her trials earlier varied by 0.04 m. What should the report say?',
          replies: ['She improved by 1 cm and is now ahead of her teammates', 'The change is smaller than her usual spread, so it is not yet clear', 'She got worse'],
          right: 1,
          why: 'From lesson 8: a change smaller than the person’s trial-to-trial noise cannot be called real yet. Say so, and plan a retest.',
        },
      },
      {
        note: {
          prompt: 'Write the three lines you would put at the top of Dev’s report: the team mean, one useful finding, and one suggestion.',
          example: 'Team mean 0.385 m. Four players’ left and right legs differ by over 10 percent. I suggest a single-leg strength block and a retest in six weeks.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A test is worth running only if it informs a decision. Get consent, and a guardian’s agreement for anyone under 18.',
      'Write a method card first: same warm-up, shoes, surface, camera, trials and counter for everyone.',
      'Spreadsheet formulas do the work: AVERAGE, MAX, and MIN over MAX times 100 for left-right symmetry.',
      'Reactive strength index = jump height ÷ contact time. Share results privately and call a change real only if it beats the noise.',
    ],
    words: [
      { term: 'reactive strength index', means: 'jump height divided by ground contact time in a drop jump' },
      { term: 'consent', means: 'a person’s informed agreement to be tested' },
      { term: 'method card', means: 'a written list of exactly how a test is done, so it can be repeated' },
      { term: 'spreadsheet', means: 'a grid of rows and columns where formulas work out results' },
      { term: 'drop jump', means: 'stepping off a low box, landing and jumping straight up at once' },
    ],
    homework: {
      deed: 'Build a jump test card and spreadsheet for yourself or a friend',
      how: '1) Write a method card: warm-up, shoes, surface, camera spot and frame rate, three trials, who counts frames. 2) With your own agreement, or a friend’s clear yes, film three countermovement jumps in slow motion, after a five-minute warm-up. Stop at any pain. Do not do drop jumps. 3) In Excel or Google Sheets, put the three trials in a row and use AVERAGE and MAX. 4) Add one line that says what the numbers mean and what you will do about it. Keep the sheet and the card.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kin202-12',
    title: 'The job: judging gear and its claims',
    minutes: 13,
    goals: [
      'Read a shoe’s specifications and a claim made for it',
      'Tell a single lab trial from a repeated, fair test',
      'Advise a customer honestly without promising injury prevention',
    ],
    steps: [
      {
        say: 'You work a running store floor. Sam holds carbon-plated racing shoes, and the box says "up to 4 percent faster." He asks if he should buy them.',
        board: {
          title: 'KIN 202 · Lesson 12: Judging gear and claims',
          lines: [
            'The case: a customer and a "4 percent faster" box',
            'Tools: spec sheets, the labeled standard, reviews',
            'The question: who tested it, and how many?',
            'The answer: honest, useful, no promises',
          ],
        },
      },
      { say: 'Start with the spec sheet. Brands publish weight, the stack height of the sole at the heel and forefoot, and the drop, the difference between the two.' },
      {
        say: 'Drop is the heel stack minus the forefoot stack, in millimeters. It describes the shoe’s shape, and it is not a rating of good or bad.',
        board: {
          title: 'Reading a running shoe spec',
          lines: [
            'Weight: grams, usually for one size',
            'Stack height: heel 36 mm, forefoot 28 mm',
            'Drop = 36 − 28 = 8 mm',
            'A spec describes the shoe. It does not rate it.',
          ],
        },
      },
      { say: 'Now the claim. "Up to 4 percent" is the best result in some test, not what a typical runner gets. Ask where the figure came from.' },
      {
        say: 'Four questions help. Who was tested, and how many? What did they measure? Who paid for it? And was the order of the shoes mixed up between runners?',
        board: {
          title: 'Four questions for any claim',
          lines: [
            'Who: how many runners, how fit?',
            'What: running economy, speed or injury?',
            'Who paid, and was it published?',
            'Shoes tested in a mixed-up order?',
          ],
        },
      },
      { say: 'Reading a study takes only a few minutes. The abstract names the number of runners, the measure and the main result, and that is enough to start.' },
      { say: 'Running economy is how much oxygen it costs to run at a set speed. A shoe that lowers that cost by a few percent can help, on average, in lab tests.' },
      {
        lab: {
          title: 'A fair shoe test on the running frame',
          at: 1,
          intro: 'Come to the running frame. Dana will run at the same pace in two shoes, wearing the mask, so the metabolic cart can read her oxygen cost.',
          steps: [
            {
              do: 'Run Dana at 7.5 mph in shoe A, then in shoe B',
              see: 'Her oxygen cost in A is 42.0 mL per kg per minute and in B 40.7.',
            },
            {
              do: 'Work out the difference',
              ask: 'B costs 1.3 less than A’s 42.0. What percent better is that?',
              replies: ['About 3.1 percent', 'About 1.3 percent', 'About 31 percent'],
              right: 0,
              why: '1.3 ÷ 42.0 = 0.031, about 3.1 percent. Divide by the baseline, A.',
            },
            {
              do: 'Repeat both, with the order swapped',
              see: 'This time shoe A reads 41.6 and shoe B 41.4.',
            },
            {
              do: 'Read the repeat',
              ask: 'The gap is now 0.2, or 0.5 percent. What does that tell you about the first result?',
              replies: ['Dana’s own noise is large enough that one trial misled', 'Shoe B got worse', 'Shoe A is broken'],
              right: 0,
              why: 'The same two shoes gave 3.1 percent, then 0.5. A single trial is not enough. Repeating with the order swapped is the fair way.',
            },
          ],
          record: 'In your own words: why should the order of the shoes be mixed up and the trials repeated?',
          after: 'One trial can flatter a shoe. A repeated, mixed-order test is closer to the truth.',
        },
      },
      {
        solve: {
          title: 'Your turn: the average gain',
          prompt: 'In a small study, six runners’ economy changed by +3, +5, +4, −1, +6 and +3 percent in a plated shoe. What is the average gain, in percent? Give one decimal.',
          answer: 3.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Add all six, keeping the minus sign on −1.',
            'The sum is 20. Divide by 6.',
          ],
          solution: '3 + 5 + 4 − 1 + 6 + 3 = 20. 20 ÷ 6 = 3.3 percent on average, but one of the six got worse.',
          after: 'An average of 3.3 percent, with one runner worse off. Averages hide individuals.',
        },
      },
      {
        say: 'It helps to give Sam a plain way to decide. A short list on the counter works better than a lecture about plates.',
        board: {
          title: 'How to choose a shoe, honestly',
          lines: [
            'Comfort first: try them, walk and jog in them',
            'Fit: room for the toes, heel held, no rubbing',
            'Purpose: daily training or race day',
            'Return policy: can he try them on real runs?',
          ],
        },
      },
      { say: 'Note what that average hides. One runner in six got worse. So the honest line to Sam is "on average they help, and your own result may differ."' },
      {
        check: {
          ask: 'Sam asks, "Will these shoes stop me getting injured?" What is the honest answer?',
          replies: ['Yes, that is what the plate is for', 'No shoe is proven to promise that. Choose a comfortable fit and build mileage slowly', 'Yes, but only if you pay more'],
          right: 1,
          why: 'Research has not shown that any shoe feature reliably prevents injury. Comfort is a useful filter, and gradual training matters more.',
        },
      },
      { say: 'Protective gear is different, because it has a standard. In the U.S., bicycle helmets must meet a federal safety standard, shown by a sticker inside.' },
      { say: 'The same goes for pads and braces. Ask what standard or test the product passed, and who ran it, before you repeat a claim to a customer.' },
      { say: 'Check the label rather than the marketing. A helmet’s job is to lengthen the stop, as in lesson three, and the standard tests that on a drop rig.' },
      {
        check: {
          ask: 'A customer is choosing between two bicycle helmets. Which fact matters most for safety?',
          replies: ['Which has the nicer color', 'Which one has the required safety sticker and fits snugly', 'Which one costs more', 'Which one has more vents'],
          right: 1,
          why: 'The label shows it passed the safety standard, and a snug fit is what lets it work in a crash. Price, color and vents come after.',
        },
      },
      {
        note: {
          prompt: 'Write the three sentences you would say to Sam: what the claim means, what you cannot promise, and how he can decide.',
          example: 'The 4 percent is a best case from lab tests. I cannot promise you will get it or that any shoe prevents injury. Try them on a short run, and choose what feels best.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A spec sheet describes a shoe: weight, stack heights and drop (heel minus forefoot, such as 8 mm). It does not rate it.',
      'Ask of any claim: who was tested and how many, what was measured, who paid, and was the order mixed up?',
      'One trial can mislead: a 3.1 percent gap shrank to 0.5 percent on a repeat. Averages hide the runner who got worse.',
      'No shoe is proven to prevent injury. Protective gear, such as a helmet, is judged by its standard label and its fit.',
    ],
    words: [
      { term: 'stack height', means: 'the thickness of a shoe’s sole under the heel or the forefoot' },
      { term: 'drop', means: 'the heel stack height minus the forefoot stack height' },
      { term: 'running economy', means: 'the oxygen it costs to run at a set speed' },
      { term: 'safety standard', means: 'a published test a product must pass, marked on a label' },
      { term: 'evidence', means: 'results from fair, repeated tests, as against an advertisement' },
    ],
    homework: {
      deed: 'Check one real gear claim and write a one-page evidence card',
      how: '1) Pick one claim from an advertisement or a box: a shoe, an insole, a brace, a helmet or a wearable. 2) Find where the claim comes from, such as a brand page or a published study, and note who was tested, how many, what was measured and who paid. 3) Write down the size of the effect and whether it was an average or a best case. 4) Write the three sentences you would say to a customer about it. 5) Save the card as a page you can show.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kin202-13',
    title: 'Project: plan your own movement report',
    minutes: 13,
    goals: [
      'Choose one movement, one question and one change to test',
      'Write a method card and a safety check for it',
      'Set up the sheet where your trials will go',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you build one thing, start to finish: a movement report on you, with real numbers. This lesson is the plan.',
        board: {
          title: 'KIN 202 · Lesson 13: Plan your movement report',
          lines: [
            'One movement, filmed and measured',
            'One change, tried honestly',
            'One page that shows what happened',
            'This lesson: the plan',
          ],
        },
      },
      { say: 'Plan, do, check, show. Each lesson is one step, and each homework is that step done in real life, on your own phone and your own body.' },
      {
        say: 'Here is where you will end up: a one-page report with a before number, an after number, a chart, and a plain sentence on whether the change was real.',
        board: {
          title: 'What you will have in lesson 16',
          lines: [
            'A method card anyone could repeat',
            'A sheet with every trial in it',
            'Before and after, with the spread',
            'A one-page report and a one-line résumé entry',
          ],
        },
      },
      { say: 'The question comes first. A good one is small: "Does this one change make this one measurement better?" Not "How can I get fitter?"' },
      {
        say: 'Pick a path. Path A is a standing countermovement jump, measured by flight time. Path B is an easy walk or jog, measured by cadence and step length.',
        board: {
          title: 'Two paths for the project',
          lines: [
            'A · Jump: height from flight time (frames)',
            '   change: arm swing or dip depth',
            'B · Walk or easy jog: cadence, step length',
            '   change: metronome 5% above your cadence',
          ],
        },
      },
      { say: 'Whichever path you pick, the project works the same way, so you can switch paths before the baseline without losing any of the planning.' },
      { say: 'Choose the one that suits your body and your space today. Both use skills from this class: frame counting, the jump formula, and cadence arithmetic.' },
      { say: 'Now safety, before anything else. Warm up, use flat non-slip ground, stay well inside your fitness, and stop at any pain. No maximal efforts.' },
      { say: 'If you have a heart or joint condition, or are unsure, check with a clinician first. The free PAR-Q+ questionnaire helps you decide whether to.' },
      { say: 'Change only one thing. If you change your shoes and your technique together, you will never know which made the difference.' },
      {
        say: 'Write a method card now, while you are calm. Everything you will repeat later goes on it, so the retest is a fair copy of the first test.',
        board: {
          title: 'Your method card',
          lines: [
            'Movement, surface, shoes, time of day',
            'Warm-up, and the rest between trials',
            'Camera: side-on, hip height, phone still, 120 fps+',
            'Trials: three per session, all recorded',
            'The one change, and what you measure',
          ],
        },
      },
      {
        say: 'Last, the sheet. One row for each trial. Columns for the date, the session (before or after), the trial number, the raw reading, and the result.',
        board: {
          title: 'Your trial sheet',
          lines: [
            'Date | Session | Trial | Frames or steps | Result',
            'Result formulas written once, copied down',
            'A line for notes: tired, a stumble, a bad angle',
            'Mean and range in a box under each session',
          ],
        },
      },
      {
        lab: {
          title: 'Planning a fair test on the running frame',
          at: 1,
          intro: 'Come to the running frame. Dana wants to know if a metronome changes her step length, and she needs a plan before she runs.',
          steps: [
            {
              do: 'Decide what to measure',
              ask: 'Her question is whether the metronome shortens her step. Which pair of measures answers it best?',
              replies: ['Cadence and step length at the same belt speed', 'Her heart rate in bed', 'How many shoes she owns'],
              right: 0,
              why: 'At a fixed belt speed, a higher cadence must mean shorter steps. Cadence and step length at one speed answer the question directly.',
            },
            {
              do: 'Decide what to hold the same',
              ask: 'Which should stay the same between the before and after runs?',
              replies: ['The belt speed, shoes and camera spot', 'The belt speed, but different shoes', 'Nothing, the data will average out'],
              right: 0,
              why: 'Only the one change, the metronome, should differ. Anything else that changes could explain the result.',
            },
            {
              do: 'Decide how much data to take',
              ask: 'How many separate runs should she record in each condition?',
              replies: ['One, to save time', 'Three, so she can see her spread', 'Three hundred'],
              right: 1,
              why: 'Three trials show how steady she is and keep the work small enough to finish. One cannot show noise.',
            },
          ],
          record: 'In your own words: write the question, the one change, and what you will keep the same in your own project.',
          after: 'Question, one change, same everything else, a few trials. That is a plan.',
        },
      },
      {
        check: {
          ask: 'A plan says: "I will test whether my jump improves, trying new shoes, a new warm-up and an arm-swing cue." What is the problem?',
          replies: ['Too few shoes', 'Three changes at once, so you cannot tell which one mattered', 'Jumps cannot be measured'],
          right: 1,
          why: 'If the result changes, you will not know why. Test one change at a time, and keep everything else on the method card the same.',
        },
      },
      {
        check: {
          ask: 'Which is the best written question for a project?',
          replies: ['How can I be the best athlete?', 'Does a metronome set 5 percent faster raise my cadence and shorten my step on easy jogs?', 'Is running good for you?'],
          right: 1,
          why: 'It names one change, two measures and one setting, so you can answer it with your own data. The others are too big to test.',
        },
      },
      {
        note: {
          prompt: 'Write your project question in one sentence, naming the movement, the one change and what you will measure.',
          example: 'Does swinging my arms hard raise my standing countermovement jump height, measured from flight time on 240 fps video?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project has four steps: plan, do, check, show. Each is a lesson, and each homework does that step in real life.',
      'Ask a small question with one change and one measurement. Path A is a jump, Path B is an easy walk or jog.',
      'Stay in your fitness, warm up, stop at any pain, and see a clinician first if you have a condition. The PAR-Q+ can help you decide.',
      'Write a method card and a trial sheet now so the retest is a fair copy. Change only one thing.',
    ],
    words: [
      { term: 'method card', means: 'a written list of how a test is done, so it can be repeated exactly' },
      { term: 'baseline', means: 'the first, before-the-change measurement you compare against' },
      { term: 'one change', means: 'altering a single thing between tests so any difference has one cause' },
      { term: 'PAR-Q+', means: 'a free health questionnaire that tells you if you should check with a clinician before exercise' },
      { term: 'trial sheet', means: 'a table with one row for every attempt, kept in full' },
    ],
    homework: {
      deed: 'Write the plan for your movement report: question, card and sheet',
      how: '1) Choose Path A (standing countermovement jump) or Path B (easy walk or jog). 2) Answer the PAR-Q+ for yourself; if anything says to check with a clinician, do that first. 3) Write your question in one sentence and name the one change. 4) Write the method card: surface, shoes, warm-up, rest, camera spot and frame rate, three trials, what you measure. 5) Set up a sheet in Excel, Google Sheets or on paper with the columns from the board. 6) Put a date in your calendar for the baseline and for the retest, at least a week apart. Keep the one-page plan.',
      link: 'https://www.parqplus.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kin202-14',
    title: 'Project: collect your baseline',
    minutes: 13,
    goals: [
      'Film and record three clean baseline trials',
      'Work each trial out and enter it in the sheet',
      'Check each number against what is plausible and keep every trial',
    ],
    steps: [
      {
        say: 'Today is data day. You follow your method card exactly, record the baseline, and learn to keep a clean record. Careful beats clever here.',
        board: {
          title: 'KIN 202 · Lesson 14: Collect your baseline',
          lines: [
            'Follow the card, do not improvise',
            'Film every trial',
            'Work it out and enter it the same day',
            'Keep every trial, even the bad ones',
          ],
        },
      },
      { say: 'Set up first. Prop the phone still at hip height, side-on, and check the frame. Move the phone after the first trial begins and the test is spoiled.' },
      { say: 'The test day itself should be ordinary. Not after a hard workout, not on no sleep, and at a time of day you can match again for the retest.' },
      { say: 'Warm up for five minutes. Then do a couple of easy practice trials that do not count, so your first recorded trial is not your first try.' },
      { say: 'Say the trial number aloud into the video. Later, when you are counting frames at a desk, you will thank yourself for knowing which clip is which.' },
      {
        say: 'Count carefully. For a jump, step through the video to the frame where the feet leave the ground and the frame where they land. Subtract, then divide.',
        board: {
          title: 'Path A: from frames to height',
          lines: [
            'Frame feet leave: 410.  Frame feet land: 542',
            'Frames in the air: 542 − 410 = 132',
            'Flight time at 240 fps: 132 ÷ 240 = 0.55 s',
            'h = g × t² ÷ 8 = 0.37 m',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a frame count',
          prompt: 'A jump is filmed at 240 frames per second. The feet leave the ground at frame 318 and land at frame 438. What is the jump height? Use h = g × t² ÷ 8 and g = 9.81 m/s².',
          answer: 0.307,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'Frames in the air: 438 − 318. Divide by 240 for seconds.',
            '120 frames is 0.50 s. Then h = 9.81 × 0.25 ÷ 8.',
          ],
          solution: '438 − 318 = 120 frames. 120 ÷ 240 = 0.50 s. h = 9.81 × 0.25 ÷ 8 = 0.307 m, about 31 centimeters.',
          after: 'About 31 centimeters. A plausible jump, and you can show your working.',
        },
      },
      {
        say: 'Path B works the same way, with a different count. Step through the video and count your steps over a set time or distance, then do the arithmetic.',
        board: {
          title: 'Path B: from a count to cadence',
          lines: [
            'Count steps in 15 seconds: 45',
            'Cadence = 45 ÷ 15 × 60 = 180 steps/min',
            'Step length = distance ÷ steps, over a marked stretch',
            'Check: cadence × step length ÷ 60 = speed',
          ],
        },
      },
      {
        lab: {
          title: 'Taking clean trials on the force plates',
          at: 2,
          intro: 'Come to the force plates. Kofi is recording three baseline jumps, and the trick today is what you do with a bad one.',
          steps: [
            {
              do: 'Record Kofi’s first two jumps',
              see: 'The first gives 0.35 m and the second 0.34 m. Both traces look clean.',
            },
            {
              do: 'Record the third',
              see: 'He stumbles on landing and the trace has a wobble. The height reads 0.22 m.',
            },
            {
              do: 'Decide what to do with the stumble',
              ask: 'What is the honest way to handle that third jump?',
              replies: [
                'Delete it and say nothing',
                'Mark it as a stumble in the notes, keep it in the sheet, and do another',
                'Average it in as it is',
              ],
              right: 1,
              why: 'Keep every trial and write why one was set aside. Deleting without a word hides data, and averaging a stumble in distorts the result.',
            },
            {
              do: 'Record the redo and compute the baseline',
              ask: 'The redo is 0.36 m. What is the mean of 0.35, 0.34 and 0.36?',
              replies: ['0.34 m', '0.35 m', '0.36 m'],
              right: 1,
              why: '(0.35 + 0.34 + 0.36) ÷ 3 = 0.35 m. The range is 0.02, his normal spread to beat later.',
            },
          ],
          record: 'In your own words: why do you keep a bad trial in the sheet rather than delete it?',
          after: 'Keep everything, note the reason, and report the mean and the spread.',
        },
      },
      { say: 'If a trial goes wrong, such as a slip or the phone falling, stop, note it, rest, and take the trial again rather than pressing on.' },
      { say: 'One more habit: save the videos with clear names, such as baseline-trial-1. Someone may want to check your count, and that someone may be you.' },
      { say: 'Back at the desk, enter every trial into the sheet that day. Memory fades fast, and a note like "slipped" is hard to write a week later.' },
      {
        check: {
          ask: 'Your three jump heights are 0.31, 0.33 and 2.9 m. What do you do?',
          replies: ['Report a mean of 1.18 m', 'Find the slip, probably a frame-count or unit error, fix it and note it', 'Delete the odd one'],
          right: 1,
          why: 'A height of 2.9 m is far outside the plausible range from lesson eight. Look for the mistake, correct it, and write down what it was.',
        },
      },
      {
        solve: {
          title: 'Baseline cadence (Path B)',
          prompt: 'You count 45 steps in 15 seconds of jogging. What is your cadence in steps per minute?',
          answer: 180,
          unit: 'steps/min',
          hints: [
            'Steps per second first: 45 ÷ 15.',
            '3 steps a second. Multiply by 60.',
          ],
          solution: '45 ÷ 15 = 3 steps per second. 3 × 60 = 180 steps per minute.',
          after: '180 steps a minute, near the top of the usual jogging range.',
        },
      },
      {
        say: 'Put the three trials in the sheet and let formulas do the arithmetic. Then check the row by eye before you move on.',
        board: {
          title: 'Your baseline row',
          lines: [
            'Trials: 0.35, 0.34, 0.36 (one redo, noted)',
            'Mean: =AVERAGE(B2:D2) gives 0.35',
            'Range: =MAX(B2:D2)-MIN(B2:D2) gives 0.02',
            'Plausible? Jumps are mostly 0.15 to 0.70 m',
          ],
        },
      },
      { say: 'Then the three baseline numbers become two: the mean and the range. The mean is what you will compare against later, and the range is the noise.' },
      {
        check: {
          ask: 'Which belongs in your baseline row of the sheet?',
          replies: ['Only your best trial', 'All three trials, the mean, the range and notes on anything odd', 'Just the mean'],
          right: 1,
          why: 'The mean says where you were, the range says how steady, and the trials and notes let anyone check you. Dropping any of them weakens the project.',
        },
      },
      {
        note: {
          prompt: 'Write three lines for your sheet: the baseline mean, the range, and anything that went wrong or odd during the trials.',
          example: 'Mean 0.35 m, range 0.34–0.36. Trial 3 had a stumble and was redone. Phone was 3 m away at hip height.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Follow the method card exactly: same warm-up, camera, shoes and surface. Film every trial and say its number aloud.',
      'A jump: frames in the air ÷ frame rate gives flight time, then h = g × t² ÷ 8. A jog: steps ÷ time × 60 gives cadence.',
      'Keep every trial, including a bad one, and note why it was set aside. Never delete without saying.',
      'A baseline is the mean and the range of three trials. Check each number against the plausible ranges before you trust it.',
    ],
    words: [
      { term: 'baseline', means: 'your starting measurement, the mean of the first trials' },
      { term: 'trial', means: 'one recorded attempt at the test' },
      { term: 'range', means: 'the gap between the lowest and highest trial' },
      { term: 'outlier', means: 'a result far from the others, often a slip in counting or doing' },
      { term: 'practice trial', means: 'an unrecorded warm-up attempt so the first real one is not a first try' },
    ],
    homework: {
      deed: 'Record your baseline: three filmed trials and a filled-in sheet',
      how: '1) Follow your method card from lesson 13. Warm up for five minutes and stop at any pain. 2) Film three trials, side-on, phone still at hip height, 120 fps or more, saying each number aloud. 3) Step through each clip and count frames (Path A) or steps (Path B, over a marked 20 m stretch, timed, so you also get step length). 4) Work out the result for each trial and enter it in your sheet that day. 5) Work out the mean and the range, check them against the plausible ranges, and write notes on anything odd. Keep the videos and the sheet.',
      link: 'https://www.kinovea.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kin202-15',
    title: 'Project: test your change and check it',
    minutes: 13,
    goals: [
      'Apply your one change and retest with the same method',
      'Work out the percent change and compare it with your baseline spread',
      'Name what could still fool you, and how you would fix it',
    ],
    steps: [
      {
        say: 'You have a baseline. Today is about the change: try it for a week, retest the same way, and then be honest about what the numbers say.',
        board: {
          title: 'KIN 202 · Lesson 15: Test and check your change',
          lines: [
            'Practice the one change for a week',
            'Retest with the same method card',
            'Percent change versus your baseline spread',
            'What else could explain it?',
          ],
        },
      },
      { say: 'Practice the change in small doses. A few short sessions is plenty: a better arm swing for a jump, or a metronome on easy jog days.' },
      { say: 'Keep a tiny log of those practice days: the date, how long, and how it felt. It helps when you write up what happened.' },
      { say: 'If it hurts, stop, and skip the retest until it feels right. A project is never worth pain, and the data will keep.' },
      { say: 'For a jump, practice means a few arm-swing jumps after your warm-up, well short of tiring. For a jog, it means easy runs timed to the beat.' },
      { say: 'Do not pile on other changes during that week. No new shoes, no new training plan. Keep everything else as it was, or the project loses its point.' },
      { say: 'Retest rested, at the same time of day, with the same warm-up. For a jog, cover the same marked stretch in about the same time, or step length shifts.' },
      {
        say: 'Then the arithmetic. Percent change is the difference between after and before, divided by before. Then you set it beside your baseline range.',
        board: {
          title: 'Percent change and the noise test',
          lines: [
            'Change = (after − before) ÷ before × 100',
            'Before 0.35 m, after 0.38 m: +0.03 ÷ 0.35 = +8.6%',
            'Baseline range: 0.34 to 0.36, a spread of 0.02 m',
            'Change is bigger than the spread: likely real',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the percent change',
          prompt: 'Your baseline jump mean was 0.34 m and your retest mean is 0.37 m. What is the percent change? Give one decimal.',
          answer: 8.8,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'The change is 0.37 − 0.34 = 0.03 m.',
            'Divide 0.03 by the baseline, 0.34, and multiply by 100.',
          ],
          solution: '(0.37 − 0.34) ÷ 0.34 = 0.0882, so +8.8 percent.',
          after: '+8.8 percent. Now set it against your baseline range before you call it real.',
        },
      },
      {
        solve: {
          title: 'Cadence change (Path B)',
          prompt: 'Your baseline cadence was 160 steps per minute and, with the metronome, your jog is now 168. What is the percent change?',
          answer: 5,
          unit: '%',
          hints: [
            'The change is 168 − 160 = 8 steps.',
            '8 ÷ 160, times 100.',
          ],
          solution: '(168 − 160) ÷ 160 = 0.05, so +5 percent, just what the metronome was set for.',
          after: 'Five percent, as planned. Step length should have shrunk by about the same share.',
        },
      },
      {
        lab: {
          title: 'Is the change real, or something else?',
          at: 2,
          intro: 'Come to the force plates. Kofi tried a harder arm swing for a week, and we are reading his retest the way you will read yours.',
          steps: [
            {
              do: 'Read his baseline',
              see: 'Before: 0.35, 0.34 and 0.36 m. The mean is 0.35 m and the range is 0.02 m.',
            },
            {
              do: 'Read his retest with the arm swing',
              see: 'After: 0.38, 0.39 and 0.37 m. The mean is 0.38 m, up 8.6 percent.',
            },
            {
              do: 'Compare the change with the spread',
              ask: 'The mean rose 0.03 m and his baseline spread was 0.02 m. What is the fair statement?',
              replies: [
                'The rise is larger than his usual spread, so it is probably real',
                'The change is smaller than his noise, so nothing happened',
                'There is no way to tell',
              ],
              right: 0,
              why: 'A change larger than the baseline spread, seen in all three retest jumps, is likely real. It is still a small test, so say "likely".',
            },
            {
              do: 'Think about what else could explain it',
              ask: 'He retested later in the day, and warmer. How should he handle that?',
              replies: [
                'Ignore it, since it does not matter',
                'Note it, and repeat the retest at the same time of day, or swap the order next time',
                'Throw the result away and never mention it',
              ],
              right: 1,
              why: 'Time of day and warmth can lift a jump. A good report names such things and shows how you would rule them out.',
            },
          ],
          record: 'In your own words: what other things besides your change could explain a better number?',
          after: 'Name what could fool you. That is what makes a result honest.',
        },
      },
      {
        say: 'Two quick ways to make a result sturdier: more trials, and a retest on another day. Both beat arguing with a small difference.',
        board: {
          title: 'Making a result sturdier',
          lines: [
            'More trials: five instead of three',
            'A second retest on another day',
            'Swap the order next time: change first, baseline second',
            'Ask a friend to count the frames too',
          ],
        },
      },
      { say: 'Other things can fool you: a bad night’s sleep, a different camera angle, or plain practice. People get better at a test just by taking it.' },
      {
        check: {
          ask: 'Your retest is 0.37 m against a baseline mean of 0.36 m, with a baseline range of 0.04 m. What do you write?',
          replies: ['I improved by 1 cm, proving the change works', 'The difference is smaller than my baseline spread, so I cannot say it is real', 'The change made things worse'],
          right: 1,
          why: 'A change smaller than the normal trial-to-trial spread cannot be told from noise. An honest report says so, and plans more trials.',
        },
      },
      {
        say: 'Before you write anything, run this checklist on your own result. It takes two minutes and it catches most of the usual mistakes.',
        board: {
          title: 'Check your own result',
          lines: [
            'Same method card, camera, shoes and time of day?',
            'Every trial in the sheet, with notes?',
            'Every number inside the plausible range?',
            'Change bigger than the baseline spread?',
          ],
        },
      },
      { say: 'And if nothing changed, that is a result too. "My change did not help, and here is how I know" is as good as a win, because it is true.' },
      {
        check: {
          ask: 'The retest shows no change. Which response is best?',
          replies: ['Redo the retest until it looks better', 'Report it plainly, and suggest what you would try next', 'Quietly drop the project'],
          right: 1,
          why: 'Redoing until it works is cherry-picking. A plain report of no change, with a next idea, is honest and useful.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you decide whether your change really worked?',
          look: ['spread', 'range', 'baseline', 'percent', 'trials', 'noise'],
          model: 'I will work out the percent change in the mean, and compare it with the spread of my baseline trials. If it is bigger than that and shows in every retest trial, it is probably real. I will also name anything else that could explain it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Practice one change for a week with nothing else new, then retest on a rested day with the same method card.',
      'Percent change = (after − before) ÷ before × 100. A jump from 0.34 to 0.37 m is +8.8 percent; 160 to 168 steps a minute is +5.',
      'Call a change likely real only if it is larger than your baseline spread and shows in every retest trial.',
      'Name what else could explain it, such as time of day, warm-up or practice. No change is also a result, and a true one.',
    ],
    words: [
      { term: 'percent change', means: 'the difference between after and before, divided by before, times 100' },
      { term: 'spread', means: 'how much a person’s repeat trials vary, such as the range' },
      { term: 'confounder', means: 'another difference between tests that could explain a result' },
      { term: 'practice effect', means: 'getting better at a test just by taking it more than once' },
      { term: 'cherry-picking', means: 'keeping only the results that look good' },
    ],
    homework: {
      deed: 'Try your one change for a week, retest, and work out what changed',
      how: '1) For about a week, practice your one change in short sessions on three or four days, changing nothing else. Stay inside your fitness and stop at any pain. 2) Retest on a rested day, at the same time of day as the baseline, following the method card exactly: film three trials. 3) Work each out, and enter them in the sheet with notes. 4) Work out the mean, the percent change from baseline, and compare it with your baseline range. 5) Write three sentences: what changed, whether it beats the spread, and what else might explain it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kin202-16',
    title: 'Project: report it and show it off',
    minutes: 13,
    goals: [
      'Write a one-page report with a chart and an honest conclusion',
      'Turn the project into a résumé line and a short spoken answer',
      'Name where to go next in kinesiology',
    ],
    steps: [
      {
        say: 'You have the data and an honest result. The last step is to tell someone, so the work does not stay in a spreadsheet. Today you write it up.',
        board: {
          title: 'KIN 202 · Lesson 16: Report it and show it off',
          lines: [
            'A one-page report with a chart',
            'A line for your résumé or portfolio',
            'Sixty seconds, spoken, for an interview',
            'Where to go next',
          ],
        },
      },
      { say: 'Write for a smart reader who has never seen your project: a coach, an instructor, a friend. They have a minute, so put the answer first.' },
      {
        say: 'A good one-page report has six parts, short and in order. If the first paragraph is all anyone reads, they should still know what you found.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and one-line answer',
            'Method: movement, camera, trials, one change',
            'Results: before, after, percent change, spread',
            'Chart, then caveats: what could still fool you',
            'Next step: what you would try or ask next',
          ],
        },
      },
      { say: 'Lead with the answer, such as "A harder arm swing raised my jump about 9 percent, more than my trial-to-trial spread." Then the proof follows.' },
      { say: 'Make one chart in your spreadsheet. A simple bar chart works: before and after, with every trial shown as a dot or listed under it.' },
      {
        say: 'Label the axes with units, give the chart a plain title, and show the individual trials. A reader can then see the spread for herself.',
        board: {
          title: 'A chart that tells the truth',
          lines: [
            'Title: Jump height, before and after (m)',
            'Both axes labeled, with units',
            'Individual trials shown, not just the means',
            'The vertical axis starts at zero',
          ],
        },
      },
      {
        check: {
          ask: 'A chart’s vertical axis runs from 0.34 to 0.38, so a 0.03 m gain looks huge. What is wrong with it?',
          replies: ['Nothing, bigger is clearer', 'The axis does not start at zero, so it exaggerates the change', 'The title is too long'],
          right: 1,
          why: 'A truncated axis makes a small change look big. Start at zero, or say plainly that the axis is cut, so readers are not misled.',
        },
      },
      { say: 'Be honest in the caveats. Say how many trials you took, that it was one person over one week, and what else may have helped. That earns trust.' },
      {
        solve: {
          title: 'Your turn: say it in inches',
          prompt: 'Your retest mean is 0.38 m. A U.S. coach would like it in inches. What is 0.38 m in inches? Use 1 inch = 2.54 cm, and give one decimal.',
          answer: 15,
          tolerance: 0.1,
          unit: 'in',
          hints: [
            '0.38 m is 38 cm.',
            '38 ÷ 2.54.',
          ],
          solution: '0.38 m = 38 cm. 38 ÷ 2.54 = 14.96 inches, about 15.',
          after: 'About 15 inches. Give the audience the units they use, and keep the metric in your report.',
        },
      },
      {
        say: 'Now put it on a résumé or in a portfolio. One line, with a verb, what you did, how, and what you found. Numbers make it real.',
        board: {
          title: 'A résumé line for this project',
          lines: [
            'Measured and compared my own jump before and after',
            'one change: filmed 3 trials at 240 fps, analyzed',
            'frames and results in a spreadsheet; mean up 8.6%,',
            'larger than my trial-to-trial spread.',
          ],
        },
      },
      { say: 'Keep the report, the sheet and a few video stills in a folder. A portfolio is proof you can show, and this one shows method, math and honesty.' },
      { say: 'In an interview you may hear, "Tell me about a project." Use this shape: the question, what you did, what you found, what you would change.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which opening is strongest?',
          replies: ['I did a jump thing for a class', 'I tested one arm-swing change with before and after trials and compared it to my spread', 'It was hard but I learned a lot'],
          right: 1,
          why: 'It names the question, the method and the comparison in a breath. The others say nothing about what you did or found.',
        },
      },
      { say: 'Where next? KIN 301 teaches exercise testing and safe programs. Anatomy, physiology and motor learning show how bodies and skills change.' },
      { say: 'Many jobs here ask for a certification or degree, and rules differ by role and state. Ask a counselor, and check what each certifier requires.' },
      {
        note: {
          prompt: 'Write your sixty-second answer to "Tell me about a project": the question, what you did, what you found and one thing you would change.',
          example: 'I asked whether a harder arm swing raised my jump. I filmed three trials before and after at 240 fps and found a rise of about 9 percent, bigger than my spread. Next time I would retest at the same time of day.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the unit, and the class. You can now measure a movement, judge the number, and tell the truth about it. Keep the project.' },
    ],
    recap: [
      'A one-page report puts the answer first: question, method, results with the spread, a chart, caveats and a next step.',
      'Draw an honest chart: labeled axes with units, individual trials shown, and the vertical axis starting at zero.',
      'A résumé line has a verb, what you did, how and a number. Keep the report, the sheet and some stills as a portfolio.',
      'In an interview, give the question, what you did, what you found and what you would change. KIN 301 is the next step.',
    ],
    words: [
      { term: 'caveat', means: 'a stated limit on how far a result can be trusted' },
      { term: 'portfolio', means: 'a folder of work you can show to prove what you can do' },
      { term: 'truncated axis', means: 'a chart axis that does not start at zero and can exaggerate changes' },
      { term: 'résumé', means: 'a short list of your work, skills and projects for an employer' },
      { term: 'conclusion', means: 'the plain statement of what the results show' },
    ],
    homework: {
      deed: 'Finish your movement report, chart and résumé line, and say it aloud',
      how: '1) Write the one-page report with the five parts from the board, answer first, and your honest caveats. 2) Make one bar chart in your spreadsheet: labeled axes with units, individual trials shown, vertical axis from zero. 3) Convert one result to inches or another unit your reader uses. 4) Write a one-line résumé entry with a number in it. 5) Record yourself on your phone giving the sixty-second answer to "Tell me about a project". 6) Save the report as a PDF with the sheet and a few stills in one folder. Show it to someone.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A person holds a 4.0 kg object. Using g = 9.81 m/s², about how much does it weigh in newtons?',
    replies: ['4.0 N', '9.81 N', '39 N', '0.41 N'],
    right: 2,
    why: 'Weight = mass × 9.81 = 4.0 × 9.81 ≈ 39 N. Mass is in kilograms, and weight is a force in newtons.',
  },
  {
    ask: 'A force of 40 N acts 0.30 m from a joint, perpendicular to the bone. What torque does it make at the joint?',
    replies: ['12 N·m', '120 N·m', '0.0075 N·m', '40.3 N·m'],
    right: 0,
    why: 'Torque = force × moment arm = 40 × 0.30 = 12 N·m. Using the perpendicular distance is the key.',
  },
  {
    ask: 'The biceps pulls 0.04 m from the elbow and a weight hangs 0.32 m from it. About how many times the weight must the biceps pull?',
    replies: ['0.125 times', '2 times', '4 times', '8 times'],
    right: 3,
    why: 'The load’s arm is 0.32 ÷ 0.04 = 8 times the muscle’s arm. To balance the torques, the muscle must pull 8 times the weight.',
  },
  {
    ask: 'In a first-class lever the fulcrum lies between the effort and the load. Which body example fits?',
    replies: ['A calf raise', 'A biceps curl', 'Nodding the head', 'A push-up from the toes'],
    right: 2,
    why: 'In nodding, the neck joint is the fulcrum, with the neck muscles on one side and the weight of the face on the other. A calf raise is second class and a curl is third class.',
  },
  {
    ask: 'Which feature separates running from walking in a gait analysis?',
    replies: ['Faster arm swing', 'A flight phase, with neither foot on the ground', 'A shorter stride', 'A heel strike'],
    right: 1,
    why: 'Running has a flight phase and no double support. Walking always has at least one foot down.',
  },
  {
    ask: 'A runner’s cadence is 170 steps per minute with a step length of 1.2 m. About how fast does she run, in meters per second?',
    replies: ['3.4 m/s', '204 m/s', '1.4 m/s', '141 m/s'],
    right: 0,
    why: '170 × 1.2 = 204 meters per minute, and 204 ÷ 60 = 3.4 m/s, about 7.6 mph.',
  },
  {
    ask: 'Which pair best describes vertical ground reaction force in walking and in running?',
    replies: ['Walking: one tall peak; running: two small humps', 'Walking: two humps near 1.2 × body weight; running: one peak of roughly 2–3 ×', 'Both: a flat line at body weight', 'Both: two humps of equal size'],
    right: 1,
    why: 'Walking shows a double hump just over body weight with a dip between. Running shows a single, taller peak, and zero force in flight.',
  },
  {
    ask: 'A jumper spends 0.50 seconds in the air. Using h = g × t² ÷ 8, how high did she jump?',
    replies: ['0.12 m', '0.25 m', '0.31 m', '0.49 m'],
    right: 2,
    why: 't² = 0.25. 9.81 × 0.25 = 2.45, and 2.45 ÷ 8 = 0.31 m, about 31 cm.',
  },
  {
    ask: 'A landing that takes 0.2 s is changed to take 0.4 s, with the same landing speed. What happens to the average stopping force?',
    replies: ['It doubles', 'It stays the same', 'It becomes zero', 'It is cut in half'],
    right: 3,
    why: 'Force = mass × change in velocity ÷ time. Doubling the time, with the same momentum to remove, halves the average force.',
  },
  {
    ask: 'A test shows one leg pushing 800 N and the other 700 N. What is the limb symmetry index, and what should happen next?',
    replies: ['114%; stop all training', '87.5%; it is a flag worth checking again and looking into', '50%; surgery is needed', '100%; nothing is wrong'],
    right: 1,
    why: '700 ÷ 800 = 0.875, or 87.5%, a gap beyond about 10%. It is a flag to repeat the test and look at how the person moves, not a diagnosis.',
  },
  {
    ask: 'A forearm and hand weigh 1.2 kg, centered 0.14 m from the elbow. A 2.0 kg dumbbell hangs 0.30 m out. The forearm is level and the biceps pulls 0.04 m from the elbow. About what force is needed?',
    replies: ['147 N', '188 N', '19 N', '1,883 N'],
    right: 1,
    why: 'Forearm: 1.2 × 9.81 × 0.14 = 1.65 N·m. Dumbbell: 2.0 × 9.81 × 0.30 = 5.89 N·m. Total 7.53 ÷ 0.04 = about 188 N. Leaving out the forearm gives 147 N.',
  },
  {
    ask: 'You time a walker over 20 m: 16 seconds and 26 steps. What is the cadence?',
    replies: ['97.5 steps/min', '195 steps/min', '48.8 steps/min', '1.25 steps/min'],
    right: 0,
    why: '26 steps ÷ 16 s × 60 = 97.5 steps per minute. Counting only strides would give half, and 1.25 is the speed in m/s.',
  },
  {
    ask: 'A runner’s foot is on the ground for 0.20 s and in the air for 0.13 s in each step. About what is her cadence?',
    replies: ['91 steps/min', '300 steps/min', '182 steps/min', '230 steps/min'],
    right: 2,
    why: 'Step time = 0.20 + 0.13 = 0.33 s. Cadence = 60 ÷ 0.33 = about 182 steps a minute. Using contact time alone gives 300, and counting strides gives 91.',
  },
  {
    ask: 'A jump is filmed at 120 frames per second and the athlete is in the air for 72 frames. Using h = g × t² ÷ 8, about how high did she jump?',
    replies: ['0.74 m', '0.20 m', '1.77 m', '0.44 m'],
    right: 3,
    why: '72 ÷ 120 = 0.60 s. Then 9.81 × 0.36 ÷ 8 = 0.44 m. Forgetting to square the time gives 0.74 m, and dividing by 2 instead of 8 gives 1.77 m.',
  },
  {
    ask: 'An athlete’s five baseline jumps range from 0.34 to 0.38 m. After a month, her mean rises by 1 cm. What is the fair statement?',
    replies: ['The change is inside her normal spread, so it is not yet clear', 'She has improved, proven', 'She got worse', 'The plate is faulty'],
    right: 0,
    why: 'A 1 cm change is smaller than her 4 cm spread from trial to trial. It may be real, but more trials are needed before anyone says so.',
  },
  {
    ask: 'A force of 600 N is spread over a contact of 15 cm². What is the pressure? (1 cm² = 0.0001 m²)',
    replies: ['40 kPa', '9 kPa', '400 kPa', '4,000 kPa'],
    right: 2,
    why: '15 cm² = 0.0015 m². 600 ÷ 0.0015 = 400,000 Pa, or 400 kPa. Using cm² directly gives 40, a conversion slip.',
  },
  {
    ask: 'A worker lifts a 15 kg box held 50 cm out. All other lifting-equation factors are 1, so RWL = 23 × 25 ÷ 50 = 11.5 kg. What is the lifting index?',
    replies: ['0.77', '1.30', '3.00', '11.5'],
    right: 1,
    why: 'LI = load ÷ limit = 15 ÷ 11.5 = 1.30. Above 1 means the task carries risk, so bring the load closer or lighten it. Inverting the ratio gives 0.77.',
  },
  {
    ask: 'A runner asks you, a coach, exactly what is wrong with her knee. What is the right response?',
    replies: ['Tell her it is her stride and give her a plan', 'Say it is probably nothing', 'Tell her to stop running for good', 'Say you cannot diagnose it, describe what you saw and refer her to a clinician'],
    right: 3,
    why: 'Naming the cause of pain needs a clinician’s exam. A coach describes the movement, suggests safe changes and refers on, especially for sharp or worsening pain.',
  },
  {
    ask: 'A shoe box claims "up to 4 percent more efficient." What is the best first question to ask?',
    replies: ['What color is it?', 'Who was tested, how many, and was it an average or a best case?', 'How much does it cost?', 'Which celebrity wears it?'],
    right: 1,
    why: '"Up to" usually means the best case. Knowing how many runners, what was measured and whether it is an average tells you what a typical runner might get.',
  },
  {
    ask: 'For your project you change your shoes, your warm-up and your arm swing together and then see a better jump. What is the main problem?',
    replies: ['Three changes are too few', 'You cannot tell which change caused the result', 'Jumps cannot be filmed', 'Retesting is never allowed'],
    right: 1,
    why: 'Change one thing at a time and keep the rest on the method card. Otherwise the result has too many possible causes to say which one mattered.',
  },
];
