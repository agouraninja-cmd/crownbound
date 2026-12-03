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
];
