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
];
