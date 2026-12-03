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
];
