// PHYS 101 — Physics I: Motion & Forces. Professor Caleb Osterhaus, the Tide Room
// (the Hall of Mathematics & Physics). Describing motion, Newton's three laws,
// work and energy, then momentum, collisions and circular motion — the first term
// of introductory mechanics as it is taught today, algebra and a little trig, no
// calculus. SI units throughout, g = 9.8 m/s². Its stations: 0 the demonstration
// table (things dropped; the bowling-ball pendulum), 1 the dynamics track (Ingrid:
// a cart pulled by a known force; carts that collide). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phys101-1',
    title: 'Describing motion: velocity and acceleration',
    minutes: 13,
    goals: [
      'Tell displacement from distance and velocity from speed',
      'Find an acceleration from a change in velocity over a time',
      'Use the constant-acceleration equations for a car or a falling stone',
    ],
    steps: [
      {
        say: "Welcome to the Tide Room. I'm Professor Osterhaus. I sailed for ten years, so I think about motion the way a sailor does: where, how fast, how soon.",
        board: {
          title: 'PHYS 101 · Lesson 1: Describing motion',
          lines: [
            'Position, displacement and velocity',
            'Acceleration: how velocity changes',
            'Three equations for steady acceleration',
            'Free fall: g = 9.8 m/s²',
          ],
        },
      },
      { say: "Before any force or any law, you need words for motion that don't blur. Most arguments in physics start with two people using one word for two things." },
      {
        say: 'Say you walk 3 meters east and then 3 meters back. Your distance is 6 m. Your displacement, the straight line from start to finish, is zero.',
        board: {
          title: 'Position and velocity',
          lines: [
            'displacement Δx = x_final − x_start (has a direction)',
            'distance = the length of the whole path (no direction)',
            'average velocity = Δx ÷ Δt, in meters per second',
            'speed = distance ÷ time; velocity also has a direction',
          ],
        },
      },
      { say: 'On that round trip your average velocity is zero, though you moved the whole time. Velocity cares where you ended up, not how far you walked.' },
      {
        check: {
          ask: 'A runner does one lap of a 400 m track in 80 s and ends where she started. What is her average velocity for the lap?',
          replies: ['5 m/s', '0 m/s', '400 m/s'],
          right: 1,
          why: 'Her displacement is zero because she ended where she began, so average velocity is 0 ÷ 80 = 0. Her average speed was 400 ÷ 80 = 5 m/s.',
        },
      },
      { say: 'In this class we line motion up on one axis. Positive means one way, negative the other. A minus sign on a velocity just means "the other way".' },
      {
        say: 'Acceleration is how fast velocity changes. A car going from rest to 27 meters per second, about 60 miles an hour, in 9 seconds is accelerating.',
        board: {
          title: 'Acceleration',
          lines: [
            'a = Δv ÷ Δt = (v_final − v_start) ÷ time',
            'units: (m/s) per second = m/s²',
            'Car: 0 → 27 m/s in 9 s: a = 27 ÷ 9 = 3 m/s²',
            'Braking is acceleration too: it points against the motion',
          ],
        },
      },
      { say: 'Three meters per second squared means the car gets 3 m/s faster every second. After 1 s, 3 m/s. After 2 s, 6. After 9 s, 27. Nothing mysterious.' },
      { say: 'Acceleration does not only mean speeding up. Slowing down and turning count too. Only steady motion in a straight line has none.' },
      {
        check: {
          ask: 'A cyclist going 12 m/s brakes to a stop in 4 s. What is her acceleration?',
          replies: ['+3 m/s²', '−3 m/s²', '−48 m/s²', '+48 m/s²'],
          right: 1,
          why: 'a = (0 − 12) ÷ 4 = −3 m/s². The minus sign says the acceleration points against her motion. Multiplying, 12 × 4, would not give the right units.',
        },
      },
      {
        say: 'When the acceleration is steady, three equations tie everything together. Memorize what each one is for, not just the letters.',
        board: {
          title: 'Constant acceleration (start velocity v₀)',
          lines: [
            'v = v₀ + a t          (no distance needed)',
            'Δx = v₀ t + ½ a t²    (no final velocity needed)',
            'v² = v₀² + 2 a Δx     (no time needed)',
            'Pick the one that skips what you do not know',
          ],
        },
      },
      { say: 'A worked case. A car going 20 m/s brakes at 5 m/s². How far does it go before it stops? You do not know the time, so use the third equation.' },
      { say: 'The final velocity is 0. So 0 = 400 − 10 Δx. That gives Δx = 40 meters, about 130 feet.' },
      {
        say: 'Now falling. Drop anything and, if air barely pushes on it, it speeds up by 9.8 m/s every second, whatever its mass. Galileo argued this around 1600.',
        board: {
          title: 'Free fall (air ignored)',
          lines: [
            'a = g = 9.8 m/s² downward',
            'dropped from rest: v = g t · fall distance = ½ g t²',
            'After 2.0 s: v = 19.6 m/s, fallen ½(9.8)(4) = 19.6 m',
            'Sailor tip: round g to 10 to check your answer fast',
          ],
        },
      },
      {
        lab: {
          title: 'Dropping things together',
          at: 0,
          intro: 'Come over to the demonstration table. Ingrid has a tall stand, a ball, a heavy book and a sheet of paper. We are going to drop things.',
          steps: [
            {
              do: 'Drop a book and a flat sheet of paper',
              see: 'The book drops fast. The paper flutters down slowly and lands well after it. This is what people expect, and it is not what gravity alone does.',
            },
            {
              do: 'Lay the paper flat on top of the book and drop both',
              see: 'They land together, the paper riding down on the book. The book pushes the air out of the way, and the paper falls with it.',
            },
            {
              do: 'Crumple the paper and drop it with the ball',
              see: 'Now the crumpled paper and the heavy ball land at nearly the same instant, from the very same height.',
            },
            {
              do: 'Estimate the fall time',
              ask: 'The ball is dropped from 2.0 m. Using Δx = ½ g t², about how long does it fall?',
              replies: ['0.64 s', '0.20 s', '2.0 s'],
              right: 0,
              why: 't = √(2Δx ÷ g) = √(4.0 ÷ 9.8) = √0.41 = 0.64 s. If you got 0.41 s, you forgot the square root. 2.0 s would mean a fall of about 20 m.',
            },
            {
              do: 'Drop the ball and a ball ten times heavier',
              ask: 'Both are dropped from the same height. Which hits the floor first?',
              replies: ['The heavier one', 'The lighter one', 'They land together, within a hair'],
              right: 2,
              why: 'Mass does not matter. The heavy one has more weight pulling it down, but also more mass to move, and the two cancel. Air resistance is the only reason a feather falls slowly.',
            },
          ],
          record: 'In your own words: why did the paper fall slowly alone but quickly crumpled or riding on the book?',
          after: 'Apollo 15 astronaut David Scott did this on the Moon in 1971, with a hammer and a feather. They landed together.',
        },
      },
      {
        solve: {
          title: 'The depth of a well',
          prompt: 'You drop a stone from rest into a dry well and hear it hit bottom 2.0 s later. Ignoring air, how many meters deep is the well? Use g = 9.8 m/s² and ignore the time the sound takes.',
          answer: 19.6,
          tolerance: 0.5,
          unit: 'm',
          hints: [
            'It starts from rest, so the distance is Δx = ½ g t².',
            'Put in t = 2.0 s: t² is 4.0. Then ½ × 9.8 × 4.0.',
          ],
          solution: 'Dropped from rest, Δx = ½ g t² = ½ × 9.8 m/s² × (2.0 s)² = 4.9 × 4.0 = 19.6 m. The well is about 20 meters deep.',
          after: 'That is about a six-story building. Halfway through the time, at 1.0 s, the stone has fallen only 4.9 m: distance grows with the square of the time.',
        },
      },
      {
        solve: {
          title: 'Stopping distance',
          prompt: 'A car is traveling at 30 m/s (about 67 mph). The driver brakes with a steady 6.0 m/s² of deceleration. How many meters does it travel before it stops?',
          answer: 75,
          tolerance: 0.5,
          unit: 'm',
          hints: [
            'You know v₀, the final v (zero) and a, but not the time. Which of the three equations skips time?',
            'v² = v₀² + 2aΔx, with a = −6.0. So 0 = 900 − 12 Δx.',
          ],
          solution: 'Use v² = v₀² + 2aΔx with v = 0: 0 = 30² + 2(−6.0)Δx = 900 − 12Δx. So Δx = 900 ÷ 12 = 75 m.',
          after: 'Notice what a faster start does. Doubling the speed to 60 m/s would give 300 m, four times as far.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between velocity and acceleration? Use a car as your example.',
          look: ['velocity', 'acceleration', 'change', 'speed'],
          model: 'Velocity is how fast and which way something is moving; acceleration is how quickly that velocity changes. A car on cruise control has a large velocity and zero acceleration. A car just starting from a stop has little velocity but a large acceleration.',
        },
      },
      { pause: PAUSE },
      { say: 'Hold on to the equations, but hold harder to the meanings. Next time we ask the real question: what makes the velocity change at all?' },
    ],
    recap: [
      'Displacement and velocity have a direction; distance and speed do not. A lap ends with zero displacement.',
      'Acceleration is a change in velocity per second, a = Δv ÷ Δt, in m/s². Braking and turning count.',
      'For steady acceleration, pick the equation that skips what you do not know: v = v₀ + at, Δx = v₀t + ½at², v² = v₀² + 2aΔx.',
      'Falling objects, air ignored, all gain 9.8 m/s of speed each second, whatever their mass.',
    ],
    words: [
      { term: 'displacement', means: 'the straight-line change in position, with a direction' },
      { term: 'velocity', means: 'the rate of change of position: how fast and which way' },
      { term: 'acceleration', means: 'the rate of change of velocity, in m/s²' },
      { term: 'free fall', means: 'motion under gravity alone, with air resistance ignored' },
      { term: 'g', means: 'the acceleration of free fall near Earth’s surface, 9.8 m/s²' },
    ],
    homework: {
      deed: 'Measure g by dropping a ball, then compare to 9.8 m/s²',
      how: 'Hold a ball at a height you can measure, say 2.0 m (a tape measure and a doorway help). Film the drop on a phone in slow motion and count frames, or have a friend time it with a stopwatch, ten drops averaged. Then compute g = 2Δx ÷ t². Write down your value and how far off it was from 9.8 m/s², and one reason it might be off.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phys101-2',
    title: 'Forces and Newton\'s three laws',
    minutes: 13,
    goals: [
      'Draw the forces on an object and find the net force',
      "Use F = ma to find an acceleration, with weight, friction and a normal force",
      "Name the action-reaction pair in a situation and say why they don't cancel",
    ],
    steps: [
      {
        say: "Last time we described motion. Today, the cause of it. Isaac Newton published the answer in 1687, and you will use it for the rest of your life.",
        board: {
          title: 'PHYS 101 · Lesson 2: Forces',
          lines: [
            'A force is a push or a pull, in newtons (N)',
            '1st law: no net force, no change in velocity',
            '2nd law: net force = mass × acceleration',
            '3rd law: forces come in pairs, on two objects',
          ],
        },
      },
      { say: 'A force is a push or a pull. It has a size and a direction. One newton is about the weight of a small apple, and the unit is named for him.' },
      {
        say: 'First law. An object keeps doing what it is doing, at rest or in a straight line at steady speed, unless a net force acts on it. We call that inertia.',
        board: {
          title: "Newton's first law",
          lines: [
            'Net force = 0 → velocity does not change',
            'At rest and steady motion are the same situation',
            'Inertia: the resistance to changes in motion',
            'More mass means more inertia',
          ],
        },
      },
      { say: 'Aristotle thought it takes a force to keep something moving. On rough ground it does, but only to cancel friction. On ice, a puck glides on.' },
      { say: 'Seat belts are the first law. The car stops. You, with no net force on you, keep going at the old velocity until something pushes back.' },
      { say: 'Mass is how much stuff, in kilograms. Weight is a force, in newtons. Your mass is the same on the Moon. Your weight there is about a sixth.' },
      {
        say: 'Second law. The net force is the sum of all the forces, with directions. Bigger net force, bigger acceleration. Bigger mass, smaller.',
        board: {
          title: "Newton's second law",
          lines: [
            'F_net = m a   (so a = F_net ÷ m)',
            '1 N = 1 kg · m/s²',
            'Car 1000 kg, net 3000 N → a = 3 m/s²',
            'Add the forces first, then divide by the mass',
          ],
        },
      },
      { say: 'That 3 m/s² should look familiar from last lesson. Same car, same acceleration; now you know a force of 3000 newtons is what was making it.' },
      {
        say: 'Meet the usual forces. Weight points down and equals mg. A surface pushes back at a right angle to itself: the normal force. Friction opposes sliding.',
        board: {
          title: 'The usual suspects',
          lines: [
            'weight W = m g, down (10 kg → 98 N)',
            'normal force N: perpendicular to the surface',
            'kinetic friction f = μ N, opposing the slide',
            'μ is a coefficient with no units, found by experiment',
          ],
        },
      },
      {
        check: {
          ask: 'A 5.0 kg book rests on a table. The table pushes up on it with what force? (g = 9.8 m/s²)',
          replies: ['5.0 N', '49 N', '0 N'],
          right: 1,
          why: 'The book is not accelerating, so the net force is zero. The normal force must equal its weight, 5.0 × 9.8 = 49 N. Mass in kilograms is not weight in newtons.',
        },
      },
      {
        say: 'Always draw the forces first: a dot for the object, an arrow for each force. That is a free-body diagram. Pick a positive direction, then add.',
        board: {
          title: 'A crate on a floor',
          lines: [
            'Crate 20 kg, you push 100 N, μ = 0.30',
            'N = mg = 20(9.8) = 196 N',
            'friction f = 0.30 × 196 = 58.8 N',
            'F_net = 100 − 58.8 = 41.2 N · a = 41.2 ÷ 20 = 2.06 m/s²',
          ],
        },
      },
      {
        say: "Third law, said exactly. When A pushes on B, B pushes back on A, equal in size and opposite in direction. The two forces act on different objects.",
        board: {
          title: "Newton's third law",
          lines: [
            'A on B equals B on A, in size; opposite in direction',
            'The pair acts on two different objects',
            'So the pair never cancels: each is in a different F_net',
            'Hammer on nail = nail on hammer, in newtons',
          ],
        },
      },
      {
        lab: {
          title: 'Force, mass and acceleration',
          at: 1,
          intro: "Come over to the dynamics track. Ingrid's carts roll on low-friction wheels, so friction is tiny. She can pull a cart with a known force.",
          steps: [
            {
              do: 'Pull the 1.0 kg cart with a steady 2.0 N',
              see: 'The cart speeds up steadily. The timer gates read about 2.0 m/s of speed gained every second: an acceleration of 2.0 m/s², which is 2.0 N ÷ 1.0 kg.',
            },
            {
              do: 'Pull with 4.0 N, still 1.0 kg',
              see: 'Twice the force, twice the acceleration: 4.0 m/s². Plot force against acceleration and you get a straight line through the origin.',
            },
            {
              do: 'Pull with 2.0 N after clipping on another 1.0 kg',
              ask: 'The cart now has 2.0 kg of mass and the same 2.0 N pull. What is its acceleration?',
              replies: ['2.0 m/s²', '1.0 m/s²', '4.0 m/s²'],
              right: 1,
              why: 'a = F ÷ m = 2.0 N ÷ 2.0 kg = 1.0 m/s². Same force on twice the mass gives half the acceleration.',
            },
            {
              do: 'Release two carts pushed apart by a spring',
              see: 'Both carts fly apart. The 2.0 kg cart moves away at half the speed of the 1.0 kg one. The spring pushed each cart with the same force.',
            },
            {
              do: 'Ask about the spring',
              ask: 'The spring pushes the light cart. Which statement is true about the force on the heavy cart?',
              replies: ['None; only the light cart is pushed', 'Equal in size, opposite in direction', 'Twice as big, since it is heavier'],
              right: 1,
              why: 'That is the third law. Each cart feels one force from the spring. They are equal and opposite, and the heavy cart accelerates less only because it has more mass.',
            },
          ],
          record: 'In your own words: both carts were pushed with equal force, so why did the lighter one end up faster?',
          after: 'Ingrid says it: a measurement that can fail is worth trusting. If the line had curved, Newton would have been wrong.',
        },
      },
      {
        check: {
          ask: 'A horse pulls a cart, and the cart pulls back on the horse equally hard. Why does the cart accelerate anyway?',
          replies: [
            'The horse pulls a little harder, just at the start',
            'Those two forces act on different objects, so they cannot cancel',
            'The ground cancels the cart’s pull on the horse',
          ],
          right: 1,
          why: 'The cart accelerates because the net force ON THE CART points forward. The cart’s pull on the horse acts on the horse. The horse moves because the ground pushes him forward.',
        },
      },
      {
        solve: {
          title: 'Pushing a crate',
          prompt: 'A 20 kg crate sits on a floor with kinetic friction μ = 0.30. You push it horizontally with 100 N. What is its acceleration? Use g = 9.8 m/s².',
          answer: 2.06,
          tolerance: 0.1,
          unit: 'm/s²',
          hints: [
            'First find the friction: μ times the normal force, and the normal force is mg here.',
            'Friction is 0.30 × 196 = 58.8 N. The net force is the push minus the friction.',
          ],
          solution: 'N = mg = 20 × 9.8 = 196 N. f = μN = 0.30 × 196 = 58.8 N. F_net = 100 − 58.8 = 41.2 N. a = F_net ÷ m = 41.2 ÷ 20 = 2.06 m/s².',
          after: 'If you had left out friction you would have said 5 m/s², more than double. Friction is rarely small.',
        },
      },
      {
        solve: {
          title: 'The elevator scale',
          prompt: 'A 70 kg person stands on a scale in an elevator that is accelerating upward at 2.0 m/s². What force does the scale read, in newtons? Use g = 9.8 m/s².',
          answer: 826,
          tolerance: 2,
          unit: 'N',
          hints: [
            'Two forces act: the scale pushes up (N), and weight mg pulls down. The net force is N − mg and it equals ma.',
            'N = m(g + a) = 70 × (9.8 + 2.0).',
          ],
          solution: 'Taking up as positive: N − mg = ma. So N = m(g + a) = 70 × (9.8 + 2.0) = 70 × 11.8 = 826 N. His weight is 686 N, so the scale reads about 140 N more.',
          after: 'That heavy feeling when an elevator starts up is real: the scale pushes harder. When it starts down, you feel lighter.',
        },
      },
      {
        explain: {
          ask: "In your own words: what does it mean that Newton's third-law forces act on different objects? Give an example.",
          look: ['different', 'objects', 'equal', 'opposite'],
          model: 'The two forces of a pair are felt by two bodies, never one, so you cannot add them together to get zero. When I push on a wall, the wall pushes back on me with the same force, but the wall is pushed by me and I am pushed by the wall.',
        },
      },
      { pause: PAUSE },
      { say: "Remember the order: draw the forces, add them as signed numbers, then divide by the mass. Next, what a force does over a distance." },
    ],
    recap: [
      'A net force of zero means no change in velocity, at rest or in steady motion (the first law).',
      'F_net = ma. Add the forces as signed numbers first, then divide by the mass, in kilograms.',
      'Weight is mg in newtons. The normal force is perpendicular to the surface. Kinetic friction is μN.',
      'Third-law forces are equal and opposite but act on different objects, so they do not cancel.',
    ],
    words: [
      { term: 'force', means: 'a push or a pull, with a size and a direction, in newtons' },
      { term: 'inertia', means: 'the tendency of an object to keep its motion unless a net force acts' },
      { term: 'net force', means: 'the sum of all the forces on an object, with directions' },
      { term: 'normal force', means: 'the push of a surface on an object, perpendicular to the surface' },
      { term: 'friction', means: 'a force along a surface that resists sliding' },
      { term: 'free-body diagram', means: 'a sketch of one object with an arrow for every force on it' },
    ],
    homework: {
      deed: 'Stand on a bathroom scale and squat fast; explain what it reads',
      how: 'Stand still on a bathroom scale and note the reading (this is your weight). Now crouch quickly and watch the needle or display: it drops, then jumps above your weight as you stop yourself. Do it five times. Write down the lowest and highest numbers, and use a free-body diagram and F = ma to explain why each one happened.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phys101-3',
    title: 'Work, energy and power',
    minutes: 13,
    goals: [
      'Compute the work done by a force over a distance',
      'Use kinetic and potential energy to find a speed without forces',
      'Find power as work per time and read watts on real devices',
    ],
    steps: [
      {
        say: "Forces are hard to track when they keep changing. Energy is the bookkeeping that skips that, and it solves problems that look impossible.",
        board: {
          title: 'PHYS 101 · Lesson 3: Work and energy',
          lines: [
            'Work: a force acting over a distance',
            'Kinetic energy: energy of motion',
            'Potential energy: energy of position',
            'Power: how fast energy is used',
          ],
        },
      },
      {
        say: 'In physics, work has a narrow meaning. A force does work when the thing it pushes moves in the direction of the push. Work is force times distance.',
        board: {
          title: 'Work',
          lines: [
            'W = F d cos θ  (θ = angle between force and motion)',
            'Unit: the joule, 1 J = 1 N · m',
            'Lift 10 kg up 2 m: F = 98 N, W = 98 × 2 = 196 J',
            'Push at a right angle to the motion: cos 90° = 0, no work',
          ],
        },
      },
      { say: 'Hold a heavy box still for a minute. Your arms tire, but you did zero work on it: it did not move. A waiter carrying a tray level does none either.' },
      { say: 'Why the waiter? His force on the tray is upward, and the motion is sideways. The angle is 90 degrees, and cos 90° is zero.' },
      {
        check: {
          ask: 'You pull a sled 10 m with a rope, with 50 N at 60° above the ground. How much work do you do on it? (cos 60° = 0.5)',
          replies: ['500 J', '250 J', '433 J'],
          right: 1,
          why: 'W = F d cos θ = 50 × 10 × 0.5 = 250 J. Only the part of the pull along the ground counts. 500 J would be a pull straight along the ground.',
        },
      },
      { say: 'The joule is a small unit. Lifting an apple from the floor to a table takes roughly one joule. A food Calorie is about 4,184 of them.' },
      {
        say: 'Now the payoff. Work changes an object\'s energy. The energy of motion is kinetic energy: half the mass times the speed squared.',
        board: {
          title: 'Kinetic energy and the work-energy rule',
          lines: [
            'KE = ½ m v²   (joules)',
            'Net work on an object = change in its KE',
            'Car 1000 kg at 20 m/s: KE = ½(1000)(400) = 200,000 J',
            'At 40 m/s: 800,000 J — double the speed, 4× the energy',
          ],
        },
      },
      { say: 'That square is why speed is so dangerous. Twice the speed is four times the energy to shed, and four times the stopping distance.' },
      {
        check: {
          ask: 'Two identical cars, one at 15 m/s and one at 30 m/s, brake with the same force. How do their stopping distances compare?',
          replies: ['The faster one needs twice the distance', 'They stop in the same distance', 'The faster one needs four times the distance'],
          right: 2,
          why: 'The work of the brakes equals the lost kinetic energy, F d = ½mv². Double v and the energy is four times bigger, so the distance is too.',
        },
      },
      {
        say: 'The other kind is potential energy, stored by position. Lift something and you store mgh in it. Let it fall and it turns back into motion.',
        board: {
          title: 'Energy changes form',
          lines: [
            'gravitational PE = m g h  (h = height above a reference)',
            'No friction: KE + PE stays constant',
            'Drop from height h: ½ m v² = m g h',
            'So v = √(2 g h), and the mass cancels',
          ],
        },
      },
      { say: 'Conservation of energy: the total never changes, only moves between forms or becomes heat. With no friction, KE plus PE holds steady.' },
      {
        lab: {
          title: 'The bowling-ball pendulum',
          at: 0,
          intro: 'Come over to the demonstration table. Ingrid has hung a heavy bowling ball from the high beam on a long cable. This one needs nerve.',
          steps: [
            {
              do: 'Hold the ball at the tip of your nose and let go',
              see: 'You release it without pushing. It swings out, reaches the lowest point at full speed, rises on the far side, then returns and stops just short of your nose.',
            },
            {
              do: 'Notice the highest points of the swing',
              ask: 'Where is the ball moving fastest during the swing?',
              replies: ['At the very top of each swing', 'Halfway down', 'At the bottom of the swing'],
              right: 2,
              why: 'At the bottom all the energy that was stored in height has turned into motion. At the top it stops for an instant and all its energy is potential.',
            },
            {
              do: 'Check the height of the return',
              see: 'The ball comes back to a height just under where you let it go, never over it. The air and the cable steal a bit of energy as heat each swing.',
            },
            {
              do: 'Release from 0.20 m above the lowest point',
              ask: 'Find the speed at the bottom from ½ m v² = m g h. About how fast?',
              replies: ['4.0 m/s', '2.0 m/s', '0.40 m/s'],
              right: 1,
              why: 'v = √(2 g h) = √(2 × 9.8 × 0.20) = √3.92 = about 2.0 m/s. The mass cancels, so a lighter ball gives the same speed.',
            },
            {
              do: 'Take a bigger ball and release it from the same place',
              see: 'Ingrid swaps in a ball twice as heavy. It reaches the bottom at the same speed, because mass cancels out of v = √(2gh). Its energy is twice as big, though.',
            },
          ],
          record: 'In your own words: why is it safe to release the ball at your nose, and why would a push be dangerous?',
          after: 'If you gave it a push, it would have more energy than it began with and could rise past your face. Physics protects you only if you do not cheat.',
        },
      },
      { say: 'Last piece: power. Two people carry the same box up the stairs. One runs. The work is the same, but she is more powerful. Power is work per second.' },
      {
        say: 'The unit is the watt, one joule per second. A horsepower, an old unit James Watt invented to sell engines, is about 746 watts.',
        board: {
          title: 'Power',
          lines: [
            'P = W ÷ t  (also P = F v)',
            '1 watt = 1 joule per second',
            '1 horsepower ≈ 746 W',
            'Climb 3.0 m, 70 kg, in 5.0 s: P = (70)(9.8)(3.0) ÷ 5.0 = 412 W',
          ],
        },
      },
      {
        solve: {
          title: 'Speed at the bottom of a drop',
          prompt: 'A ball is dropped from 5.0 m above the ground. Ignoring air, how fast is it moving, in m/s, just before it hits? Use v = √(2gh) with g = 9.8 m/s².',
          answer: 9.9,
          tolerance: 0.2,
          unit: 'm/s',
          hints: [
            'Energy conservation: m g h turns entirely into ½ m v².',
            'v = √(2 × 9.8 × 5.0) = √98.',
          ],
          solution: 'm g h = ½ m v², so v = √(2gh) = √(2 × 9.8 × 5.0) = √98 = 9.9 m/s, about 22 miles per hour.',
          after: 'You could have found the same answer from last lesson’s equations. Energy gets there without needing the time.',
        },
      },
      {
        solve: {
          title: 'The power of climbing stairs',
          prompt: 'A 60 kg student climbs a flight of stairs 4.0 m high in 5.0 s. What power, in watts, does she use to lift herself? Use g = 9.8 m/s².',
          answer: 470,
          tolerance: 2,
          unit: 'W',
          hints: [
            'The work is the potential energy gained: m g h.',
            'W = 60 × 9.8 × 4.0 = 2352 J. Now divide by the time.',
          ],
          solution: 'W = m g h = 60 × 9.8 × 4.0 = 2352 J. P = W ÷ t = 2352 ÷ 5.0 = 470 W, about two-thirds of a horsepower.',
          after: 'A 100 W light bulb uses about a fifth of that. Your legs briefly do real work: short bursts like this are far easier to manage than a steady pace.',
        },
      },
      {
        note: {
          prompt: 'Write down, in your own words, how you would find the speed of a roller coaster at the bottom of a hill without knowing the track.',
          example: 'Energy: the height it fell turns into speed, so v = √(2gh), with friction ignored.',
        },
      },
      { pause: PAUSE },
      { say: 'Energy is a ledger. Whatever goes out of one column goes into another. Next time, a ledger of motion itself: momentum.' },
    ],
    recap: [
      'Work is W = F d cos θ, in joules. A force at a right angle to the motion does none.',
      'Kinetic energy is ½mv². Double the speed and the energy is four times as big.',
      'With no friction, KE + PE is constant, and a drop of height h gives v = √(2gh) whatever the mass.',
      'Power is work per second, P = W ÷ t, in watts. A horsepower is about 746 W.',
    ],
    words: [
      { term: 'work', means: 'force times the distance moved along the force, in joules' },
      { term: 'joule', means: 'the unit of energy and work: one newton-meter' },
      { term: 'kinetic energy', means: 'the energy of motion, ½mv²' },
      { term: 'potential energy', means: 'energy stored by position, such as mgh in a gravity field' },
      { term: 'conservation of energy', means: 'total energy is never created or destroyed, only changed in form' },
      { term: 'power', means: 'the rate of doing work, in watts (joules per second)' },
    ],
    homework: {
      deed: 'Find your own power on a flight of stairs',
      how: 'Find a staircase and measure its height: count the steps and multiply by the height of one step (a tape measure, or about 0.18 m each if you cannot check). Time yourself running up it with a phone stopwatch. Compute P = mgh ÷ t using your mass in kilograms (pounds ÷ 2.2). Write the answer in watts and in horsepower (÷ 746).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phys101-4',
    title: 'Momentum, collisions and circular motion',
    minutes: 14,
    goals: [
      'Use conservation of momentum to find velocities after a collision',
      'Tell elastic from inelastic collisions and explain why airbags work',
      'Find the acceleration and force that keep an object on a circle',
    ],
    steps: [
      {
        say: "Two last ideas finish mechanics. One handles crashes, the other things that go around. Both grow from the second law you already know.",
        board: {
          title: 'PHYS 101 · Lesson 4: Momentum and circles',
          lines: [
            'Momentum p = m v, and impulse',
            'Conserved in every collision',
            'Elastic and inelastic collisions',
            'Circular motion: a force toward the center',
          ],
        },
      },
      {
        say: 'Momentum is mass times velocity. A truck and a bicycle at one speed carry very different momentum. You know which you would not stop by hand.',
        board: {
          title: 'Momentum and impulse',
          lines: [
            'p = m v   (kg·m/s, with a direction)',
            'impulse J = F Δt = Δp (the change in momentum)',
            'Longer time of impact means a smaller force',
            'Driver 60 kg, 15 m/s: p = 900 kg·m/s',
          ],
        },
      },
      { say: 'Newton wrote his second law with momentum: force is the rate momentum changes. F = ma is the same thing when the mass stays fixed.' },
      { say: 'That is why airbags work. A 60 kg driver at 15 m/s has 900 kg·m/s to lose. The change is fixed. Stretch the time and the force shrinks.' },
      { say: 'Say a hard dashboard stops him in 0.05 s: 900 ÷ 0.05 = 18,000 N. A bag that spreads it over 0.15 s makes it 6,000 N.' },
      {
        check: {
          ask: 'A catcher pulls her mitt back as she catches a fast ball. Why does that hurt less?',
          replies: [
            'It lowers the ball’s momentum before it arrives',
            'It lengthens the time to stop the ball, so the force is smaller',
            'It makes the ball’s momentum change smaller',
          ],
          right: 1,
          why: 'The ball’s change in momentum is the same either way. A longer stopping time means a smaller average force, since F = Δp ÷ Δt. It is the airbag’s trick.',
        },
      },
      {
        say: 'Now the big rule. If nothing outside pushes on a group of objects, their total momentum stays the same. A collision can only pass momentum around.',
        board: {
          title: 'Conservation of momentum',
          lines: [
            'Total p before = total p after (no outside force)',
            'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′',
            '2000 kg at 3 m/s hits 1000 kg at rest and they couple:',
            '6000 = (3000) v′  →  v′ = 2.0 m/s',
          ],
        },
      },
      { say: 'It works because of the third law. In a hit each pushes the other equally for the same time, so what one loses the other gains.' },
      {
        say: 'Collisions come in two kinds. Momentum is always conserved. Kinetic energy is kept only when it is elastic, like billiard balls.',
        board: {
          title: 'Two kinds of collision',
          lines: [
            'Elastic: bounce apart, kinetic energy conserved',
            'Inelastic: some KE becomes heat, sound and damage',
            'Perfectly inelastic: they stick and move together',
            'Coupling example: KE 9000 J → 6000 J; 3000 J lost',
          ],
        },
      },
      {
        lab: {
          title: 'Carts that collide',
          at: 1,
          intro: 'Back to the dynamics track. Ingrid has two identical 1.0 kg carts, one with a spring bumper and one with a strip of hook-and-loop tape.',
          steps: [
            {
              do: 'Roll a bumper cart at 2.0 m/s into an identical one at rest',
              see: 'The moving cart stops dead and the other rolls off at 2.0 m/s. The momentum was handed over completely, and the energy too.',
            },
            {
              do: 'Repeat with the tape: they stick together',
              ask: 'The 1.0 kg cart at 2.0 m/s hits an identical one at rest and they stick. What is their speed?',
              replies: ['2.0 m/s', '1.0 m/s', '0.5 m/s'],
              right: 1,
              why: 'Momentum: 1.0 × 2.0 = 2.0, and the pair has 2.0 kg, so v′ = 2.0 ÷ 2.0 = 1.0 m/s. The mass doubled, so the speed halved.',
            },
            {
              do: 'Compare kinetic energy before and after',
              see: 'Before: ½(1.0)(2.0)² = 2.0 J. After: ½(2.0)(1.0)² = 1.0 J. Half the energy has gone into the tape and the noise, so this is inelastic.',
            },
            {
              do: 'Send the 1.0 kg cart at 2.0 m/s into a 2.0 kg cart, tape on',
              ask: 'Predict the speed of the stuck pair.',
              replies: ['1.0 m/s', '0.67 m/s', '0.5 m/s'],
              right: 1,
              why: 'Momentum is 1.0 × 2.0 = 2.0 kg·m/s and the total mass is 3.0 kg: 2.0 ÷ 3.0 = 0.67 m/s. The timer gates agree.',
            },
          ],
          record: 'In your own words: in the stuck collision, what was conserved and what was not?',
          after: 'Momentum is conserved in every collision, with no exception. Kinetic energy is not, and that is the clue for telling the two kinds apart.',
        },
      },
      {
        check: {
          ask: 'A 1.0 kg cart at 4.0 m/s hits a 3.0 kg cart at rest, and both stick. Is kinetic energy conserved?',
          replies: ['Yes, since momentum is conserved', 'No: 8 J before, 2 J after, so 6 J was lost', 'Yes, they move together'],
          right: 1,
          why: 'Before: ½(1.0)(16) = 8.0 J. After: v′ = 4.0 ÷ 4.0 = 1.0 m/s and ½(4.0)(1.0) = 2.0 J. Sticking is perfectly inelastic: momentum yes, energy no.',
        },
      },
      {
        say: 'Now going around. A car on a curve keeps changing direction, so its velocity changes even at steady speed. It accelerates, so something pushes it.',
        board: {
          title: 'Circular motion',
          lines: [
            'a_c = v² ÷ r, pointing toward the center',
            'F_c = m v² ÷ r  (the center-seeking net force)',
            'Car 15 m/s on a curve of radius 50 m: a_c = 225 ÷ 50 = 4.5 m/s²',
            'Friction, tension or gravity supplies F_c, never a new force',
          ],
        },
      },
      { say: 'Centripetal means center-seeking. It is not a new force but a job: whichever real force points to the center, like friction or a rope, is doing it.' },
      { say: 'If it vanishes, the object does not fly outward. It leaves along a straight line, the way the stone flies from a sling when you let go.' },
      {
        solve: {
          title: 'Coupling railcars',
          prompt: 'A 3000 kg railcar rolls at 2.0 m/s into a 2000 kg car at rest. They couple and move together. What is their speed afterward?',
          answer: 1.2,
          tolerance: 0.02,
          unit: 'm/s',
          hints: [
            'Total momentum before: 3000 × 2.0 plus 2000 × 0.',
            'After, one 5000 kg object carries all 6000 kg·m/s.',
          ],
          solution: 'p before = 3000 × 2.0 = 6000 kg·m/s. After the coupling the combined mass is 5000 kg, so v′ = 6000 ÷ 5000 = 1.2 m/s.',
          after: 'Check the energy as well: 6000 J before, 3600 J after. Two-fifths of it went into the bang of the coupling.',
        },
      },
      {
        solve: {
          title: 'Taking a curve',
          prompt: 'A 1000 kg car takes a flat curve of radius 50 m at 15 m/s. What force, in newtons, must friction supply between the tires and the road to keep it on the curve?',
          answer: 4500,
          tolerance: 20,
          unit: 'N',
          hints: [
            'Friction is the center-seeking force: F = m v² ÷ r.',
            'v² = 225. Then 1000 × 225 ÷ 50.',
          ],
          solution: 'F_c = m v² ÷ r = 1000 × (15)² ÷ 50 = 1000 × 225 ÷ 50 = 4500 N. Dry roads can give this; ice cannot, and the car goes straight on.',
          after: 'Double the speed to 30 m/s and the force needed is four times as much, 18,000 N. The force grows with the square of the speed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: explain why a car skids straight on when it goes into an icy curve too fast, instead of curving the way the driver turns.',
          look: ['friction', 'center', 'straight', 'force'],
          model: 'To follow the curve, the car needs a force toward the center, and on a flat road that is friction. On ice friction is too small to supply it, so with no sufficient force the car keeps its velocity and goes in a straight line, the first law.',
        },
      },
      { pause: PAUSE },
      { say: 'That is mechanics: kinematics, forces, energy, momentum, circles. Every later class you take in physics, engineering or even medicine starts here.' },
    ],
    recap: [
      'Momentum is p = mv. A force over time changes it: FΔt = Δp, so stopping longer means less force.',
      'In any collision, total momentum is conserved. Kinetic energy is conserved only if the collision is elastic.',
      'If two objects stick together, v′ = (m₁v₁ + m₂v₂) ÷ (m₁ + m₂).',
      'Motion on a circle needs a net force toward the center, F = mv²/r, supplied by friction, tension or gravity.',
    ],
    words: [
      { term: 'momentum', means: 'mass times velocity, p = mv, with a direction' },
      { term: 'impulse', means: 'force times the time it acts; equals the change in momentum' },
      { term: 'elastic collision', means: 'a collision in which kinetic energy is conserved' },
      { term: 'inelastic collision', means: 'a collision in which some kinetic energy becomes heat or damage' },
      { term: 'centripetal force', means: 'the net force toward the center that holds an object on a circle' },
    ],
    homework: {
      deed: 'Shoot one coin into another on a table and explain what happens',
      how: 'Place a coin flat on a smooth table. Slide an identical coin straight into it, at different speeds, and watch what happens (the first usually stops and the second moves off). Try a heavy coin hitting a light one, and the reverse. Write down three observations and explain each with conservation of momentum: which coin ends up faster, and why?',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phys101-5',
    title: 'Units, estimates and checking your work',
    minutes: 12,
    goals: [
      'Convert miles, feet and pounds into SI units without losing track',
      'Estimate an answer first and spot a result that cannot be right',
      'Report a measurement with its spread, using repeats and averages',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. Most wrong answers in physics go wrong before any physics happens: a bad unit, a lost square root, a silly size.',
        board: {
          title: 'PHYS 101 · Lesson 5: Checking your work',
          lines: [
            'Convert every number to SI units first',
            'Estimate before you calculate',
            'Check units, size and a second route',
            'Report a measurement with its spread',
          ],
        },
      },
      { say: 'Real life hands you miles per hour, feet and pounds. The equations want meters, seconds and kilograms. Converting is the first job.' },
      {
        say: 'Convert by multiplying by fractions that equal one. Write the units on every number and cancel them like fractions.',
        board: {
          title: 'Converting: multiply by 1',
          lines: [
            '60 mph × 1609 m/mile × 1 h/3600 s = 26.8 m/s',
            'Shortcut: mph ÷ 2.24 = m/s',
            '1 ft = 0.3048 m · 1 inch = 2.54 cm',
            '1 kg of mass weighs about 2.2 lb; 1 lb ≈ 4.45 N',
          ],
        },
      },
      { say: 'If the units left over are not the ones you want, the algebra is wrong. That is a free check, and it takes five seconds.' },
      { say: 'Here is a trap. In everyday U.S. talk a pound is a unit of weight, which is a force. A 150 lb person has a mass of 68 kg and a weight of 667 N.' },
      {
        check: {
          ask: 'A car is going 45 mph. About how fast is that in meters per second?',
          replies: ['20 m/s', '100 m/s', '10 m/s'],
          right: 0,
          why: '45 ÷ 2.24 = 20 m/s. Multiplying by 2.24 instead would give 100, far too fast for a car at that speed.',
        },
      },
      {
        say: 'Next, estimate before you calculate. Round every number to one digit and see what size the answer should be.',
        board: {
          title: 'Estimate first',
          lines: [
            'Round 9.8 to 10 and 4.9 to 5',
            'Sprinter: 100 m in 10 s is about 10 m/s',
            'Fall from 2 m: t ≈ √(2 × 2 ÷ 10) ≈ 0.6 s',
            'A wrong power of ten is the most common slip',
          ],
        },
      },
      { say: 'Dev, the graduate student, says it best: if your answer has a dropped ball hitting the floor at a hundred miles an hour, something is wrong.' },
      {
        check: {
          ask: 'A student finds the landing speed of a ball dropped from 2.0 m as 39 m/s. What is the likely slip?',
          replies: [
            'None; falling things move fast',
            'She forgot the square root: v = √(2gh) is about 6 m/s',
            'She should have used 4.9 for g',
          ],
          right: 1,
          why: 'v = √(2 × 9.8 × 2.0) = √39.2 = 6.3 m/s. The number 39 is what is under the root, so she stopped one step early.',
        },
      },
      {
        say: 'After you have an answer, run three checks. They catch nearly everything.',
        board: {
          title: 'Three checks',
          lines: [
            'Units: do they cancel to what was asked?',
            'Size: does it match your estimate?',
            'Route: does a second method agree?',
            'Sign: does a minus mean what you think?',
          ],
        },
      },
      { say: 'A second route for lesson 1: a car at 30 m/s braking at 6 m/s² goes 75 m. Check by time: it stops in 5 s at an average 15 m/s, and 15 × 5 is 75.' },
      { say: 'Significant figures: do not report more digits than you measured. If you timed 2.0 s, a fall of 19.6 m is really about 20 m. Round only at the end.' },
      {
        say: 'Measurement has scatter. Repeat it, average it, and say how far apart the readings were. Here are five timings of ten pendulum swings.',
        board: {
          title: 'Report a measurement',
          lines: [
            'Ten swings, five tries: 20.1, 19.8, 20.3, 20.0, 20.2 s',
            'Average: 100.4 ÷ 5 = 20.08 s',
            'Spread: (20.3 − 19.8) ÷ 2 = ±0.25 s',
            'One swing: 2.01 ± 0.03 s',
          ],
        },
      },
      { say: 'Why time ten swings? Your reaction time makes the same error on 20 seconds as on 2. Divide by ten and the error shrinks by ten.' },
      {
        lab: {
          title: 'Timing the long pendulum',
          at: 0,
          intro: 'Come over to the demonstration table. Ingrid has hung a brass bob on a cable 1.0 meter long and given you a stopwatch.',
          steps: [
            {
              do: 'Time one swing, three times over',
              see: 'You get 1.8 s, 2.2 s and 2.0 s. The 0.4 s of scatter is almost all you: your thumb is late on the button.',
            },
            {
              do: 'Time ten swings and divide',
              ask: 'Ten swings take 20.1 s. How long is one swing?',
              replies: ['2.01 s', '20.1 s', '0.201 s'],
              right: 0,
              why: 'Divide by the number of swings: 20.1 ÷ 10 = 2.01 s. Your thumb is still late by about 0.2 s, but now it is spread over ten swings.',
            },
            {
              do: 'Swing it wide, then narrow, ten swings each',
              see: 'Both take about 20 seconds, within the scatter of the stopwatch. Small or medium swings take the same time, which Galileo noticed.',
            },
            {
              do: 'Swap in a bob twice as heavy',
              ask: 'The cable is the same length. What happens to the time of one swing?',
              replies: ['Longer, since it is heavier', 'About the same', 'Shorter, since it pulls harder'],
              right: 1,
              why: 'Mass cancels, just as it did for falling objects. The heavy bob is pulled harder but also has more mass to move.',
            },
          ],
          record: 'In your own words: why is timing ten swings better than timing one?',
          after: 'Ingrid says a good experimenter always reports the scatter, because a number without a spread is half an answer.',
        },
      },
      {
        solve: {
          title: 'A sign in meters per second',
          prompt: 'A highway sign says 65 mph. Convert that to meters per second. Use 1 mile = 1609 m and 1 hour = 3600 s.',
          answer: 29.1,
          tolerance: 0.2,
          unit: 'm/s',
          hints: [
            'Multiply by 1609 m per mile, then divide by 3600 s per hour.',
            '65 × 1609 = 104,585 m per hour. Now divide by 3600.',
          ],
          solution: '65 mph × 1609 m/mile = 104,585 m/h. Divide by 3600 s/h: 29.05 m/s. The shortcut gives 65 ÷ 2.24 = 29.0.',
          after: 'That is a bit under 30 m/s, which is a handy number to remember for highway speed.',
        },
      },
      {
        solve: {
          title: 'The weight trap',
          prompt: 'A car\'s window sticker says it weighs 3000 lb. What is its mass in kilograms? Use 1 kg = 2.205 lb.',
          answer: 1361,
          tolerance: 6,
          unit: 'kg',
          hints: [
            'Pounds here are weight, and 1 kg weighs about 2.205 lb on Earth.',
            'Divide: 3000 ÷ 2.205.',
          ],
          solution: '3000 lb ÷ 2.205 lb per kg = 1360.5 kg. Its weight in newtons would be 1361 × 9.8 = 13,300 N.',
          after: 'Now you can feed this car into F = ma. Skip the conversion and the answer is off by more than a factor of two.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you check an answer without redoing the whole problem?',
          look: ['units', 'estimate', 'size', 'second'],
          model: 'I look at the units to see if they cancel to what I asked for, compare the size to a rough estimate with rounded numbers, and where I can I get the answer a second way, like by time instead of by distance.',
        },
      },
      { pause: PAUSE },
      { say: 'Good physicists are not people who never slip. They are people who catch the slip before anyone else does. Next time: harder motion.' },
    ],
    recap: [
      'Convert to SI first by multiplying by fractions equal to one, writing units on every number. mph ÷ 2.24 gives m/s.',
      'Estimate with rounded numbers before you calculate. A wrong power of ten shows up at once.',
      'Check units, size, a second route and signs. Round at the end, to the digits you measured.',
      'Report a measurement as an average with its spread: repeat, then use (largest − smallest) ÷ 2.',
    ],
    words: [
      { term: 'SI units', means: 'the standard units: meters, kilograms and seconds, and what is built from them' },
      { term: 'estimate', means: 'a rough answer from rounded numbers, made before the real calculation' },
      { term: 'significant figures', means: 'the digits of an answer that your measurements can support' },
      { term: 'spread', means: 'how far apart repeated readings fall, often half the range' },
      { term: 'random error', means: 'scatter in readings that goes up and down from run to run' },
    ],
    homework: {
      deed: 'Time a homemade pendulum and report its period with its spread',
      how: '1. Tie a washer or nut to a string and hang it from a doorframe or a shelf. 2. Measure the string from the pivot to the middle of the weight. 3. Time ten swings with a phone stopwatch, small swings only. 4. Do that five times. 5. Write the five times, their average and half the range, and divide by ten for one swing. 6. Write one sentence on what happened when you changed the string length.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phys101-6',
    title: 'Up-and-down tosses and trips in stages',
    minutes: 13,
    goals: [
      'Solve a toss straight up for its top height and time in the air',
      'Find the distance of a trip from the area under a velocity-time graph',
      'Split a trip into stages and total them correctly',
    ],
    steps: [
      {
        say: 'Unit 1 gave you three equations. Today they meet harder motion: things thrown up, and trips with a start, a cruise and a stop.',
        board: {
          title: 'PHYS 101 · Lesson 6: Tosses and trips',
          lines: [
            'A toss up: the acceleration never changes',
            'Rise and fall take equal time',
            'Velocity-time graphs: slope and area',
            'Trips in stages: add the stages',
          ],
        },
      },
      { say: 'Toss a stone straight up. It slows, stops for an instant at the top, then speeds up downward. Is the acceleration changing?' },
      { say: 'Think of what you feel. Your hand pushes only until the stone leaves it. After that, gravity is the only force, and it is steady.' },
      { say: 'No. The acceleration is 9.8 m/s² downward the whole time: going up, at the top and coming down. Only the velocity changes.' },
      {
        say: 'A common mistake is to say the acceleration is zero at the top. Then the stone would hang there. Velocity is zero for an instant, nothing more.',
        board: {
          title: 'Tossing straight up (up is positive)',
          lines: [
            'a = −9.8 m/s² the whole flight',
            'Rise time = v₀ ÷ g · whole flight = 2 v₀ ÷ g',
            'Top height h = v₀² ÷ (2 g)',
            'It comes back at the speed it left, moving down',
          ],
        },
      },
      {
        say: 'A worked toss: a ball leaves your hand going up at 12 meters per second. Find the top, and the time until you catch it.',
        board: {
          title: 'Worked toss: v₀ = 12 m/s',
          lines: [
            'Height: 12² ÷ (2 × 9.8) = 144 ÷ 19.6 = 7.3 m',
            'Rise: 12 ÷ 9.8 = 1.2 s',
            'Whole flight: 2 × 1.2 = 2.4 s',
            'Back at your hand at 12 m/s, moving down',
          ],
        },
      },
      {
        check: {
          ask: 'At the very top of a toss, what is the ball\'s acceleration?',
          replies: ['Zero, because it has stopped', '9.8 m/s² downward', '9.8 m/s² upward'],
          right: 1,
          why: 'Gravity pulls on the ball at every instant. Its velocity is zero at the top, but the acceleration is the same 9.8 m/s² down, which is why it turns around.',
        },
      },
      {
        check: {
          ask: 'You toss a ball up at 8.0 m/s and catch it at the same height. What is its velocity just before the catch?',
          replies: ['0 m/s', '8.0 m/s downward', '8.0 m/s upward', '16 m/s downward'],
          right: 1,
          why: 'With air ignored, it comes back at the speed it left, but now going down. The fall is the rise run backward.',
        },
      },
      {
        say: 'Now graphs. On a velocity-time graph, the slope is the acceleration and the area between the line and the time axis is the displacement.',
        board: {
          title: 'The velocity-time graph',
          lines: [
            'Slope = acceleration',
            'Area = displacement (distance moved)',
            'Rectangle: v × t · triangle: ½ × base × height',
            'Area below the axis counts as backward motion',
          ],
        },
      },
      { say: 'A car speeds up from rest to 20 m/s in 10 s, cruises for 30 s, and brakes to a stop in 5 s. The graph is a triangle, a rectangle and a triangle.' },
      { say: 'Why does area work? A thin strip of the graph is velocity times a small time, which is a small distance. Add all the strips and you have the trip.' },
      {
        say: 'Find the area of each shape and add them. This works for any trip a graph can draw.',
        board: {
          title: 'A three-stage trip',
          lines: [
            'Speed up: ½ × 10 × 20 = 100 m',
            'Cruise: 20 × 30 = 600 m',
            'Brake: ½ × 5 × 20 = 50 m',
            'Total 750 m in 45 s: average speed 16.7 m/s',
          ],
        },
      },
      { say: 'Average speed is the total distance over the total time. Never average the speeds of the stages: the stages last different lengths of time.' },
      {
        lab: {
          title: 'Reading a motion graph',
          at: 1,
          intro: 'Come over to the dynamics track. Ingrid has a cart on a gentle slope and a sensor that draws its velocity-time graph live.',
          steps: [
            {
              do: 'Release the cart from rest down the slope',
              see: 'The velocity graph climbs in a straight line from 0 to 1.2 m/s in 2.0 s. The straight line tells you the acceleration is steady.',
            },
            {
              do: 'Read the slope',
              ask: 'The line rises 1.2 m/s over 2.0 s. What is the acceleration?',
              replies: ['0.60 m/s²', '1.2 m/s²', '2.4 m/s²'],
              right: 0,
              why: 'Slope is rise over run: 1.2 ÷ 2.0 = 0.60 m/s². The 1.2 is a velocity, not an acceleration.',
            },
            {
              do: 'Read the area under that line',
              ask: 'How far does the cart travel in those 2.0 s?',
              replies: ['2.4 m', '1.2 m', '0.60 m'],
              right: 1,
              why: 'The area is a triangle: ½ × 2.0 s × 1.2 m/s = 1.2 m. The rectangle 2.4 would be the distance at a steady 1.2 m/s.',
            },
            {
              do: 'Push the cart up the slope and let it roll back',
              see: 'The line slopes down the whole time, crossing zero at the top where the cart stops for an instant. The slope never changes: the acceleration is the same up and down.',
            },
          ],
          record: 'In your own words: what was the velocity at the top, and what was the acceleration there?',
          after: 'Ingrid points out that the velocity line crossed the axis without any kink in it. The cart did not notice the top at all.',
        },
      },
      {
        solve: {
          title: 'A toss to the top',
          prompt: 'You toss a ball straight up at 9.8 m/s. How high above your hand does it rise? Use h = v₀² ÷ (2g) with g = 9.8 m/s².',
          answer: 4.9,
          tolerance: 0.1,
          unit: 'm',
          hints: [
            'At the top the velocity is zero, so v² = v₀² − 2gh gives h = v₀² ÷ 2g.',
            'h = 9.8² ÷ 19.6 = 96.04 ÷ 19.6.',
          ],
          solution: 'h = v₀² ÷ (2g) = 96.04 ÷ 19.6 = 4.9 m. Rise time is 9.8 ÷ 9.8 = 1.0 s, and the whole flight is 2.0 s.',
          after: 'That is a rise of about a story and a half, and an easy toss: 9.8 m/s is only about 22 mph.',
        },
      },
      {
        solve: {
          title: 'A train in three stages',
          prompt: 'A train speeds up from rest to 30 m/s in 60 s, cruises at 30 m/s for 120 s, then brakes to rest in 30 s. How many meters does it travel?',
          answer: 4950,
          tolerance: 5,
          unit: 'm',
          hints: [
            'Draw the velocity-time graph: a triangle, a rectangle and a triangle.',
            'Triangle 1: ½ × 60 × 30 = 900. Rectangle: 30 × 120. Triangle 2: ½ × 30 × 30.',
          ],
          solution: 'Speeding up: ½ × 60 × 30 = 900 m. Cruising: 30 × 120 = 3600 m. Braking: ½ × 30 × 30 = 450 m. Total 4950 m in 210 s.',
          after: 'The average speed over the trip is 4950 ÷ 210 = 23.6 m/s, well below the 30 m/s cruise.',
        },
      },
      {
        note: {
          prompt: 'Write down what the slope and the area of a velocity-time graph each tell you, and one example of each.',
          example: 'Slope is acceleration: a steep line is a hard brake. Area is distance: a tall, long rectangle is a long cruise.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson the forces get harder: slopes, strings and pulleys. The recipe will not change: draw, add, divide.' },
    ],
    recap: [
      'In a toss the acceleration is 9.8 m/s² downward the whole way, at the top included. Velocity is zero there only for an instant.',
      'A toss at v₀ rises to v₀² ÷ 2g, takes v₀ ÷ g to reach the top and 2v₀ ÷ g in all, and returns at v₀ moving down.',
      'On a velocity-time graph, slope is acceleration and area is displacement. Split a trip into shapes and add the areas.',
      'Average speed is total distance over total time, never the average of the stage speeds.',
    ],
    words: [
      { term: 'velocity-time graph', means: 'a graph of velocity against time; its slope is acceleration' },
      { term: 'area under the graph', means: 'the displacement during that time' },
      { term: 'top of a toss', means: 'the instant the velocity is zero while the acceleration is still g' },
      { term: 'average speed', means: 'total distance divided by total time' },
    ],
    homework: {
      deed: 'Log a car trip as a passenger and find its distance from a graph',
      how: '1. As a passenger only, never the driver, ride along on a trip of at least two minutes. 2. Every 10 seconds, read the speedometer aloud and have someone write it down (or film the dash and read it later). 3. Convert each speed from mph to m/s by dividing by 2.24. 4. Draw a velocity-time graph by hand or in a spreadsheet. 5. Find the area: count the trapezoids or use the strips. 6. Compare it to the trip distance on a map or the trip meter and note the difference.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phys101-7',
    title: 'Slopes, strings and linked objects',
    minutes: 13,
    goals: [
      'Split a weight into the parts along and into a slope',
      'Find the acceleration and tension of two masses joined by a string',
      'Choose signs and directions first so the algebra comes out right',
    ],
    steps: [
      {
        say: 'Last time the motion got harder. Today the forces do: crates on ramps and masses tied together. The recipe stays the same: draw, add, divide.',
        board: {
          title: 'PHYS 101 · Lesson 7: Slopes and strings',
          lines: [
            'On a slope, split the weight in two',
            'Friction on a slope is μ × the normal force',
            'Linked masses share one acceleration',
            'Pick a positive direction before you start',
          ],
        },
      },
      { say: 'On a slope, weight still points straight down. But the surface pushes at a right angle to itself. So tilt your axes: one along, one across.' },
      {
        say: 'Weight then splits into two parts. One part pulls down the slope. The other pushes into it and is canceled by the normal force.',
        board: {
          title: 'A block on a slope of angle θ',
          lines: [
            'Down the slope: m g sin θ',
            'Into the slope: m g cos θ, so N = m g cos θ',
            'Friction: f = μ N = μ m g cos θ',
            'Sliding down: a = g sin θ − μ g cos θ',
          ],
        },
      },
      { say: 'Test the formula at the ends. Flat, θ is zero, sin is zero, nothing slides. Straight down, θ is 90 degrees, cos is zero, and a is g: free fall.' },
      {
        check: {
          ask: 'A block slides on a frictionless 30° slope. What is its acceleration? (sin 30° = 0.50, cos 30° = 0.87)',
          replies: ['9.8 m/s²', '4.9 m/s²', '8.5 m/s²'],
          right: 1,
          why: 'a = g sin θ = 9.8 × 0.50 = 4.9 m/s². The 8.5 is g cos θ, which is the push into the slope, not along it.',
        },
      },
      {
        say: 'A worked case: a 10 kg crate on a 30° ramp with μ = 0.20. Find the normal force, the friction, and the net force down the slope.',
        board: {
          title: 'Worked: 10 kg, 30°, μ = 0.20',
          lines: [
            'N = 98 × 0.866 = 84.9 N',
            'Friction f = 0.20 × 84.9 = 17.0 N',
            'Down the slope: 98 × 0.50 = 49 N',
            'Net 32.0 N, so a = 32.0 ÷ 10 = 3.2 m/s²',
          ],
        },
      },
      { say: 'Mass cancels: a = g(sin θ − μ cos θ) = 9.8 × (0.50 − 0.17) = 3.2. A heavier crate slides just the same, if the same friction coefficient holds.' },
      { say: 'Whether it slides at all is another question. It stays put if tan θ is under the static friction coefficient. A tilting board tests it.' },
      {
        say: 'Now linked objects. A cart on a smooth table is tied to a hanging mass over a pulley. One string means one acceleration, and one tension all along it.',
        board: {
          title: 'Cart (M) pulled by a hanging mass (m)',
          lines: [
            'Hanging: m g − T = m a',
            'Cart: T = M a',
            'Add: m g = (M + m) a, so a = m g ÷ (M + m)',
            'M = 3.0, m = 1.0: a = 2.45 m/s², T = 7.35 N',
          ],
        },
      },
      { say: 'Tension is 7.35 N, not 9.8 N. It equals the hanging weight only if that mass is not accelerating. Here it speeds up, so the string pulls less.' },
      {
        check: {
          ask: 'In the cart and hanging-mass case, why is the tension less than the hanging mass\'s weight?',
          replies: [
            'The pulley takes some of the force away',
            'Gravity is smaller in strings',
            'The hanging mass is accelerating down, so the net force on it is weight minus tension',
          ],
          right: 2,
          why: 'm g − T = m a, and a is not zero, so T = m(g − a) is smaller than m g. The same thing happens in an elevator accelerating down.',
        },
      },
      {
        check: {
          ask: 'The cart in the 3.0 kg and 1.0 kg case is replaced by one of 6.0 kg. What happens to the acceleration?',
          replies: ['It falls to about 1.4 m/s²', 'It halves to 1.2 m/s²', 'It stays at 2.45 m/s²'],
          right: 0,
          why: 'a = m g ÷ (M + m) = 9.8 ÷ 7.0 = 1.4 m/s². The total mass in the denominator went from 4.0 to 7.0, not twice as much.',
        },
      },
      { say: 'Strings pull, they never push, and a light string passes the same pull along its whole length. That is why one tension works for both ends.' },
      { say: 'The way to avoid sign mistakes is to decide first. Call "positive" the direction the system moves, and give each object its own equation that way.' },
      {
        lab: {
          title: 'A cart pulled by a falling weight',
          at: 1,
          intro: 'Back to the dynamics track. Ingrid has a 0.50 kg cart on a nearly frictionless track, tied to a 0.050 kg hanger over a pulley.',
          steps: [
            {
              do: 'Let the hanger fall and read the timing gates',
              see: 'The cart gains about 0.9 m/s each second, so the acceleration is a little under 1 m/s². That is much less than g.',
            },
            {
              do: 'Predict the acceleration',
              ask: 'Use a = m g ÷ (M + m) with m = 0.050 kg and M = 0.50 kg. What do you get?',
              replies: ['9.8 m/s²', '0.89 m/s²', '0.098 m/s²'],
              right: 1,
              why: 'a = 0.050 × 9.8 ÷ 0.55 = 0.49 ÷ 0.55 = 0.89 m/s². The cart and the hanger both have to be moved, and only the hanger is pulled by gravity.',
            },
            {
              do: 'Read the string\'s tension with the force sensor',
              see: 'The sensor reads 0.45 N. The hanger weighs 0.49 N, so the string pulls a little less than the weight, just as in the worked example.',
            },
            {
              do: 'Load another 0.50 kg on the cart and run it again',
              see: 'The gates read about 0.47 m/s², half of before. The same pull is moving twice the cart mass.',
            },
          ],
          record: 'In your own words: why was the acceleration so much less than g, and what happened when you added mass to the cart?',
          after: 'Ingrid says this is the idea behind the Atwood machine, built in 1784 to slow a fall enough to time it by hand: a trick still worth knowing.',
        },
      },
      {
        solve: {
          title: 'The box on the ramp',
          prompt: 'A 5.0 kg box slides down a ramp tilted at 20°, with a friction coefficient of 0.10. What is its acceleration? Use sin 20° = 0.342, cos 20° = 0.940 and g = 9.8 m/s².',
          answer: 2.43,
          tolerance: 0.05,
          unit: 'm/s²',
          hints: [
            'a = g sin θ − μ g cos θ. The mass cancels, so ignore the 5.0 kg.',
            '9.8 × 0.342 = 3.35, and 0.10 × 9.8 × 0.940 = 0.92.',
          ],
          solution: 'a = g(sin θ − μ cos θ) = 9.8 × (0.342 − 0.10 × 0.940) = 9.8 × 0.248 = 2.43 m/s². The net force is 5.0 × 2.43 = 12.2 N.',
          after: 'A 20 degree ramp is not steep, but the box still gets 2.4 meters per second faster every second.',
        },
      },
      {
        solve: {
          title: 'Tension in the string',
          prompt: 'A 2.0 kg cart on a smooth table is pulled by a string over a pulley by a 0.50 kg hanging mass. What is the tension in the string? Use g = 9.8 m/s².',
          answer: 3.92,
          tolerance: 0.05,
          unit: 'N',
          hints: [
            'First find a = m g ÷ (M + m), with m = 0.50 and M = 2.0.',
            'a = 4.9 ÷ 2.5 = 1.96. The tension is the only horizontal force on the cart: T = M a.',
          ],
          solution: 'a = 0.50 × 9.8 ÷ 2.5 = 1.96 m/s². T = M a = 2.0 × 1.96 = 3.92 N. Check: 0.50 × (9.8 − 1.96) = 3.92 N, the same.',
          after: 'The hanging weight is 4.9 N, but the string pulls only 3.92 N. The gap is what is left over to speed the hanger itself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a steeper ramp give a bigger acceleration, and why does the mass not matter?',
          look: ['weight', 'along', 'slope', 'cancels'],
          model: 'A steeper ramp puts more of the weight along the slope, so there is a bigger pull down it. The mass cancels because the pull down the slope and the friction both grow with the mass, so the acceleration is the same for a heavy or a light block.',
        },
      },
      { pause: PAUSE },
      { say: 'Last in Unit 2: you now have three tools, forces, energy and momentum. Next time, how to pick the right one.' },
    ],
    recap: [
      'On a slope, weight splits into m g sin θ down the slope and m g cos θ into it. N = m g cos θ and friction is μ N.',
      'Sliding down with friction, a = g (sin θ − μ cos θ), and the mass cancels.',
      'Linked masses share one acceleration. For a cart and a hanging mass, a = m g ÷ (M + m), and the tension is below the hanging weight.',
      'Decide the positive direction first and write one equation for each object.',
    ],
    words: [
      { term: 'incline', means: 'a sloped surface; the angle θ is measured from the flat' },
      { term: 'tension', means: 'the pulling force along a string or rope' },
      { term: 'pulley', means: 'a wheel that turns a string around a corner without changing its tension' },
      { term: 'static friction', means: 'the friction that keeps a still object from starting to slide' },
    ],
    homework: {
      deed: 'Find a friction coefficient by tilting a board until a book slips',
      how: '1. Lay a board or large cutting board flat on a table and put a book on it. 2. Raise one end very slowly until the book just begins to slide. 3. Hold it there and measure the height h of the raised end and the length L of the board. 4. Compute tan θ = h ÷ √(L² − h²); that is your static friction coefficient. 5. Repeat five times, then repeat with a sheet of paper or a dish towel under the book. 6. Write the numbers and which surface was grippiest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phys101-8',
    title: 'Choosing the tool: forces, energy or momentum',
    minutes: 13,
    goals: [
      'Pick forces, energy or momentum from what a problem gives and asks',
      'Count the energy friction takes and use it in a stopping problem',
      'Solve a push-apart problem with momentum and check it with energy',
    ],
    steps: [
      {
        say: 'You now hold three tools for mechanics. The skill is picking the right one in the first ten seconds, and that is today.',
        board: {
          title: 'PHYS 101 · Lesson 8: Which tool?',
          lines: [
            'Forces and kinematics: step by step, time involved',
            'Energy: speed from a height or a distance, no time',
            'Momentum: a collision or a push-apart',
            'Friction takes energy out as heat',
          ],
        },
      },
      { say: 'Ask first: does the problem want a time or the middle of the motion? If not, energy or momentum will skip the middle for you.' },
      { say: 'Use forces for an acceleration or a time. Use energy when you know heights and speeds at two places. Use momentum for a short, violent event.' },
      {
        say: 'Energy with friction. A 2.0 kg block slides from rest down a rough ramp dropping 1.5 m. At the bottom it moves at 4.0 m/s. What did friction take?',
        board: {
          title: 'Energy lost to friction',
          lines: [
            'Start: m g h = 2.0 × 9.8 × 1.5 = 29.4 J',
            'End: ½ m v² = ½ × 2.0 × 4.0² = 16.0 J',
            'Missing: 29.4 − 16.0 = 13.4 J, now heat',
            'Work done by friction = energy lost',
          ],
        },
      },
      { say: 'With no friction it would have reached √29.4, which is 5.4 m/s. It got 4.0, so energy is missing, and the missing part is the friction\'s work.' },
      {
        say: 'Friction also gives a fast stopping rule. The brakes remove all of the kinetic energy, so friction force times distance equals ½ m v².',
        board: {
          title: 'Stopping with friction',
          lines: [
            '½ m v² = μ m g d',
            'd = v² ÷ (2 μ g): the mass cancels',
            '20 m/s on dry road (μ = 0.70):',
            'd = 400 ÷ 13.7 = 29 m',
          ],
        },
      },
      {
        check: {
          ask: 'A ball is thrown from a 20 m cliff at 10 m/s. You want only its speed as it lands, in any direction. Which tool is quickest?',
          replies: [
            'Energy: ½mv² at the bottom equals ½mv₀² plus mgh',
            'Momentum: p stays constant',
            'Forces: find the time first, then the speed',
          ],
          right: 0,
          why: 'Energy skips the path entirely: v = √(10² + 2 × 9.8 × 20) = 22 m/s, whatever direction the ball was thrown. Momentum is not constant here, because gravity pushes on the ball.',
        },
      },
      { say: 'Now momentum. A 60 kg skater stands on smooth ice with a 2.0 kg ball. Everything is at rest, so the total momentum is zero.' },
      {
        say: 'She throws the ball forward at 6.0 m/s. The total must still be zero, so she slides backward. Momentum before equals momentum after.',
        board: {
          title: 'Recoil',
          lines: [
            'Before: all at rest, so p = 0',
            'After: 2.0 × 6.0 + 60 × v = 0',
            'v = −12 ÷ 60 = −0.20 m/s',
            'The minus sign means backward',
          ],
        },
      },
      { say: 'Momentum is conserved only with no net outside force. Ice is nearly frictionless, so it works. On rough ground the ground pushes back, and it fails.' },
      { say: 'In a push-apart, kinetic energy goes from zero to something. It came from her muscles. Energy is not conserved here, but momentum is.' },
      { say: 'A rocket is the same law. The engine throws gas backward, so the rocket goes forward. It needs no air to push on.' },
      {
        check: {
          ask: 'The skater throws a 4.0 kg ball, twice as heavy, at the same 6.0 m/s. What is her recoil speed?',
          replies: ['0.10 m/s', '0.20 m/s', '0.40 m/s'],
          right: 2,
          why: 'Her momentum must cancel the ball\'s: 4.0 × 6.0 = 24, so v = 24 ÷ 60 = 0.40 m/s. A heavier ball means a faster recoil.',
        },
      },
      {
        lab: {
          title: 'Pushing carts apart',
          at: 1,
          intro: 'Back at the dynamics track. Ingrid has a 1.0 kg cart and a 2.0 kg cart at rest, pressed together against a spring.',
          steps: [
            {
              do: 'Release the spring and read both timing gates',
              see: 'The 2.0 kg cart leaves at 0.30 m/s. The lighter cart goes the other way, faster.',
            },
            {
              do: 'Use momentum to predict the light cart',
              ask: 'The 2.0 kg cart leaves at 0.30 m/s. How fast does the 1.0 kg cart go the other way?',
              replies: ['0.15 m/s', '0.30 m/s', '0.60 m/s'],
              right: 2,
              why: 'Momentum stays at zero: 1.0 × v = 2.0 × 0.30, so v = 0.60 m/s. The gates read 0.60.',
            },
            {
              do: 'Add up the kinetic energy afterward',
              see: '½(1.0)(0.60)² + ½(2.0)(0.30)² = 0.18 + 0.09 = 0.27 J. Before the release the carts were still, so they had no kinetic energy at all.',
            },
            {
              do: 'Add up the momentum afterward',
              ask: 'What is the total momentum of the two carts after the release?',
              replies: ['0.90 kg·m/s', 'Zero: equal and opposite', '0.30 kg·m/s'],
              right: 1,
              why: 'The light cart has 1.0 × 0.60 = 0.60 one way and the heavy cart has 2.0 × 0.30 = 0.60 the other way. They cancel to zero, as they started.',
            },
          ],
          record: 'In your own words: which was conserved here, energy or momentum, and where did the 0.27 J come from?',
          after: 'The spring held the energy, and momentum never cared. Pick the tool by what is conserved, and the problem solves itself.',
        },
      },
      {
        solve: {
          title: 'Energy lost on a ramp',
          prompt: 'A 4.0 kg box slides from rest down a ramp that drops 2.0 m of height, and it reaches the bottom at 5.0 m/s. How many joules did friction take? Use g = 9.8 m/s².',
          answer: 28.4,
          tolerance: 0.3,
          unit: 'J',
          hints: [
            'Energy at the top is m g h. Energy at the bottom is ½ m v².',
            'm g h = 78.4 J, and ½ m v² = ½ × 4.0 × 25.',
          ],
          solution: 'Top: 4.0 × 9.8 × 2.0 = 78.4 J. Bottom: ½ × 4.0 × 5.0² = 50.0 J. Friction took 78.4 − 50.0 = 28.4 J.',
          after: 'More than a third of the energy became heat. That is typical for a rough surface.',
        },
      },
      {
        solve: {
          title: 'The astronaut\'s toss',
          prompt: 'An 80 kg astronaut floats at rest in space and throws a 4.0 kg tool at 5.0 m/s. At what speed does the astronaut drift the other way?',
          answer: 0.25,
          tolerance: 0.01,
          unit: 'm/s',
          hints: [
            'No outside force, so the total momentum stays at zero.',
            '4.0 × 5.0 = 80 × v.',
          ],
          solution: 'Momentum stays zero: 4.0 × 5.0 = 80 × v, so v = 20 ÷ 80 = 0.25 m/s backward.',
          after: 'Slow, but it never stops. In space there is no friction to take it back, which is why astronauts use tethers.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide whether to use forces, energy or momentum on a new problem?',
          look: ['time', 'energy', 'momentum', 'collision'],
          model: 'If I need an acceleration or a time I use forces. If I know heights and speeds at two points and do not need the time, I use energy. If things collide or push apart, I use momentum, because it is conserved when no outside force acts.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes Unit 2. Next comes Unit 3: how people who are paid to do this use these tools on real cases, starting with a crash.' },
    ],
    recap: [
      'Use forces for accelerations and times, energy for speeds between two positions, and momentum for collisions and push-aparts.',
      'Friction turns energy into heat. Energy lost equals the work friction does, and ½ m v² = μ m g d gives a stopping distance.',
      'With no outside net force, total momentum is conserved: a thrown object makes the thrower recoil.',
      'A push-apart creates kinetic energy from stored energy while momentum stays put.',
    ],
    words: [
      { term: 'recoil', means: 'the backward motion of a thrower or a gun as it pushes something forward' },
      { term: 'work by friction', means: 'friction force times distance; the energy turned into heat' },
      { term: 'conserved', means: 'staying the same total amount from before to after' },
    ],
    homework: {
      deed: 'Write a one-page "which tool?" card from five real situations',
      how: '1. On one page, list five real moments from your week where something moves: a car braking, a kid on a swing, a ball hitting a wall, a pushed shopping cart, a diver. 2. For each, write which tool fits best, forces, energy or momentum, and one sentence on why. 3. For one of them, put in rough numbers and solve it, rounding like lesson 5. 4. Check the answer with an estimate. 5. Keep the page: it is the start of your own problem-solving notes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phys101-9',
    title: 'The skid marks: estimating a car\'s speed',
    minutes: 13,
    goals: [
      'Estimate a vehicle\'s speed from the length of its skid and the road\'s friction',
      'Report the estimate as a range and state the assumptions behind it',
      'Add reaction distance to braking distance for a full stopping distance',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Each lesson is one real case, the way people who are paid for physics handle it. Today: a crash.',
        board: {
          title: 'PHYS 101 · Lesson 9: Skid marks',
          lines: [
            'The case: a skid, a measuring wheel, a question',
            'The tool: energy, v = √(2 μ g d)',
            'The result: a range, with its assumptions',
            'Stopping = reaction distance + braking distance',
          ],
        },
      },
      { say: 'The case. A car skidded 30 meters in a straight line to a stop on a dry two-lane road. The posted limit is 35 miles an hour. How fast was it going?' },
      { say: 'An officer or a reconstruction consultant gets this question after real crashes. Their work goes into a crash report, and sometimes into court.' },
      {
        say: 'You have the tool already. The brakes removed all the car\'s kinetic energy over the skid. Friction force times distance equals ½ m v².',
        board: {
          title: 'The tool: energy',
          lines: [
            'μ m g d = ½ m v²',
            'v = √(2 μ g d): the mass cancels',
            'μ is called the drag factor in crash work',
            'It is measured on the road itself',
          ],
        },
      },
      {
        say: 'Mass cancels, so nobody needs to weigh the car. The unknown is μ. Take 0.70, a usual number for dry asphalt, and work it through.',
        board: {
          title: 'Worked: d = 30 m, μ = 0.70',
          lines: [
            'v = √(2 × 0.70 × 9.8 × 30) = √411.6',
            'v = 20.3 m/s',
            '20.3 × 2.24 = 45 mph',
            'The posted limit, 35 mph, is 15.6 m/s',
          ],
        },
      },
      { say: 'But nobody knows μ exactly. It depends on the tires, the pavement, its wear and its temperature. So a careful report does not give one number.' },
      {
        say: 'Run the same skid at a low and a high drag factor. The spread between them is part of the answer, and you must show it.',
        board: {
          title: 'Report a range',
          lines: [
            'μ = 0.60: 18.8 m/s, about 42 mph',
            'μ = 0.70: 20.3 m/s, about 45 mph',
            'μ = 0.80: 21.7 m/s, about 49 mph',
            'Best estimate 45 mph, range 42 to 49 mph',
          ],
        },
      },
      { say: 'Even at the low end the car was well over 35. The range is honest, and it still answers the question the case asked.' },
      { say: 'Ethics: you report what the marks support, not what the client hopes. A number sounding too exact can put a person in court on weak evidence.' },
      { say: 'Know the limits. The method needs locked wheels. Anti-lock brakes leave faint marks, so investigators add other evidence, like a data recorder.' },
      {
        check: {
          ask: 'A skid is 60 m instead of 30 m, on the same road. How does the speed at the start of the skid compare?',
          replies: ['Twice as fast', 'About 1.4 times as fast', 'The same'],
          right: 1,
          why: 'v = √(2 μ g d), so v grows with the square root of d. Doubling d multiplies v by √2, which is 1.41. This is why a long skid does not mean a very fast car.',
        },
      },
      {
        say: 'Stopping takes two parts. First the driver reacts while the car keeps its speed. Then the brakes work. A common planning figure is 1.5 s of reaction.',
        board: {
          title: 'Total stopping distance',
          lines: [
            'Reaction distance = v × t_react',
            'Braking distance = v² ÷ (2 μ g)',
            'At 20 m/s, 1.5 s: reaction 20 × 1.5 = 30 m',
            'Braking 400 ÷ 13.7 = 29 m, total about 59 m',
          ],
        },
      },
      {
        check: {
          ask: 'Which part of the stopping distance grows with the square of the speed?',
          replies: ['The reaction distance', 'The braking distance', 'Both of them'],
          right: 1,
          why: 'Reaction distance is v × t, which grows in step with v. Braking distance is v² ÷ (2μg), which grows with v². Double the speed, and braking takes four times the road.',
        },
      },
      { say: 'A finished report is short and plain: the evidence, the method, the range and what you assumed. That is what an adjuster or a lawyer needs.' },
      {
        say: 'Here is how the line in the report reads. Notice it states its assumption out loud, so that a reader can challenge it.',
        board: {
          title: 'The line in the report',
          lines: [
            '"From a 30 m skid and a drag factor of 0.60 to 0.80,',
            'the car was going 42 to 49 mph when it braked.',
            'This assumes locked wheels on level, dry pavement."',
            'Signed, with the date and who measured',
          ],
        },
      },
      {
        lab: {
          title: 'Measuring a drag factor',
          at: 0,
          intro: 'Come over to the demonstration table. Reconstruction teams measure μ with a drag sled. Ingrid has a 2.0 kg block, a spring scale and a few surfaces.',
          steps: [
            {
              do: 'Pull the block at a steady speed across the board',
              see: 'The scale holds steady at 7.8 N. At steady speed the pull equals the friction force.',
            },
            {
              do: 'Compute μ',
              ask: 'The block weighs 2.0 × 9.8 = 19.6 N and the scale reads 7.8 N. What is μ?',
              replies: ['0.40', '3.9', '0.80'],
              right: 0,
              why: 'μ = f ÷ N = 7.8 ÷ 19.6 = 0.40. It is a ratio of two forces, so it has no units.',
            },
            {
              do: 'Load another 2.0 kg on top and pull again',
              see: 'The scale reads 15.7 N, twice as much. Friction doubled with the weight, so μ stays at 0.40.',
            },
            {
              do: 'Put a rubber mat under the original block and pull',
              see: 'The scale reads 13.7 N, so μ is 13.7 ÷ 19.6 = 0.70. Rubber grips far better than the bare board.',
            },
            {
              do: 'Think about the skid',
              ask: 'The same car skids on the board surface (μ = 0.40) and on the rubber (μ = 0.70). Where does it skid farther?',
              replies: ['On the rubber', 'On the board', 'The same distance'],
              right: 1,
              why: 'The stopping distance is v² ÷ (2μg), so smaller μ means a longer skid. Low friction means a long way to stop.',
            },
          ],
          record: 'In your own words: why does mass not matter in the skid formula, and what does matter?',
          after: 'Ingrid says that is the whole idea of the drag sled: measure μ on the very road, so you are not guessing.',
        },
      },
      {
        solve: {
          title: 'A longer skid',
          prompt: 'A car leaves a 45 m skid to a stop on dry asphalt with μ = 0.70. How fast was it going when it began to skid? Use v = √(2μgd) and g = 9.8 m/s².',
          answer: 24.8,
          tolerance: 0.3,
          unit: 'm/s',
          hints: [
            'Put the numbers under the root: 2 × 0.70 × 9.8 × 45.',
            'That is 617.4. Now take the square root.',
          ],
          solution: 'v = √(2 × 0.70 × 9.8 × 45) = √617.4 = 24.8 m/s, about 56 mph.',
          after: 'Use your rule of thumb: 24.8 m/s is about 25, and 25 × 2.24 is 56 mph.',
        },
      },
      {
        solve: {
          title: 'Stopping from highway speed',
          prompt: 'An alert driver at 25 m/s (56 mph) sees a hazard. Reaction time is 1.5 s and μ = 0.70. What is the total stopping distance, from first seeing the hazard to stopping?',
          answer: 83,
          tolerance: 1,
          unit: 'm',
          hints: [
            'Reaction distance is 25 × 1.5. Braking is v² ÷ (2μg).',
            'Reaction: 37.5 m. Braking: 625 ÷ 13.72.',
          ],
          solution: 'Reaction: 25 × 1.5 = 37.5 m. Braking: 625 ÷ (2 × 0.70 × 9.8) = 625 ÷ 13.72 = 45.6 m. Total about 83 m, nearly the length of a football field.',
          after: 'On a wet road, with μ near 0.40, the braking part alone would be 80 m, and the total over 117 m.',
        },
      },
      {
        note: {
          prompt: 'Write the one sentence you would put in a report for a 40 m skid on dry pavement: a speed range plus the assumption.',
          example: 'From a 40 m skid and a drag factor of 0.60 to 0.80, the car was going 22 to 25 m/s, assuming locked wheels on level, dry pavement.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, another real case: a ramp at a café entrance, and what the building code says about it.' },
    ],
    recap: [
      'A skid to a stop gives the starting speed: v = √(2 μ g d). The mass cancels, and μ, the drag factor, is measured on the road.',
      'Because μ is uncertain, report a range and state your assumptions: locked wheels, level road, dry pavement.',
      'Total stopping distance is reaction distance (v × t) plus braking distance (v² ÷ 2μg). The braking part grows with the square of speed.',
      'Report what the evidence supports, not what a client hopes. False precision can mislead a court.',
    ],
    words: [
      { term: 'drag factor', means: 'the friction coefficient between tires and road, measured for a crash case' },
      { term: 'reaction time', means: 'the time between seeing a hazard and starting to brake' },
      { term: 'braking distance', means: 'the distance covered while the brakes are working' },
      { term: 'assumption', means: 'a condition you state because you could not measure it' },
      { term: 'reconstruction', means: 'working out how a crash happened from the evidence left behind' },
    ],
    homework: {
      deed: 'Measure your own reaction time with a ruler, then use it',
      how: '1. Ask a friend to hold a 30 cm ruler hanging down, with zero at the level of your open thumb and finger. 2. Without warning they let go; you catch it. 3. Read how far it fell, d, in meters. 4. Compute t = √(2d ÷ 9.8). 5. Do it ten times and average (a typical result is about 0.2 s). 6. Work out how far a car at 25 m/s travels in that time. 7. Note that a surprise on the road takes about 1.5 s to react to, not 0.2 s, because the driver must also decide.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phys101-10',
    title: 'The café ramp: slopes, loads and the code',
    minutes: 13,
    goals: [
      'Check a ramp\'s slope against a 1:12 accessibility limit',
      'Find the push a rolling load needs on that slope, by forces and by energy',
      'Write a short memo that says what was checked and what was not',
    ],
    steps: [
      {
        say: 'A café owner asks you: she wants a ramp for the front step. It would be 6.0 meters of run and rise 0.50 meters. Is that all right?',
        board: {
          title: 'PHYS 101 · Lesson 10: The café ramp',
          lines: [
            'The case: rise 0.50 m over a run of 6.0 m',
            'The rule: a slope no steeper than 1:12',
            'The physics: how hard is the push?',
            'The memo: what you checked, and what you did not',
          ],
        },
      },
      { say: 'This is a screening check, the kind a site visit starts with. You measure, compute and say what looks fine or wrong.' },
      {
        say: 'In the U.S., public ramps are held to the ADA Standards, and states add their own building codes. The key numbers are a slope limit and a rise limit.',
        board: {
          title: 'The code check (U.S. ADA)',
          lines: [
            'Slope no steeper than 1:12: rise ÷ run ≤ 0.083',
            'No single ramp run rises more than 30 inches',
            'Level landings at the top and the bottom',
            'Handrails when the rise passes 6 inches',
          ],
        },
      },
      { say: 'Check the slope. Rise 0.50 divided by run 6.0 is 0.0833. That is exactly 1:12: legal, but with nothing to spare.' },
      { say: 'Also note the 30 inches. 0.50 meters is about 20 inches, so one run is fine. And over 6 inches of rise means handrails, so the owner needs those.' },
      {
        check: {
          ask: 'A ramp rises 0.30 m over 3.0 m of run. Does it meet a 1:12 limit?',
          replies: ['Yes, 10% is a gentle slope', 'No, 1:10 is steeper than 1:12', 'Yes, the rise is under 30 inches'],
          right: 1,
          why: '0.30 ÷ 3.0 = 0.10, and the limit is 1 ÷ 12 = 0.083. A bigger ratio is steeper. The rise limit is a separate test, and it does not make up for a steep slope.',
        },
      },
      { say: 'Now the physics, because a code number is not the same as a push you can manage. Take a person and a wheelchair together at 100 kg.' },
      {
        say: 'To roll up at steady speed, the push must beat the pull of gravity along the slope, plus the rolling resistance. Here is the work.',
        board: {
          title: 'The push needed on the ramp',
          lines: [
            'sin θ = 0.50 ÷ 6.02 = 0.083',
            'Gravity along the slope: 100 × 9.8 × 0.083 = 81 N',
            'Rolling resistance, assuming 0.02: 0.02 × 980 = 19.5 N',
            'Total push about 100 N: roughly 22 lb',
          ],
        },
      },
      { say: 'That rolling-resistance figure of 0.02 is an assumption for small hard wheels on smooth concrete. The memo must say so.' },
      {
        check: {
          ask: 'Which force makes up most of the push on a gentle 1:12 ramp?',
          replies: ['Rolling resistance', 'The part of the weight along the slope', 'The normal force'],
          right: 1,
          why: 'Gravity along the slope is about 81 N and rolling resistance only about 20 N. The normal force pushes into the ramp and does not oppose the climb.',
        },
      },
      {
        say: 'Check it by energy, the second route from lesson 5. The push must do the work of lifting plus the work lost to rolling friction.',
        board: {
          title: 'Energy check',
          lines: [
            'Lifting: m g h = 100 × 9.8 × 0.50 = 490 J',
            'Rolling loss: 19.5 N × 6.0 m = 117 J',
            'Work by the push: 490 + 117 = 607 J',
            'Push × length: 101 N × 6.02 m = 608 J ✓',
          ],
        },
      },
      { say: 'The two routes agree to within a joule or so. That is how you know the arithmetic is right before it goes into a memo.' },
      { say: 'The tools are ordinary: a tape measure, a level or a phone level app, a site sketch and a spreadsheet. The documents are the code and a short memo.' },
      {
        say: 'Know your role. You did a screening check. A licensed architect or engineer designs and signs the ramp, and the building department approves it.',
        board: {
          title: 'The memo',
          lines: [
            'To: the owner · Re: front entrance ramp check',
            'Slope 1:12 (8.3%): at the limit, no room to spare',
            'Push about 100 N (22 lb) for a 100 kg load',
            'Confirm with the building department; landings, rails',
          ],
        },
      },
      {
        lab: {
          title: 'Pulling a cart up a 1:12 slope',
          at: 1,
          intro: 'Come over to the dynamics track. Ingrid has tilted it to a slope of 1:12 and set a 2.0 kg cart with a spring scale on it.',
          steps: [
            {
              do: 'Hold the 2.0 kg cart still on the slope with the scale',
              see: 'The scale reads 1.6 N, about one twelfth of the cart\'s 19.6 N weight, just as the slope ratio says.',
            },
            {
              do: 'Predict a heavier load',
              ask: 'A 4.0 kg cart is held on the same slope. What will the scale read?',
              replies: ['1.6 N', '3.3 N', '39 N'],
              right: 1,
              why: 'The force along the slope is m g sin θ, so it doubles with the mass: 2 × 1.63 = 3.3 N. The 39 N is the cart\'s whole weight.',
            },
            {
              do: 'Pull the 2.0 kg cart at a steady speed on the flat track',
              see: 'The scale reads 0.20 N. That is rolling resistance, small on good wheels, and only about 1% of the weight.',
            },
            {
              do: 'Put them together',
              ask: 'About what does the scale read pulling the 2.0 kg cart up the slope at steady speed?',
              replies: ['1.6 N', '1.8 N', '0.20 N'],
              right: 1,
              why: 'The pull has to beat both: 1.63 N of gravity along the slope and 0.20 N of rolling resistance. The sum is about 1.8 N.',
            },
          ],
          record: 'In your own words: which part of the push was bigger on the slope, and which grows if the ramp gets steeper?',
          after: 'Ingrid says to measure the real thing when you can: a number you checked is worth more than a number you assumed.',
        },
      },
      {
        solve: {
          title: 'How long a run?',
          prompt: 'A porch step is 0.60 m high. A ramp built exactly to the 1:12 limit needs how many meters of horizontal run?',
          answer: 7.2,
          tolerance: 0.05,
          unit: 'm',
          hints: [
            '1:12 means 12 units of run for each unit of rise.',
            'Multiply the rise by 12.',
          ],
          solution: 'Run = 12 × rise = 12 × 0.60 = 7.2 m, about 24 feet. A slope that gentle takes a lot of room.',
          after: 'That is why a tall porch can need a switchback ramp with a landing in the middle.',
        },
      },
      {
        solve: {
          title: 'A heavier load',
          prompt: 'A 120 kg load (person and chair) sits on a ramp at 1:12, where sin θ = 0.083. What force does gravity put along the slope? Use g = 9.8 m/s².',
          answer: 97.6,
          tolerance: 1,
          unit: 'N',
          hints: [
            'The force along the slope is m g sin θ.',
            '120 × 9.8 = 1176. Multiply by 0.083.',
          ],
          solution: 'F = m g sin θ = 120 × 9.8 × 0.083 = 97.6 N. Add rolling resistance (about 0.02 × 1176 = 23.5 N) and the push is near 121 N.',
          after: 'A 20 percent heavier load needs about 20 percent more push. A power chair is the better answer for some users.',
        },
      },
      {
        note: {
          prompt: 'Write the two sentences of a memo that say what you checked and what you did not check.',
          example: 'I checked the slope against the 1:12 limit and estimated the push needed. I did not check landings, handrails or the structure; a licensed professional and the building department must.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a case from the sports side: a coach, a jump test and what the numbers can really tell.' },
    ],
    recap: [
      'An ADA slope is at most 1:12 (rise ÷ run ≤ 0.083); a run rises no more than 30 inches; check landings and handrails, and your local code.',
      'The push up a ramp is gravity along the slope, m g sin θ, plus rolling resistance. On a 1:12 slope gravity is about 1/12 of the weight.',
      'Check the push a second way by energy: lifting work plus rolling losses equals force times length.',
      'A screening check is not a design. A licensed professional signs real plans, and your memo says what you did not check.',
    ],
    words: [
      { term: 'slope ratio', means: 'rise to run, such as 1:12; the smaller the first number over the second, the gentler the slope' },
      { term: 'rolling resistance', means: 'the small force that opposes a wheel rolling on a surface' },
      { term: 'landing', means: 'a level platform at the top, bottom or turn of a ramp' },
      { term: 'screening check', means: 'a quick first look that finds problems, not a design or an approval' },
    ],
    homework: {
      deed: 'Measure one real ramp or slope near you and check it against 1:12',
      how: '1. Find a ramp, curb cut or driveway at a public place or your own home. 2. Measure its rise with a tape measure or a level and its horizontal run. A phone level app can also read the angle. 3. Compute rise ÷ run and say it as 1:something and as a percent. 4. Compare to 1:12 (8.3%). 5. Write a three-sentence memo: the measurements, the result and what you did not check. 6. If it fails, do not confront anyone; just note it.',
      link: 'https://www.access-board.gov/ada/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phys101-11',
    title: 'Jump tests and landings: a coach\'s numbers',
    minutes: 13,
    goals: [
      'Find jump height from the time spent in the air',
      'Compare two tests honestly, with the measurement error in view',
      'Explain with impulse why landing with bent knees lowers the force',
    ],
    steps: [
      {
        say: 'Today a coach comes to you. She filmed an athlete before and after a six-week program, and she wants to know whether the jump really improved.',
        board: {
          title: 'PHYS 101 · Lesson 11: Jump tests',
          lines: [
            'The case: flight times of 0.48 s, then 0.52 s',
            'The tool: height from time in the air',
            'The question: is the gain bigger than the error?',
            'The landing: impulse and the force on the legs',
          ],
        },
      },
      { say: 'Athletic trainers, strength coaches and sports scientists do this every week. The gear is a phone, a jump mat or a force plate.' },
      { say: 'Here is the trick. Time in the air is easy to measure. A jump goes up and comes down in equal times, so the rise took half the time in the air.' },
      {
        say: 'Half the flight time sets the takeoff speed, and the takeoff speed sets the height. Put the two together and one short formula is left.',
        board: {
          title: 'Jump height from flight time',
          lines: [
            'v₀ = g t ÷ 2 (the rise takes half the time)',
            'h = v₀² ÷ (2 g) = g t² ÷ 8',
            't = 0.50 s: h = 9.8 × 0.25 ÷ 8 = 0.31 m',
            'Assumes legs straight at takeoff and landing',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete is in the air for 0.60 s. About how high is the jump? Use h = g t² ÷ 8.',
          replies: ['0.44 m', '1.8 m', '0.88 m'],
          right: 0,
          why: 'h = 9.8 × 0.36 ÷ 8 = 0.44 m. The 1.8 m comes from using the whole flight time as the fall time, and 0.88 m is half that.',
        },
      },
      {
        say: 'Now the coach\'s numbers. Flight time went from 0.48 s to 0.52 s. Work out both heights and the difference.',
        board: {
          title: 'Before and after',
          lines: [
            'Before: 9.8 × 0.48² ÷ 8 = 0.282 m, 28.2 cm',
            'After: 9.8 × 0.52² ÷ 8 = 0.331 m, 33.1 cm',
            'Change: +4.9 cm',
            'But how well can we read the time?',
          ],
        },
      },
      { say: 'A video frame is the smallest step of time you can read. At 30 frames a second that is 0.033 s, and you may be a frame off at takeoff and at landing.' },
      {
        say: 'A small change in time moves the height by about g t ÷ 4 meters per second. Here that is 1.2, so one frame is about 4 cm. That swallows the gain.',
        board: {
          title: 'How big is the error?',
          lines: [
            'Height error ≈ (g t ÷ 4) × timing error',
            'g t ÷ 4 = 9.8 × 0.5 ÷ 4 = 1.2 m/s',
            '30 frames/s: ±0.033 s gives ±4 cm',
            '240 frames/s: ±0.004 s gives ±0.5 cm',
          ],
        },
      },
      { say: 'So at 30 frames a second a 5 cm gain is no more than the error. At 240 frames a second, the gain is about ten times the error, and it is real.' },
      {
        check: {
          ask: 'Two jump tests at 30 frames per second differ by 3 cm. What can the coach honestly say?',
          replies: [
            'The athlete improved by exactly 3 cm',
            'The difference is smaller than the timing error, so retest with a faster camera',
            'The athlete got worse',
          ],
          right: 1,
          why: 'One frame at 30 fps is worth about ±4 cm, so a 3 cm change cannot be told from noise. An honest report says so, then fixes the measurement.',
        },
      },
      { say: 'Good practice makes the numbers comparable: the same surface, the same warm-up, a few jumps each, and the same camera spot and frame rate every test.' },
      { say: 'Ethics matters here. A coach tracks performance. She does not diagnose pain or injury; that goes to a doctor or physical therapist.' },
      { say: 'Get consent before you film anyone, and a parent\'s consent for a minor. Video and test scores are personal data.' },
      {
        say: 'Now the landing. What the legs feel depends on how long the stop takes. Force times time is the change in momentum: a longer stop, a smaller force.',
        board: {
          title: 'Landing: impulse',
          lines: [
            '70 kg lands at 3.0 m/s (a 0.46 m drop)',
            'Extra force = m Δv ÷ Δt, plus the body weight',
            'Stiff legs, 0.05 s: 4200 N extra',
            'Bent knees, 0.30 s: 700 N extra',
          ],
        },
      },
      { say: 'Bent knees stretch the stop six times longer and cut the extra force six times. That is why every coach teaches a soft landing.' },
      {
        lab: {
          title: 'A bounce measured two ways',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has a ball, a meter stick and a phone filming at 240 frames a second to test the flight-time idea.',
          steps: [
            {
              do: 'Drop the ball from 1.0 m and film its first bounce',
              see: 'Stepping through frames, the first and second impacts are 154 frames apart: 154 ÷ 240 = 0.64 s in the air between bounces.',
            },
            {
              do: 'Compute the bounce height',
              ask: 'The ball was in the air for 0.64 s. Use h = g t² ÷ 8. How high did it bounce?',
              replies: ['2.0 m', '0.50 m', '0.25 m'],
              right: 1,
              why: 'h = 9.8 × 0.64² ÷ 8 = 9.8 × 0.41 ÷ 8 = 0.50 m. The 2.0 is g t² ÷ 2, which treats the whole flight as a fall.',
            },
            {
              do: 'Check against the meter stick',
              see: 'The top of the bounce reads about 0.5 m on the stick. Two different methods agree, which is the best test of both.',
            },
            {
              do: 'Time it by hand with a stopwatch instead',
              see: 'A hand-held stopwatch is good to about ±0.15 s, which would leave the height uncertain by about ±0.2 m. The video narrows it to under a centimeter.',
            },
          ],
          record: 'In your own words: why was the video a better clock than the stopwatch for this test?',
          after: 'Dev says: the best instrument is the one whose error is smaller than the thing you are trying to see.',
        },
      },
      {
        solve: {
          title: 'A jump from the clock',
          prompt: 'A video shows an athlete in the air for 0.55 s, legs straight at takeoff and landing. How high is the jump in centimeters? Use h = g t² ÷ 8 and g = 9.8 m/s².',
          answer: 37.1,
          tolerance: 0.5,
          unit: 'cm',
          hints: [
            'Square the time: 0.55² = 0.3025.',
            'h = 9.8 × 0.3025 ÷ 8 in meters. Multiply by 100 for centimeters.',
          ],
          solution: 'h = 9.8 × 0.3025 ÷ 8 = 0.3706 m = 37.1 cm. That is about 14.6 inches.',
          after: 'A 37 centimeter jump is respectable for a high-school athlete. At 240 fps, the reading is good to about half a centimeter.',
        },
      },
      {
        solve: {
          title: 'A soft landing',
          prompt: 'A 60 kg athlete lands at 3.0 m/s with bent knees, stopping in 0.20 s. What average force, beyond her body weight, do her legs supply?',
          answer: 900,
          tolerance: 5,
          unit: 'N',
          hints: [
            'Force times time equals the change in momentum: F = m Δv ÷ Δt.',
            'm Δv = 60 × 3.0 = 180 kg·m/s. Divide by 0.20 s.',
          ],
          solution: 'F = m Δv ÷ Δt = 60 × 3.0 ÷ 0.20 = 900 N beyond weight. With her weight of 588 N, the ground pushes up with about 1,490 N in all.',
          after: 'If she stopped in 0.05 s on stiff legs, the extra force would be 3,600 N. The same landing hurts four times as much.',
        },
      },
      {
        note: {
          prompt: 'In a sentence or two, say why a gain of 3 cm measured with a 30-frame-a-second camera might not be a real gain.',
          example: 'One frame is 0.033 s, which is worth about 4 cm of height, so a 3 cm change is smaller than the possible error and could just be noise.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a case from game design, where motion is not measured but built, one small step of time at a time.' },
    ],
    recap: [
      'Jump height from time in the air: h = g t² ÷ 8, because the rise takes half the flight and h = v₀² ÷ 2g.',
      'Compare tests only when the change is bigger than the error. One video frame at 30 fps is about ±4 cm of jump height; at 240 fps about ±0.5 cm.',
      'Landing force comes from F = m Δv ÷ Δt. A longer stop with bent knees gives a smaller force.',
      'A coach tracks performance, gets consent before filming and sends pain or injury to a doctor or physical therapist.',
    ],
    words: [
      { term: 'flight time', means: 'the time an athlete spends in the air between takeoff and landing' },
      { term: 'frame rate', means: 'the number of video pictures per second' },
      { term: 'impulse', means: 'force times the time it acts, equal to the change in momentum' },
      { term: 'measurement error', means: 'how far a reading could be from the true value' },
    ],
    homework: {
      deed: 'Find a bounce height from video, then check it with a tape',
      how: '1. Drop a tennis ball or a rubber ball from about 1 m onto a hard floor and film it from the side with a phone, at slow motion (120 or 240 frames per second) if it has it. 2. Step through the video one frame at a time and find the frame of the first impact and of the second. 3. Time between = frames apart ÷ frame rate. 4. Compute h = 9.8 × t² ÷ 8. 5. Check it by filming against a tape measure. 6. Write both numbers, the difference and how big one frame was. Skip any jumping if you have a joint injury or health condition.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phys101-12',
    title: 'Game physics in a spreadsheet',
    minutes: 13,
    goals: [
      'Work backward from a wanted jump to a gravity setting and a launch speed',
      'Step a motion forward in small slices of time in a spreadsheet',
      'Check a simulation against a formula and shrink the step to improve it',
    ],
    steps: [
      {
        say: 'Today a game designer asks for your help. The character\'s jump feels floaty. She wants it to peak at 1.5 meters, 0.40 seconds after takeoff.',
        board: {
          title: 'PHYS 101 · Lesson 12: Game physics',
          lines: [
            'The request: apex 1.5 m, reached in 0.40 s',
            'Work backward: g and the launch speed',
            'A spreadsheet steps motion forward in time',
            'Check the simulation against the formula',
          ],
        },
      },
      { say: 'Game, robot and simulator programmers all move things this way. They do not solve a formula for each moment; they step forward a little at a time.' },
      { say: 'Is real gravity right for this jump? Falling 1.5 m from rest takes √(2 × 1.5 ÷ 9.8) = 0.55 s. She wants 0.40. Real gravity is too slow.' },
      {
        say: 'So solve backward. The rise to the top is a fall run in reverse: h = ½ g t². Solve that for g, and then find the launch speed.',
        board: {
          title: 'Working backward',
          lines: [
            'g = 2 h ÷ t² = 2 × 1.5 ÷ 0.40² = 18.75 m/s²',
            'v₀ = g t = 18.75 × 0.40 = 7.5 m/s',
            'Check: v₀² ÷ 2g = 56.25 ÷ 37.5 = 1.5 m ✓',
            'In an engine, gravity is just a setting',
          ],
        },
      },
      { say: 'Many games use gravity about twice real life or more, because a jump that obeys 9.8 feels slow on a screen. The designer is allowed to choose.' },
      {
        check: {
          ask: 'A designer wants a jump to peak at 2.0 m, 0.50 s after takeoff. What gravity does that need?',
          replies: ['8.0 m/s²', '9.8 m/s²', '16 m/s²', '4.0 m/s²'],
          right: 2,
          why: 'g = 2h ÷ t² = 4.0 ÷ 0.25 = 16 m/s². The 8.0 forgets the factor of 2. Any wanted height and time give a definite gravity.',
        },
      },
      {
        say: 'Now how the computer does it. Time moves in steps. A game at 60 steps a second has dt = 1/60 s. Each step changes the velocity, then the position.',
        board: {
          title: 'One small step of time',
          lines: [
            'Step dt, for example 1/60 s = 0.0167 s',
            'New velocity = v + a × dt',
            'New position = y + (new velocity) × dt',
            'Velocity first, then position; repeat each row',
          ],
        },
      },
      { say: 'In a spreadsheet each row is one step. The columns are time, velocity and height, and a formula in each cell uses the row above it.' },
      {
        say: 'Here is the jump with big steps, dt = 0.1 s, just to see the idea. The rows come from v = 7.5, a = −18.75.',
        board: {
          title: 'The jump, dt = 0.1 s',
          lines: [
            'row 0: t = 0.0   v = 7.50   y = 0.000',
            'row 1: t = 0.1   v = 5.63   y = 0.563',
            'row 2: t = 0.2   v = 3.75   y = 0.938',
            'row 4: t = 0.4   v = 0.00   y = 1.125',
          ],
        },
      },
      { say: 'The top should be 1.5 m. The sheet says 1.125. The steps were too big: the sheet uses each step\'s ending velocity for the whole step.' },
      {
        say: 'Shrink the step and the answer improves. At 60 steps a second the apex reads about 1.44 m, four percent low. A formula you trust is your check.',
        board: {
          title: 'Step size matters',
          lines: [
            'dt = 0.1 s: apex reads 1.125 m (formula: 1.5 m)',
            'dt = 1/60 s: apex reads about 1.44 m',
            'Smaller steps close the gap to the formula',
            'Always test a simulation on a case you can solve',
          ],
        },
      },
      {
        check: {
          ask: 'A simulation says the apex is 1.44 m, but the formula says 1.50 m. What should you try first?',
          replies: [
            'Change the formula to match the simulation',
            'Shrink the time step and see whether the gap closes',
            'Make gravity larger until it matches',
          ],
          right: 1,
          why: 'A shrinking gap with a smaller step shows the difference is step-size error, not a mistake. Changing the formula or gravity would just hide it.',
        },
      },
      { say: 'Real engines have this setting too. Unity, for example, runs its physics on a fixed step of 0.02 seconds by default, which is 50 steps a second.' },
      { say: 'Your note to the designer is short: the numbers, the check and what she can tune. A new setting changes how the jump feels, not only how it looks.' },
      {
        lab: {
          title: 'Match the sheet to a real fall',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has a laptop with a spreadsheet simulation and a ball to drop from 1.5 m, filmed at 240 frames a second.',
          steps: [
            {
              do: 'Drop the ball from 1.5 m and step the video to the landing',
              see: 'The ball lands at frame 133, so the fall took 133 ÷ 240 = 0.55 s.',
            },
            {
              do: 'Predict the fall time',
              ask: 'Use t = √(2h ÷ g) with h = 1.5 m. What fall time do you predict?',
              replies: ['0.55 s', '0.31 s', '1.1 s'],
              right: 0,
              why: 't = √(3.0 ÷ 9.8) = √0.306 = 0.55 s, which matches the video. The 0.31 is the value before taking the square root.',
            },
            {
              do: 'Run the spreadsheet with dt = 0.1 s',
              see: 'The first row at or below the floor is t = 0.6 s, a tenth of a second late, since the sheet only looks every 0.1 s.',
            },
            {
              do: 'Run the spreadsheet again with dt = 0.01 s',
              see: 'The sheet now crosses the floor at 0.55 s, matching the video and the formula.',
            },
            {
              do: 'Decide what fixed the match',
              ask: 'What made the simulation agree with the real fall?',
              replies: ['A smaller time step', 'A heavier ball', 'A larger g'],
              right: 0,
              why: 'The physics in the sheet was right all along. Only the step was too coarse, and the cure was a smaller one.',
            },
          ],
          record: 'In your own words: why did the sheet with a 0.1 s step land late?',
          after: 'Dev says it is the same lesson as the stopwatch: a clock with big ticks cannot see a small event.',
        },
      },
      {
        solve: {
          title: 'A new gravity',
          prompt: 'A designer wants a jump that peaks at 1.2 m, reached 0.30 s after takeoff. What gravity setting does she need? Use g = 2h ÷ t².',
          answer: 26.7,
          tolerance: 0.1,
          unit: 'm/s²',
          hints: [
            'The rise to the top is a fall in reverse: h = ½ g t², so g = 2h ÷ t².',
            '2 × 1.2 = 2.4, and 0.30² = 0.09.',
          ],
          solution: 'g = 2 × 1.2 ÷ 0.30² = 2.4 ÷ 0.09 = 26.7 m/s². The launch speed is g t = 26.7 × 0.30 = 8.0 m/s.',
          after: 'That is almost three times real gravity, and it makes a snappy jump. Some games go even higher.',
        },
      },
      {
        solve: {
          title: 'One step of the clock',
          prompt: 'In a game stepping at 60 times a second, an object falls at 3.0 m/s. After one step with g = 9.8 m/s², how fast is it falling? Give meters per second.',
          answer: 3.16,
          tolerance: 0.01,
          unit: 'm/s',
          hints: [
            'The speed gains g × dt in each step, with dt = 1/60 s.',
            '9.8 ÷ 60 = 0.163. Add that to 3.0.',
          ],
          solution: 'Each step adds g × dt = 9.8 ÷ 60 = 0.163 m/s. So the speed is 3.0 + 0.163 = 3.16 m/s.',
          after: 'Sixty tiny gains a second add up to 9.8 m/s each second. That is all a physics engine does, again and again.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a smaller time step make a simulation more accurate, and how would you know it did?',
          look: ['step', 'smaller', 'formula', 'check'],
          model: 'The sheet only updates once a step, so a big step misses what happens in between and builds up error. A smaller step follows the motion more closely. I would know because the result gets closer to a formula I can solve exactly, like the apex of a toss.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Unit 3. Next comes the project: one real study, planned, done, checked and shown, and yours to keep.' },
    ],
    recap: [
      'Work backward from a wanted jump: g = 2h ÷ t² and v₀ = g t. A game may use more gravity than Earth\'s 9.8 m/s².',
      'A simulation steps time: new velocity = v + a·dt, then new position = y + v·dt. A spreadsheet row is one step.',
      'Too big a step makes errors: a 0.1 s step gave an apex of 1.125 m against 1.5 m. Shrink it and the gap closes.',
      'Always check a simulation against a formula you can solve exactly before trusting it.',
    ],
    words: [
      { term: 'time step', means: 'the small slice of time a simulation advances at once' },
      { term: 'simulation', means: 'a model that steps a motion forward to see what happens' },
      { term: 'apex', means: 'the highest point of a jump or a toss' },
      { term: 'physics engine', means: 'the part of a game that moves objects by rules like gravity and collisions' },
    ],
    homework: {
      deed: 'Build a ten-row falling-ball table in a spreadsheet and check it',
      how: '1. In Google Sheets or Excel, make columns for time, velocity and height. 2. Start with a ball dropped from 2.0 m: velocity 0, height 2.0, dt = 0.1. 3. In each next row: time = time + 0.1; velocity = velocity + 9.8 × 0.1; height = height − velocity × 0.1. 4. Fill down ten rows and find the row where the height first goes below zero. 5. Compare to the formula t = √(2h ÷ 9.8) = 0.64 s. 6. Change dt to 0.01 and say what changed.',
      link: 'https://phet.colorado.edu/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phys101-13',
    title: 'Project: plan the tossed-ball study',
    minutes: 12,
    goals: [
      'Turn a curiosity into a question and a prediction you could get wrong',
      'Plan a safe setup: ball, space, camera, scale and frame rate',
      'List what to record and what would count as a good result',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. For four lessons you will carry one study from a plan to a finished page you can show anyone. It is yours to keep.',
        board: {
          title: 'PHYS 101 · Lesson 13: The tossed-ball study',
          lines: [
            'Question: how big is g, measured from my own video?',
            'Prediction: about 9.8 m/s², within 10%',
            'Four sittings: plan, film and read, analyze, report',
            'You finish with a graph and a one-page report',
          ],
        },
      },
      { say: 'The idea: film a ball tossed straight up, read its height frame by frame, and see whether your own data gives the acceleration of gravity.' },
      { say: 'Why this project? It uses all of Unit 1 and Unit 2, it needs only a phone and a ball, and it is something an employer or a lab can actually picture.' },
      { say: 'A good question can be answered by measuring and could come out wrong. "Is physics real?" is not one. "How big is g in my own video?" is.' },
      { say: 'Write your prediction as a number before you measure. If you wait, you will find yourself believing whatever you get.' },
      {
        say: 'Next, the setup. Safety comes first: a soft ball, open space overhead, nobody underneath, and a gentle toss.',
        board: {
          title: 'Ball and place',
          lines: [
            'A tennis ball or a soft ball; nothing heavy or hard',
            'Outdoors, or a room with a high ceiling and no lights',
            'Toss straight up about 1.5 to 2 m, from your hand',
            'No one below, no windows, no pets in the way',
          ],
        },
      },
      { say: 'If you cannot find a safe space for a toss, drop the ball from shoulder height instead. The physics is the same, and it takes less room.' },
      {
        say: 'Now the camera. It sits still, level, a few meters away, filming side-on so it looks across the ball\'s path, not along it.',
        board: {
          title: 'The setup',
          lines: [
            'Phone propped or on a tripod, level, 3 to 5 m away',
            'Highest frame rate you have: 60, or slow motion',
            'Do not zoom, pan or move it during a toss',
            'A meter stick or measured doorframe in the ball\'s plane',
          ],
        },
      },
      {
        check: {
          ask: 'Why must the meter stick stand in the same plane as the ball\'s path?',
          replies: [
            'Things nearer the camera look bigger, so the scale must be at the ball\'s distance',
            'It makes the video look neater',
            'It stops the camera from shaking',
          ],
          right: 0,
          why: 'A ball nearer the camera than the stick looks larger against it, so every height would read too big. Same distance, same scale.',
        },
      },
      { say: 'Time comes from the frame rate. At 60 frames a second, each frame is 1 ÷ 60 = 0.0167 s. The video is the clock; you do not need a stopwatch.' },
      {
        say: 'Write down in advance what you will record. A plan with the table already drawn saves an hour later.',
        board: {
          title: 'What to record',
          lines: [
            'Frame rate, so time between frames = 1 ÷ fps',
            'For each reading: the frame number and the height',
            'The scale, in cm or m, read in the ball\'s plane',
            'Notes: which ball, where, what went wrong',
          ],
        },
      },
      {
        say: 'Decide what counts as a good result now. "Within my scatter of 9.8" is a fair target. "Exactly 9.8" is not, because no measurement is exact.',
      },
      { say: 'Estimate the error you expect, as in lesson 5. Reading a ball\'s center against a stick, you might be a centimeter off. That sets how good to expect.' },
      {
        check: {
          ask: 'At 60 frames per second, the ball is in the air from frame 15 to frame 87. How long is the flight?',
          replies: ['1.2 s', '72 s', '1.45 s'],
          right: 0,
          why: '87 − 15 = 72 frames, and 72 ÷ 60 = 1.2 s. The 72 is a count of frames, not a time. The 1.45 divides the later frame number by 60.',
        },
      },
      { say: 'One last tip: do a practice toss and look at the video first. Most problems, like a ball leaving the frame, show up on the first try.' },
      {
        lab: {
          title: 'Setting up the shot',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has propped a camera on a stack of books, with a meter stick on a stand, to rehearse your setup.',
          steps: [
            {
              do: 'Set the camera 4 m away, level, stick in the ball\'s plane',
              see: 'The stick fills about a quarter of the picture\'s height, and the ball drop fits in the frame. If the picture were tilted, the heights would be a little off.',
            },
            {
              do: 'Move the ball\'s path 0.4 m nearer the camera than the stick',
              ask: 'Heights read against the stick will now come out how?',
              replies: ['Too large', 'Too small', 'Exactly right'],
              right: 0,
              why: 'The ball looks bigger by about 4.0 ÷ 3.6 = 1.11 against the stick, so each height reads about 11% too big, and g with it.',
            },
            {
              do: 'Film a 1.5 m drop at 30 frames a second, then at 240',
              see: 'The fall lasts 0.55 s: about 17 frames at 30 fps, and about 133 frames at 240 fps.',
            },
            {
              do: 'Decide which to use',
              ask: 'Which is better for measuring g?',
              replies: ['30 fps: fewer frames, less work', 'The highest rate: more points and finer time steps', 'It does not matter'],
              right: 1,
              why: 'More frames give more points and a finer clock. The cost is more clicking, so you can read every few frames, but you cannot make up frames you did not film.',
            },
          ],
          record: 'In your own words: which two mistakes in the setup would give a wrong g, and how will you avoid them?',
          after: 'Dev says: the hour you spend on the setup is worth three hours of fixing the data.',
        },
      },
      {
        solve: {
          title: 'Frames in a toss',
          prompt: 'A phone films at 60 frames per second. How many frames does a toss lasting 1.2 seconds take up?',
          answer: 72,
          unit: 'frames',
          hints: [
            'Frames = frames per second × seconds.',
            '60 × 1.2.',
          ],
          solution: '60 frames per second × 1.2 s = 72 frames. At 30 frames per second it would be 36.',
          after: 'You will read every few of them, so the table in lesson 14 may have 12 to 25 rows.',
        },
      },
      {
        solve: {
          title: 'The predicted flight time',
          prompt: 'You will toss the ball up about 1.8 m. Predict the total time in the air. First v₀ = √(2gh) with g = 9.8 m/s², then t = 2v₀ ÷ g.',
          answer: 1.21,
          tolerance: 0.02,
          unit: 's',
          hints: [
            'v₀ = √(2 × 9.8 × 1.8) = √35.3.',
            'v₀ is about 5.94 m/s. Total time 2v₀ ÷ g.',
          ],
          solution: 'v₀ = √(2 × 9.8 × 1.8) = 5.94 m/s. t = 2 × 5.94 ÷ 9.8 = 1.21 s. That is about 73 frames at 60 fps.',
          after: 'That gives you a check you can use at once: if your video shows a flight of 2.5 seconds, something is wrong.',
        },
      },
      {
        note: {
          prompt: 'Write your question, your prediction as a number, and what would count as a good result.',
          example: 'How big is g in my video? I predict 9.8 m/s². Good: my value within about 10% and the spread of my readings explaining the gap.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the plan itself, plus a practice toss. Next time you film for real and read the table.' },
    ],
    recap: [
      'A good project question can be answered by measuring and could come out wrong. Write your prediction as a number first.',
      'Setup: a soft ball, safe open space, a still level camera 3 to 5 m away, the highest frame rate, and a scale in the ball\'s plane.',
      'Time comes from the frame rate: time between frames = 1 ÷ fps, so a flight of N frames takes N ÷ fps seconds.',
      'Decide in advance what counts as a good result and what error you expect, and do a practice toss first.',
    ],
    words: [
      { term: 'frame rate', means: 'the number of video pictures per second, in fps' },
      { term: 'scale', means: 'an object of known length in the picture, used to turn picture distances into meters' },
      { term: 'prediction', means: 'what you expect to measure, written down before you measure it' },
      { term: 'perspective', means: 'the way nearer things look bigger than farther things' },
    ],
    homework: {
      deed: 'Plan the tossed-ball study and film one practice toss',
      how: '1. On one page, write your question, your prediction (a number with units) and what would count as a good result. 2. Choose a safe place for a soft-ball toss, or a drop if space is short. 3. Prop your phone still and level 3 to 5 m away and set the highest frame rate. 4. Put a meter stick or a measured doorframe in the ball\'s plane. 5. Film one practice toss and play it back: are the ball and scale in view and sharp? 6. Keep the plan page and the practice clip.',
      link: 'https://www.videolan.org/vlc/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phys101-14',
    title: 'Project: film it and read the frames',
    minutes: 12,
    goals: [
      'Film a clean set of tosses with a known scale in view',
      'Read the ball\'s height frame by frame into a table',
      'Turn frame numbers into times and readings into meters',
    ],
    steps: [
      {
        say: 'Today you get your data. Care now saves hours later, because no program can fix a video where the ball is blurred or the scale is missing.',
        board: {
          title: 'PHYS 101 · Lesson 14: Film and read',
          lines: [
            'Film three or four clean tosses',
            'Step through frame by frame',
            'Read the height every few frames',
            'Frame number → time, readings → meters',
          ],
        },
      },
      {
        say: 'Filming first. Put the phone exactly where it was in your practice. Light matters: a bright ball against a plain wall is easy to follow.',
        board: {
          title: 'Filming checklist',
          lines: [
            'Phone still and level, same place as the practice',
            'Scale in the ball\'s plane and in view',
            'Highest frame rate you have',
            'Plain background, good light; 3 or 4 tosses',
          ],
        },
      },
      { say: 'Toss the same way each time, straight up, and let it come down. Keep your hand in the picture at the start; it marks the frame where the ball leaves.' },
      { say: 'Pick the best clip: ball in view the whole time, sharp, nothing in the way. Keep the others. They are your repeats for lesson 15.' },
      {
        say: 'To read frames, use a player that steps one frame at a time. VLC does it with the E key. A free program, Tracker, can also click out positions.',
        board: {
          title: 'Reading the frames',
          lines: [
            'Call the frame the ball leaves your hand t = 0',
            'Read the ball\'s center, not its top or bottom',
            'Read in the scale\'s own units, say cm on the stick',
            'Every 3rd or 5th frame is plenty: 12 to 25 readings',
          ],
        },
      },
      {
        say: 'A reading\'s time is its frame number minus the start frame, over the frame rate. At 30 fps, frame 3 is 3 ÷ 30 = 0.1 s. Here is a table from a toss.',
        board: {
          title: 'A first table (30 fps)',
          code: 'frame  time(s)  height(cm)\n  0     0.0        0\n  3     0.1       45\n  6     0.2       80\n  9     0.3      106\n 12     0.4      121\n 15     0.5      128\n 18     0.6      123',
        },
      },
      { say: 'Look at what that table tells you: the heights rise by less each tenth of a second, and the top is near 0.5 s, halfway through the flight.' },
      {
        check: {
          ask: 'A clip at 60 fps shows the ball leaving your hand at frame 12 and reaching its top at frame 42. How long was the rise?',
          replies: ['0.50 s', '0.70 s', '30 s'],
          right: 0,
          why: '(42 − 12) = 30 frames, and 30 ÷ 60 = 0.50 s. The 30 is frames, not seconds, and 0.70 uses the frame number 42 without subtracting the start.',
        },
      },
      { say: 'Check as you go. The heights should rise, peak about halfway in time, then fall. A reading that jumps out of line is probably a misread.' },
      {
        check: {
          ask: 'A student\'s heights in cm at 0.1 s steps: 0, 45, 80, 106, 121, 160, 123. Which reading is most likely a mistake?',
          replies: ['45', '121', '160'],
          right: 2,
          why: 'The heights should climb by less each step and peak near the middle. 160 breaks that and is far above both neighbors. Re-read that frame before moving on.',
        },
      },
      { say: 'Common mistakes: reading blurred edges, mixing the top and center of the ball, a nudged camera, and entering frame numbers where times belong.' },
      { say: 'Never guess a reading. If the ball is a blur, use the frame before or after, and write a note beside that row.' },
      { say: 'Keep your readings in a table as you take them, in the scale\'s units. Convert to meters afterward with one formula, not by hand each time.' },
      {
        lab: {
          title: 'Reading a falling ball',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has a clip of a ball dropped beside a meter stick, filmed at 30 frames a second, to practice reading on.',
          steps: [
            {
              do: 'Step through the clip from the frame the ball is released',
              see: 'In the first frames the ball barely moves. Each next frame it moves farther, so the readings spread out as it speeds up.',
            },
            {
              do: 'Predict a reading',
              ask: 'By frame 3 (0.1 s) the ball has fallen 4.9 cm. How far by frame 6 (0.2 s)?',
              replies: ['9.8 cm', '19.6 cm', '14.7 cm'],
              right: 1,
              why: 'Distance goes as the time squared. Twice the time means four times the distance: 4 × 4.9 = 19.6 cm. The straight doubling to 9.8 would mean constant speed.',
            },
            {
              do: 'Read frames 0, 3, 6 and 9 against the stick',
              see: 'You get 0, 4.9, 19.6 and 44.1 cm, close to what the formula ½ g t² gives for 0, 0.1, 0.2 and 0.3 s.',
            },
            {
              do: 'Plot height fallen against time',
              ask: 'What does the graph look like?',
              replies: ['A straight line', 'A curve that bends upward', 'A flat line'],
              right: 1,
              why: 'The distance fallen grows with t², so the graph curves upward. Its speed grows steadily, which is the acceleration you want to measure.',
            },
          ],
          record: 'In your own words: what did you do to read the ball\'s height the same way each frame?',
          after: 'Dev says: reading the same point every time matters more than reading it precisely.',
        },
      },
      {
        solve: {
          title: 'Frame number to time',
          prompt: 'A clip is filmed at 30 frames per second. The ball leaves your hand at frame 0 and you read it at frame 21. How many seconds is that?',
          answer: 0.7,
          tolerance: 0.01,
          unit: 's',
          hints: [
            'Time = frame number ÷ frames per second.',
            '21 ÷ 30.',
          ],
          solution: 'Time = 21 ÷ 30 = 0.70 s. At 60 fps it would be frame 42.',
          after: 'Spreadsheets do this for you in one column: =frame/30 then fill down.',
        },
      },
      {
        solve: {
          title: 'A reading from a meter stick',
          prompt: 'On the meter stick the ball\'s center reads 0.35 m at release and 1.62 m at the top. How many meters did it rise?',
          answer: 1.27,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'Rise is the top reading minus the starting reading.',
            '1.62 − 0.35.',
          ],
          solution: 'Rise = 1.62 − 0.35 = 1.27 m. Then v₀ = √(2 × 9.8 × 1.27) = 5.0 m/s, about 11 miles per hour.',
          after: 'Always measure from the release point, so the table starts at zero. Sloppy zeros are a quiet source of error.',
        },
      },
      {
        note: {
          prompt: 'Write down three things that could make your readings wrong, and how you will prevent each one.',
          example: 'A blurry ball: film in good light. A bumped camera: no touching it. Reading the wrong frame: write the frame number on every row.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you turn this table into velocities and find g. Bring all your clips, even the bad ones: the bad ones teach you about errors.' },
    ],
    recap: [
      'Film 3 or 4 clean tosses with a still, level phone, a plain background and a scale in the ball\'s plane. Keep them all.',
      'Step through frames, read the ball\'s center against the scale, and call the release frame t = 0.',
      'Time = frame number ÷ frame rate. Keep readings in the scale\'s units, then convert with a formula.',
      'Check as you go: heights should rise, peak near the middle and fall. A reading that jumps is probably a misread.',
    ],
    words: [
      { term: 'frame', means: 'one picture from a video, with a fixed time between frames' },
      { term: 'release frame', means: 'the frame where the ball leaves your hand, taken as time zero' },
      { term: 'reading', means: 'one measured value, such as a height at a frame' },
      { term: 'outlier', means: 'a reading that sits far from the pattern of the others' },
    ],
    homework: {
      deed: 'Film your tosses and record a table of height against time',
      how: '1. Set up exactly as in your practice and film 3 or 4 tosses at the highest frame rate you have. 2. Keep all the clips and choose the best. 3. Step through the best one frame by frame with VLC (press E) or Tracker. 4. Note the release frame, then read the ball\'s center height against the scale every few frames, 12 to 25 readings including the top. 5. In a spreadsheet or on paper make columns: frame, time (frame ÷ fps), height. 6. Save the clip and the table.',
      link: 'https://www.videolan.org/vlc/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phys101-15',
    title: 'Project: find g and check your work',
    minutes: 13,
    goals: [
      'Turn heights into velocities and find g from their slope',
      'Compare your g to 9.8 and sort the errors into random and systematic',
      'Check the result by energy and improve it with repeats',
    ],
    steps: [
      {
        say: 'You have a table of heights and times. Now it becomes a number. This is the analysis lesson, where the method of Unit 2 earns its keep.',
        board: {
          title: 'PHYS 101 · Lesson 15: Find g and check it',
          lines: [
            'Heights to velocities, then the slope gives g',
            'Compare with 9.8 and look for errors',
            'Check by energy',
            'Repeat and report the spread',
          ],
        },
      },
      { say: 'Recall the velocity-time graph: its slope is the acceleration. So find a velocity for each pair of readings, then see how those velocities change.' },
      {
        say: 'Velocity between two readings is the change in height over the change in time. It belongs at the middle time of the pair, not at either end.',
        board: {
          title: 'From heights to velocities',
          lines: [
            'v = Δy ÷ Δt between neighboring readings',
            'Place v at the midpoint time of the pair',
            'Then a = slope of v against t',
            'Up is positive, so a toss gives a negative slope',
          ],
        },
      },
      {
        say: 'Take the table from last time. The height differences in cm are 45, 35, 26, 15, 7 and −5, each over 0.1 s.',
        board: {
          title: 'The velocities',
          code: 't_mid(s)  v(m/s)\n  0.05     4.5\n  0.15     3.5\n  0.25     2.6\n  0.35     1.5\n  0.45     0.7\n  0.55    -0.5',
        },
      },
      { say: 'The velocity falls steadily, from +4.5 to −0.5, so the ball slows, stops and heads down. The line through those points is the whole story.' },
      {
        say: 'First and last points give a quick slope: (−0.5 − 4.5) over (0.55 − 0.05) is −10.0 m/s². A spreadsheet can fit all the points at once and do better.',
        board: {
          title: 'The slope',
          lines: [
            'First and last: −5.0 ÷ 0.50 = −10.0 m/s²',
            'All six points, =SLOPE(v range, t range): −9.86',
            'Size is 9.86 m/s², within 1% of 9.8',
            'More points use more of your data',
          ],
        },
      },
      {
        check: {
          ask: 'In the table the velocity goes from +0.7 m/s at 0.45 s to −0.5 m/s at 0.55 s. About when was the ball at its top?',
          replies: ['0.40 s', '0.51 s', '0.60 s'],
          right: 1,
          why: 'The top is where v = 0. That is 0.7 of the way down the 1.2 m/s change, so t = 0.45 + 0.1 × 0.7 ÷ 1.2 = 0.51 s.',
        },
      },
      { say: 'Now compare. You predicted 9.8, and you got about 9.9. They agree. But do not stop at "close": say why they differ at all.' },
      {
        say: 'Errors come in two kinds. Random ones scatter up and down and average out. Systematic ones push everything the same way, and averaging does not help.',
        board: {
          title: 'Two kinds of error',
          lines: [
            'Random: scatter in readings; repeats average it out',
            'Systematic: every reading pushed the same way',
            'Scale 0.4 m off the ball\'s plane, camera at 4.0 m:',
            'heights 4.0 ÷ 3.6 = 1.11 too big, so g is 11% high',
          ],
        },
      },
      {
        check: {
          ask: 'A scale placed in the wrong plane makes every g come out 11% high. Does averaging a hundred tosses fix it?',
          replies: ['Yes, averaging removes all error', 'No, a systematic error stays in every toss', 'Only with exactly 100 tosses'],
          right: 1,
          why: 'Every toss is wrong in the same direction by the same amount, so the average is wrong too. Only fixing the setup removes it.',
        },
      },
      {
        say: 'Now an energy check, from lesson 3. Your fit gives a release speed of about 5.0 m/s. Compare energy per kilogram at release and at the top.',
        board: {
          title: 'Energy check',
          lines: [
            'Release speed about 5.0 m/s (from the fit)',
            'Kinetic energy per kg: ½ × 5.0² = 12.5 J/kg',
            'Top height 1.28 m: g h = 9.8 × 1.28 = 12.5 J/kg',
            'They agree, so nothing big is missing',
          ],
        },
      },
      { say: 'Two routes, one answer. That is real evidence. Had they differed by 30 percent, you would hunt for a misread height or a scale problem.' },
      { say: 'To improve it, repeat on every clip you kept. Five tosses: 9.6, 10.1, 9.9, 9.7, 10.3. Mean 9.92, spread ±0.35. Report g = 9.9 ± 0.4 m/s².' },
      {
        lab: {
          title: 'Hunting an error',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has five analyzed clips of the same drop. The values look too high, and he wants your help.',
          steps: [
            {
              do: 'Read the five g values Dev found',
              see: 'They are 10.8, 10.9, 10.7, 11.0 and 10.9 m/s². They agree with each other closely, but all are about 11% above 9.8.',
            },
            {
              do: 'Think about what the pattern means',
              ask: 'The values are tightly grouped but all too high. Which kind of error is that?',
              replies: ['Random error', 'Systematic error', 'No error at all'],
              right: 1,
              why: 'Random errors would scatter the values both above and below the right answer. Tight clustering far from it points to something shifting every run the same way.',
            },
            {
              do: 'Check the setup photo against the camera',
              see: 'The stick is 0.4 m behind the ball\'s path. The ball looks bigger than the stick by 4.0 ÷ 3.6 = 1.11, which is the 11% you are seeing.',
            },
            {
              do: 'Move the stick into the ball\'s plane and refilm',
              see: 'The five new values are 9.7, 9.9, 9.8, 10.0 and 9.6 m/s². The mean is 9.8, and the scatter is about ±0.2.',
            },
          ],
          record: 'In your own words: how did you know the problem was in the setup and not in the arithmetic?',
          after: 'Dev says that tight, wrong, repeated numbers are the signature of a systematic error. Scatter alone looks different.',
        },
      },
      {
        solve: {
          title: 'The slope from two points',
          prompt: 'In your velocity table, v = 3.0 m/s at t = 0.20 s and v = −0.9 m/s at t = 0.60 s. What is the size of the acceleration, in m/s²?',
          answer: 9.75,
          tolerance: 0.05,
          unit: 'm/s²',
          hints: [
            'The slope is the change in v over the change in t.',
            '(−0.9 − 3.0) ÷ (0.60 − 0.20) = −3.9 ÷ 0.40.',
          ],
          solution: 'a = (−0.9 − 3.0) ÷ (0.60 − 0.20) = −3.9 ÷ 0.40 = −9.75 m/s². The size is 9.75, and the minus sign says it points down.',
          after: 'That is within 1% of 9.8. Use more than two points when you can: the slope of a fit is steadier.',
        },
      },
      {
        solve: {
          title: 'The mean of five tosses',
          prompt: 'Five tosses give g = 9.6, 10.1, 9.9, 9.7 and 10.3 m/s². What is the mean?',
          answer: 9.92,
          tolerance: 0.01,
          unit: 'm/s²',
          hints: [
            'Add all five values.',
            'The sum is 49.6. Divide by 5.',
          ],
          solution: 'Sum = 9.6 + 10.1 + 9.9 + 9.7 + 10.3 = 49.6. Mean = 49.6 ÷ 5 = 9.92 m/s², which is 1.2% above 9.8.',
          after: 'A 1.2% gap with a spread of ±0.35 means 9.8 sits comfortably inside your range.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between random and systematic error? Give one example from your own toss.',
          look: ['random', 'systematic', 'average', 'setup'],
          model: 'Random error scatters readings up and down, so repeating and averaging helps. Systematic error pushes every reading the same way, so averaging does not help and I have to fix the setup. A scale in the wrong plane would make every height too big.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a number, an error budget and a cross-check. Next time you turn them into something other people can read and trust.' },
    ],
    recap: [
      'Velocity between two readings is Δy ÷ Δt, placed at the midpoint time. The slope of v against t is the acceleration.',
      'A spreadsheet\'s SLOPE function fits all the points. A toss gives a negative slope, with up as positive.',
      'Random error scatters and averages out. Systematic error shifts every reading the same way and only a better setup fixes it.',
      'Check by energy (½v₀² against g h), repeat the tosses, and report the mean with its spread.',
    ],
    words: [
      { term: 'midpoint time', means: 'the time halfway between two readings, where their average velocity belongs' },
      { term: 'slope', means: 'how much one quantity changes per unit of another, such as m/s per second' },
      { term: 'systematic error', means: 'an error that pushes every reading the same way' },
      { term: 'cross-check', means: 'a second method used to test the first' },
    ],
    homework: {
      deed: 'Find g from your own toss data and list its sources of error',
      how: '1. In a spreadsheet, put your times and heights in columns (heights in meters). 2. Add a column for velocity between neighboring rows, v = Δy ÷ Δt, and a column of midpoint times. 3. Make a scatter plot of v against midpoint time and add a straight trend line, or use =SLOPE on the two columns. 4. Say the size of g and the percent difference from 9.8. 5. Do an energy check: ½v₀² against g × the top height. 6. Write the two biggest sources of error and one thing you would change. If you have more clips, repeat on a second one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phys101-16',
    title: 'Project: write it up and show it',
    minutes: 12,
    goals: [
      'Write a one-page report with a graph, a number with its spread and a conclusion',
      'Describe the project in a résumé line, a portfolio and a short interview story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the class. A measurement nobody can follow is a measurement nobody believes, so today you make it readable.',
        board: {
          title: 'PHYS 101 · Lesson 16: Write it up and show it',
          lines: [
            'A one-page report with a graph',
            'A results line: number, units and spread',
            'A résumé line and a portfolio entry',
            'A sixty-second story for an interview',
          ],
        },
      },
      {
        say: 'A one-page report has five parts. Keep each one short. The reader should be able to find your answer in ten seconds.',
        board: {
          title: 'One-page report',
          lines: [
            'Title and the question, in one sentence',
            'Method: camera, scale, frame rate, number of tosses',
            'Results: the graph, and g with its spread',
            'Comparison to 9.8, and the biggest source of error',
          ],
        },
      },
      { say: 'Lead with the answer. Write the result near the top, with units and a spread, so a reader who stops there still has the main point.' },
      {
        say: 'Compare a weak and a strong results line. The strong one says what you did, what you found, how sure you are and how it compares.',
        board: {
          title: 'A results line',
          lines: [
            'Weak: "I got about 10, pretty close."',
            'Strong: "g = 9.9 ± 0.4 m/s² from five tosses;',
            'the accepted value, 9.8 m/s², lies inside the spread."',
            'Always: units, the spread, how many trials',
          ],
        },
      },
      {
        check: {
          ask: 'Which results line is best for a report?',
          replies: [
            'g was close to 10.',
            'My result was 9.9, so the textbook is right.',
            'g = 9.9 ± 0.4 m/s² from five tosses; the accepted 9.8 lies within the spread.',
          ],
          right: 2,
          why: 'It has units, a spread, the number of trials and the comparison. The other two are vague or claim too much from five tosses.',
        },
      },
      { say: 'The graph: velocity in m/s up the side, time in seconds along the bottom, labeled with units. Show the points and the fitted line, and say the slope.' },
      { say: 'Be honest with your data. If you drop a point, say which and why, with a reason you could have given before seeing the answer, like a misread frame.' },
      {
        check: {
          ask: 'Your five runs range from 9.6 to 10.3 m/s² and the accepted value 9.8 lies inside. What conclusion does that support?',
          replies: [
            'g is exactly 9.8',
            'My data agree with 9.8 within my spread',
            'My data show that physics is wrong',
          ],
          right: 1,
          why: 'It says only that your measurement is consistent with 9.8 given its scatter. It cannot prove anything exactly, and a small disagreement would more likely be an error of yours than of physics.',
        },
      },
      {
        say: 'Now to show it off. A résumé line starts with a verb, says what you used, and gives a number. One line, nothing you could not defend in an interview.',
        board: {
          title: 'On a résumé',
          lines: [
            'Start with a verb: Measured, Analyzed, Built',
            'Name the tools: phone video, spreadsheet',
            'Add a number: 5 trials, 9.9 ± 0.4 m/s²',
            'Example below, then a portfolio link',
          ],
        },
      },
      { say: '"Measured g from phone video of a tossed ball: five trials, spreadsheet analysis, 9.9 ± 0.4 m/s², within 2% of the accepted value."' },
      { say: 'For a portfolio, keep one folder: the report as a PDF, a link to the clip, and the spreadsheet. A clean page with a sentence on each is plenty.' },
      {
        say: 'In an interview you may get sixty seconds. Four beats are enough: the question, what you did, what you found, what you would change.',
        board: {
          title: 'Your sixty-second story',
          lines: [
            'Question: could a phone measure g?',
            'Method: filmed tosses, read frames, a spreadsheet',
            'Result: 9.9 ± 0.4, and what surprised me',
            'Change: a faster camera, scale in the right plane',
          ],
        },
      },
      { say: 'What next? PHYS 102 on electricity, PHYS 201 on waves and heat, PHYS 301 for mechanics with calculus. The free Phyphox app reads your phone\'s sensors.' },
      {
        lab: {
          title: 'A reviewer reads a graph',
          at: 0,
          intro: 'Come over to the demonstration table. Dev has plotted a toss for a poster and wants a quick review before it goes up.',
          steps: [
            {
              do: 'Look at Dev\'s first draft',
              see: 'It has dots and a line, but no units, no title and no caption. A reader cannot tell what the line means.',
            },
            {
              do: 'Decide what to fix first',
              ask: 'What is the most important thing to add?',
              replies: ['Labels with units on both axes', 'More color', 'A thicker line'],
              right: 0,
              why: 'A graph without axis labels and units means nothing. Everything else is polish.',
            },
            {
              do: 'Add labels and read the slope of the line',
              see: 'The axes now read velocity (m/s) and time (s). The slope is −9.86 m/s², the velocity lost each second.',
            },
            {
              do: 'Interpret the sign',
              ask: 'The slope is −9.86 m/s². What does the minus sign mean here?',
              replies: [
                'Up was chosen as positive, so the velocity falls: the acceleration points down',
                'The measurement is negative and so is wrong',
                'The ball lost mass',
              ],
              right: 0,
              why: 'With up as positive, a downward acceleration is negative. The size, 9.86 m/s², is what you compare to g.',
            },
          ],
          record: 'In your own words: what are the three things every graph in a report needs?',
          after: 'Dev adds the caption: "Velocity of a tossed ball against time; slope −9.86 m/s²." Now it can stand on a wall by itself.',
        },
      },
      {
        solve: {
          title: 'The spread',
          prompt: 'Five tosses gave g = 9.6, 10.1, 9.9, 9.7 and 10.3 m/s². What is the spread, taken as half the range?',
          answer: 0.35,
          tolerance: 0.01,
          unit: 'm/s²',
          hints: [
            'The range is the largest minus the smallest.',
            '(10.3 − 9.6) ÷ 2.',
          ],
          solution: 'Range = 10.3 − 9.6 = 0.7. Half the range = 0.35 m/s², which you may round to 0.4 in the report.',
          after: 'Report it as 9.9 ± 0.4 m/s². Rounding the spread to one digit is normal.',
        },
      },
      {
        solve: {
          title: 'How big is the spread?',
          prompt: 'A report says g = 9.9 ± 0.4 m/s². What is the spread as a percent of 9.9? Give the answer to one decimal place.',
          answer: 4.0,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Percent = spread ÷ value × 100.',
            '0.4 ÷ 9.9.',
          ],
          solution: '0.4 ÷ 9.9 = 0.0404, so the spread is 4.0% of the value. A measurement good to about 4% with a phone and a ball is a solid result.',
          after: 'Quoting the percent is handy for comparing studies of different size.',
        },
      },
      {
        explain: {
          ask: 'In your own words: tell your project the way you would in a sixty-second interview answer.',
          look: ['question', 'method', 'result', 'change'],
          model: 'I wanted to see whether a phone could measure gravity. I filmed tosses of a ball beside a meter stick, read its height frame by frame into a spreadsheet and got g from the slope of its velocity, 9.9 plus or minus 0.4. If I did it again I would use a faster camera and be careful to place the scale in the ball\'s plane.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now made a real measurement, checked it and told it straight. That is physics, and it is what employers mean by "can work with data".' },
    ],
    recap: [
      'A one-page report: the question, the method, results with a labeled graph, the comparison to 9.8 and the biggest error. Lead with the answer.',
      'Report a result as value ± spread, with units and the number of trials. Say honestly what the data support, and never drop points without saying why.',
      'A résumé line starts with a verb, names the tools and gives a number. Keep the report, clip and sheet in one folder as a portfolio.',
      'In sixty seconds tell the question, the method, the result and what you would change. Next: PHYS 102, PHYS 201, PHYS 301 and the Phyphox app.',
    ],
    words: [
      { term: 'accepted value', means: 'the standard figure from careful measurements, such as 9.8 m/s² for g' },
      { term: 'caption', means: 'a line under a graph saying what it shows' },
      { term: 'portfolio', means: 'a folder of finished work you can show someone' },
      { term: 'range', means: 'the largest reading minus the smallest' },
    ],
    homework: {
      deed: 'Finish the tossed-ball report and show it to someone',
      how: '1. Make a final graph of velocity against time with labeled axes, units and a caption. 2. On one page write: the question, the method, your results line (g ± spread, number of trials), the comparison to 9.8 and your biggest error. 3. Write one résumé bullet that starts with a verb and has a number. 4. Save the report as a PDF with the clip and the spreadsheet in one folder. 5. Show it to a friend, relative or teacher, and ask what they could not follow. 6. Fix one thing they name.',
      link: 'https://phyphox.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A car goes from 10 m/s to 30 m/s in 5.0 s with steady acceleration. What is the acceleration?',
    replies: ['8.0 m/s²', '4.0 m/s²', '2.0 m/s²', '6.0 m/s²'],
    right: 1,
    why: 'a = Δv ÷ Δt = (30 − 10) ÷ 5.0 = 4.0 m/s². Dividing the final speed alone by the time would give 6.0, which ignores that the car was already moving.',
  },
  {
    ask: 'A coin is dropped down a well and splashes 3.0 s later. Ignoring air and sound, about how deep is the well?',
    replies: ['44 m', '29 m', '88 m', '15 m'],
    right: 0,
    why: 'Δx = ½ g t² = ½ × 9.8 × 9.0 = 44.1 m. The fall distance grows with the square of the time, so 3 s is not three times the 4.9 m of the first second.',
  },
  {
    ask: 'A 4.0 kg cart is pushed along a very smooth floor with a net force of 12 N. What is its acceleration?',
    replies: ['48 m/s²', '0.33 m/s²', '3.0 m/s²', '8.0 m/s²'],
    right: 2,
    why: 'F_net = ma, so a = 12 ÷ 4.0 = 3.0 m/s². Multiplying gets the wrong units, and the 48 would be N·kg, which is not an acceleration.',
  },
  {
    ask: 'A box is pushed at constant velocity across a floor by a 30 N horizontal push. What is the friction force on the box?',
    replies: ['More than 30 N', 'Less than 30 N', 'Zero, since it is moving', '30 N'],
    right: 3,
    why: 'Constant velocity means zero acceleration and zero net force, so the friction must be equal and opposite to the push: 30 N.',
  },
  {
    ask: 'A hammer hits a nail with a force of 100 N. What force does the nail exert on the hammer?',
    replies: ['0 N, since the nail does not move', '100 N, opposite in direction', 'Less than 100 N, since the nail is smaller', '100 N, in the same direction'],
    right: 1,
    why: 'Third law: the forces of the pair are equal in size and opposite in direction. The pair acts on two objects, so it never cancels. The nail still moves because other forces act on it too.',
  },
  {
    ask: 'A 2.0 kg object is lifted 3.0 m at steady speed. How much work does the lifting force do? (g = 9.8 m/s²)',
    replies: ['6.0 J', '19.6 J', '58.8 J', '29.4 J'],
    right: 2,
    why: 'At steady speed the lifting force equals the weight, 2.0 × 9.8 = 19.6 N. W = F d = 19.6 × 3.0 = 58.8 J. 6.0 J would forget gravity.',
  },
  {
    ask: 'A car’s speed rises from 10 m/s to 20 m/s. By what factor does its kinetic energy grow?',
    replies: ['2', '3', '8', '4'],
    right: 3,
    why: 'KE = ½mv², and v is squared. Twice the speed means (2)² = 4 times the kinetic energy.',
  },
  {
    ask: 'A 1.0 kg ball slides without friction from rest down a ramp, dropping 0.80 m of height. About how fast is it going at the bottom? (g = 9.8 m/s²)',
    replies: ['4.0 m/s', '7.8 m/s', '0.80 m/s', '2.8 m/s'],
    right: 0,
    why: 'v = √(2gh) = √(2 × 9.8 × 0.80) = √15.7 = 3.96, about 4.0 m/s. The 1.0 kg mass cancels from both sides of the energy equation.',
  },
  {
    ask: 'A 3.0 kg cart at 4.0 m/s hits a 1.0 kg cart at rest and the two stick together. What is their speed after?',
    replies: ['4.0 m/s', '3.0 m/s', '1.0 m/s', '12 m/s'],
    right: 1,
    why: 'Momentum before is 3.0 × 4.0 = 12 kg·m/s. The combined mass is 4.0 kg, so v′ = 12 ÷ 4.0 = 3.0 m/s.',
  },
  {
    ask: 'A 0.50 kg ball on a string swings in a circle of radius 1.0 m at 4.0 m/s. What is the tension in the string? (ignore gravity)',
    replies: ['2.0 N', '16 N', '4.0 N', '8.0 N'],
    right: 3,
    why: 'The tension supplies the center-seeking force: F = m v² ÷ r = 0.50 × 16 ÷ 1.0 = 8.0 N.',
  },
  {
    ask: 'A highway sign says 50 mph. About how fast is that in meters per second?',
    replies: ['11 m/s', '80 m/s', '22 m/s', '110 m/s'],
    right: 2,
    why: '50 ÷ 2.24 = 22 m/s. Multiplying instead of dividing by 2.24 gives 110, much too fast. A quick check: 1 m/s is about 2.2 mph.',
  },
  {
    ask: 'You toss a ball straight up at 14.7 m/s and catch it at the same height. About how long is it in the air? (g = 9.8 m/s²)',
    replies: ['3.0 s', '1.5 s', '4.5 s', '1.2 s'],
    right: 0,
    why: 'The rise takes v₀ ÷ g = 1.5 s and the fall takes the same time, so the whole flight is 2v₀ ÷ g = 3.0 s. The 1.5 s is only the way up.',
  },
  {
    ask: 'A 1.0 kg mass hangs from a string over a pulley and pulls a 4.0 kg cart on a smooth table. About what is the cart\'s acceleration? (g = 9.8 m/s²)',
    replies: ['9.8 m/s²', '2.0 m/s²', '2.5 m/s²', '0.20 m/s²'],
    right: 1,
    why: 'Both masses speed up together: a = m g ÷ (M + m) = 9.8 ÷ 5.0 = 1.96 m/s². The 2.5 forgets that the hanging mass must be accelerated too.',
  },
  {
    ask: 'A 50 kg skater at rest on ice throws a 1.0 kg ball forward at 10 m/s. At what speed does she recoil?',
    replies: ['10 m/s', '0.50 m/s', '0.10 m/s', '0.20 m/s'],
    right: 3,
    why: 'Total momentum starts at zero and stays at zero: 1.0 × 10 = 50 × v, so v = 0.20 m/s the other way.',
  },
  {
    ask: 'A car leaves a 20 m skid to a stop on a road with a drag factor of 0.80. How fast was it going as the skid began? (g = 9.8 m/s²)',
    replies: ['6.0 m/s', '12.5 m/s', '17.7 m/s', '313 m/s'],
    right: 2,
    why: 'v = √(2μgd) = √(2 × 0.80 × 9.8 × 20) = √313.6 = 17.7 m/s. The 313 is the number under the root, before the root is taken.',
  },
  {
    ask: 'A crash report says a car "was going exactly 45 mph" from one skid and a guessed road friction. What is the main problem?',
    replies: [
      'The formula needs the car\'s mass',
      'The friction value is uncertain, so an honest report gives a range',
      'Skid marks only work in the rain',
      '45 mph is too slow to measure',
    ],
    right: 1,
    why: 'The drag factor is uncertain, so the speed is too. A careful report gives a range and states its assumptions. Mass cancels out of the formula.',
  },
  {
    ask: 'An athlete is in the air for 0.40 s in a vertical jump, with legs straight at takeoff and landing. About how high is the jump? (g = 9.8 m/s²)',
    replies: ['0.20 m', '0.39 m', '0.78 m', '1.6 m'],
    right: 0,
    why: 'The rise takes 0.20 s, so v₀ = 1.96 m/s and h = v₀² ÷ 2g = 0.196 m, or g t² ÷ 8. The 0.78 m treats the whole 0.40 s as the fall time.',
  },
  {
    ask: 'A designer wants a game character\'s jump to peak at 2.0 m, 0.50 s after takeoff. What gravity setting does that need?',
    replies: ['8.0 m/s²', '4.0 m/s²', '9.8 m/s²', '16 m/s²'],
    right: 3,
    why: 'Falling 2.0 m from the top in 0.50 s means g = 2h ÷ t² = 4.0 ÷ 0.25 = 16 m/s². The 8.0 forgets the factor of 2.',
  },
  {
    ask: 'In a video study the ball\'s path is 0.5 m nearer the camera than the meter stick, which is 5.0 m away. How are the heights read off the video affected?',
    replies: [
      'They come out about 11% too large',
      'They come out about 10% too small',
      'They are unchanged',
      'They scatter randomly with no bias',
    ],
    right: 0,
    why: 'The nearer ball looks bigger than the stick by 5.0 ÷ 4.5 = 1.11, so every height reads 11% large, and g with it. It is systematic: averaging does not remove it.',
  },
  {
    ask: 'Five tosses give g = 9.6, 10.1, 9.9, 9.7 and 10.3 m/s². What is the best way to report the result?',
    replies: [
      '9.6 m/s², the lowest',
      '10.3 m/s², the highest',
      '9.9 ± 0.4 m/s², the mean and half the range',
      'Exactly 9.8 m/s², the accepted value',
    ],
    right: 2,
    why: 'The mean is 9.92 and half the range is 0.35, rounded to 0.4. Report the average with its spread. Never pick one run or swap in the textbook value.',
  },
];
