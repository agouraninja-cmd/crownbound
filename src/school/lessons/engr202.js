// ENGR 202 — Dynamics. Professor Naledi Dlamini, the Flow Lab, in the Forge
// Hall. Four lessons and the final test; the shape is written at the top of
// ./index.js. Conventions throughout: SI units, g = 9.81 m/s², x to the right,
// y up, and all motion is in a plane.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'engr202-1',
    title: 'Motion of a particle in a line and a curve',
    minutes: 13,
    goals: [
      'Use the constant-acceleration equations for motion in a line',
      'Treat projectile motion as two separate motions, x and y',
      'Find the acceleration of a body moving at steady speed on a curve',
    ],
    steps: [
      {
        say: 'Welcome to Dynamics. In Statics the forces balanced. Now they do not, and things move. First we describe the motion. The why comes next.',
        board: {
          title: 'Kinematics: describing motion',
          lines: [
            'Position x: where it is',
            'Velocity v: how fast position changes (m/s)',
            'Acceleration a: how fast velocity changes (m/s²)',
            'A particle: an object small enough to treat as a point',
          ],
        },
      },
      { say: 'Velocity has a direction, so it can change even when speed does not. Acceleration is any change in velocity: speeding up, slowing down or turning.' },
      {
        say: 'When acceleration is constant, three equations cover a straight-line motion. Learn them well. You will use them for the rest of your career.',
        board: {
          title: 'Constant acceleration, in a line',
          lines: [
            'v = v₀ + a t',
            'x = x₀ + v₀ t + ½ a t²',
            'v² = v₀² + 2 a (x − x₀)',
            'Pick the one with your unknown and no variable you lack',
          ],
        },
      },
      { say: 'Direction matters. Pick a positive direction, say right or up. Slowing down then shows up as a negative acceleration.' },
      {
        check: {
          ask: 'A scooter speeds up from 4 m/s to 10 m/s in 3 s at a constant rate. How far does it travel in those 3 s?',
          replies: ['21 m', '30 m', '12 m', '18 m'],
          right: 0,
          why: 'The acceleration is 2 m/s². Then x = 4(3) + ½(2)(3²) = 12 + 9 = 21 m. The average speed is 7 m/s, and 7 × 3 = 21. Using the final speed gives 30, which is too big.',
        },
      },
      {
        say: 'Stopping distance is the classic case. The time does not matter, so use the equation without t. Take a car at 25 m/s, braking at 5 m/s².',
        board: {
          title: 'Braking to a stop',
          lines: [
            'v₀ = 25 m/s,  v = 0,  a = −5 m/s²',
            '0 = 25² + 2(−5)Δx',
            'Δx = 625 / 10 = 62.5 m',
            'Double v₀ and the distance quadruples',
          ],
        },
      },
      { say: 'That square is why speed limits matter so much near schools. At twice the speed you need four times the road to stop.' },
      { say: 'Read each problem for what you know: three of v₀, v, a, t and Δx, with one wanted. That tells you which equation to use.' },
      {
        solve: {
          title: 'Stopping distance',
          prompt: 'A car moving at 30 m/s brakes at a constant 6 m/s². How far does it travel before it stops? Use `v² = v₀² + 2aΔx`.',
          answer: 75,
          unit: 'meters',
          hints: [
            'The final speed is 0 and the acceleration is −6 m/s². Write 0 = 30² + 2(−6)Δx.',
            '0 = 900 − 12Δx, so 12Δx = 900.',
          ],
          solution: '0 = 30² + 2(−6)Δx = 900 − 12Δx. So Δx = 900 / 12 = 75 m. Check with time: t = 30/6 = 5 s, and the average speed 15 m/s × 5 s = 75 m ✓.',
          after: 'That is about 80 yards, most of a football field. Speed squared is a hard master.',
        },
      },
      {
        say: 'Now a curve. The horizontal and vertical motions of a projectile do not affect each other. Treat them as two separate problems.',
        board: {
          title: 'Projectile motion (no air)',
          lines: [
            'Horizontal: aₓ = 0, so x = vₓ t',
            'Vertical: a_y = −g = −9.81 m/s²',
            'Time is the same in both',
            'Launched flat: y₀ = h, v_y0 = 0, so t = √(2h / g)',
          ],
        },
      },
      {
        check: {
          ask: 'One ball is thrown flat off a table edge as another drops straight down from the same height. Which lands first?',
          replies: ['The thrown ball, it has more energy', 'The dropped ball, it goes straight down', 'They land together', 'It depends on the throw speed'],
          right: 2,
          why: 'Both start with zero vertical velocity and feel the same gravity, so they fall for the same time. Sideways speed changes only how far the thrown ball goes, never how long it takes.',
        },
      },
      { say: 'Real air slows a ball, so real range is shorter. We ignore drag here: fine for a dense stone, poor for a feather.' },
      {
        lab: {
          title: 'Drop and shoot',
          at: 0,
          intro: 'Come to the demonstration table. I have two steel balls: one in a spring launcher, one on a release pin. Both start at the same height, 1.2 meters.',
          steps: [
            {
              do: 'Set the launcher level at the table edge',
              see: 'Ball A sits in the launcher pointing straight out. Ball B hangs on a pin right beside it, at exactly the same height. One switch releases both at once.',
            },
            {
              do: 'Predict, then flip the switch',
              ask: 'A shoots out sideways while B drops. Which hits the floor first?',
              replies: ['A, because it is moving', 'B, it only goes down', 'They hit together'],
              right: 2,
              why: 'Vertical motion is the same for both: start at rest, accelerate down at g. The sideways launch adds horizontal motion only, so they land together.',
            },
            {
              do: 'Listen and then double the launch speed',
              see: 'You hear one single click, not two. At double speed ball A lands about twice as far from the table, and you still hear a single click.',
            },
            {
              do: 'Work out where A lands at 3 m/s',
              ask: 'The fall takes t = √(2 × 1.2 / 9.81) = 0.495 s. How far from the table edge does A land at 3 m/s?',
              replies: ['About 1.5 m', 'About 3.0 m', 'About 0.75 m'],
              right: 0,
              why: 'Horizontal speed is constant, so x = vₓ t = 3 × 0.495 = 1.48 m. The tape on the floor confirms it within a centimeter or two.',
            },
          ],
          record: 'In your own words: why do the dropped and the shot ball land together?',
          after: 'Galileo showed this four centuries ago. Two separate motions, one clock.',
        },
      },
      { say: 'That is a cannonball’s arc. A steady drift sideways plus an accelerating fall downward traces a parabola.' },
      {
        say: 'Worked example. A stone is thrown flat off a 20 meter cliff at 15 m/s. First the fall time, then the distance.',
        board: {
          title: 'Thrown flat off a cliff',
          lines: [
            't = √(2h / g) = √(2 × 20 / 9.81) = 2.02 s',
            'Range = vₓ t = 15 × 2.02 = 30.3 m',
            'Landing: v_y = g t = 19.8 m/s down',
            'Speed = √(15² + 19.8²) = 24.8 m/s',
          ],
        },
      },
      {
        solve: {
          title: 'Off the bridge',
          prompt: 'A stone is thrown horizontally at 12 m/s from a bridge 45 m above the water. How far from the bridge, horizontally, does it land? Use g = 9.81 m/s².',
          answer: 36.3,
          tolerance: 0.3,
          unit: 'meters',
          hints: [
            'First find the fall time from the height alone: t = √(2h / g).',
            't = √(90 / 9.81) = 3.03 s. Then multiply by the 12 m/s horizontal speed.',
          ],
          solution: 't = √(2 × 45 / 9.81) = √9.174 = 3.03 s. Horizontal distance = 12 × 3.029 = 36.3 m. The 12 m/s never changes in flight, because nothing pushes sideways.',
        },
      },
      {
        say: 'One more curve: a circle. Even at steady speed, velocity keeps turning, so there is acceleration. It points toward the center.',
        board: {
          title: 'Steady speed on a circle',
          lines: [
            'Acceleration points to the center',
            'a = v² / r  (m/s²)',
            '20 m/s on a 100 m curve: a = 400 / 100 = 4 m/s²',
            'Halve the radius, double the acceleration',
          ],
        },
      },
      { say: 'Something must push the car toward the center: tire friction, a banked road. With no inward force it goes straight, not around.' },
      {
        check: {
          ask: 'A car holds a steady 20 m/s around a curve of radius 50 m. What is its acceleration?',
          replies: ['0, the speed is steady', '8 m/s² toward the center', '0.4 m/s² toward the center', '400 m/s² toward the center'],
          right: 1,
          why: 'a = v² / r = 400 / 50 = 8 m/s², pointed at the center of the curve. Steady speed does not mean zero acceleration when the direction keeps changing.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a ball at the top of its flight still have acceleration, even though its vertical speed is zero?',
          example: 'Velocity is zero for an instant, but gravity still pulls. The acceleration is 9.81 m/s² down the whole time. It is the velocity that changes.',
        },
      },
      { pause: 'Questions? The big habits are these: split x and y, choose the equation by what you know, and be careful with signs.' },
    ],
    recap: [
      'Acceleration is any change in velocity. With constant a, use v = v₀ + at, x = x₀ + v₀t + ½at² and v² = v₀² + 2aΔx.',
      'A projectile is two independent motions. Horizontal speed stays constant, and vertical motion has a = −g. They share the same time.',
      'Braking distance goes up with the square of speed: double the speed, quadruple the distance.',
      'Steady speed around a circle still means acceleration, v²/r, directed at the center.',
    ],
    words: [
      { term: 'kinematics', means: 'describing motion without asking what causes it' },
      { term: 'acceleration', means: 'the rate at which velocity changes' },
      { term: 'projectile', means: 'a body moving under gravity alone after it is launched' },
      { term: 'range', means: 'the horizontal distance a projectile travels' },
      { term: 'centripetal acceleration', means: 'the v²/r acceleration toward the center of a circular path' },
    ],
    homework: {
      deed: 'Measure g by filming a dropped ball beside a tape measure',
      how: 'Tape a meter stick to a wall. Film a ball dropping from 1.5 m in slow motion at 30 or 60 frames per second. Count the frames until it lands: t = frames / fps. Then g = 2d / t². Expect about 9–10 m/s².',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'engr202-2',
    title: 'Newton’s laws and the work-energy method',
    minutes: 14,
    goals: [
      'Apply F = ma to a body using a free-body diagram',
      'Compute work, kinetic energy and potential energy',
      'Choose between the force method and the energy method',
    ],
    steps: [
      {
        say: 'Last time we described motion. Now we find its cause. Forces make acceleration. This is where your free-body diagrams from Statics come back to work.',
        board: {
          title: 'Newton’s laws',
          lines: [
            '1st: no net force, no change in velocity',
            '2nd: ΣF = m a  (newtons = kg·m/s²)',
            '3rd: forces come in equal, opposite pairs',
            'Sum the forces on ONE body, in each direction',
          ],
        },
      },
      { say: 'The second law is the workhorse. Draw the body, add every outside force, resolve into components, and set each sum equal to mass times acceleration.' },
      {
        check: {
          ask: 'A 70 kg rider stands on a scale in an elevator accelerating upward at 2 m/s². What does the scale read, in newtons?',
          replies: ['About 827 N', 'About 687 N', 'About 547 N', 'About 140 N'],
          right: 0,
          why: 'The scale force N pushes up and weight 70 × 9.81 = 687 N pulls down. N − 687 = 70 × 2, so N = 827 N. You feel heavier when accelerating upward.',
        },
      },
      {
        say: 'A classic: a block sliding down a ramp. Along the ramp gravity pulls with mg sin θ and friction pulls back with μ N, where N = mg cos θ.',
        board: {
          title: 'Block sliding down an incline',
          lines: [
            'Along the ramp: m g sin θ − μₖ m g cos θ = m a',
            'Mass cancels: a = g (sin θ − μₖ cos θ)',
            'θ = 30°, μₖ = 0.20:',
            'a = 9.81 (0.500 − 0.173) = 3.21 m/s²',
          ],
        },
      },
      {
        solve: {
          title: 'Sliding down a ramp',
          prompt: 'A crate slides down a ramp at θ = 25° with kinetic friction coefficient μₖ = 0.25. Find its acceleration down the slope, using `a = g(sin θ − μₖ cos θ)`.',
          answer: 1.92,
          tolerance: 0.03,
          unit: 'm/s²',
          hints: [
            'sin 25° = 0.4226 and cos 25° = 0.9063.',
            'a = 9.81 × (0.4226 − 0.25 × 0.9063) = 9.81 × (0.4226 − 0.2266).',
          ],
          solution: 'sin 25° = 0.4226, cos 25° = 0.9063. a = 9.81 × (0.4226 − 0.25 × 0.9063) = 9.81 × 0.1960 = 1.92 m/s². The mass dropped out, so a heavier crate slides the same way.',
        },
      },
      { say: 'Notice what dropped out: the mass. A heavy crate and a light one with the same surfaces would slide the same way down the same ramp.' },
      {
        say: 'Force methods need time and acceleration. Sometimes you want speed after some distance and nothing in between. Energy is faster then.',
      },
      {
        say: 'Work is force along the path times the distance. A force across the motion does no work. The unit is the joule. Work changes kinetic energy.',
        board: {
          title: 'Work and kinetic energy',
          lines: [
            'W = F d cos θ  (joules, J = N·m)',
            'Kinetic energy: KE = ½ m v²',
            'Work-energy: W_net = ΔKE = ½ m v² − ½ m v₀²',
            'Friction does negative work',
          ],
        },
      },
      {
        say: 'Example. You push a 10 kg box from rest with 50 N over 4 meters. Friction pulls back with 20 N. Net force 30 N, so net work 120 J.',
        board: {
          title: 'Pushing a box',
          lines: [
            'W_net = (50 − 20)(4) = 120 J',
            '120 = ½ (10) v²',
            'v² = 24, v = 4.90 m/s',
            'No time, no acceleration needed',
          ],
        },
      },
      { say: 'Check units every time: newtons times meters is joules. Carrying units catches more mistakes than anything else.' },
      {
        say: 'Gravity is special. Its work depends only on the height change, so we store it as potential energy, mgh. Then mechanical energy is conserved.',
        board: {
          title: 'Conservation of energy',
          lines: [
            'Gravitational PE = m g h',
            '½ m v₁² + m g h₁ = ½ m v₂² + m g h₂',
            'Dropped from rest through a height h:',
            'v = √(2 g h)   (mass cancels)',
          ],
        },
      },
      {
        check: {
          ask: 'Two frictionless slides start at the same height. One is steep and short, the other gentle and long. Speed at the bottom?',
          replies: ['Faster on the steep one', 'Faster on the long one', 'The same on both', 'Cannot tell without the angles'],
          right: 2,
          why: 'Only the height change matters, since gravity’s work is mgh whatever the path. Both riders reach v = √(2gh). The steep slide just takes less time.',
        },
      },
      {
        say: 'Worked example. A coaster car drops 20 m from rest with no friction. v = √(2 × 9.81 × 20) = 19.8 m/s, about 71 km/h. No curve geometry needed.',
      },
      {
        solve: {
          title: 'Coaster drop',
          prompt: 'A coaster car is released from rest and drops 45 m with negligible friction. How fast is it moving at the bottom? Use `v = √(2gh)` with g = 9.81 m/s².',
          answer: 29.7,
          tolerance: 0.2,
          unit: 'm/s',
          hints: [
            'No friction, so all the lost potential energy becomes kinetic: m g h = ½ m v².',
            '2 × 9.81 × 45 = 882.9. Take the square root.',
          ],
          solution: 'mgh = ½mv² gives v = √(2gh) = √(2 × 9.81 × 45) = √882.9 = 29.7 m/s, about 107 km/h. The mass cancels, so passengers and an empty car arrive at the same speed.',
        },
      },
      {
        say: 'Power is work per time, in watts. Lifting 100 kg by 3 m in 5 s takes 100 × 9.81 × 3 / 5 = 589 W. Or use P = F v along the motion.',
      },
      { say: 'A stretched spring stores energy too, ½kx². It works just like height does, and it returns when we study vibration.' },
      {
        explain: {
          ask: 'Explain when you would pick the work-energy method over F = ma for a problem.',
          look: ['speed', 'distance', 'time', 'force', 'energy'],
          model: 'Use work-energy when the question links speed and distance and does not ask about time. It helps most when the forces change along the way. Use F = ma when you need acceleration or time.',
        },
      },
      { say: 'And friction? It turns kinetic energy into heat, so mechanical energy is not conserved. That heat is the doorway to Thermodynamics.' },
      { pause: 'Questions? If you only keep one habit: draw the body before you write any equation.' },
    ],
    recap: [
      'ΣF = ma, applied to one body from its free-body diagram, one direction at a time.',
      'On a ramp with friction, a = g(sin θ − μₖ cos θ). The mass cancels.',
      'Work-energy: net work equals the change in ½mv². It links speed and distance without time.',
      'If only gravity works, mgh turns into ½mv²: v = √(2gh). Friction converts mechanical energy to heat.',
    ],
    words: [
      { term: 'free-body diagram', means: 'a sketch of one body with every outside force on it' },
      { term: 'work', means: 'force along the path times distance, in joules' },
      { term: 'kinetic energy', means: 'energy of motion, ½mv²' },
      { term: 'potential energy', means: 'stored energy of position, such as mgh' },
      { term: 'power', means: 'work done per unit time, in watts' },
    ],
    homework: {
      deed: 'Compute your own power climbing a flight of stairs',
      how: 'Time yourself walking up one flight at a normal pace and measure its height (about 3 m for a floor, or use a tape). Power = your mass in kg × 9.81 × height ÷ seconds. Then run it and compare. Most people see 150–400 W.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'engr202-3',
    title: 'Impulse, momentum and collisions',
    minutes: 13,
    goals: [
      'Relate impulse to a change in momentum',
      'Use conservation of momentum to solve a collision',
      'Tell elastic from inelastic collisions and find the energy lost',
    ],
    steps: [
      {
        say: 'Crashes happen too fast for forces and accelerations to be easy. But the before and after are simple. Momentum is how we jump between them.',
        board: {
          title: 'Momentum and impulse',
          lines: [
            'Momentum: p = m v  (kg·m/s)',
            'Impulse: J = F Δt  (N·s)',
            'Impulse-momentum: F Δt = m v₂ − m v₁ = Δp',
            'Velocity is a vector, so direction matters',
          ],
        },
      },
      { say: 'Newton’s second law says force is the rate of change of momentum. A force acting for a time changes momentum by exactly force times time.' },
      {
        say: 'Worked example. A 0.057 kg tennis ball is served from rest to 50 m/s. The racket touches it for 0.005 s. What was the average force?',
        board: {
          title: 'The serve',
          lines: [
            'Δp = 0.057 × 50 = 2.85 kg·m/s',
            'F = Δp / Δt = 2.85 / 0.005',
            'F = 570 N  (about 58 kg of weight)',
            'A short contact needs a large force',
          ],
        },
      },
      {
        solve: {
          title: 'Kicking a ball',
          prompt: 'A 0.43 kg soccer ball is kicked from rest to 20 m/s. The foot is in contact for 0.010 s. What is the average force on the ball? Use `F = m Δv / Δt`.',
          answer: 860,
          tolerance: 5,
          unit: 'newtons',
          hints: [
            'Change in momentum: 0.43 × 20 = 8.6 kg·m/s.',
            'Divide by the contact time: 8.6 / 0.010.',
          ],
          solution: 'Δp = m Δv = 0.43 × 20 = 8.6 kg·m/s. F = Δp / Δt = 8.6 / 0.010 = 860 N, about 88 kg of weight, for a hundredth of a second.',
        },
      },
      { say: 'Notice 860 N is only the average. The real force rises and falls during the contact, so the peak is higher.' },
      {
        check: {
          ask: 'In a crash, an airbag stretches the time your head stops from 0.01 s to 0.05 s. Its momentum change is the same. What happens to the average force?',
          replies: ['It goes up by 5 times', 'It goes down to one fifth', 'It stays the same', 'It goes down to half'],
          right: 1,
          why: 'F = Δp / Δt. Same Δp, five times the time, so one fifth the force. Crumple zones, airbags and helmets all work by lengthening the stop.',
        },
      },
      { say: 'The same idea lets you catch a fast ball: pull your hands back as it arrives. A longer stop and the sting goes away.' },
      {
        say: 'Now collisions. The forces between two bodies are equal and opposite, so the pair’s total momentum is unchanged, if nothing else pushes.',
        board: {
          title: 'Conservation of momentum',
          lines: [
            'No outside impulse: total p before = total p after',
            'm₁ v₁ + m₂ v₂ = m₁ v₁′ + m₂ v₂′',
            'Pick a positive direction and keep the signs',
            'Holds for ANY collision, even a violent one',
          ],
        },
      },
      {
        say: 'Perfectly inelastic means they stick together. A 1500 kg car at 20 m/s locks onto a parked 1000 kg car. Momentum before: 30,000.',
        board: {
          title: 'Cars that stick',
          lines: [
            '1500 × 20 + 1000 × 0 = (1500 + 1000) v',
            'v = 30,000 / 2500 = 12 m/s',
            'KE before: ½(1500)(20²) = 300,000 J',
            'KE after: ½(2500)(12²) = 180,000 J. Lost: 120,000 J',
          ],
        },
      },
      { say: 'A sense check for sticking collisions: the pair must move slower than the first body did, since the same momentum now moves more mass.' },
      {
        check: {
          ask: 'A 3 kg cart at 4 m/s hits and sticks to a stationary 1 kg cart. What is their speed together?',
          replies: ['4 m/s', '2 m/s', '1 m/s', '3 m/s'],
          right: 3,
          why: 'Momentum before: 3 × 4 = 12. After: (3 + 1) v = 12, so v = 3 m/s. The pair is slower than the first cart because it has more mass to move.',
        },
      },
      {
        say: 'Where did the 120,000 joules go? Into bending metal, sound and heat. Momentum is always conserved in a collision. Kinetic energy usually is not.',
      },
      {
        say: 'An elastic collision loses no kinetic energy. Equal masses, one at rest: they swap velocities. Real collisions fall between the extremes.',
        board: {
          title: 'Types of collision',
          lines: [
            'Perfectly inelastic: stick together, most KE lost',
            'Elastic: KE conserved, bodies bounce apart',
            'Restitution: e = (speed apart) / (speed together)',
            'e = 1 elastic, e = 0 stick, real balls between',
          ],
        },
      },
      { say: 'Momentum is a vector and energy is not. That is why direction matters in a collision, and why heads-on carts can total zero.' },
      {
        lab: {
          title: 'Carts on an air track',
          at: 0,
          intro: 'Come to the demonstration table. These carts ride on a cushion of air, so friction is almost nothing. Perfect for watching momentum.',
          steps: [
            {
              do: 'Cart A (0.5 kg) hits a resting cart B (0.5 kg), velcro side',
              ask: 'A moves at 0.6 m/s. They stick together. How fast do they go together?',
              replies: ['0.3 m/s', '0.6 m/s', '0.15 m/s'],
              right: 0,
              why: 'Momentum: 0.5 × 0.6 = 0.30. After: 1.0 kg × v = 0.30, so v = 0.3 m/s. Doubling the mass halved the speed.',
            },
            {
              do: 'Switch to spring bumpers, same masses',
              see: 'Cart A stops dead on contact and cart B glides off at nearly the full 0.6 m/s. Equal masses swapped velocities, as an elastic collision should. B is a hair slower in practice.',
            },
            {
              do: 'Make B heavier: add 0.5 kg of weights',
              ask: 'B is now 1.0 kg, stuck on velcro again, A moves at 0.6 m/s. Speed after?',
              replies: ['0.2 m/s', '0.3 m/s', '0.4 m/s'],
              right: 0,
              why: '0.5 × 0.6 = 0.30 = (0.5 + 1.0) v, so v = 0.20 m/s. The more mass A has to share its momentum with, the slower the pair.',
            },
          ],
          record: 'In your own words: what stays the same in every one of these collisions, and what changes?',
          after: 'Total momentum never changed. That is the one thing you can always count on.',
        },
      },
      {
        explain: {
          ask: 'Explain why a crumple zone saves lives, using impulse and momentum.',
          look: ['time', 'force', 'momentum', 'impulse', 'stop'],
          model: 'A car must lose its momentum in a crash. A crumple zone makes the stop take longer, and since F = Δp / Δt, a longer time means a smaller average force on the people inside.',
        },
      },
      { say: 'Crash engineers use exactly this. They also check energy: the crushed metal absorbs the lost kinetic energy so that you do not.' },
      { pause: 'Questions? The trick in every collision problem is choosing a positive direction and watching the signs.' },
    ],
    recap: [
      'Impulse equals change in momentum: F Δt = m v₂ − m v₁. A longer stop means a smaller force.',
      'With no outside impulse, total momentum is the same before and after any collision.',
      'Stuck together (perfectly inelastic): m₁v₁ + m₂v₂ = (m₁ + m₂)v, and kinetic energy is lost.',
      'Elastic collisions also conserve kinetic energy. Equal masses with one at rest swap velocities.',
    ],
    words: [
      { term: 'momentum', means: 'mass times velocity, p = mv' },
      { term: 'impulse', means: 'force times the time it acts, equal to the change in momentum' },
      { term: 'elastic collision', means: 'a collision where kinetic energy is conserved' },
      { term: 'inelastic collision', means: 'a collision where some kinetic energy is lost as heat, sound and damage' },
      { term: 'coefficient of restitution', means: 'speed of separation divided by speed of approach, between 0 and 1' },
    ],
    homework: {
      deed: 'Find a ball’s bounciness by filming it',
      how: 'Drop a ball from 1.0 m beside a tape measure and film it in slow motion. Note how high the first bounce goes. For a ball on a hard floor e = √(rebound height ÷ drop height). Try a tennis ball and a basketball and compare.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'engr202-4',
    title: 'Rotation of rigid bodies and vibration',
    minutes: 14,
    goals: [
      'Use angular velocity and acceleration with the rotation equations',
      'Apply torque = I α and rotational kinetic energy',
      'Find the natural frequency of a spring-mass system',
    ],
    steps: [
      {
        say: 'Wheels, shafts and flywheels turn instead of sliding. Rotation mirrors straight-line motion, with angle for position. Learn the swap.',
        board: {
          title: 'Rotation mirrors translation',
          lines: [
            'Angle θ (rad), ω (rad/s), α (rad/s²)',
            'ω = ω₀ + α t',
            'θ = ω₀ t + ½ α t²',
            'A point at radius r: v = r ω,  aₜ = r α,  a_c = r ω²',
          ],
        },
      },
      { say: 'Angles must be in radians. One turn is 2π radians. To change rpm to rad/s multiply by 2π/60. So 3000 rpm is about 314 rad/s.' },
      {
        check: {
          ask: 'A wheel turns at 600 rpm. What is its angular velocity in rad/s?',
          replies: ['10 rad/s', '62.8 rad/s', '600 rad/s', '3770 rad/s'],
          right: 1,
          why: '600 rev/min × 2π rad/rev ÷ 60 s/min = 62.8 rad/s. Forgetting the 60 gives 3770, and forgetting the 2π gives 10.',
        },
      },
      {
        say: 'Torque makes angular acceleration. Resistance to turning is the moment of inertia, I, which depends on where the mass sits.',
        board: {
          title: 'Newton’s second law for rotation',
          lines: [
            'Στ = I α   (N·m = kg·m² × rad/s²)',
            'Point mass at radius r: I = m r²',
            'Solid disk: I = ½ m r²',
            'Rod about its center: I = (1/12) m L²',
            'Rotational KE = ½ I ω²',
          ],
        },
      },
      { say: 'Mass far from the axis counts for much more, since r is squared. That is why a flywheel keeps its mass out on the rim.' },
      {
        say: 'Worked example. A flywheel is a solid disk, 20 kg, radius 0.5 m. A 50 N·m torque acts from rest for 3 seconds.',
        board: {
          title: 'The flywheel',
          lines: [
            'I = ½ m r² = ½ (20)(0.5²) = 2.5 kg·m²',
            'α = τ / I = 50 / 2.5 = 20 rad/s²',
            'ω = α t = 20 × 3 = 60 rad/s',
            '60 rad/s × 60 / 2π = 573 rpm',
          ],
        },
      },
      { say: 'Find I, then α from τ = Iα, then use the rotation equations just as you did for a line. Same steps, new names.' },
      {
        solve: {
          title: 'Spinning up a disk',
          prompt: 'A solid disk of mass 10 kg and radius 0.4 m starts from rest and a constant torque of 8 N·m acts on it. What is its angular velocity after 5 s, in rad/s?',
          answer: 50,
          unit: 'rad/s',
          hints: [
            'I = ½ m r² = ½ × 10 × 0.4². Then α = τ / I.',
            'I = 0.8 kg·m², so α = 8 / 0.8 = 10 rad/s². Multiply by 5 s.',
          ],
          solution: 'I = ½ (10)(0.4)² = 0.8 kg·m². α = τ / I = 8 / 0.8 = 10 rad/s². ω = α t = 10 × 5 = 50 rad/s, which is about 478 rpm.',
        },
      },
      { say: 'Everything on a wheel shares one ω, but outer points travel faster: v = rω. The rim of a tire moves faster than its hub.' },
      {
        check: {
          ask: 'Two flywheels have the same mass and radius. One is a solid disk. The other is a hoop with its mass all on the rim. Which is harder to spin up?',
          replies: ['The solid disk', 'The hoop', 'They are equal', 'Depends on the speed'],
          right: 1,
          why: 'A hoop has I = m r², twice the solid disk’s ½ m r². With the same torque the hoop accelerates half as fast, because its mass is farther out.',
        },
      },
      {
        say: 'Now vibration. Pull a mass on a spring aside and let go. The spring pushes with F = −kx, always back toward the middle.',
        board: {
          title: 'Mass on a spring',
          lines: [
            'Restoring force: F = −k x   (k in N/m)',
            'Natural frequency: ωₙ = √(k / m)   (rad/s)',
            'f = ωₙ / 2π  (hertz),   T = 1 / f',
            'Stiffer spring: faster. Heavier mass: slower',
          ],
        },
      },
      {
        say: 'Surprise: the period does not depend on how far you pull. A bigger swing moves faster, so the trip takes the same time. Pendulums too, if small.',
        board: {
          title: 'The pendulum',
          lines: [
            'Small swings: ωₙ = √(g / L)',
            'T = 2π √(L / g)',
            'L = 1 m: T = 2π √(1 / 9.81) = 2.01 s',
            'Mass does not matter at all',
          ],
        },
      },
      { say: 'Engineers use this daily: car suspensions, phone motors, machine mounts. They pick k and m to keep natural frequency somewhere safe.' },
      {
        solve: {
          title: 'A bouncing mass',
          prompt: 'A 2 kg mass hangs on a spring of stiffness 800 N/m. What is its natural frequency in hertz? Use `ωₙ = √(k/m)` and `f = ωₙ / 2π`.',
          answer: 3.18,
          tolerance: 0.03,
          unit: 'Hz',
          hints: [
            'ωₙ = √(800 / 2) = √400.',
            'ωₙ = 20 rad/s. Divide by 2π to get cycles per second.',
          ],
          solution: 'ωₙ = √(k/m) = √(800/2) = √400 = 20 rad/s. f = ωₙ / 2π = 20 / 6.283 = 3.18 Hz, so one bounce takes T = 0.314 s.',
        },
      },
      { say: 'Rotation and vibration share a language: inertia, stiffness, a restoring force. Learn it once and it repeats everywhere.' },
      {
        lab: {
          title: 'Springs and pendulums',
          at: 0,
          intro: 'Come to the demonstration table. A 0.25 kg mass hangs from a spring of stiffness 25 N/m. We will time it with a stopwatch.',
          steps: [
            {
              do: 'Pull it 3 cm down and time 10 swings',
              see: 'Ten swings take 6.3 s, so one takes 0.63 s. That matches T = 2π √(0.25 / 25) = 0.628 s.',
            },
            {
              do: 'Change the mass to 1.0 kg, four times as much',
              ask: 'Ten swings with four times the mass. About how long?',
              replies: ['25 s', '12.6 s', '6.3 s'],
              right: 1,
              why: 'T goes as √m. Four times the mass doubles the period, so 10 swings take 12.6 s. It does not take four times as long.',
            },
            {
              do: 'Pull the mass 8 cm instead of 3 cm',
              see: 'The swing is bigger and the mass moves faster through the middle, but ten swings still take about 12.6 s. Amplitude does not change the period.',
            },
            {
              do: 'Swing a 1 m pendulum with a heavy and a light bob',
              ask: 'Ten swings take about 20 s with the heavy bob. And with a light one?',
              replies: ['About 40 s', 'About 10 s', 'About 20 s'],
              right: 2,
              why: 'T = 2π √(L/g) has no mass in it. Gravity pulls harder on a heavy bob, but the heavy bob also resists acceleration more, and the two cancel exactly.',
            },
          ],
          record: 'In your own words: what makes a vibration faster, and what does not change it?',
          after: 'That is why tightening a guitar string raises its pitch: a stiffer restoring force means a faster vibration.',
        },
      },
      {
        say: 'Push a vibrating system at its natural frequency and the swings build and build. That is resonance: good in a playground swing, bad in a bridge.',
      },
      {
        note: {
          prompt: 'In your own words: how does rotation mirror straight-line motion? Name three matching pairs.',
          example: 'Position matches angle, force matches torque, mass matches moment of inertia. Also v matches ω and a matches α.',
        },
      },
      { pause: 'Questions? That is the course. Next door, Thermodynamics asks what happens to all the energy that friction turns into heat.' },
    ],
    recap: [
      'Rotation mirrors translation: ω = ω₀ + αt, τ = Iα, KE = ½Iω². Use radians, and rpm × 2π/60 gives rad/s.',
      'Moment of inertia grows with mass times radius squared. A solid disk is ½mr² and a hoop is mr².',
      'A mass on a spring vibrates at ωₙ = √(k/m). A stiffer spring is faster and a heavier mass is slower.',
      'A pendulum’s period is 2π√(L/g), with no mass in it. Driving a system at its natural frequency is resonance.',
    ],
    words: [
      { term: 'angular velocity', means: 'how fast something turns, in radians per second' },
      { term: 'torque', means: 'a turning effect, force times the distance from the axis' },
      { term: 'moment of inertia', means: 'how strongly a body resists changes in its spin' },
      { term: 'natural frequency', means: 'the rate at which a system vibrates by itself when disturbed' },
      { term: 'resonance', means: 'a large vibration when a system is driven at its natural frequency' },
    ],
    homework: {
      deed: 'Time a pendulum and check T = 2π√(L/g)',
      how: 'Hang a small weight on a 1 m string from a doorframe. Time ten full swings with a phone stopwatch, small angle. Divide by 10: expect about 2.0 s. Shorten the string to 0.25 m and predict first: it should be half as long, 1.0 s.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'engr202-5',
    title: 'Multi-stage motion and catch-up problems',
    minutes: 13,
    goals: [
      'Split a trip into stages and hand the speed from one to the next',
      'Add reaction distance to braking distance and convert units',
      'Solve a catch-up problem and an angled launch',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Now we sharpen them on messier problems: stages, two moving bodies, real units. Most errors come before the algebra.',
        board: {
          title: 'Practice: motion that changes',
          lines: [
            'Split the motion into stages',
            'Final speed of one stage = start of the next',
            'Sketch it and list what you know',
            'Sanity-check the answer before you trust it',
          ],
        },
      },
      { say: 'Take a train that speeds up and then brakes to a stop. One equation cannot cover both parts, because the acceleration changed. Do one stage at a time.' },
      {
        say: 'Worked example. A train starts from rest, speeds up at 0.5 m/s² for 40 s, then brakes at 1 m/s² until it stops. How far does it go?',
        board: {
          title: 'Train: two stages',
          lines: [
            'Stage 1: v = 0.5 × 40 = 20 m/s',
            'x₁ = ½(0.5)(40²) = 400 m',
            'Stage 2: 0 = 20² + 2(−1)x₂, so x₂ = 200 m',
            'Total: 600 m in 40 + 20 = 60 s',
          ],
        },
      },
      { say: 'Check it a second way. The speed graph climbs for 40 s and falls for 20 s, a triangle. Its area is ½ × 60 × 20 = 600 m. Two methods agree.' },
      {
        check: {
          ask: 'A cart speeds up from rest at 2 m/s² for 5 s, then coasts at constant speed for 4 s. How far does it go in all?',
          replies: ['25 m', '50 m', '65 m', '90 m'],
          right: 2,
          why: 'Stage 1: x = ½(2)(25) = 25 m, ending at 10 m/s. Stage 2: 10 × 4 = 40 m. Total 65 m. Using 10 m/s for the whole 5 s gives 50, which skips the speeding up.',
        },
      },
      {
        say: 'Second trap: units. The equations want meters and seconds. A speed in km/h must be converted first.',
        board: {
          title: 'Unit traps',
          lines: [
            'km/h ÷ 3.6 = m/s   (90 km/h = 25 m/s)',
            'Minutes to seconds, centimeters to meters',
            'Write the unit beside every number',
            'Is the answer a sensible size?',
          ],
        },
      },
      { say: 'Now a real one. A driver needs time to react before the brakes even start. In that time the car does not slow down at all.' },
      {
        say: 'Take 25 m/s with a 1.5 s reaction time and 7 m/s² of braking. The reaction part is steady speed. The braking part is the equation you know.',
        board: {
          title: 'Stopping distance',
          lines: [
            'Stopping = reaction + braking',
            'Reaction: 25 × 1.5 = 37.5 m (steady speed)',
            'Braking: 25² / (2 × 7) = 44.6 m',
            'Total about 82 m, nearly half before the brakes bite',
          ],
        },
      },
      {
        solve: {
          title: 'Stopping at 72 km/h',
          prompt: 'A car travels at 72 km/h. The driver reacts in 1.2 s, then brakes at a steady 6 m/s². What is the total stopping distance, in meters?',
          answer: 57.3,
          tolerance: 0.3,
          unit: 'meters',
          hints: [
            'Convert first: 72 km/h ÷ 3.6 = 20 m/s.',
            'Reaction: 20 × 1.2 = 24 m. Braking: 20² / (2 × 6) = 33.3 m. Add them.',
          ],
          solution: '72 km/h = 20 m/s. Reaction distance = 20 × 1.2 = 24 m. Braking distance = 400 / 12 = 33.3 m. Total = 57.3 m. Skipping the unit conversion would give an answer 3.6 times too large.',
          after: 'Notice how much of that was reaction. A phone in the hand makes it longer.',
        },
      },
      {
        check: {
          ask: 'A ball is thrown straight up at 20 m/s. With up as positive, what is its velocity 3 s later (g = 9.81)?',
          replies: ['9.4 m/s upward', '9.4 m/s downward', '49.4 m/s downward', '0 m/s'],
          right: 1,
          why: 'v = 20 − 9.81 × 3 = −9.4 m/s. With up as positive, the minus sign means downward. The ball peaked at about 2 s and is now falling.',
        },
      },
      { say: 'Signs lose the most points. Pick a positive direction, write g as −9.81, and let the answer’s sign tell you the direction. Do not guess it afterward.' },
      {
        say: 'Two bodies, one clock. A speeder passes a police car at 24 m/s. The police car starts from rest at once, at 3 m/s². When are they side by side?',
        board: {
          title: 'Catch-up',
          lines: [
            'Same time t, same position when they meet',
            'Speeder: x = 24 t',
            'Police: x = ½(3)t² = 1.5 t²',
            'Set equal: 1.5 t² = 24 t, so t = 16 s',
          ],
        },
      },
      { say: 'Two answers appear: t = 0, the start, and t = 16 s, the catch. At 16 s the police car has gone 384 m and moves at 48 m/s, double the speeder.' },
      {
        solve: {
          title: 'The runner and the cyclist',
          prompt: 'A cyclist rides past a runner at a steady 6 m/s. At that moment the runner starts from rest, accelerating at 1.5 m/s². After how many seconds does the runner catch up?',
          answer: 8,
          unit: 'seconds',
          hints: [
            'Set the distances equal: 6 t = ½(1.5) t².',
            'Divide by t: 6 = 0.75 t. The other solution, t = 0, is the start.',
          ],
          solution: 'Cyclist x = 6t. Runner x = ½(1.5)t² = 0.75t². Equal when 6t = 0.75t², so t = 6 / 0.75 = 8 s. The runner then has gone 48 m and is moving at 12 m/s, twice the cyclist’s speed.',
        },
      },
      {
        say: 'Last, a launch at an angle. Split the speed first, then treat x and y separately as you did in unit one.',
        board: {
          title: 'Launch at an angle',
          lines: [
            'vₓ = v cos θ,   v_y = v sin θ',
            'Time in the air (level ground): t = 2 v_y / g',
            'Range = vₓ × t',
            'No air resistance assumed',
          ],
        },
      },
      { say: 'Example: a ball kicked at 20 m/s and 30°. vₓ = 17.3 m/s and v_y = 10 m/s. It stays up 2.04 s and lands 35.3 m away.' },
      {
        check: {
          ask: 'Ignoring air, which pair of launch angles at the same speed lands the ball at the same range?',
          replies: ['30° and 45°', '30° and 60°', '15° and 60°', '45° and 90°'],
          right: 1,
          why: 'Range depends on sin 2θ, and angles that add up to 90° give the same value. So 30° and 60° tie. 45° gives the longest range of all.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the checks you will run on any motion answer before you trust it.',
          example: 'Units and signs right, the size is sensible, and a second method (a graph, an average speed) agrees.',
        },
      },
      { pause: 'Questions? The pattern to keep: stages, units, signs, then a second check.' },
    ],
    recap: [
      'Split a trip into stages. The last speed of one stage is the first speed of the next.',
      'Stopping distance is reaction distance at steady speed plus braking distance. Convert km/h to m/s first.',
      'For a catch-up, set the two positions equal at the same time and solve for t. Ignore the t = 0 answer.',
      'For an angled launch, split v into vₓ and v_y. The time comes from the vertical motion, the range from the horizontal.',
    ],
    words: [
      { term: 'stage', means: 'one stretch of motion with a constant acceleration' },
      { term: 'reaction distance', means: 'how far a vehicle travels before the driver’s brakes act' },
      { term: 'catch-up problem', means: 'finding when two moving bodies reach the same position' },
      { term: 'range', means: 'the horizontal distance a launched body travels' },
    ],
    homework: {
      deed: 'Measure your reaction time with a ruler and find a stopping distance',
      how: '1. Have a friend hold a 30 cm ruler vertically with its zero end between your thumb and finger. 2. They drop it without warning and you catch it; read how far it fell, d in meters. 3. Reaction time t = √(2d / 9.81); a 20 cm drop is about 0.2 s. Do 10 tries and average. 4. At 50 km/h (13.9 m/s) find how far a car goes during your reaction time. 5. Keep the table of tries and your answer.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'engr202-6',
    title: 'Newton’s second law on pulleys, ramps and curves',
    minutes: 14,
    goals: [
      'Set up F = ma for two bodies joined by a rope over a pulley',
      'Find the normal force on a ramp and the force along it',
      'Find the top speed around a flat curve from friction',
    ],
    steps: [
      {
        say: 'Practice day for F = ma. The skill is always the same: one free-body diagram per body, signs chosen, and one equation each.',
        board: {
          title: 'Practice with F = ma',
          lines: [
            'One free-body diagram per body',
            'Pick + along the direction of motion',
            'Write ΣF = ma for each body',
            'Connected bodies share one acceleration',
          ],
        },
      },
      { say: 'A rope that does not stretch makes both bodies move together. On a smooth pulley the tension is the same along the whole rope.' },
      {
        say: 'Worked example: two masses over a pulley, 5 kg and 3 kg. The heavier one goes down, so down is positive for it and up for the other.',
        board: {
          title: 'Two masses on a pulley',
          lines: [
            '5 kg, going down: 5g − T = 5a',
            '3 kg, going up: T − 3g = 3a',
            'Add: (5 − 3)g = 8a, so a = 2.45 m/s²',
            'T = 3(g + a) = 36.8 N',
          ],
        },
      },
      { say: 'Check the tension. It must sit between the two weights, 29.4 N and 49.1 N. If yours falls outside that range, you have a sign error. A free check.' },
      {
        solve: {
          title: 'Two masses on a pulley',
          prompt: 'Two masses hang from a rope over a smooth pulley: 6 kg and 2 kg. What is the acceleration? Use g = 9.81 m/s².',
          answer: 4.9,
          tolerance: 0.05,
          unit: 'm/s²',
          hints: [
            'Add the two equations so that the tension cancels: (6 − 2)g = (6 + 2)a.',
            'a = 4 × 9.81 / 8.',
          ],
          solution: 'Heavy side: 6g − T = 6a. Light side: T − 2g = 2a. Adding: 4g = 8a, so a = 4(9.81)/8 = 4.9 m/s². Half of g, because the net pull is half the total weight being moved.',
        },
      },
      { say: 'Both masses accelerate less than free fall, because each drags the other. Make the masses equal and the acceleration goes to zero.' },
      {
        say: 'A second layout: a cart on a smooth table, pulled by a hanging mass. The table holds the cart up, so only the rope pulls it sideways.',
        board: {
          title: 'Cart on a table, weight hanging',
          lines: [
            'Cart: T = M a   (the normal force cancels its weight)',
            'Hanging mass: m g − T = m a',
            'Add: m g = (M + m) a',
            'Both masses are moved, so both count in the sum',
          ],
        },
      },
      {
        solve: {
          title: 'Rope tension',
          prompt: 'A 3 kg cart on a smooth table is pulled by a rope over a pulley to a hanging 1 kg mass. What is the tension in the rope? Use g = 9.81 m/s².',
          answer: 7.36,
          tolerance: 0.05,
          unit: 'newtons',
          hints: [
            'First find a from m g = (M + m) a: a = 9.81 / 4.',
            'The cart feels only the rope: T = M a = 3 × 2.45.',
          ],
          solution: 'a = m g / (M + m) = 9.81 / 4 = 2.45 m/s². The cart: T = M a = 3 × 2.4525 = 7.36 N. Check: hanging weight is 9.81 N, and T is less because the mass is accelerating down.',
        },
      },
      {
        check: {
          ask: 'In the cart-and-hanging-mass setup, how does the rope tension compare with the hanging weight m g?',
          replies: ['Greater, since the rope pulls up', 'Equal, since the rope supports it', 'Zero, since the mass falls', 'Less, since the mass accelerates down'],
          right: 3,
          why: 'For the hanging mass, m g − T = m a. Since a is not zero, T = m(g − a), which is less than m g. Only at rest would the tension equal the weight.',
        },
      },
      {
        say: 'Now a ramp. Slopes change what the surface pushes with. Tilt the axes: one along the slope, one across it.',
        board: {
          title: 'Forces on a ramp',
          lines: [
            'Along the ramp: m g sin θ (down the slope)',
            'Across the ramp: N = m g cos θ',
            'Sliding friction: f = μ N',
            'N is NOT m g on a slope',
          ],
        },
      },
      {
        check: {
          ask: 'A 10 kg crate rests on a 30° ramp. What is the normal force from the ramp? Use g = 9.81.',
          replies: ['98 N', '49 N', '85 N', '170 N'],
          right: 2,
          why: 'N = m g cos 30° = 98.1 × 0.866 = 85 N. The full weight, 98 N, ignores the slope. The 49 N is the part along the slope, m g sin 30°.',
        },
      },
      { say: 'Will it slide at all? Tilt a ramp slowly. The crate starts to slip where tan θ = μₛ. That is how engineers measure friction between two surfaces.' },
      {
        say: 'Now a flat curve. Friction is the only force pointing toward the center, so it sets how fast a car can turn before it slides.',
        board: {
          title: 'Top speed on a flat curve',
          lines: [
            'Friction supplies the inward force',
            'μ m g = m v² / r',
            'v max = √(μ g r)',
            'Mass cancels: heavy and light slip together',
          ],
        },
      },
      { say: 'A common slip: never draw a centripetal force as an extra arrow. It is only the name for the sum of the real forces toward the center, here friction.' },
      {
        check: {
          ask: 'A wet road has μ = 0.4. What is the top speed on a flat curve of radius 50 m (g = 9.81)?',
          replies: ['20 m/s', '14 m/s', '7 m/s', '196 m/s'],
          right: 1,
          why: 'v = √(μ g r) = √(0.4 × 9.81 × 50) = √196 = 14 m/s, about 50 km/h. The 196 forgets the square root, and 20 m/s is roughly the dry-road answer.',
        },
      },
      { say: 'Banking helps. Tilt the road and the normal force also points inward, so the safe speed goes up. Highway ramps and racetracks are banked for this.' },
      {
        lab: {
          title: 'A cart pulled by a falling weight',
          at: 0,
          intro: 'Come to the demonstration table. A 0.50 kg cart rides a low-friction track, pulled by a string over a pulley to a 0.050 kg weight.',
          steps: [
            {
              do: 'Predict the acceleration',
              ask: 'Cart 0.50 kg, hanging weight 0.050 kg, no friction. What acceleration?',
              replies: ['0.89 m/s²', '0.98 m/s²', '9.81 m/s²'],
              right: 0,
              why: 'a = m g / (M + m) = 0.050 × 9.81 / 0.55 = 0.89 m/s². Leaving the hanging mass out of the total gives 0.98, and 9.81 would be free fall.',
            },
            {
              do: 'Release the cart over 0.80 m of track',
              see: 'The sensor reads about 1.35 s. The prediction is √(2 × 0.80 / 0.892) = 1.34 s. The real run is a hair slower, from a little friction in the pulley.',
            },
            {
              do: 'Add 0.050 kg to the cart, same hanging weight',
              ask: 'The cart is heavier and the pull is the same. How does the run time change?',
              replies: ['Shorter', 'The same', 'Longer'],
              right: 2,
              why: 'Acceleration falls to 0.050 × 9.81 / 0.60 = 0.82 m/s², so the 0.80 m takes about 1.40 s. Same pull, more mass to move, slower.',
            },
            {
              do: 'Hang 0.100 kg instead, with the cart at 0.50 kg',
              see: 'The pull doubles, but the acceleration rises only to about 1.6 m/s², less than double. The hanging weight is part of the mass being moved too.',
            },
          ],
          record: 'In your own words: why does acceleration rise by less than the pull when you add hanging weight?',
          after: 'The same method scales up to elevators, cranes and conveyor belts.',
        },
      },
      { say: 'The same method sizes a real hoist or elevator. Draw each body, write its equation, and let the shared acceleration tie them.' },
      {
        explain: {
          ask: 'Explain how you choose the positive direction and the signs before writing equations for a rope-and-pulley problem.',
          look: ['direction', 'positive', 'acceleration', 'tension', 'each'],
          model: 'I pick the direction each body will probably move as positive for that body. The rope makes their accelerations equal in size. I write one F = ma for each body, with tension the same in both, then add or substitute to solve.',
        },
      },
      { pause: 'Questions? Check by sense: no rope setup can accelerate faster than gravity, and a tension must fit between the weights.' },
    ],
    recap: [
      'For connected bodies, write F = ma for each one and let the rope tie their accelerations together.',
      'On a ramp, N = m g cos θ and the pull along the slope is m g sin θ. N is not m g.',
      'Friction on a flat curve gives v max = √(μ g r), independent of mass.',
      'Check by sense: the tension lies between the weights, and a is below g.',
    ],
    words: [
      { term: 'tension', means: 'the pulling force carried by a rope or cable' },
      { term: 'normal force', means: 'the push of a surface perpendicular to itself' },
      { term: 'coefficient of friction', means: 'the ratio of friction force to normal force, written μ' },
      { term: 'banking', means: 'tilting a road toward the center of a curve so that it helps turn vehicles' },
    ],
    homework: {
      deed: 'Measure friction between a book and a board by tilting',
      how: '1. Lay a smooth board flat with a hardcover book on it. 2. Raise one end slowly until the book just starts to slide, and hold it there. 3. Measure the rise h and the horizontal run d under the board. The friction coefficient μₛ = tan θ = h / d. 4. Repeat five times and average. 5. Put a towel under the book and repeat. Keep a table of your results.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'engr202-7',
    title: 'Momentum then energy: problems with two stages',
    minutes: 13,
    goals: [
      'Solve a collision with momentum and what follows it with energy',
      'Find the energy stored in a spring and the speed it gives',
      'Choose the right method for a problem and say why',
    ],
    steps: [
      {
        say: 'Many real problems are a collision followed by motion: a crash and a slide, a dart into a block that swings. Each stage has its own tool.',
        board: {
          title: 'Two stages, two tools',
          lines: [
            'Collision: momentum (energy is lost)',
            'After it: energy or forces (friction, height)',
            'The speed just after is the handoff',
            'Never use energy across the collision',
          ],
        },
      },
      { say: 'The collision is brief and violent, and much energy goes into heat and bent metal. So momentum bridges the collision, and energy takes over afterward.' },
      {
        say: 'Worked example: a ballistic pendulum. A 0.050 kg dart at 20 m/s sticks in a 0.950 kg block hanging on strings. How high does it swing?',
        board: {
          title: 'Dart into a hanging block',
          lines: [
            'Collision: 0.050 × 20 = (1.000) v, so v = 1.0 m/s',
            'Swing: ½ v² = g h',
            'h = 1.0² / (2 × 9.81) = 0.051 m',
            'KE before 10 J, after 0.5 J: 95% lost',
          ],
        },
      },
      { say: 'That 95 percent is why you cannot start with energy. Energy before and potential energy after would give a height of 1.0 m, twenty times too high.' },
      {
        check: {
          ask: 'A 2 kg lump of clay at 6 m/s sticks to a hanging 4 kg block at rest. What is the speed just after?',
          replies: ['4 m/s', '3 m/s', '2 m/s', '6 m/s'],
          right: 2,
          why: 'Momentum: 2 × 6 = (2 + 4) v, so v = 2 m/s. The 3 m/s averages the speeds without using the masses.',
        },
      },
      {
        solve: {
          title: 'The dart and the block',
          prompt: 'A 0.020 kg dart at 30 m/s sticks in a 0.980 kg block hanging on strings. How high, in centimeters, does the block rise? Use g = 9.81 m/s².',
          answer: 1.84,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            'Collision first: 0.020 × 30 = (0.020 + 0.980) v.',
            'v = 0.6 m/s. Then h = v² / (2g) = 0.36 / 19.62 meters. Change to centimeters.',
          ],
          solution: 'v = 0.020 × 30 / 1.000 = 0.6 m/s just after. Then h = v² / (2g) = 0.36 / 19.62 = 0.01835 m = 1.84 cm. A lab would read this tiny height as an angle.',
        },
      },
      { say: 'In a real lab the height comes from the swing angle: h = L(1 − cos θ). That is how people measured bullet speeds before electronic timers.' },
      {
        say: 'Now a crash and a slide. After two cars lock together they slide to a stop. Friction takes the kinetic energy away over some distance.',
        board: {
          title: 'The slide after a crash',
          lines: [
            'After the crash: speed v, friction μ m g',
            'Work-energy: μ m g d = ½ m v²',
            'd = v² / (2 μ g)   (mass cancels)',
            'v = 12 m/s, μ = 0.6: d = 144 / 11.8 = 12.2 m',
          ],
        },
      },
      {
        solve: {
          title: 'Crash, then slide',
          prompt: 'A 1200 kg car at 15 m/s hits a parked 800 kg car. They lock together and slide with μ = 0.5. How far do they slide, in meters? Use g = 9.81.',
          answer: 8.26,
          tolerance: 0.1,
          unit: 'meters',
          hints: [
            'Momentum first: 1200 × 15 = (1200 + 800) v.',
            'v = 9 m/s. Then d = v² / (2 μ g) = 81 / (2 × 0.5 × 9.81).',
          ],
          solution: 'v = 18,000 / 2,000 = 9 m/s. Then d = v² / (2μg) = 81 / 9.81 = 8.26 m. The total mass cancelled in the slide, but it set the shared speed.',
        },
      },
      { say: 'After the collision we never needed either mass. It cancels in the slide. Mass matters only in the momentum step, where it sets the shared speed.' },
      { say: 'Springs store energy too. Launchers, pogo sticks and shock absorbers all use a spring’s stored energy being released.' },
      {
        say: 'A spring stores energy as it is compressed. The energy depends on the square of the squeeze. Keep your lengths in meters.',
        board: {
          title: 'Spring energy',
          lines: [
            'Spring energy: E = ½ k x²',
            'k = 400 N/m squeezed x = 0.10 m',
            'E = ½ (400)(0.01) = 2.0 J',
            'Launch a 0.20 kg cart: v = √(2E / m) = 4.5 m/s',
          ],
        },
      },
      {
        check: {
          ask: 'A spring with k = 200 N/m is compressed 20 cm. How much energy does it store?',
          replies: ['4 J', '8 J', '40 J', '40,000 J'],
          right: 0,
          why: 'x = 0.20 m, so E = ½ (200)(0.04) = 4 J. Forgetting the ½ gives 8 J. Typing 20 for x gives 40,000 J, off by a factor of ten thousand.',
        },
      },
      { say: 'Centimeters to meters before anything else. That slip is the most common spring mistake, and it costs a factor of ten thousand.' },
      {
        say: 'So, which method? Read what the problem gives and asks. The question words point to the tool.',
        board: {
          title: 'Which method?',
          lines: [
            'Time or acceleration asked: ΣF = ma',
            'Speed and distance, no time: work-energy',
            'A brief hit or crash: momentum',
            'Hit, then slide or swing: momentum, then energy',
          ],
        },
      },
      { say: 'Practice naming the stage before you pick the method. Half of a hard problem is just seeing which tool fits.' },
      {
        check: {
          ask: 'A sled slides 30 m on level snow and stops. You want its starting speed. Which method fits best?',
          replies: ['Conservation of momentum', 'Work-energy: friction’s work equals the lost ½mv²', 'Impulse with the stopping time', 'Projectile motion'],
          right: 1,
          why: 'You know a distance and a friction force, and no time. Work-energy gives μ m g d = ½ m v², so v = √(2μgd). Momentum helps in collisions, not in a slide.',
        },
      },
      {
        explain: {
          ask: 'Explain why you cannot use conservation of energy across a collision where two objects stick together.',
          look: ['energy', 'lost', 'heat', 'momentum', 'conserved'],
          model: 'In a sticking collision some kinetic energy turns into heat, sound and damage, so mechanical energy is not conserved. Momentum is conserved, so I use it across the collision and use energy only after it.',
        },
      },
      { pause: 'Questions? Remember the order: momentum across the crash, energy for the slide or swing.' },
    ],
    recap: [
      'Across a collision use momentum. After it, use energy or forces on the new speed.',
      'After a crash, a slide obeys μ m g d = ½ m v², so d = v² / (2μg) and the mass cancels.',
      'A spring stores ½ k x². Convert centimeters to meters before you square.',
      'Pick the method by what is asked: time points to forces, distance to energy, a brief hit to momentum.',
    ],
    words: [
      { term: 'ballistic pendulum', means: 'a hanging block that catches a projectile and swings up, used to find the projectile’s speed' },
      { term: 'handoff speed', means: 'the speed just after a collision, used to start the next stage' },
      { term: 'spring constant', means: 'the force per meter of stretch, k in N/m' },
      { term: 'work-energy method', means: 'equating the net work done to the change in kinetic energy' },
    ],
    homework: {
      deed: 'Build a spreadsheet for a crash-then-slide problem and test it',
      how: '1. In Google Sheets or Excel, make input cells for the two masses, the first car’s speed and the friction coefficient μ. 2. Add formulas: the shared speed v = m₁v₁ / (m₁ + m₂), the slide d = v² / (2 μ 9.81), and the kinetic energy lost. 3. Test with the 1200 kg and 800 kg example (answer 8.26 m). 4. Try two more cases by hand and check the sheet agrees. 5. Save the file.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'engr202-8',
    title: 'Rotation and vibration: spin-up, energy and resonance',
    minutes: 14,
    goals: [
      'Convert rpm and find the time to spin up from torque and inertia',
      'Compute the energy stored in a spinning flywheel',
      'Find a natural frequency from a sag and spot resonance',
    ],
    steps: [
      {
        say: 'Practice on things that turn and shake. The method is the same as before: find the inertia, then the acceleration, then the rotation equations.',
        board: {
          title: 'Practice: turning and shaking',
          lines: [
            'rpm × 2π / 60 = rad/s',
            'τ = I α, then ω = α t',
            'Rotational KE = ½ I ω²',
            'ωₙ = √(k / m) = √(g / δ)',
          ],
        },
      },
      { say: 'Convert to radians first, always. Rotation formulas assume radians, and rpm is a convenience for people, not for equations.' },
      {
        check: {
          ask: 'A wheel of radius 0.35 m rolls at 10 m/s without slipping. About how fast does it turn?',
          replies: ['3.5 rpm', '28.6 rpm', '1,716 rpm', '273 rpm'],
          right: 3,
          why: 'ω = v / r = 10 / 0.35 = 28.6 rad/s. Multiply by 60 / 2π to get 273 rpm. The 1,716 comes from multiplying by 60 and forgetting the 2π.',
        },
      },
      {
        say: 'Worked example: a flywheel, a solid disk of 15 kg and radius 0.30 m. A motor gives 12 N·m. How long to reach 3000 rpm?',
        board: {
          title: 'Spinning up a flywheel',
          lines: [
            'I = ½ (15)(0.3²) = 0.675 kg·m²',
            'α = 12 / 0.675 = 17.8 rad/s²',
            '3000 rpm = 314 rad/s',
            't = 314 / 17.8 = 17.7 s',
          ],
        },
      },
      {
        solve: {
          title: 'Spin-up time',
          prompt: 'A rotor with I = 0.5 kg·m² gets a constant 20 N·m of torque from rest. How many seconds to reach 600 rpm? (Convert to rad/s first.)',
          answer: 1.57,
          tolerance: 0.02,
          unit: 'seconds',
          hints: [
            '600 rpm × 2π / 60 = 62.8 rad/s. And α = τ / I = 20 / 0.5.',
            'α = 40 rad/s². Then t = 62.8 / 40.',
          ],
          solution: '600 rpm = 600 × 2π/60 = 62.83 rad/s. α = τ/I = 20/0.5 = 40 rad/s². t = ω/α = 62.83/40 = 1.57 s.',
        },
      },
      { say: 'Keep track of units: torque in newton-meters, inertia in kg·m², angles in radians. A units slip often shows up as a stray factor like 2π or 60.' },
      {
        say: 'That same flywheel at full speed stores a lot of energy. The energy grows with the square of the speed.',
        board: {
          title: 'Flywheel energy',
          lines: [
            'KE = ½ I ω² = ½ (0.675)(314²)',
            '= 33,300 J, or 33 kJ',
            'The same as a 1,000 kg car at 8 m/s',
            'Double the rpm: four times the energy',
          ],
        },
      },
      { say: 'Flywheels store energy in some power systems and race cars. They need strong housings, since a failure would release all that energy at once.' },
      {
        check: {
          ask: 'A flywheel speeds up from 2000 rpm to 4000 rpm. How does its stored energy change?',
          replies: ['It doubles', 'It becomes four times larger', 'It becomes eight times larger', 'It stays the same'],
          right: 1,
          why: 'KE = ½ I ω² depends on the square of ω. Doubling the speed gives 2² = 4 times the energy.',
        },
      },
      { say: 'Real flywheels are balanced and turn in bearings. A wheel with the mass off-center shakes the whole machine, which is where vibration begins.' },
      {
        say: 'Now vibration. A weight on a spring sags until the spring’s force holds it. That sag alone tells you the natural frequency.',
        board: {
          title: 'Natural frequency from a sag',
          lines: [
            'At rest: k δ = m g, so k / m = g / δ',
            'ωₙ = √(g / δ)',
            'δ = 4 cm: ωₙ = √(9.81 / 0.04) = 15.7 rad/s',
            'f = ωₙ / 2π = 2.5 Hz',
          ],
        },
      },
      { say: 'You measured nothing but a sag. No mass or spring stiffness was needed. That is a handy field trick for suspensions and floors, where nobody knows k.' },
      {
        solve: {
          title: 'Sag to frequency',
          prompt: 'A car body sags 0.10 m on its springs when loaded. What is its natural bounce frequency, in hertz? Use ωₙ = √(g/δ) and f = ωₙ / 2π.',
          answer: 1.58,
          tolerance: 0.02,
          unit: 'Hz',
          hints: [
            'ωₙ = √(9.81 / 0.10) = √98.1.',
            'ωₙ = 9.9 rad/s. Divide by 2π to get hertz.',
          ],
          solution: 'ωₙ = √(9.81 / 0.10) = 9.905 rad/s. f = 9.905 / 6.283 = 1.58 Hz, a soft, slow bounce, about one per 0.63 s. Cars are tuned to about this range for comfort.',
        },
      },
      {
        say: 'Shake a system near its natural frequency and the motion grows large. That is resonance. Damping limits the peak but never removes it.',
        board: {
          title: 'Resonance',
          lines: [
            'Shaking at ωₙ gives a big response',
            'Machine rpm ÷ 60 = shaking frequency in Hz',
            'Keep machine speed far from ωₙ',
            'Damping limits the peak',
          ],
        },
      },
      {
        check: {
          ask: 'A motor runs at 1,200 rpm. Which mount natural frequency is closest to resonance?',
          replies: ['2 Hz', '5 Hz', '20 Hz', '60 Hz'],
          right: 2,
          why: '1,200 rpm ÷ 60 = 20 Hz. A mount with a natural frequency of 20 Hz would be driven right at resonance, and the machine would shake hard.',
        },
      },
      { say: 'Swings, tuning forks and a glass that rings at one pitch are all resonance. Push a swing at its natural rate and each push adds to the last.' },
      {
        lab: {
          title: 'Shaking a mass on a spring',
          at: 0,
          intro: 'Come to the demonstration table. A 0.25 kg mass hangs on a spring of 100 N/m, and a motor shakes the top end at a rate we can set.',
          steps: [
            {
              do: 'Work out the natural frequency first',
              ask: 'ωₙ = √(k / m) with k = 100 and m = 0.25. What is it, and in hertz?',
              replies: ['20 rad/s, 3.2 Hz', '400 rad/s, 64 Hz', '4 rad/s, 0.64 Hz'],
              right: 0,
              why: 'ωₙ = √(100 / 0.25) = √400 = 20 rad/s, and f = 20 / 2π = 3.2 Hz. The 400 is the value before the square root.',
            },
            {
              do: 'Shake at 1 Hz, well below natural',
              see: 'The mass rises and falls with the shaker by about the same amount. It follows the motion as if it were joined by a stiff link.',
            },
            {
              do: 'Raise the shaker to 3 Hz',
              see: 'The swings grow until the mass moves several times farther than the shaker does. That is resonance. The shaker barely moves but the mass flies.',
            },
            {
              do: 'Go up to 10 Hz, far above natural',
              ask: 'At 10 Hz, what does the mass do?',
              replies: ['Swings wildly', 'Barely moves while the shaker shakes', 'Moves exactly with the shaker'],
              right: 1,
              why: 'Far above the natural frequency the mass cannot keep up, so it mostly stays still. That is how isolation mounts work.',
            },
          ],
          record: 'In your own words: where should a washing machine’s mount frequency sit compared with its spin speed, and why?',
          after: 'Isolating vibration is often just a matter of choosing the right spring.',
        },
      },
      { say: 'A pendulum follows the same rule. One that ticks once a second has T = 2 s, so L = 9.81 × 4 / 39.5 = 0.99 m. Clockmakers use that.' },
      {
        note: {
          prompt: 'In your own words: list what you would measure to decide whether a machine mount might be near resonance.',
          example: 'How fast the machine runs, in Hz, and how much the mount sags under the weight. If they are close, it is a risk.',
        },
      },
      { pause: 'Questions? Keep the order straight: convert units first, then use the formula, then check the size.' },
    ],
    recap: [
      'Spin-up time is t = ω / α, with α = τ / I. Convert rpm to rad/s first.',
      'A flywheel stores ½ I ω², which grows with the square of speed.',
      'A static sag δ gives the natural frequency: ωₙ = √(g / δ).',
      'Keep a machine’s shaking frequency far from its mount’s natural frequency, or resonance builds big motion.',
    ],
    words: [
      { term: 'flywheel', means: 'a heavy spinning wheel that stores energy as rotation' },
      { term: 'static deflection', means: 'the sag of a spring under a weight at rest' },
      { term: 'resonance', means: 'large vibration when something is shaken near its natural frequency' },
      { term: 'damping', means: 'energy loss that makes vibration die away' },
    ],
    homework: {
      deed: 'Time a bouncing weight and compare it with its sag',
      how: '1. Hang a bag of rice or a bottle from a coil spring (a rubber band stretches unevenly, so expect a bigger gap). 2. Measure how far it sags under the weight, in meters (δ). 3. Predict f = (1/2π)√(9.81 / δ). 4. Pull it down a few centimeters and time 10 bounces with a phone stopwatch; f = 10 / time. 5. Compare the two and note the percent difference. Keep your numbers.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'engr202-9',
    title: 'Crash reconstruction: speed from skid marks',
    minutes: 13,
    goals: [
      'Estimate a vehicle’s speed from its skid length and the road’s friction',
      'Give the answer as a range and say what it can and cannot show',
      'Write the result as a short note to a client',
    ],
    steps: [
      {
        say: 'Your client is an insurance adjuster. A car skidded 32 m on dry asphalt and hit a pole. How fast was it going? Investigators ask this daily.',
        board: {
          title: 'The case',
          lines: [
            'Skid length: 32 m, measured with a tape',
            'Road: dry asphalt',
            'Evidence: tape or wheel, photos, the police report',
            'Question: the speed at the start of the skid',
          ],
        },
      },
      { say: 'The tools are plain: a tape or measuring wheel, photos, the police report, and often the car’s own data recorder, which many newer cars carry.' },
      {
        say: 'During a skid, friction does all the work of stopping. That is the work-energy method you used in unit two, with the friction force μ m g.',
        board: {
          title: 'Speed from a skid',
          lines: [
            'Friction work = kinetic energy lost',
            'μ m g d = ½ m v²',
            'v = √(2 μ g d)',
            'The mass cancels, so the car’s weight is not needed',
          ],
        },
      },
      { say: 'The friction value is the drag factor. For dry asphalt it is often about 0.7, but it varies. Investigators measure it on the same road if they can.' },
      {
        say: 'Put in the numbers for our case, using 0.7 as a first estimate.',
        board: {
          title: 'The first estimate',
          lines: [
            'μ = 0.7, d = 32 m',
            'v = √(2 × 0.7 × 9.81 × 32) = 21.0 m/s',
            '21.0 × 3.6 = 75 km/h (about 47 mph)',
            'Check: stopping takes 21 / 6.9 = 3 s',
          ],
        },
      },
      {
        check: {
          ask: 'The same car, on the same road, leaves a skid twice as long: 64 m. How does its starting speed compare with the 32 m case?',
          replies: ['Double', 'About 1.4 times', 'Four times', 'The same'],
          right: 1,
          why: 'v = √(2μgd), so speed grows with the square root of the distance. Doubling d multiplies v by √2, about 1.41. Skids lengthen quickly as speed rises.',
        },
      },
      {
        solve: {
          title: 'A 40 meter skid',
          prompt: 'A car leaves a 40 m skid on dry asphalt, with a drag factor of 0.7. How fast was it going when the skid began, in m/s? Use g = 9.81.',
          answer: 23.4,
          tolerance: 0.1,
          unit: 'm/s',
          hints: [
            'Use v = √(2 μ g d) with μ = 0.7, d = 40.',
            '2 × 0.7 × 9.81 × 40 = 549.4. Take the square root.',
          ],
          solution: 'v = √(2 × 0.7 × 9.81 × 40) = √549.4 = 23.4 m/s, about 84 km/h. Check: braking at μg = 6.9 m/s² from 23.4 m/s takes 3.4 s.',
        },
      },
      { say: 'One number would claim too much. The drag factor is uncertain, say 0.6 to 0.8. Run the formula at both ends and report a range.' },
      {
        say: 'Here is our case at both ends of the range.',
        board: {
          title: 'A range, not a point',
          lines: [
            'μ = 0.6: v = √(2×0.6×9.81×32) = 19.4 m/s',
            'μ = 0.8: v = √(2×0.8×9.81×32) = 22.4 m/s',
            'Report: 19 to 22 m/s (70 to 81 km/h)',
            'A skid gives a MINIMUM speed',
          ],
        },
      },
      { say: 'Why a minimum? The marks may start after the car began slowing, and it may still move at the pole. Either way it started faster than the skid shows.' },
      {
        solve: {
          title: 'Skid, then impact',
          prompt: 'A car skids 20 m on dry asphalt (drag factor 0.7) and hits a barrier at 10 m/s. How fast was it going when the skid began, in m/s? Use g = 9.81.',
          answer: 19.4,
          tolerance: 0.1,
          unit: 'm/s',
          hints: [
            'The skid took away some energy but not all: v₀² = v² + 2 μ g d.',
            'v₀² = 10² + 2 × 0.7 × 9.81 × 20 = 100 + 274.7.',
          ],
          solution: 'v₀² = v² + 2μgd = 100 + 2(0.7)(9.81)(20) = 100 + 274.7 = 374.7. So v₀ = 19.4 m/s. The 10 m/s left over at impact counts in the total, not just the skid.',
        },
      },
      { say: 'A second way to check: time. At 0.7 g the car slows at 6.9 m/s², so from 19.4 m/s a full stop would take about 2.8 s. Does that match the story?' },
      { say: 'Modern cars have anti-lock brakes. They avoid skidding and leave faint marks, so this method gets harder. Investigators use other evidence then.' },
      {
        check: {
          ask: 'A car skids downhill on a 5% grade. Compared with a level road, how does the effective drag factor change?',
          replies: ['Lower by about 0.05', 'Higher by about 0.05', 'It does not change', 'It becomes zero'],
          right: 0,
          why: 'Downhill, gravity pulls the car along, so the same friction slows it less. The effective drag factor drops by about the grade, 0.05. Uphill, gravity helps the brakes and it rises by the same.',
        },
      },
      {
        say: 'Ethics matters here. Your numbers may end up in court or decide who pays. Report what the evidence supports, no more, and state your assumptions.',
      },
      {
        check: {
          ask: 'The adjuster wants one number to quote. Your calculation gave 19 to 22 m/s as a minimum. What is the best reply?',
          replies: ['Give only 22 m/s, the biggest, to be safe', 'Give 20.5 m/s and say nothing else', 'Refuse, since the speed is not exactly known', 'Give the range, say it is a minimum, and list the assumptions'],
          right: 3,
          why: 'An honest answer carries its limits. A range with its assumptions can be defended and checked. A single number claims precision you do not have, and refusing is no help.',
        },
      },
      { say: 'Court reports in injury cases come from qualified, often licensed experts. You are learning the method, not replacing one. Know where your skill ends.' },
      {
        say: 'Finally, tell it plainly. A good note says the result, then the basis, then the limits.',
        board: {
          title: 'Note to the adjuster',
          lines: [
            'Subject: Speed estimate, Elm St. crash',
            'Skid 32 m, dry asphalt, μ assumed 0.6 to 0.8',
            'Result: at least 19 to 22 m/s (70 to 81 km/h)',
            'Limits: grade, tire wear, speed at impact',
          ],
        },
      },
      {
        explain: {
          ask: 'In two sentences, explain to the adjuster why your answer is a range and why it is a minimum.',
          look: ['range', 'minimum', 'friction', 'assumption', 'impact'],
          model: 'The friction between tires and road is not known exactly, so the speed could be anywhere in a range. It is a minimum because the car may have been slowing before the marks began and may still have been moving at impact.',
        },
      },
      { pause: 'Questions? The habit to keep: the answer, the range, and what it cannot tell you.' },
    ],
    recap: [
      'A skid gives v = √(2 μ g d). The car’s mass cancels out.',
      'Report a range from the uncertain drag factor, and say the result is a minimum speed.',
      'Add any speed left at impact: v₀² = v² + 2 μ g d.',
      'A good note gives the result, its basis and its limits, and never claims more than the evidence shows.',
    ],
    words: [
      { term: 'drag factor', means: 'the friction coefficient between sliding tires and the road' },
      { term: 'skid marks', means: 'the marks left by locked, sliding tires' },
      { term: 'event data recorder', means: 'a car’s black box that logs speed and braking just before a crash' },
      { term: 'minimum speed', means: 'the speed that the evidence shows at least, not the exact value' },
    ],
    homework: {
      deed: 'Measure friction on three surfaces and find a skid length',
      how: '1. Put a few books in a shoebox and weigh it on a kitchen or luggage scale (weight W in newtons: kilograms × 9.81). 2. With a luggage scale or a spring scale, pull the box slowly at steady speed across a table, a carpet and a driveway and read the pull F. 3. μ = F / W for each surface. 4. For each, compute the skid length from 15 m/s: d = v² / (2 μ 9.81). 5. Keep a table of your three results.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'engr202-10',
    title: 'Ride design: loops, dips and the g-forces riders feel',
    minutes: 14,
    goals: [
      'Find the slowest safe speed at the top of a loop',
      'Compute the g-force a rider feels at the bottom of a dip',
      'Explain a design choice in a short memo to a manager',
    ],
    steps: [
      {
        say: 'You work for a small amusement park. The manager asks: can a car stay on the track at the top of a loop, and what will riders feel? Safety first.',
        board: {
          title: 'The case',
          lines: [
            'A loop with a top radius of 8 m (a circle, for now)',
            'Question 1: the slowest safe speed at the top',
            'Question 2: what riders feel at the bottom',
            'Tools: track drawings and a spreadsheet',
          ],
        },
      },
      { say: 'Real designers use track drawings and a spreadsheet of points along the track: height, speed and g-force at each. We do two key checks by hand.' },
      {
        say: 'At the top the track and gravity both push the car down, toward the center of the loop. The car stays on if the track still pushes, even a little.',
        board: {
          title: 'The top of a loop',
          lines: [
            'Toward the center (down): N + m g = m v² / r',
            'About to lose contact: N = 0',
            'So the slowest safe speed: v = √(g r)',
            'The mass cancels',
          ],
        },
      },
      {
        check: {
          ask: 'A car reaches the top of a loop of radius 5 m at 6 m/s. Does it stay on the track?',
          replies: ['Yes, any speed works', 'Yes, 6 m/s is more than enough', 'No, it needs at least 7 m/s', 'No, it needs at least 25 m/s'],
          right: 2,
          why: 'The minimum is √(g r) = √(9.81 × 5) = 7.0 m/s. At 6 m/s gravity alone pulls down harder than the circle needs, so the car would leave the track.',
        },
      },
      { say: 'The track can only push on the car, never pull it. If the push you need comes out negative, the car leaves the track. That is the sign you check.' },
      {
        solve: {
          title: 'The 8 meter loop',
          prompt: 'What is the slowest speed, in m/s, a car can have at the top of a circular loop of radius 8 m and still touch the track? Use g = 9.81.',
          answer: 8.86,
          tolerance: 0.05,
          unit: 'm/s',
          hints: [
            'At the limit the track pushes with zero force, so gravity alone supplies m v² / r.',
            'v = √(g r) = √(9.81 × 8) = √78.5.',
          ],
          solution: 'With N = 0, m g = m v² / r, so v = √(g r) = √(9.81 × 8) = √78.5 = 8.86 m/s, about 32 km/h. Anything slower and the car falls off the top.',
        },
      },
      {
        say: 'How high must the car start? Energy tells you, for a sliding car that starts at rest with no friction.',
        board: {
          title: 'The start height',
          lines: [
            'm g h = m g (2r) + ½ m v²',
            'At the top v² must be at least g r',
            'So h is at least 2r + r/2 = 2.5 r',
            'r = 8 m: start at least 20 m up',
          ],
        },
      },
      { say: 'Real designers add margin. Friction and air take energy, so cars start higher. And real loops are not circles, as we will see in the g-forces.' },
      { say: 'Recall what a g means: one g is your normal weight. At two g’s you feel twice as heavy as usual, pressed hard into your seat.' },
      {
        say: 'Now the bottom. There the track pushes up, and it must hold the weight and turn the car. Riders feel both.',
        board: {
          title: 'g-force at the bottom',
          lines: [
            'N − m g = m v² / r',
            'Felt as g’s: N / (m g) = 1 + v² / (g r)',
            'From height h: v² = 2 g h, so 1 + 2h / r',
            'r = 8 m, h = 20 m: 1 + 5 = 6 g',
          ],
        },
      },
      { say: 'Six g’s is too much for riders. That is why real loops are shaped like teardrops: a big, gentle radius at the bottom and a tight one at the top.' },
      {
        check: {
          ask: 'Which change lowers the g-force at the bottom of a loop, at the same speed?',
          replies: ['A smaller radius at the bottom', 'A larger radius at the bottom', 'Starting higher', 'A heavier train'],
          right: 1,
          why: 'The g-force is 1 + v² / (g r). A larger r makes the second term smaller. The mass cancels, and starting higher raises v.',
        },
      },
      {
        solve: {
          title: 'The dip',
          prompt: 'A coaster car passes the bottom of a dip at 15 m/s. The track there has a radius of 30 m. How many g’s do riders feel? Use g = 9.81.',
          answer: 1.76,
          tolerance: 0.02,
          unit: 'g',
          hints: [
            'Felt g’s = 1 + v² / (g r).',
            'v² = 225 and g r = 9.81 × 30 = 294.3.',
          ],
          solution: 'Felt g’s = 1 + v² / (g r) = 1 + 225 / 294.3 = 1.76 g. A gentle dip. Riders feel about three quarters heavier than usual.',
        },
      },
      { say: 'Standards back this up. In the U.S., rides follow standards such as ASTM F2291, and most states inspect them. Designers do not set their own limits.' },
      {
        say: 'Safety comes from habits as much as formulas. Always check the worst case, not the average.',
        board: {
          title: 'Design for the worst case',
          lines: [
            'Check both a full and an empty train',
            'Friction and weather change real speeds',
            'Never design to the very edge',
            'Margin, backups and inspection, always',
          ],
        },
      },
      {
        check: {
          ask: 'A loop’s minimum speed is √(g r). Why would a designer still add margin?',
          replies: ['Friction and weather can make the car slower than predicted', 'Gravity changes with the weather', 'Heavier riders raise the minimum speed', 'The formula only works for small loops'],
          right: 0,
          why: 'The formula is for ideal conditions. Real cars lose speed to friction, wind and a worn track, so the margin keeps them above the minimum. Mass does not change the minimum.',
        },
      },
      {
        lab: {
          title: 'A marble on a loop track',
          at: 0,
          intro: 'Come to the demonstration table. A marble will roll down a ramp into a loop of radius 0.10 m. We will see how high it must start.',
          steps: [
            {
              do: 'Predict the least start height',
              ask: 'By the sliding rule h = 2.5 r, what height does r = 0.10 m need?',
              replies: ['0.10 m', '0.25 m', '0.50 m'],
              right: 1,
              why: 'h = 2.5 × 0.10 = 0.25 m. That is the minimum for a frictionless sliding car.',
            },
            {
              do: 'Release the marble from 0.25 m',
              see: 'It climbs the loop but peels off near the top and drops to the track. A rolling marble needs more than the sliding rule says.',
            },
            {
              do: 'Release it from 0.30 m',
              see: 'It makes the whole loop and rolls out the far side. Some energy goes into its spin, so a rolling ball needs about 2.7 r, or 0.27 m.',
            },
            {
              do: 'Think about the difference',
              ask: 'Why did the marble need more height than the sliding rule?',
              replies: ['Some energy goes into its spin', 'Gravity is weaker on a loop', 'The marble is too light'],
              right: 0,
              why: 'A rolling ball has rotational kinetic energy as well as forward motion, so less is left for climbing. The sliding rule left that out.',
            },
          ],
          record: 'In your own words: what does the marble teach you about trusting a simple formula?',
          after: 'A model gets you close. The test track tells you how close.',
        },
      },
      {
        say: 'Last, tell it to the manager. A good memo is short: what the car needs, what riders feel, and what you recommend.',
        board: {
          title: 'Memo to the manager',
          lines: [
            'Loop top: cars must exceed 8.9 m/s, with margin',
            'Start height at least 20 m; plan 24 m for margin',
            'A circle gives 6 g at the bottom: too high',
            'Recommend a teardrop shape; next, a standards check',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you design a ride for the worst case rather than the average rider and day?',
          example: 'People rely on it for their safety. One bad day costs far more than a little extra margin.',
        },
      },
      { pause: 'Questions? Keep the habit: ideal formula first, then margin, then standards.' },
    ],
    recap: [
      'At the top of a loop the car stays on if v ≥ √(g r). A negative push from the track means it has left.',
      'A frictionless sliding car needs a start height of at least 2.5 r. A rolling ball needs about 2.7 r.',
      'Felt g’s at the bottom are 1 + v² / (g r). A bigger radius lowers them, which is why loops are teardrops.',
      'Design for the worst case, add margin and follow the standards.',
    ],
    words: [
      { term: 'g-force', means: 'the push on a body measured in multiples of its own weight' },
      { term: 'normal force', means: 'the push of the track or seat perpendicular to the surface' },
      { term: 'teardrop loop', means: 'a loop with a gentle large radius at the bottom and a tight one at the top' },
      { term: 'design margin', means: 'extra capacity built in beyond what calculations require' },
    ],
    homework: {
      deed: 'Record an elevator’s acceleration and work out the g-force you felt',
      how: '1. Install a free phone-sensor app such as Phyphox and choose its acceleration experiment. 2. Hold the phone flat and still in a building elevator and record one trip. 3. Read the biggest upward acceleration a (m/s²). 4. The g-force you felt at the start was about 1 + a / 9.81. 5. Compare with the 6 g loop: what is the ratio? Keep a screenshot of the graph.',
      link: 'https://phyphox.org',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'engr202-11',
    title: 'Sizing a drive for a cart or a robot',
    minutes: 14,
    goals: [
      'Find the force needed to move a cart up a ramp and accelerate it',
      'Turn force into wheel torque and motor torque through a gearbox',
      'Check a motor’s datasheet and a battery against the load',
    ],
    steps: [
      {
        say: 'A warehouse wants a small robot cart to carry 40 kg loads up a 5° ramp. Your boss asks: will this motor and battery do the job? You size the drive.',
        board: {
          title: 'The case',
          lines: [
            'Cart 80 kg + load 40 kg = 120 kg',
            'Ramp 5°, rolling resistance about 0.03',
            'Top speed 1.5 m/s, acceleration 0.5 m/s²',
            'Tools: a spreadsheet and the motor datasheet',
          ],
        },
      },
      { say: 'Rolling resistance is a small friction on wheels, about c times the load. Perhaps 0.01 to 0.03 for hard wheels on concrete. We assume 0.03.' },
      {
        say: 'Total force at the wheels is the force to climb, the rolling resistance and the force to speed up.',
        board: {
          title: 'Force at the wheels',
          lines: [
            'F = m a + m g (sin θ + c cos θ)',
            'Steady on the ramp: 120×9.81×(0.087+0.030) = 138 N',
            'Add acceleration: 120 × 0.5 = 60 N',
            'Worst case: about 198 N',
          ],
        },
      },
      {
        check: {
          ask: 'A 50 kg cart rolls at steady speed on a flat floor with c = 0.02. What force keeps it moving? Use g = 9.81.',
          replies: ['490 N', '9.8 N', '1.0 N', '49 N'],
          right: 1,
          why: 'F = c m g = 0.02 × 50 × 9.81 = 9.8 N. On the flat there is no climbing, only rolling resistance. The 490 N is the whole weight.',
        },
      },
      { say: 'Sense check: pushing 50 kg on the flat takes only 10 N. Most of a cart’s work is the slope, not the floor.' },
      {
        solve: {
          title: 'The ramp climb',
          prompt: 'A 50 kg cart climbs a 5° ramp at steady speed, with c = 0.02. What force at the wheels is needed? Use g = 9.81 and F = m g (sin θ + c cos θ).',
          answer: 52.5,
          tolerance: 0.5,
          unit: 'newtons',
          hints: [
            'sin 5° = 0.0872 and cos 5° = 0.9962.',
            'F = 50 × 9.81 × (0.0872 + 0.02 × 0.9962) = 490.5 × 0.1071.',
          ],
          solution: 'sin 5° = 0.08716, cos 5° = 0.99619. F = 490.5 × (0.08716 + 0.01992) = 490.5 × 0.10708 = 52.5 N. The slope accounts for 43 N of it.',
        },
      },
      {
        say: 'Next, torque. The motors turn wheels, so turn the force into a torque and then reduce it through the gearbox.',
        board: {
          title: 'From force to motor torque',
          lines: [
            'Wheel torque = force × wheel radius',
            '198 N × 0.10 m = 19.8 N·m, shared by two wheels',
            'Each wheel: 9.9 N·m',
            'Gears 20:1, 85% efficient: 9.9 / (20 × 0.85) = 0.58 N·m',
          ],
        },
      },
      { say: 'A gearbox trades speed for torque. A 20:1 reduction turns the motor 20 times per wheel turn, so it needs a twentieth of the torque, plus losses.' },
      {
        solve: {
          title: 'Motor torque',
          prompt: 'A cart needs 300 N at its wheels. Two drive wheels of radius 0.15 m share it equally, each through a 15:1 gearbox that is 90% efficient. What torque must each motor give, in N·m?',
          answer: 1.67,
          tolerance: 0.02,
          unit: 'N·m',
          hints: [
            'Each wheel carries 150 N, so its torque is 150 × 0.15 = 22.5 N·m.',
            'Motor torque = 22.5 / (15 × 0.90).',
          ],
          solution: 'Per wheel: 150 N × 0.15 m = 22.5 N·m. Through the gearbox: 22.5 / (15 × 0.90) = 22.5 / 13.5 = 1.67 N·m for each motor.',
        },
      },
      { say: 'You do the same chain for any drive: force, wheel torque, gearbox, motor torque, then power. A spreadsheet just does it for many cases at once.' },
      {
        say: 'Now the datasheet. It lists two torques, and they mean different things.',
        board: {
          title: 'Reading a motor datasheet',
          lines: [
            'Continuous torque: what it can give all day',
            'Peak torque: allowed for a few seconds',
            'Rated speed and voltage',
            'Weight, and the gearbox it comes with',
          ],
        },
      },
      {
        check: {
          ask: 'A motor has 0.8 N·m continuous and 2.4 N·m peak torque. The load needs 0.5 N·m steady and 1.7 N·m for 3 s at start. Does it fit?',
          replies: ['Yes: the steady load is under continuous and the start is under peak', 'No, 1.7 is above 0.8', 'No, peak must also be under continuous', 'Yes, but only if it weighs under 10 kg'],
          right: 0,
          why: 'Steady running must stay under the continuous rating, and short peaks under the peak rating. Both hold here. Longer or repeated peaks would overheat it.',
        },
      },
      {
        say: 'Last, power and the battery. Power is force times speed, and a battery stores energy in watt-hours.',
        board: {
          title: 'Power and battery',
          lines: [
            'Power at the wheels: P = F v',
            'On the ramp at 1.5 m/s: 138 × 1.5 = 207 W',
            'Motor losses (÷ 0.85): about 243 W',
            'Battery energy (Wh) = volts × amp-hours',
          ],
        },
      },
      {
        check: {
          ask: 'A drive averages 120 W. The battery is 24 V and 10 Ah. About how long does it run?',
          replies: ['20 hours', '12 hours', '0.2 hours', '2 hours'],
          right: 3,
          why: 'The battery holds 24 × 10 = 240 Wh. At 120 W it lasts 240 / 120 = 2 hours. Real batteries give a bit less than the label says.',
        },
      },
      { say: 'Real batteries give less than the label, since they cannot be drained fully and losses add up. Engineers keep a healthy margin, not a perfect fit.' },
      { say: 'Safety matters too. A 120 kg robot can hurt someone. Safety standards cover stopping distance and emergency stops. A safety engineer signs off first.' },
      {
        say: 'Hand it over in a sizing sheet and a short email.',
        board: {
          title: 'The sizing sheet',
          lines: [
            'One row per case: flat, ramp, start',
            'Columns: force, wheel torque, motor torque, watts',
            'A verdict line: passes, and by how much',
            'Assumptions at the bottom: c = 0.03, 120 kg',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain to a manager, in plain words, why you check both continuous and peak motor torque.',
          look: ['continuous', 'peak', 'heat', 'start', 'steady'],
          model: 'A motor can give a high torque for a few seconds but would overheat if it kept it up. Steady running must stay under the continuous rating, and short starts must stay under the peak rating. I check both.',
        },
      },
      { pause: 'Questions? The chain to remember: force, torque, gearbox, power, battery, then margin.' },
    ],
    recap: [
      'Force at the wheels: F = m a + m g (sin θ + c cos θ). Most of the work on a ramp is the slope.',
      'Wheel torque is force times radius, shared among drive wheels. A gearbox divides it by the ratio and the efficiency.',
      'A datasheet’s continuous torque covers steady running, and its peak torque covers short starts.',
      'Power is F v. Battery energy is volts times amp-hours, and real runtime is less than the label.',
    ],
    words: [
      { term: 'rolling resistance', means: 'the small friction that opposes a rolling wheel, about c times the load' },
      { term: 'gear ratio', means: 'how many times the motor turns for one turn of the wheel' },
      { term: 'continuous torque', means: 'the torque a motor can give indefinitely without overheating' },
      { term: 'watt-hour', means: 'a unit of stored energy: one watt for one hour' },
    ],
    homework: {
      deed: 'Build a drive-sizing sheet and test it on three cases',
      how: '1. In Google Sheets or Excel, make inputs for mass, ramp angle, rolling resistance c, acceleration, wheel radius, gear ratio and efficiency. 2. Add formulas for force, wheel torque, motor torque and power. 3. Test: flat, a 5° ramp, and a start with acceleration. 4. Check the first case against 9.8 N from the lesson’s 50 kg example. 5. Save the file with a note of your assumptions.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'engr202-12',
    title: 'Vibration at work: mounts, balance and resonance',
    minutes: 14,
    goals: [
      'Pick a mount so a machine’s speed is far above its natural frequency',
      'Estimate how much shaking a mount passes on',
      'Find the force from an unbalanced rotor',
    ],
    steps: [
      {
        say: 'A manager says the rooftop fan makes the floor below hum. It is 150 kg, runs at 1,200 rpm and sits on springs that sag 2 cm under its weight.',
        board: {
          title: 'The case',
          lines: [
            'Fan 150 kg, 1,200 rpm = 20 Hz',
            'Springs sag 2 cm under the fan’s weight',
            'Complaint: a hum below, worst at start-up',
            'Tools: a phone accelerometer and a spreadsheet',
          ],
        },
      },
      { say: 'The plan: find the mount’s natural frequency, then compare it with the fan’s shaking frequency. Their ratio says if the mount isolates or amplifies.' },
      {
        say: 'You learned the shortcut in unit two: natural frequency from the sag alone.',
        board: {
          title: 'The mount’s frequency',
          lines: [
            'ωₙ = √(g / δ) = √(9.81 / 0.02) = 22.1 rad/s',
            'fₙ = 22.1 / 2π = 3.5 Hz',
            'Fan: 1,200 / 60 = 20 Hz',
            'Ratio r = 20 / 3.5 = 5.7',
          ],
        },
      },
      {
        say: 'The ratio tells how much of the fan’s shaking force reaches the floor. This is called the transmissibility.',
        board: {
          title: 'How much gets through',
          lines: [
            'Undamped: T = 1 / (r² − 1)',
            'r = 5.7: T = 1 / (32.5 − 1) = 0.03',
            'About 3% of the force reaches the floor',
            'Isolation works only when r is above 1.4',
          ],
        },
      },
      {
        solve: {
          title: 'The mount’s frequency',
          prompt: 'A machine mount sags 5 mm under the machine’s weight. What is its natural frequency in hertz? Use fₙ = (1/2π)√(g/δ) with g = 9.81.',
          answer: 7.05,
          tolerance: 0.05,
          unit: 'Hz',
          hints: [
            'Change 5 mm to 0.005 m first.',
            'ωₙ = √(9.81 / 0.005) = 44.3 rad/s. Divide by 2π.',
          ],
          solution: 'δ = 0.005 m. ωₙ = √(9.81/0.005) = √1962 = 44.29 rad/s. fₙ = 44.29 / 6.283 = 7.05 Hz. A stiffer mount than the fan’s 3.5 Hz.',
        },
      },
      { say: 'Soft mounts with a big sag isolate best, but they wobble in wind and under changing loads. Designers balance those two needs.' },
      {
        check: {
          ask: 'A machine’s shaking frequency is 0.9 times the natural frequency of its mount. How would you describe this?',
          replies: ['Near resonance: shaking is amplified', 'Isolating: little passes through', 'Perfect: nothing is transmitted', 'It cannot be told'],
          right: 0,
          why: 'A ratio near 1 is resonance, where the mount makes the shaking bigger, not smaller. Isolation needs a ratio above about 1.4.',
        },
      },
      { say: 'So why the hum? Each start sweeps the fan through the mount’s 3.5 Hz. For a moment the ratio is 1 and the floor rings. A quick run-up keeps it brief.' },
      { say: 'Another source is unbalance. A rotor with extra mass on one side throws a force every turn, and that force grows with the square of the speed.' },
      {
        say: 'The numbers for a small unbalanced rotor:',
        board: {
          title: 'Unbalance force',
          lines: [
            'F = m e ω²',
            'm: the extra mass, e: its distance from the axis',
            '20 g at 0.1 m, 1,800 rpm = 188 rad/s',
            'F = 0.02 × 0.1 × 188² = 71 N',
          ],
        },
      },
      {
        check: {
          ask: 'The speed of an unbalanced rotor doubles. What happens to the force it throws out?',
          replies: ['It stays the same', 'It doubles', 'It becomes four times larger', 'It becomes eight times larger'],
          right: 2,
          why: 'F = m e ω² depends on ω squared. Double the speed and the force is 2² = 4 times as big. A slight unbalance can become violent at high speed.',
        },
      },
      {
        solve: {
          title: 'How much gets through',
          prompt: 'A machine’s shaking frequency is three times its mount’s natural frequency (r = 3). Using T = 1 / (r² − 1), what percent of the force is passed to the floor?',
          answer: 12.5,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'r² = 9, so r² − 1 = 8.',
            'T = 1 / 8. Turn it into a percent.',
          ],
          solution: 'T = 1 / (3² − 1) = 1 / 8 = 0.125, which is 12.5 percent. Raising r to 5.7 cuts it to about 3 percent.',
        },
      },
      { say: 'Fixes, cheapest first: change the speed, shift the mount’s frequency with other springs, add damping, or balance the rotor with small weights.' },
      {
        say: 'Measure before you fix. A phone on the floor can record the shaking with a free app.',
        board: {
          title: 'Measure first',
          lines: [
            'Phone flat on the floor, fan running',
            'Count peaks per second to get the Hz',
            'Compare with the fan speed and mount frequency',
            'Record again after any change',
          ],
        },
      },
      {
        check: {
          ask: 'A fan runs at 20 Hz and its mount is at 3.5 Hz. A technician proposes stiffer springs with a natural frequency of 20 Hz. Is that wise?',
          replies: ['Yes, stiffer is always better', 'No, that puts the mount at resonance with the fan', 'Yes, because 20 is above 3.5', 'No, springs never matter'],
          right: 1,
          why: 'A mount at 20 Hz would match the fan’s shaking frequency exactly: resonance. The mount would amplify the vibration instead of cutting it.',
        },
      },
      { say: 'ISO standards and makers set limits for machine vibration. Check them before you call a machine too rough, and shut it down if it is unsafe.' },
      {
        say: 'Write it up for the building manager: cause, size, fix and next step.',
        board: {
          title: 'Email to the building manager',
          lines: [
            'Cause: hum at start-up, from passing 3.5 Hz',
            'At 20 Hz the mount isolates: about 3% gets through',
            'Fix: speed the start-up up, or add damping',
            'Next: a phone measurement on the floor, then recheck',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what would you check first if a machine suddenly started shaking more than before?',
          example: 'Something changed: a loose bolt, a lost balance weight, a worn mount or a new speed.',
        },
      },
      { pause: 'Questions? The order to remember: measure, compare the two frequencies, then fix the cheapest cause.' },
    ],
    recap: [
      'Compare the machine’s shaking frequency with the mount’s natural frequency fₙ = (1/2π)√(g/δ).',
      'Isolation needs a frequency ratio above about 1.4, and the force passed on is about 1 / (r² − 1).',
      'Passing through resonance at start-up gives a brief hum. Run up quickly.',
      'Unbalance force F = m e ω² grows with the square of speed. Fixes: speed, mount, damping, balancing.',
    ],
    words: [
      { term: 'isolation', means: 'a mount that keeps a machine’s shaking from reaching its surroundings' },
      { term: 'transmissibility', means: 'the fraction of a machine’s shaking force that passes through its mount' },
      { term: 'unbalance', means: 'extra mass on one side of a rotor that makes it shake as it turns' },
      { term: 'frequency ratio', means: 'the shaking frequency divided by the natural frequency' },
    ],
    homework: {
      deed: 'Measure the shaking frequency of a fan or washer with your phone',
      how: '1. Pick a washing machine whose spin setting states an rpm (many list 400 to 1,400), or any machine with a known speed. Run it empty or with a light load, and stay beside it. Divide the rpm by 60 to get Hz. 2. Install a free sensor app such as Phyphox and choose an acceleration experiment. 3. Rest the phone flat on a folded towel on the machine so it cannot slide off, record for 30 seconds, and stop the machine if it walks or shakes hard. 4. Count the peaks per second. 5. Compare with rpm ÷ 60 and write one sentence on whether they match.',
      link: 'https://phyphox.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'engr202-13',
    title: 'Plan a motion study: question, prediction, method',
    minutes: 13,
    goals: [
      'Turn a vague curiosity into a measurable question',
      'Predict the result with a model before testing',
      'Write a one-page plan that says how you will know you were right',
    ],
    steps: [
      {
        say: 'Unit four is one project, yours to keep: a motion study of a toy car rolling down a ramp, from your phone video to a one-page report.',
        board: {
          title: 'Your project: the ramp study',
          lines: [
            '13 Plan: question, prediction, method',
            '14 Do: film runs and read the data',
            '15 Check: compare, find the errors',
            '16 Finish: report, résumé line, portfolio',
          ],
        },
      },
      { say: 'Engineers plan before they test. A plan says what you want to know, what you expect, and how you will know if you were right.' },
      {
        say: 'Start with the question. A good one can be answered with a number and a unit.',
        board: {
          title: 'A measurable question',
          lines: [
            'Weak: how fast does it go?',
            'Better: what is the acceleration of my car on a ramp?',
            'Name the ramp: length, rise, surface',
            'Add a prediction you could be wrong about',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the best question for the ramp study?',
          replies: ['Is a toy car fun?', 'What is the acceleration of my toy car on a ramp of known angle?', 'Why do things fall?', 'How good is physics?'],
          right: 1,
          why: 'It can be answered with a number in m/s², it names the object, and the angle is known so you can predict the answer. The others cannot be measured.',
        },
      },
      { say: 'If you cannot picture the units of the answer, the question is not ready. Fix the question first, and the plan gets easy.' },
      {
        say: 'Now a prediction from the model you know. Gravity pulls along the slope, and rolling resistance takes a little back.',
        board: {
          title: 'The model',
          lines: [
            'a = g (sin θ − c)',
            'sin θ = rise / board length',
            'c: rolling resistance, a small number to guess',
            'Rise 0.10 m, length 1.00 m, c = 0.03: a = 0.69 m/s²',
          ],
        },
      },
      {
        solve: {
          title: 'Your prediction',
          prompt: 'A board 1.00 m long is raised 0.12 m at one end. Guess c = 0.04 for the toy car. What acceleration does a = g(sin θ − c) predict, in m/s²? Use g = 9.81.',
          answer: 0.785,
          tolerance: 0.01,
          unit: 'm/s²',
          hints: [
            'sin θ = rise / length = 0.12 / 1.00 = 0.12.',
            'a = 9.81 × (0.12 − 0.04) = 9.81 × 0.08.',
          ],
          solution: 'sin θ = 0.12 / 1.00 = 0.12. a = 9.81 × (0.12 − 0.04) = 9.81 × 0.08 = 0.785 m/s². Notice that the mass of the car does not appear.',
        },
      },
      { say: 'Notice the guess for c. You do not know it yet, and the data will help fit it later. A plan may contain a guess if it says that it is a guess.' },
      {
        say: 'Next, the method. It should be simple enough that someone else could repeat it from your page.',
        board: {
          title: 'The method',
          lines: [
            'Board on a stack of books; measure rise and length',
            'Phone on a stack, square to the track, 60 fps',
            'Ruler along the track, marks every 10 cm',
            'Five runs, same release point, no push',
          ],
        },
      },
      { say: 'Parallax is a trap. Seen from an angle, the car seems farther along than it is. Put the phone back, level with the track, and zoom in a little.' },
      {
        solve: {
          title: 'How long a run takes',
          prompt: 'The car accelerates at 0.69 m/s² from rest. How long does it take to roll 0.80 m, in seconds? Use x = ½ a t².',
          answer: 1.52,
          tolerance: 0.02,
          unit: 'seconds',
          hints: [
            'Rearrange: t = √(2x / a).',
            't = √(1.6 / 0.69) = √2.32.',
          ],
          solution: 't = √(2x / a) = √(2 × 0.80 / 0.69) = √2.319 = 1.52 s. At 60 frames per second that is about 91 frames, enough to read.',
        },
      },
      {
        check: {
          ask: 'Why does the plan call for five runs instead of one?',
          replies: ['To make the car go faster', 'Because a rule says five', 'To make the video longer', 'To see the scatter and average out small errors'],
          right: 3,
          why: 'Every run differs a little: a bump, a misread frame, the release. Several runs show how much, and the average is more reliable than any single run.',
        },
      },
      {
        say: 'Put it all on one page. A reader should see the question, the prediction and the method at a glance.',
        board: {
          title: 'The plan page',
          lines: [
            'Question and prediction (with numbers)',
            'Materials and steps',
            'What you will record, and how',
            'Safety: low ramp, clear floor, no one below',
            'Success: agree within the measurement’s doubt',
          ],
        },
      },
      { say: 'Define success before you test. If you land within your uncertainty, the model works. If not, that is a finding, not a failure.' },
      { say: 'Keep the ramp low and the floor clear, and pick a spot where a rolling car cannot bump a person or a pet.' },
      { say: 'Write numbers with units everywhere in the plan. A bare 0.69 means little. A prediction of 0.69 m/s² is something someone can test.' },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your plan in two short paragraphs. First: the question and your prediction with a number. Second: the method, and how you will know you were right.',
          starter: '',
          tests: [
            { name: 'Between 60 and 200 words', words: [60, 200] },
            { name: 'Two or three paragraphs', paragraphs: [2, 3] },
            { name: 'Names a prediction or expectation', uses: 'predict|expect', flags: 'i' },
            { name: 'Gives a number with m/s² or acceleration', uses: 'm/s|acceleration', flags: 'i' },
            { name: 'Says how you will measure (ruler, tape or video)', uses: 'ruler|tape|video|phone', flags: 'i' },
            { name: 'Mentions repeating runs', uses: 'five|5 |repeat|several|runs', flags: 'i' },
          ],
          hints: [
            'First paragraph: “I will measure the acceleration of a toy car on a ramp. I predict about … m/s².”',
            'Second paragraph: say what you will film, what you will measure with a ruler, how many runs, and what result would count as agreement.',
          ],
          solution: 'I will measure the acceleration of a toy car rolling down a board that is 1.00 m long and raised 0.12 m. Using a = g(sin θ − c) with a guessed c of 0.04, I predict about 0.79 m/s².\n\nI will film five runs at 60 frames per second with a ruler along the track, and read the time at each 10 cm mark. I expect the runs to agree within a few percent. If the average acceleration is within my measurement uncertainty of the prediction, the model works.',
          review: 'Look for a measurable question, a numeric prediction with units, a method simple enough to repeat, repeated runs and a clear success test stated before the experiment.',
          after: 'That is a real plan. Anyone could pick it up and run it, which is the point.',
        },
      },
      {
        explain: {
          ask: 'Explain why your plan states a prediction before you run the test.',
          look: ['prediction', 'compare', 'model', 'wrong', 'bias'],
          model: 'A prediction made first gives me something to compare against, so I can tell if the model is right or wrong. If I guess afterward I might explain whatever I saw and learn nothing.',
        },
      },
      { pause: 'Questions? Tonight’s task is this plan on one page, and the ramp built and measured.' },
    ],
    recap: [
      'A good question can be answered with a number and a unit, and it names the setup.',
      'Predict before you test: a = g (sin θ − c), with sin θ = rise / length and a guessed c.',
      'A plan lists the method, repeated runs, safety and what would count as success.',
      'Parallax is a trap. Put the camera back, level and square to the track.',
    ],
    words: [
      { term: 'prediction', means: 'a result worked out from a model before the test is run' },
      { term: 'parallax', means: 'an apparent shift in position caused by viewing from an angle' },
      { term: 'rolling resistance', means: 'the small friction that opposes a rolling wheel' },
      { term: 'repeatability', means: 'getting nearly the same result each time you repeat the test' },
    ],
    homework: {
      deed: 'Write your ramp-study plan and build the ramp',
      how: '1. Choose a toy car (small wheels, rolls straight) and a smooth board about 1 m long. 2. Prop one end on books. Measure the board length L and the rise h, and compute sin θ = h / L. 3. Predict a = g(sin θ − c) with a guess c = 0.03. 4. Tape marks every 10 cm along the track. 5. Write your one-page plan: question, prediction, method, safety and success test. Keep it for the next steps.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'engr202-14',
    title: 'Run it: film the car and read the numbers',
    minutes: 13,
    goals: [
      'Film a clean run and read positions and times from video frames',
      'Compute the acceleration from one position and one time',
      'Average several runs and spot a bad one',
    ],
    steps: [
      {
        say: 'Today you collect data. A clean, careful run is worth a dozen rushed ones.',
        board: {
          title: 'The run',
          lines: [
            'Ramp set, ruler in place, phone square on',
            'Film at 60 fps; release with no push',
            'Step the video frame by frame',
            'Record: frame, time, position',
          ],
        },
      },
      { say: 'A phone video at 60 frames per second gives a picture every 1/60 of a second, about 0.017 s. Slow motion at 120 fps does better, if your phone has it.' },
      { say: 'Keep the phone still on a stack of books and keep the lighting steady. If the phone moves, every reading shifts, and you cannot tell by how much.' },
      { say: 'Release the car the same way every time, from the same mark with a lifted finger, never a push. A small push is a hidden systematic error.' },
      {
        say: 'Choose frame zero: the first frame where the car begins to move. All times count from there.',
        board: {
          title: 'Frame zero',
          lines: [
            'Frame zero: the first frame the car moves',
            'Time = (frame − frame zero) / fps',
            '60 fps: one frame = 0.017 s',
            'Name each video by its run number',
          ],
        },
      },
      {
        check: {
          ask: 'A 60 fps video shows the car released at frame 12 and passing the 0.50 m mark at frame 84. What is the time?',
          replies: ['1.40 s', '1.20 s', '1.00 s', '72 s'],
          right: 1,
          why: 'The elapsed frames are 84 − 12 = 72, and 72 / 60 = 1.20 s. Using 84 / 60 = 1.4 s forgets to start the clock at frame zero.',
        },
      },
      {
        say: 'From rest, position and time give the acceleration directly. Rearrange x = ½ a t².',
        board: {
          title: 'Acceleration from one mark',
          lines: [
            'x = ½ a t², so a = 2 x / t²',
            'x = 0.50 m at t = 1.20 s',
            'a = 2(0.50) / 1.44 = 0.69 m/s²',
            'A check: a can never exceed g sin θ',
          ],
        },
      },
      {
        solve: {
          title: 'One run, one number',
          prompt: 'A 60 fps video shows the car released at frame 6 and passing the 0.40 m mark at frame 78. What acceleration does that give, in m/s²?',
          answer: 0.556,
          tolerance: 0.01,
          unit: 'm/s²',
          hints: [
            'Elapsed frames: 78 − 6 = 72, so t = 72 / 60 = 1.2 s.',
            'a = 2 x / t² = 2 × 0.40 / 1.44.',
          ],
          solution: 't = (78 − 6) / 60 = 1.2 s. a = 2x / t² = 2(0.40) / 1.44 = 0.556 m/s². The same method works for any mark along the track.',
        },
      },
      {
        say: 'A table is where it comes together. One row per mark, each giving its own value of a.',
        board: {
          title: 'One run, four marks',
          lines: [
            '0.10 m: t = 0.55 s: a = 0.66',
            '0.30 m: t = 0.95 s: a = 0.66',
            '0.50 m: t = 1.20 s: a = 0.69',
            '0.70 m: t = 1.45 s: a = 0.67',
          ],
        },
      },
      { say: 'The rows should agree with each other. A row that stands apart is a mistake: a misread frame, a bump in the track. Find it before you average.' },
      { say: 'Copy the board length and the rise into your table, with units, so that your data stands on its own when someone else reads it.' },
      {
        check: {
          ask: 'Five runs give a of 0.62, 0.60, 0.66, 0.61 and 1.10 m/s². The ramp allows at most 0.98. What do you do with 1.10?',
          replies: ['Average it in like the rest', 'Check the video for a misread frame, and drop it only with a reason', 'Delete it because it is too high', 'Round it down to 0.66'],
          right: 1,
          why: 'Above g sin θ is physically impossible here, so something is wrong with that run. Check it, note why, and then drop it. Never remove a value just because it is inconvenient.',
        },
      },
      {
        solve: {
          title: 'The average of five runs',
          prompt: 'Five runs gave accelerations of 0.62, 0.60, 0.66, 0.61 and 0.63 m/s². What is the average, in m/s²?',
          answer: 0.624,
          tolerance: 0.005,
          unit: 'm/s²',
          hints: [
            'Add them up: 0.62 + 0.60 + 0.66 + 0.61 + 0.63.',
            'The sum is 3.12. Divide by 5.',
          ],
          solution: '0.62 + 0.60 + 0.66 + 0.61 + 0.63 = 3.12. Divided by 5 runs gives 0.624 m/s². Report the spread too: 0.60 to 0.66.',
        },
      },
      {
        say: 'Report the spread beside the average. It is your measurement’s honesty.',
        board: {
          title: 'Five runs, one result',
          lines: [
            'Runs 1 to 3: 0.62, 0.60, 0.66',
            'Runs 4 and 5: 0.61, 0.63',
            'Mean 0.62, spread about ± 0.03',
            'Say how the spread was found',
          ],
        },
      },
      { say: 'Free tools help. A spreadsheet does the division for every row, and video-analysis programs like Tracker let you click along the car frame by frame.' },
      { say: 'Use every mark on the track, not just the last. More marks show a bump or a misread frame, and they let you check that a stays about the same.' },
      {
        lab: {
          title: 'Reading a ramp video',
          at: 0,
          intro: 'Come to the demonstration table. A board 1.00 m long is raised 0.10 m, and a camera is filming a car at 60 frames per second.',
          steps: [
            {
              do: 'Check the setup',
              see: 'The ruler runs along the track and the phone is square to it, far enough back to avoid parallax. The prediction is a = g sin θ at most: 0.98 m/s².',
            },
            {
              do: 'Step through to find frame zero',
              see: 'The car does not move until frame 12. That is frame zero. A run is timed from there, not from the start of the video.',
            },
            {
              do: 'Read the 0.60 m mark',
              ask: 'The car reaches 0.60 m at frame 90. How much time has passed since frame zero?',
              replies: ['1.50 s', '1.30 s', '1.20 s'],
              right: 1,
              why: '(90 − 12) / 60 = 78 / 60 = 1.30 s. Using frame 90 alone would give 1.50 s.',
            },
            {
              do: 'Work out the acceleration and c',
              ask: 'a = 2(0.60) / 1.30² = 0.71 m/s². With sin θ = 0.10, what is c = sin θ − a / g?',
              replies: ['0.028', '0.28', '0.0028'],
              right: 0,
              why: 'c = 0.10 − 0.71 / 9.81 = 0.10 − 0.0724 = 0.028. The rolling resistance is a small number, as expected.',
            },
          ],
          record: 'In your own words: how do you decide which frame is time zero, and what goes wrong if you pick it badly?',
          after: 'Now do the same with your own video, five times.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write down two things you will do to keep your own runs clean and comparable.',
          example: 'Release from the same mark with no push, keep the phone fixed, and note any bump in the track.',
        },
      },
      { pause: 'Questions? Tonight you film five runs and make the table: frame, time, position, acceleration.' },
    ],
    recap: [
      'Time each run from frame zero: t = (frame − frame zero) / fps.',
      'From rest, a = 2x / t². It can never exceed g sin θ for a ramp.',
      'Make a table with one row per mark. A row that stands apart is a mistake to find, not to average in.',
      'Report the mean and the spread of several runs.',
    ],
    words: [
      { term: 'frame rate', means: 'the number of video pictures per second, such as 60 fps' },
      { term: 'frame zero', means: 'the first frame in which the object begins to move' },
      { term: 'outlier', means: 'a measurement far from the others that deserves a second look' },
      { term: 'spread', means: 'how far the repeated measurements range around their average' },
    ],
    homework: {
      deed: 'Film five ramp runs and build your data table',
      how: '1. Set up the ramp from your plan, with a ruler along the track and the phone fixed square to it. 2. Film five runs at 60 fps (or 120 if available), releasing the car with no push. 3. For each run, find frame zero and the frame where the car passes each 10 cm mark. 4. In a spreadsheet, compute time = frames / fps and a = 2x / t² for each mark. 5. Find the mean and spread of a. Save the video names and the sheet.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'engr202-15',
    title: 'Check and improve: compare, find the errors, fix one',
    minutes: 13,
    goals: [
      'Compare a measurement with a prediction as a percent difference',
      'Estimate the timing error and decide how to cut it',
      'Straighten a graph of x against t² to read the acceleration',
    ],
    steps: [
      {
        say: 'A measurement is a result plus its doubt. Today you compare what you measured with what you predicted, and ask whether the gap means anything.',
        board: {
          title: 'Prediction against measurement',
          lines: [
            'Prediction (c = 0.03): 0.687 m/s²',
            'Measured mean: 0.624 m/s²',
            'Difference: 0.063, which is 9.2%',
            'Percent difference = gap / prediction × 100',
          ],
        },
      },
      { say: 'A gap means something only beside the uncertainty. If you measure to about 3% and differ by 9%, something real is going on.' },
      {
        say: 'Start with timing. One video frame is the smallest time you can resolve, so it sets a floor for the error.',
        board: {
          title: 'The error from timing',
          lines: [
            'One frame at 60 fps = 0.017 s',
            'a = 2x / t²: the error in a is twice the error in t',
            't = 1.30 s: 0.017 / 1.30 = 1.3% in t',
            'So about 2.6% in a, from timing alone',
          ],
        },
      },
      {
        solve: {
          title: 'Timing error at 120 fps',
          prompt: 'Your phone films at 120 fps and a run takes t = 1.30 s. A timing error of one frame gives roughly what percent error in a? (The error in a is twice the percent error in t.)',
          answer: 1.28,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'One frame is 1 / 120 s = 0.00833 s. As a percent of 1.30 s: 0.00833 / 1.30.',
            'That is 0.64% for t. Double it for a.',
          ],
          solution: 'One frame = 1/120 = 0.00833 s. Percent error in t = 0.00833 / 1.30 × 100 = 0.64%. Acceleration depends on t², so the error doubles: 1.28%. That is half the 60 fps figure.',
        },
      },
      {
        check: {
          ask: 'Which change cuts the timing error the most?',
          replies: ['Filming in slow motion, with more frames per second', 'Using a darker background', 'Using a shorter board', 'Using a heavier phone'],
          right: 0,
          why: 'More frames per second means each frame is a shorter time, so a one-frame mistake costs less. A longer run also helps, since the error is a smaller share of a longer t.',
        },
      },
      { say: 'Other errors: the angle (a rise misread by 2 mm of 120 is 1.7%), the release push, parallax and the guessed c. List them all, even the unfixable.' },
      { say: 'Systematic errors push every run the same way: a slanted ruler, a wrong rise, a guessed c. Random errors scatter the runs. Averaging fixes only those.' },
      {
        say: 'A graph can show what a table hides. Plot position against t², and a constant acceleration becomes a straight line.',
        board: {
          title: 'Straighten the graph',
          lines: [
            'x = ½ a t² is a straight line through zero in (t², x)',
            'Slope = a / 2, so a = 2 × slope',
            'Scatter and bad points show at a glance',
            'Label axes with units',
          ],
        },
      },
      {
        check: {
          ask: 'You plot x (meters) against t² (seconds squared) and the line has a slope of 0.33 m/s². What is the acceleration?',
          replies: ['0.33 m/s²', '0.165 m/s²', '0.66 m/s²', '1.32 m/s²'],
          right: 2,
          why: 'x = ½ a t², so the slope is a / 2. Then a = 2 × 0.33 = 0.66 m/s². Reading the slope as a directly is the usual slip.',
        },
      },
      { say: 'Two points from the last lesson: (t², x) = (0.30 s², 0.10 m) and (1.44 s², 0.50 m). The slope is 0.40 / 1.14 = 0.35, so a = 0.70 m/s².' },
      {
        solve: {
          title: 'How big is the gap?',
          prompt: 'The model predicted 0.80 m/s² and you measured an average of 0.72 m/s². What is the percent difference from the prediction?',
          answer: 10,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The gap is 0.80 − 0.72 = 0.08.',
            'Divide by the prediction, 0.08 / 0.80, and multiply by 100.',
          ],
          solution: 'Gap = 0.80 − 0.72 = 0.08 m/s². Percent difference = 0.08 / 0.80 × 100 = 10%. Compared with a measurement uncertainty of 3%, that is a real difference.',
        },
      },
      {
        say: 'If the gap is real, adjust the guess you doubted most. Solve the model for c.',
        board: {
          title: 'Fit the guess',
          lines: [
            'c = sin θ − a / g',
            'sin θ = 0.100, a = 0.624 m/s²',
            'c = 0.100 − 0.0636',
            'c = 0.036, a little above the guess of 0.03',
          ],
        },
      },
      { say: 'Careful: a fitted c matches by construction and absorbs wheel spin too. The honest test is new runs at another angle, predicted with the fitted c.' },
      {
        check: {
          ask: 'You measured 0.62 ± 0.03 m/s² and predicted 0.69. What is the best conclusion?',
          replies: ['The model is perfect', 'The gap is larger than the uncertainty, so look for a systematic cause', 'The measurement is wrong and should be thrown out', 'They agree, since both are near 0.65'],
          right: 1,
          why: 'The gap of 0.07 is more than twice the uncertainty of 0.03, so it is probably real. Look for a systematic cause such as the guessed c or the angle, and test it.',
        },
      },
      { say: 'Improve one thing at a time and rerun. If you change three things at once, you cannot tell which one helped.' },
      { say: 'Keep the old data. A before-and-after pair is the best evidence in your report that you found a problem and fixed it.' },
      { say: 'Write every number with its unit and the number of runs behind it. A result without those is only a hint.' },
      {
        explain: {
          ask: 'Explain the difference between random and systematic error, with one example from your ramp study.',
          look: ['random', 'systematic', 'average', 'same way', 'scatter'],
          model: 'Random errors scatter the runs both ways, like a misread frame, and averaging helps. Systematic errors push every run the same way, like a wrong rise measurement, and averaging does not fix them.',
        },
      },
      { pause: 'Questions? Tonight: compare with the prediction, graph x against t², list your errors, and fix one.' },
    ],
    recap: [
      'Percent difference is the gap divided by the prediction, times 100. It only means something beside the uncertainty.',
      'One frame is the timing floor. The error in a is twice the error in t, so more fps or a longer run helps.',
      'Plot x against t². The slope is a / 2, so a = 2 × slope, and scatter shows at once.',
      'Fit the doubtful guess, then test the fitted model on new runs. Change one thing at a time.',
    ],
    words: [
      { term: 'percent difference', means: 'the gap between measured and predicted, as a share of the prediction' },
      { term: 'systematic error', means: 'an error that pushes every measurement the same way' },
      { term: 'random error', means: 'scatter in the measurements that averages out over many runs' },
      { term: 'uncertainty', means: 'how far a measured value could be from the truth' },
    ],
    homework: {
      deed: 'Compare your runs with the prediction, graph them and fix one error',
      how: '1. Using your data table, compute the mean a and the percent difference from your prediction. 2. In a spreadsheet, plot position x (up) against t² (across) for one run, add a straight trendline through zero, and read a = 2 × slope. 3. List at least four sources of error, and mark each as random or systematic. 4. Pick one to fix, such as re-measuring the rise or filming at 120 fps, and film three more runs. 5. Save both graphs.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'engr202-16',
    title: 'Finish and show it: report, résumé line and interview',
    minutes: 13,
    goals: [
      'Write a one-page report with result, uncertainty and limits',
      'Turn the project into a résumé line and a 30-second story',
      'Name what to learn next in engineering mechanics',
    ],
    steps: [
      {
        say: 'Finish like an engineer: a one-page report anyone can read. You already have the plan, the data and the comparison. Now you tell it clearly.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title: what you studied',
            'Question and prediction',
            'Method, in two or three lines',
            'Result with units, uncertainty and a figure',
            'Comparison, limits, what you would change',
          ],
        },
      },
      { say: 'Lead with the result. The reader should know in the first lines what you found. Put the method after, short enough that someone could repeat it.' },
      {
        say: 'A good result sentence has the number, the unit, the doubt and the comparison.',
        board: {
          title: 'The result sentence',
          lines: [
            'Weak: “The car sped up.”',
            'Strong: “a = 0.62 ± 0.03 m/s² over five runs.”',
            'Then: “The model predicted 0.69; a fitted c = 0.036 fits.”',
            'Number, unit, doubt and comparison, together',
          ],
        },
      },
      {
        check: {
          ask: 'Which result line is strongest?',
          replies: ['The car went pretty fast', 'a = 0.62 ± 0.03 m/s² over five runs, against a predicted 0.69', 'I think the answer is about 0.6', 'The experiment worked'],
          right: 1,
          why: 'It has the number, the unit, the uncertainty, how many runs and the comparison with the prediction. The others cannot be checked or repeated.',
        },
      },
      {
        solve: {
          title: 'The fitted friction',
          prompt: 'A board raised 0.12 m over 1.00 m gave a measured a = 0.70 m/s². Using c = sin θ − a / g with g = 9.81, what is the fitted c?',
          answer: 0.049,
          tolerance: 0.001,
          hints: [
            'sin θ = 0.12 / 1.00 = 0.12.',
            'a / g = 0.70 / 9.81 = 0.0714. Subtract from 0.12.',
          ],
          solution: 'sin θ = 0.12. a / g = 0.70 / 9.81 = 0.0714. c = 0.12 − 0.0714 = 0.0486, about 0.049. A bit bigger than the 0.04 guess, which fits a toy with a little axle friction.',
        },
      },
      { say: 'The figure is half the report. Label the axes with units, plot every point, and draw the line. A plot of x against t² says more than a table.' },
      {
        say: 'Now the résumé. One bullet: a verb, what you did, how, and the result with a number.',
        board: {
          title: 'The résumé bullet',
          lines: [
            'Verb + what + method + result with a number',
            'Measured and modeled a toy car on a ramp',
            'from 60 fps video; predicted its acceleration',
            'with Newton’s laws and matched it within 10%',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: ['Responsible for a physics project', 'Did an experiment with a car and a ramp', 'Measured a ramp-rolling car at 60 fps; model matched within 10%', 'Worked hard on motion'],
          right: 2,
          why: 'It begins with a verb, says how it was done and gives a number. The others say nothing a reader can check.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your ramp study. Begin with a verb, say what you did, and give the result with a number.',
          starter: 'Responsible for a physics project about a car.',
          tests: [
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Starts with a doing word like measured, modeled or tested', uses: '^\\s*(measured|modeled|modelled|predicted|filmed|analyzed|analysed|tested|compared|designed|built)', flags: 'i' },
            { name: 'Avoids “responsible for”, “worked on” and “helped with”', lacks: 'responsible for|worked on|helped with', flags: 'i' },
          ],
          hints: [
            'Start with a verb in the past tense: Measured, Modeled, Tested or Compared.',
            'End with a result in numbers: a percent match, an acceleration with its uncertainty, or the number of runs.',
          ],
          solution: 'Measured and modeled a toy car rolling down a ramp from 60 fps phone video; predicted its acceleration with Newton’s second law and matched it within 10% over five runs.',
          review: 'Look for a past-tense action verb, what was done and how, and a concrete number. Avoid vague phrases like “responsible for.”',
          after: 'That line tells a reader what you can do. Add it to your résumé.',
        },
      },
      { say: 'A portfolio entry and a résumé bullet say the same thing at different lengths. Keep both, and use the short one when space is tight.' },
      { say: 'Count what you practiced: dynamics, a spreadsheet, uncertainty and clear writing. All of it carries over to other projects and jobs.' },
      {
        say: 'In an interview, tell it in thirty seconds. Four parts, in order.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Goal: what I wanted to know',
            'Action: what I built and measured',
            'Result: the number, and the surprise',
            'Next: what I would change',
          ],
        },
      },
      { say: 'Interviewers like the surprise. Say what the data did that you did not expect, like a bigger rolling resistance than guessed, and what you did.' },
      {
        check: {
          ask: 'An interviewer asks what you would do differently. Which answer is best?',
          replies: ['Nothing; it was already perfect', 'Buy a more expensive phone', 'Use a heavier car', 'Film at 120 fps and test a second ramp angle to cut timing error and test the model'],
          right: 3,
          why: 'It names a real limit of the project and a specific fix. A heavier car does not change the result, and perfection is not believable.',
        },
      },
      { say: 'Show the work in one folder: the plan, the data sheet, the figure, the report and a photo of your setup. A portfolio is just evidence in one place.' },
      { say: 'Send it to one person, such as a teacher or a friend who knows science. Ask for one question your page did not answer, then improve the page.' },
      { say: 'What next? Try a pendulum or a spring with the same method. Then ENGR 203 for heat and engines, and ENGR 204 for how materials bend.' },
      {
        explain: {
          ask: 'Tell the story of your project in 30 seconds: goal, action, result and next step.',
          look: ['goal', 'measured', 'result', 'prediction', 'next'],
          model: 'I wanted to know how fast a toy car speeds up on a ramp. I filmed five runs and compared them with a Newton’s-law prediction. The average matched within about 10%, and a fitted rolling resistance explained the gap. Next I would film at 120 fps and test another angle.',
        },
      },
      { pause: 'Questions? Tonight: finish the one-page report, write the bullet and send it to someone.' },
    ],
    recap: [
      'A one-page report leads with the result: number, unit, uncertainty and the comparison with the prediction.',
      'The figure is half the report: x against t², labeled axes, every point plotted.',
      'A résumé bullet is a verb, what you did, how, and a result with a number.',
      'Tell the project in thirty seconds: goal, action, result with the surprise, and what you would change.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that shows what you can do' },
      { term: 'résumé bullet', means: 'one line on a résumé that states an action and its result' },
      { term: 'fitted value', means: 'a number chosen so that a model matches the measured data' },
      { term: 'limitation', means: 'a weakness of a study that you name honestly' },
    ],
    homework: {
      deed: 'Finish your report, write your résumé line and send it to someone',
      how: '1. Write your one-page report: title, question and prediction, method, result with units and uncertainty, a figure of x against t², comparison and limits. 2. Write one résumé bullet using the formula from the lesson and a number from your data. 3. Practice the 30-second story aloud once. 4. Put the plan, data, figure, report and a setup photo in one folder. 5. Send the report to a teacher or friend and ask for one question you could not answer.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A car moving at 10 m/s accelerates at a constant 2 m/s² for 5 s. What is its speed at the end?',
    replies: ['12 m/s', '15 m/s', '20 m/s', '30 m/s'],
    right: 2,
    why: 'v = v₀ + at = 10 + 2 × 5 = 20 m/s. Adding the 5 s to the speed gives 15, which ignores the acceleration.',
  },
  {
    ask: 'A rock is thrown straight up. At the very top of its flight, what are its velocity and acceleration (no air)?',
    replies: ['Velocity 0, acceleration 0', 'Velocity 0, acceleration 9.81 m/s² down', 'Velocity up, acceleration 9.81 m/s² up', 'Velocity 0, acceleration 9.81 m/s² up'],
    right: 1,
    why: 'Gravity never switches off. At the top the velocity is instantly zero but is still changing at 9.81 m/s² downward, which is why the rock comes back down.',
  },
  {
    ask: 'A ball rolls off a table 5 m high at 10 m/s sideways. About how far from the base of the table does it land? (g = 9.81, no air)',
    replies: ['5 m', '20 m', '50 m', '10.1 m'],
    right: 3,
    why: 'Fall time t = √(2 × 5 / 9.81) = 1.01 s. Horizontal distance = 10 × 1.01 = 10.1 m. The sideways speed stays constant in flight.',
  },
  {
    ask: 'A cyclist rides at a steady 10 m/s around a curve of radius 25 m. What is the magnitude of the acceleration?',
    replies: ['4 m/s²', '0.4 m/s²', '250 m/s²', '0 m/s²'],
    right: 0,
    why: 'a = v² / r = 100 / 25 = 4 m/s², directed toward the center of the curve. Steady speed does not mean zero acceleration on a curve.',
  },
  {
    ask: 'A 5 kg block is pulled across a floor with a 30 N horizontal force. Friction is 10 N. What is its acceleration?',
    replies: ['6 m/s²', '8 m/s²', '4 m/s²', '2 m/s²'],
    right: 2,
    why: 'Net force = 30 − 10 = 20 N. a = F / m = 20 / 5 = 4 m/s². The 6 comes from forgetting the friction.',
  },
  {
    ask: 'A 2 kg ball is dropped from rest and falls 5 m with negligible air drag. How fast is it moving just before it lands?',
    replies: ['9.9 m/s', '4.9 m/s', '49 m/s', '19.8 m/s'],
    right: 0,
    why: 'v = √(2gh) = √(2 × 9.81 × 5) = 9.9 m/s. The mass cancels, so a 20 kg ball would land at the same speed.',
  },
  {
    ask: 'A 0.5 kg ball hits a wall at 10 m/s and bounces straight back at 10 m/s. The contact lasts 0.01 s. What is the average force?',
    replies: ['0 N', '500 N', '100 N', '1,000 N'],
    right: 3,
    why: 'Δp = 0.5 × 10 − 0.5 × (−10) = 10 kg·m/s. F = Δp / Δt = 10 / 0.01 = 1,000 N. The reversal of direction counts double, which is why 500 is wrong.',
  },
  {
    ask: 'A 2 kg cart at 6 m/s hits and sticks to a stationary 4 kg cart. What is the speed of the pair after the collision?',
    replies: ['3 m/s', '2 m/s', '4 m/s', '6 m/s'],
    right: 1,
    why: 'Momentum is conserved: 2 × 6 = 12 = (2 + 4) v, so v = 2 m/s. Kinetic energy is not conserved here. The 3 m/s comes from averaging the two speeds, which ignores the masses.',
  },
  {
    ask: 'A solid disk flywheel has mass 6 kg and radius 0.5 m. What is its moment of inertia about its center?',
    replies: ['1.5 kg·m²', '3.0 kg·m²', '0.75 kg·m²', '0.375 kg·m²'],
    right: 2,
    why: 'For a solid disk I = ½ m r² = ½ × 6 × 0.25 = 0.75 kg·m². Using m r² gives 1.5, which is a hoop’s value.',
  },
  {
    ask: 'A 4 kg mass hangs on a spring with stiffness 100 N/m. What is the natural frequency in rad/s?',
    replies: ['5 rad/s', '25 rad/s', '0.2 rad/s', '10 rad/s'],
    right: 0,
    why: 'ωₙ = √(k / m) = √(100 / 4) = √25 = 5 rad/s. The square root matters: 25 is k / m without it.',
  },
  {
    ask: 'A tram speeds up from rest at 2 m/s² for 6 s, then brakes at 3 m/s² until it stops. How far does it travel in all?',
    replies: ['36 m', '48 m', '60 m', '72 m'],
    right: 2,
    why: 'Stage 1: v = 12 m/s and x = ½(2)(36) = 36 m. Braking: 12² / (2 × 3) = 24 m. Total 60 m. The 36 m counts only the first stage.',
  },
  {
    ask: 'Two masses of 4 kg and 2 kg hang from a rope over a smooth pulley. What is the acceleration? Use g = 9.81 m/s².',
    replies: ['3.27 m/s²', '9.81 m/s²', '1.64 m/s²', '6.54 m/s²'],
    right: 0,
    why: 'a = (4 − 2)(9.81) / (4 + 2) = 3.27 m/s². The net weight moves both masses. Dividing by only one mass gives wrong values such as 6.54.',
  },
  {
    ask: 'A car on a flat curve of radius 40 m has a tire friction coefficient of 0.5. What is the greatest speed it can hold without sliding?',
    replies: ['9.9 m/s', '19.6 m/s', '196 m/s', '14.0 m/s'],
    right: 3,
    why: 'v = √(μ g r) = √(0.5 × 9.81 × 40) = √196 = 14.0 m/s. The 196 forgets the square root. The mass does not matter.',
  },
  {
    ask: 'A 0.10 kg lump of clay at 10 m/s sticks to a hanging 0.90 kg block. About how high does the block swing?',
    replies: ['51 cm', '5.1 cm', '10 cm', '1.0 m'],
    right: 1,
    why: 'Momentum gives v = 1 m/s just after. Then h = v² / (2g) = 5.1 cm. Using energy across the collision gives 51 cm, ten times too high, because most energy is lost.',
  },
  {
    ask: 'A car leaves a 30 m skid on a road with a drag factor of 0.8. What is the least speed it had at the start of the skid? (g = 9.81)',
    replies: ['21.7 m/s', '15.3 m/s', '471 m/s', '10.8 m/s'],
    right: 0,
    why: 'v = √(2 μ g d) = √(2 × 0.8 × 9.81 × 30) = √471 = 21.7 m/s. The 15.3 forgets the factor 2, and 471 forgets the square root.',
  },
  {
    ask: 'A coaster car must stay in contact with the track at the top of a loop of radius 10 m. What is the minimum speed there? (g = 9.81)',
    replies: ['4.9 m/s', '31 m/s', '9.9 m/s', '98 m/s'],
    right: 2,
    why: 'At the limit the track pushes with zero force, so v = √(g r) = √98.1 = 9.9 m/s. The 98 is the value before the square root.',
  },
  {
    ask: 'A fan runs at 900 rpm. A mount with which natural frequency is the worst choice for it?',
    replies: ['2 Hz', '5 Hz', '30 Hz', '15 Hz'],
    right: 3,
    why: '900 rpm ÷ 60 = 15 Hz. A mount with a natural frequency of 15 Hz would be driven at resonance and would amplify the shaking.',
  },
  {
    ask: 'Two drive wheels of radius 0.10 m must supply 120 N in total. Each has a 10:1 gearbox with no losses. What motor torque does each need?',
    replies: ['6 N·m', '0.6 N·m', '1.2 N·m', '0.06 N·m'],
    right: 1,
    why: 'Each wheel carries 60 N, so its torque is 60 × 0.10 = 6 N·m. The 10:1 gearbox divides it to 0.6 N·m. The 1.2 forgets that the two wheels share the load.',
  },
  {
    ask: 'In a ramp study you plot position x against t² and find a straight line with a slope of 0.28 m/s². What is the acceleration?',
    replies: ['0.56 m/s²', '0.28 m/s²', '0.14 m/s²', '1.12 m/s²'],
    right: 0,
    why: 'x = ½ a t², so the slope is a / 2, and a = 2 × 0.28 = 0.56 m/s². Reading the slope directly as a is the common slip.',
  },
  {
    ask: 'You measure an acceleration of 0.62 ± 0.03 m/s² and your model predicted 0.69. What is the best conclusion?',
    replies: ['They agree, since both are near 0.65', 'The measurement is wrong and should be discarded', 'The gap is larger than the uncertainty, so look for a systematic cause such as a wrong friction guess', 'The model is perfect'],
    right: 2,
    why: 'The gap of 0.07 is more than twice the uncertainty, so it is probably real. A systematic cause, like the guessed c or the angle, should be checked.',
  },
];
