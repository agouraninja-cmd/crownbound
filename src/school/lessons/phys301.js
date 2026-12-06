// PHYS 301 — Classical Mechanics. Professor Davit Mkrtchyan, the Tower Room, in
// the Hall of Mathematics & Physics. Sixteen lessons in four units and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'phys301-1',
    title: "Newton's laws with calculus: drag and oscillators",
    minutes: 14,
    goals: [
      'Write F = ma as a differential equation and find a terminal speed',
      'Tell linear drag from quadratic drag, and what each predicts',
      'Solve the spring oscillator, and say what damping does to it',
    ],
    steps: [
      {
        say: "Welcome to Classical Mechanics. You know Newton's laws. Today we make them honest: forces that change as things move, and calculus to follow them.",
        board: {
          title: "Newton's Laws, With Calculus",
          lines: [
            'F = ma = m dv/dt: a differential equation',
            'Drag: a force that depends on speed',
            'Terminal speed: where forces balance',
            'The spring: the most useful equation in physics',
          ],
        },
      },
      { say: "In PHYS 101 the forces were constants. Real forces are not. Air pushes back harder the faster you go. A spring pulls harder the more you stretch it." },
      {
        say: 'Start with drag that grows in proportion to speed. This is the right model for something small and slow, like a bead sinking in honey.',
        board: {
          title: 'Linear drag, falling',
          lines: [
            'm dv/dt = mg − bv          (down is positive)',
            'Terminal speed: dv/dt = 0, so v_t = mg/b',
            'Solution: v(t) = v_t (1 − e^(−t/τ)),  τ = m/b',
            'At t = τ the speed is 63% of v_t',
          ],
        },
      },
      { say: "Look at the shape. Speed starts at zero and climbs toward v_t, never quite arriving. After a few time constants τ, you are effectively there." },
      {
        check: {
          ask: 'Same falling bead, but the honey is twice as thick, so b doubles. What happens to the terminal speed?',
          replies: ['It doubles', 'It is cut in half', 'It stays the same', 'It is cut to a quarter'],
          right: 1,
          why: 'v_t = mg/b. Doubling b halves it. Thicker honey pushes back harder at every speed, so the forces balance sooner, at a lower speed.',
        },
      },
      {
        say: 'Now something big and fast, like a skydiver or a falling filter. Air drag grows with the SQUARE of speed.',
        board: {
          title: 'Quadratic drag',
          lines: [
            'm dv/dt = mg − kv²',
            'Terminal speed: v_t = √(mg/k)',
            'Solution: v(t) = v_t tanh(g t / v_t)',
            'Four times the mass: only twice the terminal speed',
          ],
        },
      },
      { say: "Which law applies? Small, slow, thick fluid: linear. Large, fast, air or water: quadratic. Real problems can be both. Always ask which one you are in." },
      {
        lab: {
          title: 'Falling coffee filters',
          at: 0,
          intro: 'Come over to the demonstration table. I have a stack of paper coffee filters and a meter stick. We will watch drag work.',
          steps: [
            {
              do: 'Drop one filter from shoulder height',
              see: 'It flutters and speeds up for a moment, then drifts down at a nearly steady pace. It reaches its terminal speed almost at once.',
            },
            {
              do: 'Nest four filters together and drop them',
              ask: 'The stack has four times the weight and the same area. By how much is its terminal speed larger?',
              replies: ['About the same', 'About twice', 'About four times'],
              right: 1,
              why: 'With quadratic drag, v_t = √(mg/k), so four times the mass gives twice the speed. The stack falls visibly faster, but not four times faster.',
            },
            {
              do: 'Watch the stack through the last half meter',
              ask: 'Why does the stack stop speeding up?',
              replies: ['Gravity switches off near the floor', 'Drag has grown until it equals the weight', 'The filters get lighter as they fall'],
              right: 1,
              why: 'Drag rises with speed. When it equals mg, the net force is zero, the acceleration is zero, and the speed stays constant: terminal speed.',
            },
          ],
          record: 'In your own words: why does a heavier object have a higher terminal speed in air?',
          after: 'Good. That was a differential equation with a real solution, and you watched it settle.',
        },
      },
      {
        solve: {
          title: 'Terminal speed of a skydiver',
          prompt: 'A skydiver of mass 90 kg falls in a belly-flat pose where drag is `kv²` with k = 0.5 kg/m. Use g = 9.8 m/s². What is the terminal speed?',
          answer: 42,
          tolerance: 0.3,
          unit: 'm/s',
          hints: [
            'At terminal speed the net force is zero: mg = kv².',
            'v_t = √(mg/k). Here mg = 90 × 9.8 = 882 newtons.',
          ],
          solution: 'Set mg = kv². v_t = √(mg/k) = √(882 / 0.5) = √1764 = 42 m/s. That is about 150 km/h. Check the units: kg·m/s² divided by kg/m gives m²/s².',
          after: 'Forty-two meters a second. Note that doubling k, say by curling up, would not halve the speed; it would divide it by √2.',
        },
      },
      { say: 'Before the spring, a note on method. Always write the equation first, then solve it. Most mistakes in mechanics are made before any calculus starts.' },
      {
        say: 'Now the spring. A mass on an ideal spring feels F = −kx, a force that always pulls back toward the middle. Newton gives the equation.',
        board: {
          title: 'The harmonic oscillator',
          lines: [
            'm d²x/dt² = −kx',
            'x(t) = A cos(ωt + φ)',
            'ω = √(k/m)   (rad/s)',
            'Period T = 2π/ω = 2π√(m/k)',
            'The period does not depend on the amplitude A',
          ],
        },
      },
      { say: "That last line is strange and important. Stretch it a little or a lot, same period. It is why springs, pendulums and quartz crystals keep time." },
      {
        say: 'Real oscillators lose energy. Add a drag force −bv and the equation gets a middle term. How it behaves depends on how big b is.',
        board: {
          title: 'The damped oscillator',
          lines: [
            'm x″ + b x′ + k x = 0',
            'β = b/2m,   ω₀ = √(k/m)',
            'β < ω₀: underdamped, it rings and fades',
            'β = ω₀: critical, back to rest fastest, no ringing',
            'β > ω₀: overdamped, it creeps back slowly',
          ],
        },
      },
      { say: "Critical damping is what a door closer aims for: shut fast, no bounce. Car shocks are tuned a bit softer, so a bump dies in a bounce or two." },
      {
        check: {
          ask: 'A 1 kg mass on a spring with k = 100 N/m is damped with b = 30 kg/s. Which regime is it in?',
          replies: ['Underdamped', 'Critically damped', 'Overdamped', 'Undamped'],
          right: 2,
          why: 'β = b/2m = 15 per second and ω₀ = √(100/1) = 10 per second. Since β > ω₀, it is overdamped. Critical damping would need b = 20 kg/s.',
        },
      },
      { pause: 'Any questions? Wen at the proof board says the damped case is where the algebra gets sneaky, so ask now if the three regimes are blurry.' },
      {
        solve: {
          title: 'Period of a spring',
          prompt: 'A 2 kg block hangs from a spring with k = 200 N/m and oscillates up and down. What is its period? (Gravity only shifts the middle; it does not change the period.)',
          answer: 0.628,
          tolerance: 0.005,
          unit: 'seconds',
          hints: [
            'First find ω = √(k/m).',
            'ω = √(200/2) = 10 rad/s. Then T = 2π/ω.',
          ],
          solution: 'ω = √(k/m) = √(200/2) = √100 = 10 rad/s. T = 2π/ω = 2π/10 = 0.628 s. About 1.6 oscillations a second.',
          after: 'And if you doubled the mass, the period would grow by √2, not by 2. Check that yourself later.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you find a terminal speed, and what does damping do to an oscillator?',
          example: 'Set the net force to zero and solve for v. Damping drains energy: light damping rings and fades, critical damping returns fastest, heavy damping creeps.',
        },
      },
      { say: 'Everything this term starts from F = ma. Now you can write it as an equation with a time derivative and read the story in the solution.' },
    ],
    recap: [
      'F = ma is a differential equation. Setting the net force to zero finds a terminal speed: v_t = mg/b for linear drag, √(mg/k) for quadratic.',
      'Linear drag is for small, slow things in thick fluids. Quadratic drag is for big, fast things in air.',
      'A spring gives m x″ = −kx, with ω = √(k/m) and a period that does not depend on amplitude.',
      'Damping: underdamped rings, critical returns fastest (β = ω₀), overdamped creeps.',
    ],
    words: [
      { term: 'terminal speed', means: 'the steady speed at which drag balances the driving force, so acceleration is zero' },
      { term: 'time constant', means: 'τ = m/b, the time scale of linear drag: after one τ the speed has covered 63% of the way to its final value' },
      { term: 'quadratic drag', means: 'a drag force proportional to speed squared, typical of large, fast objects in air' },
      { term: 'angular frequency', means: 'ω = √(k/m), how many radians per second the oscillator advances' },
      { term: 'damping', means: 'a force, usually proportional to velocity, that drains an oscillator of energy' },
      { term: 'critical damping', means: 'the damping at which an oscillator returns to rest fastest without overshooting' },
    ],
    homework: {
      deed: 'Time falling coffee filters and test the square-root law',
      how: 'Drop one coffee filter and then four nested filters from the same height, at least 2 meters. Film each drop on your phone in slow motion and find the time of the last meter. Speed = 1 m divided by that time. The four-filter stack should be about twice as fast as one filter. Write down the ratio you measured.',
      link: 'https://phet.colorado.edu/en/simulations/masses-and-springs',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'phys301-2',
    title: 'Orbits and central forces',
    minutes: 14,
    goals: [
      'Use conservation of angular momentum for any central force',
      'Find circular-orbit speed and period, and tell orbit shapes by energy',
      'Use Kepler\'s laws and vis-viva on a real satellite',
    ],
    steps: [
      {
        say: 'Planets, comets, satellites. One kind of force explains them all: a central force, always pointing at one fixed center.',
        board: {
          title: 'Orbits and Central Forces',
          lines: [
            'A central force points along the line to a center',
            'Torque is zero, so angular momentum L is conserved',
            'Gravity: U = −GMm/r',
            'Energy decides the shape: ellipse, parabola, hyperbola',
          ],
        },
      },
      { say: "Torque is r × F. If F points along r, the cross product is zero. No torque means L = m r × v never changes. That is most of orbital mechanics." },
      {
        say: 'Two big consequences. The motion stays in one plane, and the line to the center sweeps equal areas in equal times. That is Kepler\'s second law.',
        board: {
          title: 'Angular momentum, conserved',
          lines: [
            'L = m r v⊥  (v⊥ = speed across the line to the center)',
            'Constant L: closer in means faster',
            'Area swept per second = L / 2m, constant',
            'At the nearest and farthest points: r_p v_p = r_a v_a',
          ],
        },
      },
      {
        check: {
          ask: 'A comet moves around the Sun. Where is it moving fastest?',
          replies: ['At its farthest point', 'At its closest point', 'Halfway between', 'Its speed is constant'],
          right: 1,
          why: 'Constant L = m r v⊥ means v⊥ rises as r falls. The comet is fastest at its closest approach, perihelion, and slowest at its farthest, aphelion.',
        },
      },
      {
        lab: {
          title: 'The ball on a string',
          at: 0,
          intro: 'Come to the demonstration table. A rubber ball hangs from a string that runs down through a tube. I will whirl it and pull the string in.',
          steps: [
            {
              do: 'Whirl the ball in a steady circle',
              see: 'The ball circles at constant speed, the string pulling it toward your hand. The string tension is the central force.',
            },
            {
              do: 'Pull the string down so the radius halves',
              ask: 'The pull acts along the string, so L is conserved. What happens to the ball\'s speed?',
              replies: ['It halves', 'It stays the same', 'It doubles'],
              right: 2,
              why: 'L = m r v is constant. Halve r and v must double. The string pulls inward as the ball moves inward, so the string does work and the speed grows.',
            },
            {
              do: 'Time the laps before and after',
              see: 'Half the radius and twice the speed means a lap takes one quarter of the time. The ball spins noticeably faster, like a skater pulling in her arms.',
            },
          ],
          record: 'In your own words: why does the ball speed up when the string is pulled in, even though the pull is toward the center?',
          after: 'Same law as Kepler\'s second, in a toy you can hold.',
        },
      },
      {
        say: 'For gravity we can fold angular momentum into one potential. It has a term from motion sideways and a term from gravity.',
        board: {
          title: 'The effective potential',
          lines: [
            'U_eff(r) = L² / (2 m r²) − GMm / r',
            'Repulsive "centrifugal" wall at small r',
            'Attractive gravity well at large r',
            'The bottom of the dip: a circular orbit',
          ],
        },
      },
      { say: "Picture a marble in that dip. At the very bottom the radius never changes: a circle. With a bit more energy r swings between two walls: an ellipse." },
      {
        say: 'The total energy sorts every orbit around a mass M into one of three families.',
        board: {
          title: 'Orbit shape by energy',
          lines: [
            'E < 0: bound, an ellipse (circle if E is the minimum)',
            'E = 0: parabola, just barely escapes',
            'E > 0: hyperbola, escapes with speed to spare',
            'Circle of radius r: E = −GMm / 2r',
            'Ellipse, semi-major axis a: E = −GMm / 2a',
          ],
        },
      },
      {
        say: 'Circular orbits are the easy case. Gravity supplies the centripetal force: GMm/r² = mv²/r. Everything follows.',
        board: {
          title: 'Circular orbit',
          lines: [
            'v = √(GM/r)',
            'T = 2πr/v,   so   T² = (4π²/GM) r³',
            'Escape speed: v_esc = √(2GM/r) = √2 × v_circ',
            'Earth: GM = 3.986 × 10¹⁴ m³/s²',
            'Earth radius: 6.371 × 10⁶ m',
          ],
        },
      },
      {
        check: {
          ask: 'One satellite circles Earth at radius r. A second circles at radius 4r. How do their periods compare?',
          replies: ['The second takes 2 times as long', 'The second takes 4 times as long', 'The second takes 8 times as long', 'The second takes 16 times as long'],
          right: 2,
          why: 'T² is proportional to r³, so T goes as r^(3/2). With r times 4, T is 4^(3/2) = 8 times larger. Kepler\'s third law, from Newton.',
        },
      },
      {
        solve: {
          title: 'Speed of a low orbit',
          prompt: 'A satellite circles Earth 400 km above the surface, so r = 6.771 × 10⁶ m. Use GM = 3.986 × 10¹⁴ m³/s². What is its speed, in km/s?',
          answer: 7.67,
          tolerance: 0.02,
          unit: 'km/s',
          hints: [
            'v = √(GM/r) from GMm/r² = mv²/r.',
            'GM/r = 3.986×10¹⁴ ÷ 6.771×10⁶ = 5.887×10⁷. Take the square root, then divide by 1000.',
          ],
          solution: 'v = √(GM/r) = √(3.986×10¹⁴ / 6.771×10⁶) = √(5.887×10⁷) = 7,673 m/s, which is 7.67 km/s. Its period is 2πr/v = 5,544 s, about 92 minutes: roughly the space station\'s.',
          after: 'Nearly eight kilometers a second. It circles the planet in about an hour and a half.',
        },
      },
      { say: 'Notice that the satellite\'s mass cancels from v = √(GM/r). An astronaut and her station keep pace, because they follow the same orbit.' },
      { say: 'A bound orbit has negative total energy: you would have to add energy to pull the satellite free of the planet.' },
      { pause: 'Questions so far? The hard idea is the effective potential, so ask if the marble picture is not landing.' },
      { say: 'Real mission planners use this every day. Lifting a satellite from low orbit to a high one is two short burns, and the ellipse between is the plan.' },
      {
        say: 'For an ellipse, there is one more formula worth owning. It gives your speed at any distance r, if you know the semi-major axis a.',
        board: {
          title: 'Vis-viva',
          lines: [
            'v² = GM (2/r − 1/a)',
            'Circle: r = a, so v² = GM/r  ✓',
            'Perigee r_p and apogee r_a: a = (r_p + r_a) / 2',
            'Then r_p v_p = r_a v_a gives the other speed',
          ],
        },
      },
      {
        solve: {
          title: 'Speed at the far point',
          prompt: 'A satellite in a long orbit has perigee r_p = 7,000 km, where its speed is 9.88 km/s, and apogee r_a = 42,000 km, both measured from Earth\'s center. What is its speed at apogee?',
          answer: 1.65,
          tolerance: 0.02,
          unit: 'km/s',
          hints: [
            'Angular momentum is conserved, so r_p v_p = r_a v_a.',
            'v_a = v_p × (r_p / r_a) = 9.88 × (7,000 / 42,000) = 9.88 ÷ 6.',
          ],
          solution: 'L is conserved: r_p v_p = r_a v_a. So v_a = 9.88 × 7,000 / 42,000 = 9.88 / 6 = 1.65 km/s. Six times as far, one sixth the speed. (Vis-viva gives the 9.88 km/s at perigee with a = 24,500 km.)',
          after: 'This is close to a geostationary transfer orbit, the kind that lifts a satellite from low orbit to 36,000 km up. It crawls at the top.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is angular momentum conserved for a central force, and what two things follow from it?',
          example: 'No torque, since F is along r. So L is constant: motion stays in a plane, and equal areas are swept in equal times, so speed is highest when closest.',
        },
      },
      { say: 'You can now size up any orbit. Give me an energy and an angular momentum, and I will tell you its shape. That is the power of a conserved quantity.' },
    ],
    recap: [
      'A central force exerts no torque, so angular momentum L = m r v⊥ is conserved: the orbit is planar and sweeps equal areas in equal times.',
      'For a circular orbit v = √(GM/r) and T² = 4π²r³/GM; escape speed is √2 times the circular speed.',
      'Energy sorts orbits: E < 0 ellipse, E = 0 parabola, E > 0 hyperbola; for an ellipse E = −GMm/2a.',
      'Vis-viva v² = GM(2/r − 1/a) gives speed at any point; r_p v_p = r_a v_a connects the extremes.',
    ],
    words: [
      { term: 'central force', means: 'a force always directed along the line to one fixed point' },
      { term: 'angular momentum', means: 'L = m r × v, conserved when there is no torque' },
      { term: 'effective potential', means: 'the potential with the sideways motion folded in: L²/2mr² plus the real potential energy' },
      { term: 'perigee and apogee', means: 'the closest and farthest points of an orbit around Earth (perihelion and aphelion for the Sun)' },
      { term: 'semi-major axis', means: 'half the long diameter of an ellipse; it sets the orbit\'s energy and period' },
      { term: 'escape speed', means: 'the minimum speed to leave a body for good, √(2GM/r)' },
    ],
    homework: {
      deed: 'Compute the height of a geostationary orbit',
      how: 'Use T² = (4π²/GM) r³ with GM = 3.986×10¹⁴ m³/s² and the sidereal day T = 86,164 seconds. Solve for r (you should get about 4.22×10⁷ m), then subtract Earth\'s radius, 6.371×10⁶ m. The altitude should come out near 35,800 km. Write the steps on paper.',
      link: 'https://phet.colorado.edu/en/simulations/gravity-and-orbits',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'phys301-3',
    title: 'Lagrangian mechanics',
    minutes: 14,
    goals: [
      'Write the Lagrangian L = T − V and apply the Euler-Lagrange equation',
      'Choose generalized coordinates so constraint forces never appear',
      'Spot a cyclic coordinate and name the conserved quantity it gives',
    ],
    steps: [
      {
        say: "Newton's method works, but it can be miserable: forces from strings, rails and tabletops that you must carry through. Lagrange found a way around.",
        board: {
          title: 'Lagrangian Mechanics',
          lines: [
            'Work with energies, not forces',
            'Pick any coordinates q that describe the motion',
            'L = T − V',
            'Euler-Lagrange: d/dt (∂L/∂q̇) − ∂L/∂q = 0',
          ],
        },
      },
      { say: "Here is the idea. Of all paths between two moments, nature picks the one that makes the action, the time integral of L, stationary." },
      {
        say: 'You do not need the proof to use it. Write the kinetic energy T and the potential energy V, subtract, and feed the result to one equation.',
        board: {
          title: 'The recipe',
          lines: [
            '1. Choose coordinates q (as few as the motion needs)',
            '2. Write T and V in those coordinates; L = T − V',
            '3. Compute p = ∂L/∂q̇ and ∂L/∂q',
            '4. Plug into d/dt(∂L/∂q̇) = ∂L/∂q',
          ],
        },
      },
      {
        say: 'Test it on something you already know. A mass on a spring: T = ½mẋ², V = ½kx². So L = ½mẋ² − ½kx².',
        board: {
          title: 'Check: the spring',
          lines: [
            'L = ½ m ẋ² − ½ k x²',
            '∂L/∂ẋ = m ẋ,   so   d/dt(∂L/∂ẋ) = m ẍ',
            '∂L/∂x = −k x',
            'm ẍ = −k x   ✓ Newton\'s result',
          ],
        },
      },
      { say: 'Notice that no force appeared. The spring force fell out of V by differentiating: F = −dV/dx. Energy is the more basic thing; force is its slope.' },
      { say: "Same answer as Newton, so far no gain. The gain arrives with a constraint. Watch the pendulum." },
      {
        say: 'A bob of mass m on a rod of length l. It can only move on a circle, so one coordinate does it: the angle θ. No tension force appears anywhere.',
        board: {
          title: 'The pendulum',
          lines: [
            'T = ½ m l² θ̇²',
            'V = −m g l cos θ     (zero at the pivot)',
            'L = ½ m l² θ̇² + m g l cos θ',
            'm l² θ̈ = −m g l sin θ',
            'θ̈ = −(g/l) sin θ;  small angles: ω = √(g/l)',
          ],
        },
      },
      {
        check: {
          ask: 'In the pendulum equation θ̈ = −(g/l) sin θ, the mass m has vanished. What does that tell you?',
          replies: ['A heavier bob swings faster', 'A heavier bob swings slower', 'The swing does not depend on the bob\'s mass', 'The equation is wrong'],
          right: 2,
          why: 'Mass appears on both sides and cancels. Gravity pulls harder on a heavy bob, but the bob is harder to accelerate by exactly the same factor. The period does not depend on m.',
        },
      },
      {
        lab: {
          title: 'The pendulum, tested',
          at: 0,
          intro: 'Come to the demonstration table. A bob hangs from a fine thread 1.0 meter long. We will test what the equation just said.',
          steps: [
            {
              do: 'Swing a 100 gram bob through about 10 degrees',
              see: 'It swings back and forth once in about 2.0 seconds. Time 10 swings and divide by 10 to cut your error.',
            },
            {
              do: 'Swap in a 400 gram bob and swing it the same way',
              see: 'The period is the same, within what you can measure. The equation said mass would not matter, and it does not.',
            },
            {
              do: 'Shorten the thread to 0.25 meters',
              ask: 'The length is now one quarter. What happens to the period?',
              replies: ['It doubles', 'It halves', 'It becomes one quarter'],
              right: 1,
              why: 'T = 2π√(l/g) goes as the square root of l. One quarter the length gives half the period: about 1.0 second.',
            },
            {
              do: 'Set it back to 1 meter and release from 90 degrees',
              see: 'The swing is slower than before: about 18% longer than the small-angle value. The sin θ in the exact equation is not θ, so large swings are not quite harmonic.',
            },
          ],
          record: 'In your own words: what did the equation get right, and where did the small-angle approximation fail?',
          after: 'The approximation works for small angles and fails gently for big ones. Always ask when a formula stops being true.',
        },
      },
      {
        solve: {
          title: 'Period of a long pendulum',
          prompt: 'A pendulum has length l = 2.45 m. For small swings, what is the period? Use g = 9.8 m/s² and T = 2π√(l/g).',
          answer: 3.14,
          tolerance: 0.01,
          unit: 'seconds',
          hints: [
            'The Lagrangian gave ω = √(g/l).',
            'g/l = 9.8 / 2.45 = 4, so ω = 2 rad/s. Then T = 2π/ω.',
          ],
          solution: 'ω = √(g/l) = √(9.8/2.45) = √4 = 2 rad/s. T = 2π/ω = π = 3.14 s.',
          after: 'The same number as π, by design. A fun fact: a pendulum 1 meter long has a period very near 2 seconds.',
        },
      },
      { say: 'Notice what the pendulum did. No tension, no components of gravity along the rod, no free-body diagram. One coordinate and one subtraction.' },
      { pause: 'Questions? This is the lesson where it feels like cheating. If it does, say so, and we will go through the pendulum once more.' },
      {
        say: 'Now the Atwood machine: two masses on a string over a light, frictionless pulley. One coordinate x covers both, because the string length is fixed.',
        board: {
          title: 'Atwood machine',
          lines: [
            'x down for m₁; m₂ moves up by x',
            'T = ½(m₁ + m₂) ẋ²',
            'V = −m₁ g x + m₂ g x',
            'L = ½(m₁ + m₂) ẋ² + (m₁ − m₂) g x',
            '(m₁ + m₂) ẍ = (m₁ − m₂) g',
          ],
        },
      },
      {
        solve: {
          title: 'Acceleration of the Atwood machine',
          prompt: 'Masses m₁ = 3 kg and m₂ = 1 kg hang on a light string over a light, frictionless pulley. Use g = 9.8 m/s² and the equation from the board. What is the acceleration?',
          answer: 4.9,
          tolerance: 0.05,
          unit: 'm/s²',
          hints: [
            'ẍ = (m₁ − m₂) g / (m₁ + m₂).',
            '(3 − 1) × 9.8 / (3 + 1) = 19.6 / 4.',
          ],
          solution: 'From the Lagrangian: (m₁ + m₂) ẍ = (m₁ − m₂) g. So ẍ = (3 − 1)(9.8)/(3 + 1) = 19.6/4 = 4.9 m/s². Newton gets the same by finding the tension, T = 14.7 N, and applying F = ma to each mass.',
          after: 'No tension needed. The constraint is built into the coordinate, so the string\'s force never shows up.',
        },
      },
      { say: 'Constraints, then, are free. Conservation laws are the second gift, and they are the reason physicists love this method.' },
      {
        say: 'The last gift is conservation. If L does not depend on a coordinate q, then ∂L/∂q = 0, and the momentum p = ∂L/∂q̇ is constant.',
        board: {
          title: 'Cyclic coordinates',
          lines: [
            'If ∂L/∂q = 0, then p_q = ∂L/∂q̇ is conserved',
            'Polar: L = ½m(ṙ² + r²φ̇²) − V(r)',
            'φ is missing from L, so p_φ = m r² φ̇ is conserved',
            'That is angular momentum, found in one line',
            'Symmetry in space or time gives a conserved quantity',
          ],
        },
      },
      {
        check: {
          ask: 'A particle moves on a table with a Lagrangian that does not contain the coordinate x at all. What is conserved?',
          replies: ['Energy only', 'The momentum conjugate to x, p_x = ∂L/∂ẋ', 'The angular momentum', 'Nothing in general'],
          right: 1,
          why: 'No x in L means ∂L/∂x = 0, so d/dt(∂L/∂ẋ) = 0 and p_x is constant. Here that is the ordinary momentum m ẋ: moving freely along x.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the Lagrangian method, and why does it make constraint forces disappear?',
          example: 'Write L = T − V in coordinates that match the motion, then use Euler-Lagrange. A constraint is built into the coordinates, so forces like tension never enter.',
        },
      },
      { say: 'Hold on to this. In quantum mechanics and field theory the Lagrangian is the starting point, and Newton\'s equations come out of it.' },
    ],
    recap: [
      'Lagrangian method: write L = T − V in convenient coordinates q, then solve d/dt(∂L/∂q̇) = ∂L/∂q.',
      'It reproduces F = ma, but constraint forces such as tension never appear when the constraint is built into the coordinates.',
      'The pendulum gives θ̈ = −(g/l) sin θ: no mass, and ω = √(g/l) for small angles.',
      'A coordinate missing from L (cyclic) means its conjugate momentum is conserved; the angle φ gives angular momentum.',
    ],
    words: [
      { term: 'Lagrangian', means: 'L = T − V, kinetic energy minus potential energy, as a function of coordinates and their rates' },
      { term: 'generalized coordinate', means: 'any variable, such as an angle or a length, that fixes the system\'s position' },
      { term: 'Euler-Lagrange equation', means: 'd/dt(∂L/∂q̇) − ∂L/∂q = 0, the equation of motion for each coordinate q' },
      { term: 'constraint', means: 'a restriction on motion, such as a bob on a rod, that a good coordinate choice removes' },
      { term: 'conjugate momentum', means: 'p = ∂L/∂q̇, the momentum belonging to the coordinate q' },
      { term: 'cyclic coordinate', means: 'a coordinate that does not appear in L, whose conjugate momentum is therefore conserved' },
    ],
    homework: {
      deed: 'Derive the pendulum equation and time a real pendulum',
      how: 'On paper, write L for a pendulum and run Euler-Lagrange to get θ̈ = −(g/l) sin θ. Then hang a small weight on a string, measure its length to the center of the weight, time 20 swings through a small angle, and divide by 20. Compare with T = 2π√(l/g), using g = 9.8 m/s².',
      link: 'https://phet.colorado.edu/en/simulations/pendulum-lab',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'phys301-4',
    title: 'Rotating bodies and rigid motion',
    minutes: 14,
    goals: [
      'Compute moments of inertia, including with the parallel axis theorem',
      'Use τ = Iα and L = Iω, and conservation of L, on spinning bodies',
      'Predict how a rolling body accelerates down a slope',
    ],
    steps: [
      {
        say: 'So far everything was a point. Real objects have size and spin. Today we treat a solid body as a pile of points held rigidly together.',
        board: {
          title: 'Rotating Bodies and Rigid Motion',
          lines: [
            'Moment of inertia I = Σ m r²',
            'Rotation\'s Newton: τ = I α',
            'Angular momentum L = I ω; energy ½ I ω²',
            'Rolling without slipping',
          ],
        },
      },
      { say: "Every straight-line idea has a spinning twin. Force becomes torque, mass becomes moment of inertia, velocity becomes angular velocity." },
      {
        say: 'The moment of inertia depends on how the mass is spread around the axis. Mass far from the axis counts for much more, because of the r².',
        board: {
          title: 'Common moments of inertia',
          lines: [
            'Hoop, about its axis:        I = M R²',
            'Solid disk or cylinder:      I = ½ M R²',
            'Solid sphere, through center: I = (2/5) M R²',
            'Thin rod, about its center:  I = (1/12) M L²',
            'Thin rod, about one end:     I = (1/3) M L²',
          ],
        },
      },
      { say: 'The r² is why a long thin object is hard to spin end over end, and why a flywheel keeps its mass out at the rim.' },
      { say: "Look at the rod. Spun about its end, I is four times larger than about its middle. Same rod, same mass, but the far half swings in a wide circle." },
      {
        say: 'You rarely find a table entry for your axis. The parallel axis theorem moves it from the center of mass to any parallel axis a distance d away.',
        board: {
          title: 'Parallel axis theorem',
          lines: [
            'I = I_cm + M d²',
            'Rod about its end: d = L/2',
            'I = (1/12) M L² + M (L/2)² = (1/3) M L²  ✓',
            'The center of mass axis always gives the smallest I',
          ],
        },
      },
      {
        check: {
          ask: 'A solid disk of mass M and radius R spins about a point on its rim, axis perpendicular to the disk. What is I?',
          replies: ['½ M R²', 'M R²', '(3/2) M R²', '2 M R²'],
          right: 2,
          why: 'I_cm = ½ M R² and the axis is a distance d = R away: I = ½ M R² + M R² = (3/2) M R². The parallel axis theorem always adds M d².',
        },
      },
      {
        solve: {
          title: 'A rod swung from its end',
          prompt: 'A uniform rod has mass 3 kg and length 2 m. Find its moment of inertia about an axis through one end, perpendicular to the rod, using the parallel axis theorem.',
          answer: 4,
          tolerance: 0.05,
          unit: 'kg·m²',
          hints: [
            'About its center: I_cm = (1/12) M L² = (1/12)(3)(4) = 1 kg·m².',
            'The end is d = 1 m from the center. Add M d² = 3 × 1² = 3 kg·m².',
          ],
          solution: 'I_cm = (1/12)(3)(2²) = 1 kg·m². d = L/2 = 1 m. I = I_cm + M d² = 1 + 3(1)² = 4 kg·m². Check: (1/3) M L² = (1/3)(3)(4) = 4 ✓.',
          after: 'Four, and the table\'s shortcut agrees. Two roads to one number is the best check you have.',
        },
      },
      {
        say: 'Now dynamics. A torque turns a body in proportion to how hard it is to turn. And with no torque, angular momentum stays put.',
        board: {
          title: 'Torque and conservation',
          lines: [
            'τ = I α      (torque in N·m, α in rad/s²)',
            'No outside torque: I ω = constant',
            'Pull in your arms: I drops, so ω rises',
            'Skater: I = 4 → 1.6 kg·m² takes 2 rev/s to 5 rev/s',
          ],
        },
      },
      {
        check: {
          ask: 'A diver tucks into a tight ball in mid-air. What happens to her spin rate, if no outside torque acts?',
          replies: ['It increases, because I decreases', 'It decreases, because I decreases', 'It stays the same, because her mass is unchanged', 'It decreases, because her energy is conserved'],
          right: 0,
          why: 'With no outside torque, L = I ω is conserved. Tucking lowers I, so ω must rise. Her rotational energy also rises, because her muscles do work pulling in.',
        },
      },
      { say: 'Angular momentum is a vector. A spinning bicycle wheel resists being tilted, because tilting means changing the direction of L, and that takes torque.' },
      { pause: 'Any questions so far? Wen worked the skater problem on the proof board last week. If the arithmetic is the sticking point, ask.' },
      {
        say: 'Now rolling. A wheel that rolls without slipping has its bottom point momentarily at rest. That gives one more equation: v = ωR.',
        board: {
          title: 'Rolling without slipping',
          lines: [
            'v_cm = ω R',
            'K = ½ M v² + ½ I ω² = ½ M v² (1 + I / M R²)',
            'Down a slope of angle θ:',
            'a = g sin θ / (1 + I / M R²)',
          ],
        },
      },
      { say: "Look at that formula. Mass and radius cancel. Only the SHAPE matters, through I/MR²: 0.4 for a solid sphere, 0.5 for a disk, 1 for a hoop." },
      {
        lab: {
          title: 'The ramp race',
          at: 0,
          intro: 'Come to the demonstration table. I have a ramp and three rollers: a solid ball, a solid cylinder and a hollow hoop. Pick your winner.',
          steps: [
            {
              do: 'Release the ball and the hoop side by side',
              ask: 'Which one reaches the bottom first?',
              replies: ['The hoop, being the heavier-looking', 'They tie', 'The solid ball'],
              right: 2,
              why: 'The ball has I/MR² = 0.4 and the hoop has 1. More of the hoop\'s energy goes into spinning, leaving less for moving down the slope.',
            },
            {
              do: 'Race the solid cylinder against the hoop',
              see: 'The cylinder wins comfortably. Order of finish across every roller here: sphere, then solid cylinder, then hoop.',
            },
            {
              do: 'Swap in a ball with twice the mass and radius',
              see: 'The order and the times do not change. In a = g sin θ / (1 + I/MR²), mass and radius cancel; only the shape sets the acceleration.',
            },
          ],
          record: 'In your own words: why does the hoop lose to the ball even though both have the same mass and radius?',
          after: 'Galileo would have approved. A race, a number, a reason.',
        },
      },
      {
        solve: {
          title: 'A ball rolling downhill',
          prompt: 'A solid sphere rolls without slipping down a 30° slope. Use g = 9.8 m/s² and I = (2/5) M R². What is the acceleration of its center?',
          answer: 3.5,
          tolerance: 0.05,
          unit: 'm/s²',
          hints: [
            'a = g sin θ / (1 + I/MR²). For a solid sphere I/MR² = 2/5.',
            'g sin 30° = 4.9. Divide by 1.4, which is 7/5.',
          ],
          solution: 'a = g sin θ / (1 + 2/5) = 4.9 / 1.4 = 3.5 m/s², which is (5/7) g sin θ. A block sliding without friction would get 4.9, and a hoop would get 2.45.',
          after: 'A sphere takes 5/7 of what sliding would give, a cylinder 2/3 and a hoop 1/2. The rest feeds the spin.',
        },
      },
      {
        say: 'One more warning. A rigid body has three principal axes. Spin it about the axis of largest or smallest I and it is steady; the middle one flips.',
        board: {
          title: 'Spinning bodies in space',
          lines: [
            'Three principal axes, with I₁ < I₂ < I₃',
            'Stable spin: about the axes of I₁ and I₃',
            'Unstable: about I₂ (the tennis racket effect)',
            'Torque-free, L is fixed in space even as the body tumbles',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: how does a rolling object\'s shape decide how fast it accelerates down a slope?',
          example: 'Part of the energy goes into spinning. The bigger I/MR² is, the more goes into spin and the less into speed, so a hoop is slower than a ball.',
        },
      },
      { say: 'That is the whole toolkit: forces and drag, orbits, Lagrange and rotation. Everything in the next courses leans on these four ideas.' },
    ],
    recap: [
      'Moment of inertia I = Σ m r² depends on where the mass sits; the parallel axis theorem I = I_cm + M d² moves the axis.',
      'τ = Iα is the rotational F = ma; with no outside torque, L = Iω is conserved, so lowering I raises ω.',
      'Rolling without slipping: v = ωR and K = ½Mv² + ½Iω². On a slope, a = g sin θ / (1 + I/MR²).',
      'Mass and radius cancel on a slope: a solid sphere beats a solid cylinder, which beats a hoop.',
    ],
    words: [
      { term: 'moment of inertia', means: 'I = Σ m r², how hard a body is to set spinning about an axis' },
      { term: 'torque', means: 'the turning effect of a force, τ = r F sin θ, in newton-meters' },
      { term: 'parallel axis theorem', means: 'I = I_cm + M d², for an axis a distance d from the center of mass' },
      { term: 'rolling without slipping', means: 'rolling with the contact point at rest, so v = ωR' },
      { term: 'principal axes', means: 'the three perpendicular axes of a rigid body; spun exactly on one, it keeps that axis (the middle one is unstable)' },
      { term: 'angular momentum', means: 'L = Iω for a body spinning about a fixed axis' },
    ],
    homework: {
      deed: 'Test conservation of angular momentum on a spinning chair',
      how: 'Sit on a swivel chair or stand on a lazy Susan, holding a heavy book in each hand. Have a friend film you while you spin with your arms out, then pull the books in. Count turns per 5 seconds before and after. Your spin rate should rise noticeably. Write what you measured and why, in terms of I and ω.',
      link: 'https://phet.colorado.edu/en/simulations/ladybug-revolution',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'phys301-5',
    title: 'Practice: driven oscillators and resonance',
    minutes: 13,
    goals: [
      'Find the steady amplitude of a driven, damped oscillator',
      'Measure a quality factor Q from how fast a swing dies away',
      'Catch the common slips: rad/s against hertz, and missing limits',
    ],
    steps: [
      {
        say: "Unit 2 is practice. You learned the oscillator in lesson 1. Now we push it, on harder cases, until you can do it without me.",
        board: {
          title: 'PHYS 301 · Lesson 5: Driven oscillators',
          lines: [
            'A damped spring, pushed by a steady rhythm',
            'Resonance, and how sharp it is: Q',
            'Measuring Q from a ring-down',
            'Checking your own answer',
          ],
        },
      },
      { say: "Real oscillators are rarely left alone. A washing machine shakes its floor. Wind pushes a bridge. A speaker cone is driven by a signal." },
      {
        say: "Add a driving force F₀ cos ωt to the damped spring. After the start-up dies away, the mass moves at the DRIVE frequency, not its own.",
        board: {
          title: 'The driven oscillator',
          lines: [
            'm x″ + b x′ + k x = F₀ cos ωt',
            'Steady state: x = A cos(ωt − δ)',
            'A = (F₀/m) / √((ω₀² − ω²)² + 4β²ω²)',
            'β = b/2m,  ω₀ = √(k/m)',
          ],
        },
      },
      { say: "Read it in pieces. Far below ω₀ the spring wins and A ≈ F₀/k. Far above, mass wins and A shrinks like 1/ω². Near ω₀, only damping limits it." },
      {
        check: {
          ask: 'You drive a lightly damped oscillator very slowly, ω much less than ω₀. What is its amplitude close to?',
          replies: ['Zero', 'F₀/k, the static stretch', 'F₀/(bω₀)', 'It grows without limit'],
          right: 1,
          why: 'At ω → 0 the formula gives A = (F₀/m)/ω₀² = F₀/k. Push slowly and the spring just follows the force, as if it were steady.',
        },
      },
      {
        say: "How sharp is the peak? Engineers and physicists use one number for that, the quality factor Q. High Q means a tall, narrow peak and a long ring.",
        board: {
          title: 'The quality factor Q',
          lines: [
            'Q = ω₀ / 2β = m ω₀ / b',
            'At resonance: A = Q F₀ / k',
            'Width of the peak: Δω ≈ ω₀ / Q',
            'Ring-down: amplitude falls by e^(−π n/Q) in n cycles',
            'Halves in n½ cycles: Q = π n½ / ln 2 ≈ 4.53 n½',
          ],
        },
      },
      { say: "A car's suspension has a Q near 1. A guitar string, a few hundred. A quartz watch crystal, tens of thousands. Same equation, very different Q." },
      {
        lab: {
          title: 'Shaking a spring by hand',
          at: 0,
          intro: 'Come to the demonstration table. A mass hangs from a soft spring, and you will hold the top and move it up and down.',
          steps: [
            {
              do: 'Move your hand up and down very slowly',
              see: 'The mass rides along with your hand, in step, with about the same small amplitude. The spring barely stretches extra.',
            },
            {
              do: 'Speed up until the mass swings hardest',
              ask: 'At the biggest swing, how does the mass move compared with your hand?',
              replies: ['Exactly in step', 'A quarter cycle behind', 'Exactly opposite'],
              right: 1,
              why: 'At resonance the phase lag δ is 90 degrees, a quarter cycle. Your push is then in step with the velocity, so every push adds energy.',
            },
            {
              do: 'Shake your hand fast, well above that rate',
              see: 'The mass hardly moves, and when it does it goes down as your hand goes up: half a cycle behind. Above resonance the mass cannot keep up.',
            },
            {
              do: 'Stop, let it ring, and count swings to half height',
              see: 'It takes about 8 swings for the swing to fall to half its height. That ring-down is the Q of this spring and mass.',
            },
          ],
          record: 'Write what the phase lag is below, at and above resonance, and why the push adds most energy at resonance.',
          after: 'Below, in step. At resonance, a quarter behind. Above, opposite. You felt all three with one hand.',
        },
      },
      {
        solve: {
          title: 'Q from a ring-down',
          prompt: 'A pendulum is let go and left alone. Its swing falls to half its starting amplitude after 11 full cycles. What is its quality factor Q? (Use Q = π n½ / ln 2.)',
          answer: 49.86,
          tolerance: 0.3,
          hints: [
            'n½ is the number of cycles to half amplitude: 11.',
            'Q = π × 11 / 0.693.',
          ],
          solution: 'Amplitude falls as e^(−π n/Q). Half means e^(−π n½/Q) = ½, so Q = π n½ / ln 2 = 3.1416 × 11 / 0.6931 = 49.9. About 50.',
          after: 'Fifty. Count swings and you have measured a damping constant with no equipment at all.',
        },
      },
      { say: "Now the mistakes people really make. Most of them are not calculus mistakes. They are bookkeeping mistakes, and you can catch them." },
      {
        say: "Here are the four I see on every exam. Learn to look for them in your own work, before anyone else does.",
        board: {
          title: 'Mistakes to catch',
          lines: [
            'ω is in rad/s; f is in hertz; ω = 2πf',
            'Q uses ω₀ and β, not f and b',
            'Steady state forgets the start; early motion differs',
            'Big Q, tiny width: one percent off-tune matters',
          ],
        },
      },
      { say: "The first one is the worst. A motor's spec sheet says 1800 rpm. That is 30 hertz, or about 188 radians a second. Say which one you mean." },
      {
        check: {
          ask: 'A machine spins at 1800 revolutions a minute. What is its angular frequency ω?',
          replies: ['30 rad/s', 'About 188 rad/s', '1800 rad/s', 'About 11,300 rad/s'],
          right: 1,
          why: '1800 rpm ÷ 60 = 30 revolutions a second, so f = 30 Hz. ω = 2πf = 2π × 30 ≈ 188.5 rad/s.',
        },
      },
      {
        solve: {
          title: 'Amplitude at resonance',
          prompt: 'A spring with k = 250 N/m and a quality factor Q = 20 is driven at its natural frequency by a force of amplitude 0.5 N. What is its steady amplitude, in centimeters?',
          answer: 4,
          unit: 'cm',
          accept: ['0.04 m'],
          hints: [
            'At resonance, A = Q F₀ / k.',
            'A = 20 × 0.5 / 250 meters. Turn it into centimeters.',
          ],
          solution: 'A = Q F₀ / k = 20 × 0.5 N / 250 N/m = 0.04 m = 4 cm. The static stretch would be F₀/k = 0.2 cm; resonance multiplies it by Q.',
          after: 'Twenty times the static stretch. That is why a small push at the right rhythm can break things.',
        },
      },
      { pause: 'Any questions so far? Resonance trips up a lot of people, so ask about anything that felt slippery.' },
      {
        say: "Last, how to check yourself. Every answer in this class can be tested three ways before you hand it in.",
        board: {
          title: 'Check your own answer',
          lines: [
            'Units: do both sides come out in meters?',
            'Limits: b → 0, ω → 0, ω → ∞ give known results',
            'Size: is it believable? 4 cm, yes; 4 km, no',
          ],
        },
      },
      { say: "Put b = 0 in the resonance formula and A blows up. That is right: with no damping, a push at resonance grows the swing forever." },
      {
        explain: {
          ask: 'In your own words: what is Q, and how could you measure it with only a stopwatch or your eyes?',
          look: ['damping', 'resonance', 'cycles', 'half'],
          model: 'Q says how lightly damped an oscillator is. High Q means a tall, narrow resonance and a long ring. Let it ring, count the cycles until the swing halves, and Q ≈ 4.5 times that count.',
        },
      },
      { say: "Good work. Next time we practice orbits with real numbers: geostationary satellites, escape speed and a transfer between two orbits." },
    ],
    recap: [
      'A driven oscillator settles at the drive frequency with A = (F₀/m)/√((ω₀² − ω²)² + 4β²ω²).',
      'Q = ω₀/2β. At resonance A = Q F₀/k, and the peak is about ω₀/Q wide.',
      'Measure Q from a ring-down: count cycles to half amplitude, then Q ≈ 4.53 n½.',
      'Check every answer: units, limits (b → 0, ω → 0) and a believable size. Keep rad/s and hertz apart.',
    ],
    words: [
      { term: 'driving force', means: 'an outside force that pushes an oscillator in a steady rhythm, F₀ cos ωt' },
      { term: 'steady state', means: 'the motion left after the start-up has died away, at the drive frequency' },
      { term: 'resonance', means: 'the large response of an oscillator driven near its natural frequency' },
      { term: 'quality factor', means: 'Q = ω₀/2β, a measure of how lightly damped an oscillator is' },
      { term: 'phase lag', means: 'how far the motion trails the driving force: zero below, 90° at, 180° above resonance' },
      { term: 'ring-down', means: 'the free, fading oscillation after a push, used to measure damping' },
    ],
    homework: {
      deed: 'Measure the Q of a pendulum from its ring-down',
      how: '1. Tie a few keys or washers to a string about 60 cm long and hang it from a door handle or a hook, so it swings clear of the floor.\n2. Pull it about 20 degrees aside and let go. Film it on your phone next to a ruler or a mark on the wall.\n3. Count full swings until the swing is half as wide as at the start.\n4. Compute Q = π n½ / ln 2 and write it down with your count.\n5. Do it twice more and give the average. Keep the video and the numbers.',
      link: 'https://phet.colorado.edu/en/simulations/pendulum-lab',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'phys301-6',
    title: 'Practice: real orbits, escape and transfers',
    minutes: 14,
    goals: [
      'Use Kepler\'s third law with GM for Earth to size a real orbit',
      'Find escape and circular speeds, and keep radius apart from altitude',
      'Work out the two burns of a Hohmann transfer',
    ],
    steps: [
      {
        say: "Today, orbits with real numbers. In lesson 2 you met the effective potential and vis-viva. Now we use them the way a mission planner would.",
        board: {
          title: 'PHYS 301 · Lesson 6: Real orbits',
          lines: [
            'GM for Earth: μ = 3.986 × 10¹⁴ m³/s²',
            'Kepler III: T² = 4π² a³ / μ',
            'Escape and circular speeds',
            'The Hohmann transfer: two burns',
          ],
        },
      },
      { say: "Use μ = GM, not G and M apart. Planners know μ for Earth to many digits from tracking satellites; G and M alone are known far less well." },
      {
        say: "First a worked example. A geostationary satellite circles once per sidereal day, 86,164 seconds, so it hangs over one spot on the equator.",
        board: {
          title: 'Worked: the geostationary radius',
          lines: [
            'a³ = μ T² / 4π²',
            'T = 86,164 s (a sidereal day, not 86,400)',
            'a³ = 3.986e14 × 86164² / 39.48 = 7.50e22 m³',
            'a = 42,164 km from Earth\'s center',
            'Altitude = 42,164 − 6,378 = 35,786 km',
          ],
        },
      },
      { say: "Notice the last line. A radius is measured from the center. An altitude is measured from the ground. Mixing them is the most common orbit mistake." },
      {
        check: {
          ask: 'The ISS flies at about 400 km altitude. What r do you put into v = √(μ/r)?',
          replies: ['400 km', 'About 6,771 km', '6,371 km', 'About 42,164 km'],
          right: 1,
          why: 'r is from Earth\'s center: the mean radius 6,371 km plus 400 km is about 6,771 km. Using 400 km would give a speed over four times too big.',
        },
      },
      {
        solve: {
          title: 'Speed of the ISS',
          prompt: 'Find the circular orbit speed at r = 6,771 km. Use μ = 3.986 × 10¹⁴ m³/s². Give it in km/s.',
          answer: 7.67,
          tolerance: 0.02,
          unit: 'km/s',
          hints: [
            'v = √(μ/r), with r in meters: 6.771 × 10⁶ m.',
            '3.986e14 / 6.771e6 = 5.887 × 10⁷ m²/s². Take the square root.',
          ],
          solution: 'v = √(3.986 × 10¹⁴ / 6.771 × 10⁶) = √(5.887 × 10⁷) = 7,673 m/s ≈ 7.67 km/s. NASA lists the ISS at about 7.66 km/s, so this checks out.',
          after: 'Seven point seven kilometers a second: about 92 minutes around the world.',
        },
      },
      { say: "Compare with lesson 2's ball on a string: the same rule, gravity supplying the pull toward the center. Only the numbers are real now." },
      {
        say: "Escape speed comes from energy. Set ½mv² − μm/r = 0, the boundary between a closed ellipse and an open path.",
        board: {
          title: 'Escape and circular speeds',
          lines: [
            'Circular: v_c = √(μ/r)',
            'Escape:   v_esc = √(2μ/r) = √2 × v_c',
            'Surface of Earth: v_esc ≈ 11.2 km/s',
            'Air drag and rotation change the real figure',
          ],
        },
      },
      { say: "Now the worked example you will use most. To move between two circular orbits with the least fuel, use a half ellipse that touches both." },
      {
        say: "That is the Hohmann transfer. One burn at the low orbit puts you on the ellipse. A second burn at the far point makes the high orbit circular.",
        board: {
          title: 'The Hohmann transfer',
          lines: [
            'Transfer ellipse: a_t = (r₁ + r₂)/2',
            'Burn 1: Δv₁ = √(μ/r₁) (√(2r₂/(r₁+r₂)) − 1)',
            'Burn 2: Δv₂ = √(μ/r₂) (1 − √(2r₁/(r₁+r₂)))',
            'Coast time: half the ellipse\'s period',
          ],
        },
      },
      { say: "Each formula is just vis-viva at one end of the ellipse, minus the circular speed there. You do not need to memorize them; you can rebuild them." },
      {
        solve: {
          title: 'The first burn to GEO',
          prompt: 'A satellite in a circular orbit at r₁ = 6,678 km (300 km up) transfers to r₂ = 42,164 km. Using μ = 3.986 × 10¹⁴ m³/s², what is the first burn Δv₁, in km/s?',
          answer: 2.43,
          tolerance: 0.02,
          unit: 'km/s',
          hints: [
            'First the circular speed at r₁: √(μ/r₁) ≈ 7.726 km/s.',
            'Then the factor √(2r₂/(r₁+r₂)) = √(84,328/48,842) ≈ 1.314. Δv₁ = 7.726 × (1.314 − 1).',
          ],
          solution: 'v_c1 = √(3.986e14/6.678e6) = 7,726 m/s. Factor = √(2 × 42,164 / 48,842) = 1.3140. Δv₁ = 7,726 × 0.3140 = 2,426 m/s ≈ 2.43 km/s. The second burn adds about 1.47, so the total is near 3.9 km/s.',
          after: 'About 3.9 km/s in all, which matches the figure mission planners quote for LEO to GEO, before any plane change.',
        },
      },
      { say: "Real missions also tilt the orbit to the equator at the far burn, which costs more. We leave that out today, and say so in any answer we give." },
      { pause: 'Any questions so far? The transfer formulas look heavy, so ask if you want to see one rebuilt from vis-viva.' },
      {
        check: {
          ask: 'How long does the coast from LEO to GEO take on a Hohmann transfer?',
          replies: ['About 45 minutes', 'About 5.3 hours', 'About one day', 'About a week'],
          right: 1,
          why: 'The coast is half the period of the transfer ellipse, a = 24,421 km. T = 2π√(a³/μ) is about 10.6 hours, so half is about 5.3 hours.',
        },
      },
      {
        say: "Check your orbit work the same three ways. Units. Limits: r₂ = r₁ must give zero Δv. Size: low orbit speeds are near 7 to 8 km/s, never 70.",
        board: {
          title: 'Orbit slips to catch',
          lines: [
            'Radius from the center, never altitude',
            'Meters inside the square root, not kilometers',
            'Sidereal day 86,164 s for geostationary',
            'Check: r₂ = r₁ must give Δv = 0',
          ],
        },
      },
      { say: "These numbers are the start of every satellite's fuel budget. Get them right on paper and the software only refines them." },
      {
        note: {
          prompt: 'Write the Hohmann recipe in your own words, and the one check you will always run.',
          example: 'Find the transfer ellipse, use vis-viva at each end, subtract the circular speeds. Check: equal radii give zero burns.',
        },
      },
      { say: "Next lesson: practice with Lagrangians on systems that would be miserable with forces, like a bead on a spinning hoop." },
    ],
    recap: [
      'Use μ = GM = 3.986 × 10¹⁴ m³/s² for Earth, and T² = 4π²a³/μ. Geostationary: a = 42,164 km.',
      'Radius is from Earth\'s center: add about 6,371 km to an altitude. Work in meters inside square roots.',
      'Escape speed is √2 times the circular speed at the same radius: about 11.2 km/s from Earth\'s surface.',
      'A Hohmann transfer uses two burns on a half ellipse; LEO to GEO costs about 3.9 km/s.',
    ],
    words: [
      { term: 'standard gravitational parameter', means: 'μ = GM, known far more precisely than G or M alone; 3.986 × 10¹⁴ m³/s² for Earth' },
      { term: 'sidereal day', means: 'one turn of Earth relative to the stars, 86,164 seconds' },
      { term: 'altitude', means: 'height above the ground, as opposed to the radius from the center' },
      { term: 'escape speed', means: 'the speed at which total orbital energy is zero, √(2μ/r)' },
      { term: 'Hohmann transfer', means: 'the two-burn half ellipse between two circular orbits that uses the least fuel in most cases' },
      { term: 'delta-v', means: 'a change in velocity, written Δv, the currency of spaceflight planning' },
    ],
    homework: {
      deed: 'Predict the ISS period and check it against a real tracker',
      how: '1. Look up the current altitude of the ISS on Heavens-Above or any live tracker.\n2. Add 6,371 km and compute the circular speed and the period T = 2π√(r³/μ).\n3. Find the period the tracker lists, or time two passes on its map, and compare.\n4. Write the three numbers and the percent difference on one page, with your working.',
      link: 'https://www.heavens-above.com',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'phys301-7',
    title: 'Practice: Lagrangians for awkward systems',
    minutes: 14,
    goals: [
      'Write T and V for a system with a moving constraint',
      'Derive the bead-on-a-spinning-hoop equation and find its equilibria',
      'Check a Lagrangian result with limits and with Newton',
    ],
    steps: [
      {
        say: "Lesson 3 gave you the recipe: coordinates, T, V, L = T − V, Euler-Lagrange. Today you use it where forces would be a mess.",
        board: {
          title: 'PHYS 301 · Lesson 7: Awkward systems',
          lines: [
            'Warm-up: a block on a ramp',
            'Worked: a bead on a spinning hoop',
            'Your turn: its small oscillations',
            'Checking: limits, units and Newton',
          ],
        },
      },
      {
        say: "Warm-up. A block slides down a frictionless ramp at angle θ. Let x be the distance along the ramp, measured downhill.",
        board: {
          title: 'Warm-up: the ramp',
          lines: [
            'T = ½ m ẋ²',
            'V = −m g x sin θ   (it drops as x grows)',
            'L = ½ m ẋ² + m g x sin θ',
            'Euler-Lagrange: m ẍ = m g sin θ, so ẍ = g sin θ',
          ],
        },
      },
      { say: "Check it against Newton: the part of gravity along the ramp is mg sin θ. Same answer, as it must be." },
      { say: "No normal force appeared. That is the gift of the method: a constraint force that does no work never enters the Lagrangian." },
      {
        say: "Now the worked example. A bead slides without friction on a circular hoop of radius R. The hoop spins about its vertical diameter at a fixed rate Ω.",
        board: {
          title: 'Worked: bead on a spinning hoop',
          lines: [
            'One coordinate: θ, measured up from the bottom',
            'T = ½ m R² (θ̇² + Ω² sin²θ)',
            'V = −m g R cos θ',
            'θ̈ = sin θ (Ω² cos θ − g/R)',
          ],
        },
      },
      { say: "The key step is T. The bead moves along the hoop at R θ̇ and is carried around by the spin at R sinθ Ω. Those two are at right angles." },
      { say: "Equilibria are where θ̈ = 0. sin θ = 0 gives the bottom. And if Ω² > g/R, there is a new one at cos θ = g/(RΩ²). Spin fast and the bead climbs." },
      {
        check: {
          ask: 'Which is the most common slip when writing T for a moving constraint like the spinning hoop?',
          replies: ['Using L = T − V', 'Leaving out the velocity the spin gives the bead', 'Measuring θ from the bottom', 'Using one coordinate'],
          right: 1,
          why: 'T must be the full speed in a non-rotating frame. Forget the R sinθ Ω part and you lose the whole effect of the spin, and the bead never climbs.',
        },
      },
      {
        solve: {
          title: 'Where the bead rides',
          prompt: 'A hoop of radius R = 0.1 m spins at Ω = 14 rad/s. Use g = 9.8 m/s². At what angle θ above the bottom does the bead rest, in degrees?',
          answer: 60,
          unit: 'degrees',
          hints: [
            'The off-bottom equilibrium has cos θ = g / (R Ω²).',
            'R Ω² = 0.1 × 196 = 19.6, so cos θ = 9.8 / 19.6.',
          ],
          solution: 'First check that Ω² = 196 is bigger than g/R = 98: it is, so the climbing equilibrium exists. cos θ = g/(RΩ²) = 9.8/19.6 = 0.5, so θ = 60°.',
          after: 'Sixty degrees. Spin it faster and the bead climbs toward 90°, but never reaches it.',
        },
      },
      { say: "Now one on your own. Spin slower, with Ω² below g/R. The bottom is then stable. How fast does the bead wobble about it?" },
      {
        solve: {
          title: 'Wobbles at the bottom',
          prompt: 'Same bead, hoop radius R = 0.2 m, spinning at Ω = 5 rad/s, g = 9.8 m/s². For small θ, the equation becomes θ̈ = −(g/R − Ω²) θ. What is the angular frequency of small wobbles, in rad/s?',
          answer: 4.9,
          tolerance: 0.03,
          unit: 'rad/s',
          hints: [
            'For small θ, sinθ ≈ θ and cosθ ≈ 1, giving θ̈ = −(g/R − Ω²)θ.',
            'g/R = 49 and Ω² = 25. ω = √(49 − 25).',
          ],
          solution: 'ω² = g/R − Ω² = 9.8/0.2 − 25 = 49 − 25 = 24, so ω = √24 = 4.90 rad/s. With no spin it would be √49 = 7 rad/s; the spin weakens the pull back to the bottom.',
          after: 'Right. And at Ω² = g/R the wobble frequency hits zero: the bottom stops being stable.',
        },
      },
      { say: "Notice how the spin makes the bottom less stable. The bead wobbles more slowly, as if gravity had grown weaker." },
      { pause: 'Any questions so far? If the T for the hoop felt like a trick, ask, and we will draw the two velocities again.' },
      {
        lab: {
          title: 'Checking the hoop on the proof board',
          at: 1,
          intro: 'Come to the proof board. Wen has the hoop equation written up. We will test it before we trust it.',
          steps: [
            {
              do: 'Set Ω = 0 in the equation',
              see: 'It becomes θ̈ = −(g/R) sin θ, the plain pendulum from lesson 3. A good sign: with no spin the hoop is just a pendulum track.',
            },
            {
              do: 'Check the units of Ω² cos θ − g/R',
              ask: 'What units do both terms have?',
              replies: ['Meters per second', 'Per second squared', 'Newtons'],
              right: 1,
              why: 'Ω² is (rad/s)², and g/R is (m/s²)/m = 1/s². They match, and θ̈ is also per second squared, so the equation is balanced.',
            },
            {
              do: 'Try a huge spin, Ω very large',
              ask: 'Where does cos θ = g/(RΩ²) put the bead?',
              replies: ['At the bottom', 'Near 90°, level with the center', 'At the top'],
              right: 1,
              why: 'cos θ tends to 0, so θ tends to 90°. The bead is flung out as far from the axis as the hoop allows, which is what you would expect.',
            },
          ],
          after: 'Three checks, three passes. Now I believe the equation, and so should you.',
        },
      },
      {
        say: "Last, a checklist. Use it on every Lagrangian you write, in this class and after it.",
        board: {
          title: 'Lagrangian checklist',
          lines: [
            'Count degrees of freedom: one coordinate each',
            'T from the full inertial velocity',
            'Sign of V: higher is more potential',
            'L = T − V, never T + V',
            'Test: a limit you know, and the units',
          ],
        },
      },
      {
        check: {
          ask: 'You derive an equation and set the spring constant to zero. The block still oscillates. What does that tell you?',
          replies: ['The limit check is useless', 'There is a mistake somewhere', 'The block is in resonance', 'Nothing at all'],
          right: 1,
          why: 'With no spring there is nothing to pull the block back, so it cannot oscillate. A failed limit is a sure sign of an error, often a sign or a missing term.',
        },
      },
      { say: "Engineers who model robot arms and vehicles use this checklist every day. A model that fails a limit is never sent on to the next person." },
      {
        note: {
          prompt: 'Write the five-line Lagrangian checklist in your own words, and which line you are most likely to forget.',
          example: 'Count freedoms, full velocity in T, sign of V, T minus V, test a limit. I forget the spin part of the velocity.',
        },
      },
      { say: "Next lesson: practice with rotation, from a spinning skater to a gyroscope that will not fall over." },
    ],
    recap: [
      'Constraint forces that do no work never enter a Lagrangian, which is why it beats forces for awkward systems.',
      'T must use the full velocity in an inertial frame; for the hoop that adds R sinθ Ω to the motion along it.',
      'The spinning hoop: θ̈ = sinθ(Ω²cosθ − g/R); the bead climbs to cos θ = g/(RΩ²) once Ω² > g/R.',
      'Check every result: a known limit, the units, and the size of the answer.',
    ],
    words: [
      { term: 'constraint', means: 'a rule that limits motion, like a bead held to a hoop or a block to a ramp' },
      { term: 'degree of freedom', means: 'one independent way a system can move; each needs one generalized coordinate' },
      { term: 'equilibrium', means: 'a position where the system can rest, found by setting the acceleration to zero' },
      { term: 'stable', means: 'an equilibrium where a small nudge leads to wobbles about it, not a runaway' },
      { term: 'limit check', means: 'testing a result by setting a quantity to zero or infinity, where the answer is known' },
    ],
    homework: {
      deed: 'Derive a pendulum-on-a-spring equation and check it three ways',
      how: '1. On paper, take a mass on a spring that can also swing like a pendulum (a spring pendulum). Use the length r and the angle θ.\n2. Write T = ½m(ṙ² + r²θ̇²) and V = ½k(r − r₀)² − m g r cos θ, and derive both equations.\n3. Check: k → ∞ gives the plain pendulum; θ = 0 gives a mass bouncing on a spring.\n4. Hang a few keys from a rubber band and set them swinging and bouncing at once. Note one thing you see that your equations predict, such as the swing and the bounce trading energy.\n5. Photograph your page.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'phys301-8',
    title: 'Practice: spinning, swinging and precessing',
    minutes: 14,
    goals: [
      'Use conservation of angular momentum when a body changes shape',
      'Find the period of a physical pendulum from its moment of inertia',
      'Estimate how fast a gyroscope precesses, in rad/s',
    ],
    steps: [
      {
        say: "Last practice lesson of the unit. Lesson 4 gave you moments of inertia, torque and rolling. Today we use them on three classic, very real cases.",
        board: {
          title: 'PHYS 301 · Lesson 8: Rotation in practice',
          lines: [
            'A skater pulls in her arms: L = Iω is conserved',
            'A swinging stick: the physical pendulum',
            'A spinning wheel that will not fall: precession',
            'Rev/s, rad/s and rpm: keep them straight',
          ],
        },
      },
      { say: "First the skater, as a worked example. With no outside torque about the spin axis, I₁ω₁ = I₂ω₂. Make I smaller and ω must grow." },
      {
        say: "She spins at 2 revolutions a second with arms out, I = 4 kg·m². Arms in, I falls to 1.6 kg·m². Then ω₂ = 2 × 4 / 1.6.",
        board: {
          title: 'Worked: the skater',
          lines: [
            'I₁ ω₁ = I₂ ω₂',
            'ω₂ = 4 × 2 / 1.6 = 5 rev/s',
            'Energy ½Iω² rises by 4/1.6 = 2.5 times',
            'The extra energy is work done by her arms',
          ],
        },
      },
      { say: "Here units forgive you: the same unit on both sides cancels, rev/s or rad/s. In energy they do not. ½Iω² needs ω in rad/s." },
      {
        check: {
          ask: 'The skater\'s angular momentum stays the same as she pulls in. What happens to her rotational kinetic energy?',
          replies: ['It stays the same', 'It goes up', 'It goes down', 'It drops to zero'],
          right: 1,
          why: 'KE = L²/2I. With L fixed and I smaller, KE grows. The energy comes from the work her muscles do pulling her arms in against the spin.',
        },
      },
      { say: "Let us feel it before we do more numbers. This one you have to try in person." },
      {
        lab: {
          title: 'The spinning stool',
          at: 0,
          intro: 'Come to the demonstration table. Sit on the turning stool with a dumbbell in each hand. I will spin you gently and spot you.',
          steps: [
            {
              do: 'Spin slowly with your arms held out wide',
              see: 'You turn at a slow, steady pace, about once every two seconds.',
            },
            {
              do: 'Pull the dumbbells in to your chest',
              ask: 'What happens to your spin?',
              replies: ['It slows down', 'It speeds up a lot', 'It stays the same'],
              right: 1,
              why: 'Your moment of inertia fell, so with L conserved your ω rose. The dumbbells moved much closer to the axis, and I depends on r².',
            },
            {
              do: 'Push your arms back out',
              see: 'You slow down again, almost to the first pace. A little was lost to friction in the bearing, which is an outside torque.',
            },
          ],
          record: 'Why did pulling in speed you up, and where did the extra energy come from?',
          after: 'Divers and figure skaters use exactly this. Now you have felt the equation.',
        },
      },
      {
        say: "Second case. A rigid body swinging about a pivot is a physical pendulum. Its period uses I about the pivot, not a string length.",
        board: {
          title: 'The physical pendulum',
          lines: [
            'T = 2π √(I / (m g d))',
            'I: moment of inertia about the pivot',
            'd: distance from pivot to center of mass',
            'Simple pendulum check: I = m L², d = L gives 2π√(L/g)',
          ],
        },
      },
      {
        solve: {
          title: 'A meter stick swinging from one end',
          prompt: 'A uniform meter stick (L = 1 m) swings from a pin through one end. I = (1/3) m L² and d = L/2. Use g = 9.8 m/s². What is its period for small swings?',
          answer: 1.639,
          tolerance: 0.01,
          unit: 's',
          hints: [
            'T = 2π √(I/(m g d)). The mass cancels.',
            'I/(m d) = (1/3)L² / (L/2) = 2L/3. So T = 2π √(2L / 3g).',
          ],
          solution: 'I/(m g d) = (1/3)(1)² / (9.8 × 0.5) = 0.3333/4.9 = 0.06803 s². √0.06803 = 0.2608. T = 2π × 0.2608 = 1.639 s. A simple pendulum 1 m long takes 2.01 s.',
          after: 'Shorter than a 1 m string pendulum, because much of the stick sits close to the pin.',
        },
      },
      { say: "The usual mistake is using I about the center, (1/12)mL². The pivot is at the end, so use the parallel-axis theorem or the end formula." },
      { pause: 'Any questions so far? The physical pendulum is the bridge to your project in unit 4, so make sure it is clear.' },
      {
        say: "Third case. Hang a spinning bicycle wheel by one end of its axle. Gravity makes a torque, but the wheel does not fall. It turns sideways instead.",
        board: {
          title: 'Gyroscopic precession',
          lines: [
            'Torque changes L: dL/dt = τ',
            'Spin L = Iω points along the axle',
            'τ = m g r is sideways to L, so L swings around',
            'Precession rate: Ω = m g r / (I ω)',
          ],
        },
      },
      { say: "Faster spin, slower precession. That is why a fast top stands up and a slow one wobbles wide and falls." },
      {
        solve: {
          title: 'How fast the wheel precesses',
          prompt: 'A bicycle wheel of mass 2 kg, with I = 0.15 kg·m² about its axle, spins at ω = 20 rad/s. It hangs from a rope at a point 0.2 m from its center along the axle. Use g = 9.8 m/s². What is its precession rate Ω in rad/s?',
          answer: 1.307,
          tolerance: 0.01,
          unit: 'rad/s',
          hints: [
            'Ω = m g r / (I ω).',
            'm g r = 2 × 9.8 × 0.2 = 3.92 N·m. I ω = 0.15 × 20 = 3 kg·m²/s.',
          ],
          solution: 'Ω = m g r / (I ω) = (2 × 9.8 × 0.2) / (0.15 × 20) = 3.92 / 3 = 1.31 rad/s. One turn around the rope takes 2π/1.31 ≈ 4.8 s.',
          after: 'About five seconds a lap. Let the wheel slow down and the precession speeds up.',
        },
      },
      { say: "Check the size. About one turn every five seconds is what you see in a classroom demonstration, so the formula passes the eye test." },
      {
        check: {
          ask: 'The wheel\'s spin slowly drops by half from friction. What happens to its precession rate?',
          replies: ['It halves', 'It doubles', 'It stays the same', 'It stops'],
          right: 1,
          why: 'Ω = m g r / (I ω). Halve ω and Ω doubles. As a top slows, it precesses faster and faster until the simple formula fails and it falls.',
        },
      },
      {
        say: "Your self-check for rotation work, before anyone sees it.",
        board: {
          title: 'Rotation slips to catch',
          lines: [
            'I about the right axis; parallel-axis if moved',
            'Energy needs rad/s; ratios do not care',
            'L conserved only with no outside torque',
            'Precession formula: only for fast spin',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain why a spinning wheel hung by one end of its axle precesses instead of falling.',
          look: ['torque', 'angular momentum', 'sideways', 'direction'],
          model: 'Gravity gives a torque that points sideways to the spin\'s angular momentum. Torque changes L in its own direction, so L swings around horizontally instead of tipping down.',
        },
      },
      { say: "That is unit 2. Next unit, On the Job: the same mechanics in the hands of engineers, starting with a car suspension that needs signing off." },
    ],
    recap: [
      'With no outside torque, I₁ω₁ = I₂ω₂. Pulling mass in speeds the spin up and raises the energy, paid for by work.',
      'A physical pendulum has T = 2π√(I/(mgd)), with I about the pivot. A meter stick from one end: 1.64 s.',
      'A gyroscope precesses at Ω = mgr/(Iω): faster spin, slower precession.',
      'Use I about the right axis, rad/s in any energy, and check that no outside torque is acting.',
    ],
    words: [
      { term: 'physical pendulum', means: 'a rigid body swinging about a pivot, with T = 2π√(I/(mgd))' },
      { term: 'precession', means: 'the slow turning of a spinning body\'s axis caused by a torque' },
      { term: 'gyroscope', means: 'a fast-spinning wheel whose axis resists being tipped and precesses instead' },
      { term: 'center of mass', means: 'the average position of a body\'s mass, where gravity can be taken to act' },
      { term: 'pivot', means: 'the fixed point or axis a body turns about' },
    ],
    homework: {
      deed: 'Time a ruler swinging from one end and test the physical pendulum',
      how: '1. Hang a ruler or yardstick from a pushpin or nail through a hole at one end, so it swings freely. Measure its length L.\n2. Pull it a little aside and time 20 small swings with your phone stopwatch. Divide by 20.\n3. Predict T = 2π√(2L/3g) and compare.\n4. Hang a small weight on a string of the same length L and time it too. It should be slower.\n5. Write both times, both predictions and the percent differences on one page.',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'phys301-9',
    title: 'On the job: checking a car suspension spec',
    minutes: 14,
    goals: [
      'Turn a suspension spec into a ride frequency and a damping ratio',
      'Judge the numbers against what passenger cars really use',
      'Report the result to a manager in a short, clear email',
    ],
    steps: [
      {
        say: "Unit 3 is On the Job: how this mechanics is used by people paid for it. First case: you are a junior engineer at a small electric-vehicle company.",
        board: {
          title: 'PHYS 301 · Lesson 9: A suspension spec',
          lines: [
            'The request: "Is this rear suspension OK?"',
            'The model: one corner as a mass, spring, damper',
            'Two numbers: ride frequency and damping ratio',
            'The answer: a short email with the assumptions',
          ],
        },
      },
      { say: "Your manager forwards a spec sheet for the rear suspension and asks one question: will the ride be comfortable, and will it settle after a bump?" },
      {
        say: "Engineers start with the quarter-car model: one corner. The body's share of mass sits on a spring and a damper. That is your lesson 1 oscillator.",
        board: {
          title: 'The quarter-car, simplified',
          lines: [
            'm: sprung mass on one corner (body share)',
            'k: wheel rate, the spring as felt at the wheel',
            'b: damper (shock absorber) coefficient',
            'm x″ + b x′ + k x = force from the road',
          ],
        },
      },
      { say: "The full model adds the wheel as a second, smaller mass on the tire's own spring. For ride comfort, one mass gets you most of the way, and you say so." },
      {
        say: "Two numbers tell the story. Engineers quote frequency in hertz here, not rad/s, and damping as a ratio to critical.",
        board: {
          title: 'The two numbers',
          lines: [
            'Ride frequency f = (1/2π) √(k/m)',
            'Damping ratio ζ = b / (2√(k m)) = β/ω₀',
            'Passenger cars: f about 1.0 to 1.5 Hz',
            'Passenger cars: ζ often about 0.25 to 0.4',
          ],
        },
      },
      { say: "Those ranges are rules of thumb from industry, not laws. Sports cars run stiffer. Trucks differ again. Always say where your target came from." },
      {
        solve: {
          title: 'The ride frequency',
          prompt: 'The spec gives a sprung mass of 400 kg on the rear corner and a wheel rate of 25,000 N/m. What is the ride frequency in hertz?',
          answer: 1.258,
          tolerance: 0.01,
          unit: 'Hz',
          hints: [
            'ω₀ = √(k/m) = √(25,000/400) rad/s.',
            'ω₀ = √62.5 = 7.906 rad/s. Divide by 2π for hertz.',
          ],
          solution: 'ω₀ = √(25,000/400) = √62.5 = 7.906 rad/s. f = ω₀/2π = 7.906/6.283 = 1.26 Hz. That sits inside the usual comfort range of about 1.0 to 1.5 Hz.',
          after: '1.26 Hz. Comfortable, and a little on the firm side of the range.',
        },
      },
      {
        check: {
          ask: 'A colleague reports the ride frequency as 7.9. What has most likely happened?',
          replies: ['The car is far too stiff', 'They gave ω₀ in rad/s, not f in hertz', 'They used the wrong mass', 'Nothing; 7.9 Hz is normal'],
          right: 1,
          why: '7.9 is ω₀ in rad/s. Divide by 2π and it is 1.26 Hz. Always write the unit. A number without one is how good teams ship wrong parts.',
        },
      },
      { say: "Now the damper. The spec sheet gives b = 1,500 N·s/m. Is that enough to stop the car bouncing after a speed bump?" },
      {
        solve: {
          title: 'The damper for a target ζ',
          prompt: 'The team wants a damping ratio ζ = 0.3 for this corner: m = 400 kg, k = 25,000 N/m. What damper coefficient b does that need, in N·s/m?',
          answer: 1897,
          tolerance: 10,
          unit: 'N·s/m',
          hints: [
            'b = 2 ζ √(k m).',
            '√(25,000 × 400) = √10,000,000 = 3,162. Multiply by 2 × 0.3.',
          ],
          solution: 'b = 2ζ√(km) = 0.6 × √(1.0 × 10⁷) = 0.6 × 3,162 = 1,897 N·s/m. The spec\'s 1,500 gives ζ = 1,500/6,325 = 0.24, a little under the target.',
          after: 'So the spec\'s damper is a bit soft. That is a real finding, and it goes in the email.',
        },
      },
      { pause: 'Any questions so far? This is how a spec review really starts: two numbers, each checked against a range you can name.' },
      {
        check: {
          ask: 'Your manager asks: why not damp it critically, ζ = 1, so it never bounces at all?',
          replies: ['Critical damping is illegal', 'Heavy damping passes every bump hard into the body', 'It would make the car lighter', 'ζ cannot exceed 0.5'],
          right: 1,
          why: 'A stiff damper resists fast motion, so a sharp bump is pushed straight into the cabin. Comfort needs some give, which is why cars sit well below ζ = 1.',
        },
      },
      {
        say: "The tools of the trade: a spreadsheet first, then MATLAB and Simulink or Python with SciPy to simulate real roads.",
        board: {
          title: 'Tools and standards',
          lines: [
            'Spreadsheet: first check, one row per corner',
            'MATLAB, Simulink or Python (SciPy): road simulation',
            'ISO 2631-1: human exposure to whole-body vibration',
            'Then a prototype on a test track: the real proof',
          ],
        },
      },
      { say: "Ethics matter even in a quick check. Write down every assumption. Never call a part safe when you only checked comfort." },
      { say: "Safety is a separate job. In the U.S., cars must meet the Federal Motor Vehicle Safety Standards, FMVSS. A ride check like yours is not one of them." },
      { say: "Now tell your manager. Good engineering email puts the answer first, then the numbers, then the assumptions, then what you recommend." },
      {
        code: {
          title: 'The email to your manager',
          kind: 'write',
          prompt: 'In 60 to 140 words, email your manager the result: the ride frequency, the damping ratio, whether the damper is right, what you assumed, and your recommendation.',
          starter: 'Hi, I looked at it and it seems fine I think.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the frequency in Hz', uses: '\\d(\\.\\d+)?\\s*Hz' },
            { name: 'Gives the damping ratio', uses: '(damping ratio|ζ|zeta)', flags: 'i' },
            { name: 'States an assumption', uses: 'assum', flags: 'i' },
            { name: 'Makes a recommendation', uses: '(recommend|suggest|propose)', flags: 'i' },
          ],
          hints: [
            'Open with the answer: comfortable frequency, damper slightly soft.',
            'Then give 1.26 Hz and ζ = 0.24, say you assumed a one-mass quarter-car, and recommend a damper near 1,900 N·s/m with a track test.',
          ],
          solution: 'Hi Dana, short answer: the rear spring is fine, but the damper is a little soft. The ride frequency is 1.26 Hz, inside the usual 1.0 to 1.5 Hz comfort range. The damping ratio is 0.24, below our 0.3 target, so the car may bounce once more than we want after a bump. I assumed a one-mass quarter-car model with 400 kg sprung mass and ignored the tire. I recommend a damper near 1,900 N·s/m and a ride test on the track before we sign off. My spreadsheet is attached.',
          review: 'The professor looks for the answer first, both numbers with units, a named assumption, and a clear recommendation that leaves the final say to a test.',
          after: 'Answer first, numbers, assumptions, recommendation. That email would be welcome on any team.',
        },
      },
      {
        note: {
          prompt: 'Write the four parts of a good engineering result email, in order, in your own words.',
          example: 'The answer. The numbers with units. What I assumed. What I recommend next.',
        },
      },
      { say: "Next lesson: a different trade, the same physics. You will plan a small satellite's orbit raise and its fuel." },
    ],
    recap: [
      'One corner of a car is a damped oscillator: the quarter-car model, m x″ + b x′ + k x = road force.',
      'Ride frequency f = √(k/m)/2π, about 1.0 to 1.5 Hz in passenger cars; damping ratio ζ = b/(2√(km)), often 0.25 to 0.4.',
      'Write every unit and every assumption; a comfort check is not a safety check, and a track test is the real proof.',
      'Report with the answer first, then numbers, assumptions and a recommendation.',
    ],
    words: [
      { term: 'quarter-car model', means: 'one corner of a vehicle modeled as a mass on a spring and damper' },
      { term: 'sprung mass', means: 'the part of the vehicle\'s mass carried by the springs: the body and what is in it' },
      { term: 'wheel rate', means: 'the stiffness of the suspension as felt at the wheel, in N/m' },
      { term: 'ride frequency', means: 'the natural frequency of the body on its springs, in hertz' },
      { term: 'damping ratio', means: 'ζ = b/(2√(km)), the damping as a fraction of critical' },
      { term: 'shock absorber', means: 'the damper in a suspension, which turns bounce energy into heat' },
    ],
    homework: {
      deed: 'Build a quarter-car check sheet and email its result',
      how: '1. In a free spreadsheet (Google Sheets or LibreOffice), make columns: corner, sprung mass, wheel rate, damper b, f in Hz, ζ.\n2. Enter the lesson\'s numbers and check you get 1.26 Hz and 0.24.\n3. Add two made-up cars: a sports car (300 kg, 40,000 N/m, 2,500 N·s/m) and a soft cruiser (450 kg, 18,000 N/m, 1,500 N·s/m). Compare them with the usual ranges.\n4. Write a 100-word email of the results, answer first, and send it to yourself or a friend. Keep the sheet.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'phys301-10',
    title: 'On the job: a delta-v budget for a small satellite',
    minutes: 14,
    goals: [
      'Work out the delta-v for a small orbit raise with Hohmann burns',
      'Turn delta-v into propellant mass with the rocket equation',
      'Write a mission analyst\'s handoff note with its margins',
    ],
    steps: [
      {
        say: "Second case. A university CubeSat team has asked you, the mission analyst, one question: can our little thruster raise us from 400 to 500 km?",
        board: {
          title: 'PHYS 301 · Lesson 10: A delta-v budget',
          lines: [
            'The request: 400 km to 500 km, enough fuel?',
            'Step 1: delta-v from the Hohmann formulas',
            'Step 2: propellant from the rocket equation',
            'Step 3: a handoff note with margins',
          ],
        },
      },
      { say: "Why raise the orbit? At 400 km the thin air drags a CubeSat down in a year or two. Higher up it lasts longer. The team wants more mission time." },
      { say: "A mission analyst works in delta-v. Every maneuver, every correction, every end-of-life burn is listed in a delta-v budget, with a margin on top." },
      {
        say: "Step one is lesson 6's Hohmann transfer, with r₁ = 6,771 km and r₂ = 6,871 km. The burns are small because the orbits are close.",
        board: {
          title: 'Step 1: the two burns',
          lines: [
            'r₁ = 6,371 + 400 = 6,771 km',
            'r₂ = 6,371 + 500 = 6,871 km',
            'Δv₁ ≈ 28.1 m/s,  Δv₂ ≈ 28.0 m/s',
            'Total ≈ 56 m/s;  coast ≈ 47 minutes',
          ],
        },
      },
      {
        check: {
          ask: 'For two close circular orbits, about how does the Hohmann delta-v split between the two burns?',
          replies: ['All in the first burn', 'Nearly equal halves', 'All in the second burn', 'Ten to one'],
          right: 1,
          why: 'When r₂ is close to r₁ the ellipse is nearly circular, and the two speed changes are almost the same: here 28.1 and 28.0 m/s.',
        },
      },
      {
        say: "Step two. How much propellant buys 56 m/s? Tsiolkovsky's rocket equation, from conservation of momentum, answers it.",
        board: {
          title: 'Step 2: the rocket equation',
          lines: [
            'Δv = v_e ln(m₀ / m_f)',
            'v_e = I_sp × g₀,  g₀ = 9.80665 m/s²',
            'Cold-gas thruster: I_sp about 60 to 70 s',
            'Propellant = m_f (e^(Δv/v_e) − 1)',
          ],
        },
      },
      { say: "I_sp, specific impulse, is how engineers rate a thruster's efficiency, in seconds. Multiply by g₀ to get the exhaust speed in m/s." },
      { say: "Let us do it in two steps. First the exhaust speed, then the propellant." },
      {
        solve: {
          title: 'Exhaust speed',
          prompt: 'The team\'s cold-gas thruster has a specific impulse of 65 s. Using g₀ = 9.80665 m/s², what is its exhaust speed v_e in m/s?',
          answer: 637.4,
          tolerance: 1,
          unit: 'm/s',
          hints: [
            'v_e = I_sp × g₀.',
            '65 × 9.80665.',
          ],
          solution: 'v_e = I_sp g₀ = 65 s × 9.80665 m/s² = 637.4 m/s. A chemical rocket engine is several times faster; an ion thruster is tens of times faster.',
        },
      },
      {
        solve: {
          title: 'Propellant for the raise',
          prompt: 'The satellite\'s mass without propellant is 12 kg. It needs Δv = 56 m/s with v_e = 637.4 m/s. How much propellant does it need, in kg?',
          answer: 1.103,
          tolerance: 0.02,
          unit: 'kg',
          hints: [
            'Mass ratio m₀/m_f = e^(Δv/v_e) = e^(56/637.4).',
            'e^0.0879 = 1.0919. Propellant = 12 × (1.0919 − 1).',
          ],
          solution: 'm₀/m_f = e^(56/637.4) = e^0.0879 = 1.0919. Propellant = 12 × 0.0919 = 1.10 kg. Add a margin, often 10% or more, for errors and the leftover gas a tank cannot use.',
          after: 'About 1.1 kg, before margin. Now compare with the tank.',
        },
      },
      { pause: 'Any questions so far? The rocket equation is short but unforgiving, so ask if the logarithm step felt shaky.' },
      { say: "The team's tank holds 0.5 kg. So the honest answer is no. Half a kilogram gives about 26 m/s, a raise of roughly 45 km, not 100." },
      { say: "That is still useful news. A partial raise buys months of extra mission time, and the team can plan around it." },
      {
        check: {
          ask: 'Your result says the raise needs more than twice the fuel the team has. What should your note do?',
          replies: ['Round the numbers until it fits', 'Say no clearly, and give what IS possible', 'Leave the fuel out of the note', 'Ask them to fill the tank fuller'],
          right: 1,
          why: 'A mission analyst reports the truth, with the numbers. Then helps: with 0.5 kg the thruster gives about 26 m/s, enough for roughly a 45 km raise.',
        },
      },
      {
        say: "In practice you would check this in NASA's free GMAT software or a commercial tool like STK, using real orbit data from CelesTrak.",
        board: {
          title: 'Tools and rules of the trade',
          lines: [
            'GMAT: NASA\'s free, open-source mission tool',
            'STK: a commercial tool many companies use',
            'CelesTrak and Space-Track: current orbit data',
            'U.S.: FCC 5-year rule to deorbit after a mission',
          ],
        },
      },
      { say: "That last line is ethics and law. In the U.S., the FCC requires satellites it licenses in low orbit to come down within five years of mission end." },
      { say: "So a higher orbit is not free. At 500 km the satellite may take longer to fall, and the team must show it will still meet that rule." },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'In 60 to 140 words, write the note to the CubeSat team: your answer, the delta-v, the propellant needed against the tank, what IS possible, and one thing they must still check.',
          starter: 'We ran the numbers.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives a delta-v in m/s', uses: '\\d+\\s*m/s' },
            { name: 'Gives a propellant mass in kg', uses: '\\d(\\.\\d+)?\\s*kg' },
            { name: 'Mentions a margin', uses: 'margin', flags: 'i' },
            { name: 'Names something still to check', uses: '(check|confirm|verify)', flags: 'i' },
          ],
          hints: [
            'Answer first: no, not to 500 km with this tank.',
            'Then: 56 m/s total, 1.1 kg needed before margin, 0.5 kg in the tank, about 26 m/s possible, and check the deorbit rule in GMAT.',
          ],
          solution: 'Short answer: no, the tank cannot take you to 500 km. The raise needs about 56 m/s in two equal burns, which is 1.1 kg of propellant before margin at an Isp of 65 s. Your tank holds 0.5 kg, enough for about 26 m/s, or roughly a 45 km raise. I suggest planning for about 440 km and keeping a 10% margin. Please check the deorbit time at the new height in GMAT, since the FCC five-year rule still applies.',
          review: 'The professor looks for the answer first, the delta-v and the propellant with units, a margin, what is possible instead, and a check left for the team.',
          after: 'A clear no with a useful yes inside it. Teams remember analysts who write like that.',
        },
      },
      {
        explain: {
          ask: 'Explain why a mission analyst keeps a margin on top of the calculated propellant.',
          look: ['margin', 'error', 'leftover', 'safety'],
          model: 'Real burns are not perfect: thrusters vary, pointing errors waste delta-v, and some gas is always left in the tank. A margin keeps the mission working when the real numbers come out worse.',
        },
      },
      { say: "Next lesson: robots. You will size the motor for a robot arm's shoulder joint, using torque and a little Lagrangian thinking." },
    ],
    recap: [
      'A delta-v budget lists every maneuver in m/s, with a margin; close Hohmann burns split nearly in half.',
      'The rocket equation: Δv = v_e ln(m₀/m_f), with v_e = I_sp g₀. 56 m/s at 65 s needs 1.1 kg for a 12 kg satellite.',
      'Report a no clearly, with what is possible instead; never round numbers to make them fit.',
      'In the U.S. the FCC requires licensed low-orbit satellites to deorbit within five years after the mission.',
    ],
    words: [
      { term: 'delta-v budget', means: 'the list of every planned change in velocity for a mission, with a margin' },
      { term: 'rocket equation', means: 'Δv = v_e ln(m₀/m_f), relating speed gained to the propellant burned' },
      { term: 'specific impulse', means: 'I_sp, a thruster\'s efficiency in seconds; times g₀ it is the exhaust speed' },
      { term: 'margin', means: 'extra capacity kept on top of the calculated need, for errors and losses' },
      { term: 'CubeSat', means: 'a small standard satellite built from 10 cm cubes, often by universities' },
      { term: 'deorbit', means: 'to bring a satellite down out of orbit so it burns up in the atmosphere' },
    ],
    homework: {
      deed: 'Write a delta-v and fuel budget for a CubeSat orbit raise',
      how: '1. In a spreadsheet, put r₁ and r₂ (6,371 km plus each altitude) and μ = 3.986e14. Compute Δv₁, Δv₂ and the total.\n2. Add I_sp, g₀ and dry mass, and compute the propellant from the rocket equation, plus a 10% margin.\n3. Try raises of 25, 50 and 100 km and make a small table.\n4. Write a five-sentence note with your result for 50 km, answer first. Keep the sheet and the note.',
      link: 'https://celestrak.org',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'phys301-11',
    title: 'On the job: sizing the motor for a robot arm',
    minutes: 14,
    goals: [
      'Find the worst-case holding torque on a robot arm joint',
      'Add the torque needed to accelerate the arm, using I about the joint',
      'Pick a gear ratio with a safety factor, and name the safety standards',
    ],
    steps: [
      {
        say: "Third case. A warehouse robotics company is building a simple arm. The lead engineer asks you: what motor and gearbox does the shoulder need?",
        board: {
          title: 'PHYS 301 · Lesson 11: A robot arm joint',
          lines: [
            'The request: size the shoulder motor',
            'Holding torque: the worst angle',
            'Accelerating torque: I α about the joint',
            'Gear ratio, safety factor, safety rules',
          ],
        },
      },
      { say: "The arm is one link: 0.5 m long, 2 kg, uniform. At its end a gripper and a parcel together weigh up to 1 kg. The joint turns it in a vertical plane." },
      {
        say: "Start with holding still. Gravity's torque about the joint depends on the angle, and it is worst when the arm is level.",
        board: {
          title: 'Holding torque',
          lines: [
            'τ_g = g cos θ (m_link L/2 + m_load L)',
            'θ measured from level: worst at θ = 0',
            'Link weight acts at its middle, L/2',
            'Load weight acts at the end, L',
          ],
        },
      },
      {
        lab: {
          title: 'Feeling torque with a meter stick',
          at: 0,
          intro: 'Come to the demonstration table. Hold this meter stick by one end with a 500 g weight clipped to the far end.',
          steps: [
            {
              do: 'Hold the stick straight up',
              see: 'It is easy. The weight is right above your hand, so gravity pulls along the stick and makes almost no torque.',
            },
            {
              do: 'Lower it to 45 degrees',
              see: 'Your wrist starts to work. The weight\'s line of pull is now some distance from your hand.',
            },
            {
              do: 'Hold it level',
              ask: 'Where is it hardest to hold, and why?',
              replies: ['Straight up, the weight is highest', 'Level, the lever arm is longest', 'At 45 degrees, it is halfway'],
              right: 1,
              why: 'Torque = force × lever arm, and the lever arm is L cos θ. It is largest when the stick is level. A motor must be sized for that worst case.',
            },
          ],
          record: 'Write the torque formula in your own words and say which angle a motor must be sized for.',
          after: 'Your wrist just did a motor engineer\'s first calculation.',
        },
      },
      {
        solve: {
          title: 'The worst holding torque',
          prompt: 'Arm: uniform link of 2 kg and 0.5 m; a 1 kg load at its end. Use g = 9.8 m/s². What torque must the shoulder give to hold the arm level, in N·m?',
          answer: 9.8,
          tolerance: 0.05,
          unit: 'N·m',
          hints: [
            'τ = g (m_link × L/2 + m_load × L) at θ = 0.',
            '2 × 0.25 + 1 × 0.5 = 1.0 kg·m. Multiply by g.',
          ],
          solution: 'τ = 9.8 × (2 × 0.25 + 1 × 0.5) = 9.8 × 1.0 = 9.8 N·m. The link\'s own weight is half of it, which beginners often forget.',
          after: 'Half the torque is the arm holding itself up. Lighter links are why robot arms are made of aluminum and carbon fiber.',
        },
      },
      { say: "Now motion. The arm must also speed up. The spec says it reaches 5 rad/s² at the start of a move. That needs I α more." },
      {
        say: "I is about the joint, not the middle. The rod-about-its-end formula from lesson 4, plus the load as a point mass at L.",
        board: {
          title: 'Accelerating torque',
          lines: [
            'I = (1/3) m_link L² + m_load L²',
            'I = (1/3)(2)(0.25) + (1)(0.25) = 0.417 kg·m²',
            'τ_a = I α',
            'Total: τ = τ_g + τ_a (worst: level and speeding up)',
          ],
        },
      },
      {
        solve: {
          title: 'The total peak torque',
          prompt: 'Same arm, I = 0.417 kg·m² about the shoulder. It must accelerate at 5 rad/s² while level. What total torque is needed, holding plus accelerating, in N·m?',
          answer: 11.88,
          tolerance: 0.06,
          unit: 'N·m',
          hints: [
            'τ_a = I α = 0.417 × 5.',
            'τ_a ≈ 2.08 N·m. Add the 9.8 N·m holding torque.',
          ],
          solution: 'τ_a = I α = 0.4167 × 5 = 2.08 N·m. Total = 9.8 + 2.08 = 11.88 N·m. Gravity dominates in this slow arm; in a fast arm it would be the other way round.',
        },
      },
      { say: "Check speed too. The gearbox divides the motor's speed, so the motor must still be fast enough to give the arm its top speed after the ratio." },
      {
        check: {
          ask: 'Which mistake would make you buy a motor that is too weak?',
          replies: ['Using I about the joint', 'Using I about the link\'s middle instead of the joint', 'Sizing for the level position', 'Including the link\'s own weight'],
          right: 1,
          why: 'About its middle a rod has I = (1/12)mL², a quarter of the end value. Use it and you badly underestimate the torque to accelerate the arm.',
        },
      },
      { pause: 'Any questions so far? Torque sizing is a real interview question for robotics jobs, so ask whatever is unclear.' },
      {
        say: "Motors spin fast with little torque, so a gearbox trades speed for torque. Add a safety factor, often 1.5 to 2, for wear and surprises.",
        board: {
          title: 'Choosing the gear ratio',
          lines: [
            'Needed with safety factor 1.5: 11.88 × 1.5 ≈ 17.8 N·m',
            'Motor: 0.5 N·m continuous; gearbox 80% efficient',
            'Ratio ≥ 17.8 / (0.5 × 0.8) ≈ 45',
            'Pick the next standard size up, such as 50:1',
          ],
        },
      },
      { say: "For a full multi-joint arm, the Lagrangian you learned gives the robotics equation: M(q) q̈ + C(q, q̇) q̇ + g(q) = τ. Every joint at once." },
      { say: "The tools: ROS 2 to run robots, and simulators such as Gazebo and MuJoCo, both free, which solve that equation as the arm moves." },
      {
        check: {
          ask: 'A technician needs to fix the gripper. What must happen before anyone reaches into the arm\'s working space?',
          replies: ['Slow the arm to half speed', 'Lock out the power, per the site\'s lockout procedure', 'Stand behind the base', 'Ask the arm to pause by voice'],
          right: 1,
          why: 'Robot arms can move without warning. Safety rules, such as OSHA\'s lockout/tagout rule in the U.S. and the ISO 10218 robot standard, require energy to be locked out first.',
        },
      },
      { say: "Ethics here is people's safety. ISO 10218 covers industrial robots; ISO/TS 15066 sets force limits for robots that work beside people." },
      { say: "Name those standards in your report, and say which ones your design was checked against. A safety reviewer will look for them first." },
      {
        note: {
          prompt: 'Write the steps to size a robot joint motor, from the arm\'s numbers to a gear ratio.',
          example: 'Holding torque at level. Add I α with I about the joint. Times a safety factor. Divide by motor torque times efficiency for the ratio.',
        },
      },
      { say: "Next lesson: physics in software. A game studio has a bridge that explodes, and the bug is in the mechanics, not the art." },
    ],
    recap: [
      'Holding torque is worst with the arm level: τ = g(m_link L/2 + m_load L). Here 9.8 N·m.',
      'Add I α for acceleration, with I about the joint: (1/3)m_link L² + m_load L². Here 11.88 N·m in all.',
      'Multiply by a safety factor, then divide by motor torque × gearbox efficiency to choose a ratio.',
      'Lock out power before reaching into a robot\'s space; ISO 10218 and ISO/TS 15066 set the safety rules.',
    ],
    words: [
      { term: 'holding torque', means: 'the torque a joint must give to hold a load still against gravity' },
      { term: 'lever arm', means: 'the perpendicular distance from the pivot to the line of a force' },
      { term: 'gear ratio', means: 'how many turns of the motor make one turn of the output; it multiplies torque' },
      { term: 'safety factor', means: 'a multiplier on the calculated load, so a part is stronger than it strictly needs to be' },
      { term: 'lockout/tagout', means: 'a procedure that cuts and locks a machine\'s power before anyone works on it' },
      { term: 'collaborative robot', means: 'a robot designed to work beside people, with limits on its force and speed' },
    ],
    homework: {
      deed: 'Make a torque-versus-angle sheet for a robot arm and pick a gear ratio',
      how: '1. In a spreadsheet, list angles from 0 to 90 degrees in steps of 10.\n2. For the lesson\'s arm (2 kg, 0.5 m, 1 kg load), compute the holding torque at each angle, then add I α = 2.08 N·m.\n3. Chart torque against angle and mark the worst case.\n4. Choose a gear ratio for a 0.5 N·m motor with a 1.5 safety factor and 80% efficiency.\n5. Write three sentences to a lead engineer with your choice. Keep the sheet and the chart.',
      link: 'https://mujoco.org',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'phys301-12',
    title: 'On the job: a game bridge that blows up',
    minutes: 14,
    goals: [
      'Explain why the simple Euler method adds energy to a spring',
      'Fix it with semi-implicit Euler and a fixed time step',
      'Write a clear bug report a programmer can act on',
    ],
    steps: [
      {
        say: "Last case of the unit. You are a game studio's physics programmer. A tester writes: the rope bridge wobbles harder and harder, then explodes.",
        board: {
          title: 'PHYS 301 · Lesson 12: The exploding bridge',
          lines: [
            'The report: the bridge gains energy from nowhere',
            'A game steps F = ma in small time steps',
            'Explicit Euler: why it pumps energy in',
            'The fix, the limit, and the bug report',
          ],
        },
      },
      { say: "A game cannot solve m x″ = −kx exactly for a whole bridge. It steps forward in small slices of time, Δt, often 1/60 of a second, many times a second." },
      { say: "The planks are masses. The ropes are springs. So each plank is your lesson 1 oscillator, and the bug lives in how the game steps it forward." },
      {
        say: "The simplest step is explicit Euler: use the old velocity to move, and the old position to find the force.",
        board: {
          title: 'Explicit Euler, the buggy version',
          lines: [
            'x_new = x + v Δt',
            'v_new = v − ω² x Δt',
            'Energy each step: × (1 + ω² Δt²)',
            'Always more than 1: energy grows every step',
          ],
        },
      },
      { say: "You can prove that third line in four lines of algebra: square both updates and add. The cross terms cancel and leave the factor 1 + ω²Δt²." },
      {
        solve: {
          title: 'The energy gain per step',
          prompt: 'A rope segment has ω = 20 rad/s, and the game steps at Δt = 1/60 s with explicit Euler. By what factor does its energy grow in ONE step?',
          answer: 1.111,
          tolerance: 0.002,
          hints: [
            'The factor is 1 + ω² Δt².',
            'ω Δt = 20/60 = 1/3, so ω²Δt² = 1/9.',
          ],
          solution: 'ω Δt = 20 × (1/60) = 0.333. Squared: 0.111. Factor = 1.111 per step. Over 60 steps, one second, that is 1.111⁶⁰ ≈ 556 times the energy. The bridge explodes.',
          after: 'Eleven percent a step, and over five hundred times the energy one second later. There is the bug.',
        },
      },
      { say: "Check the size. Eleven percent a step is huge, and it matches what the tester saw: a calm bridge goes wild within a second or two." },
      {
        check: {
          ask: 'A teammate suggests adding more damping to the ropes to hide the problem. What is wrong with that?',
          replies: ['Damping is too expensive to compute', 'It hides the cause and the real ropes then feel mushy', 'Damping makes energy grow faster', 'Nothing; it is the right fix'],
          right: 1,
          why: 'Extra damping fights the energy the method adds, but the method is still wrong, and the ropes stop feeling like rope. Fix the integrator first.',
        },
      },
      {
        say: "The fix is one line moved. Update velocity first, then move with the NEW velocity. That is semi-implicit, or symplectic, Euler.",
        board: {
          title: 'Semi-implicit Euler, the fix',
          lines: [
            'v_new = v − ω² x Δt',
            'x_new = x + v_new Δt',
            'Energy now wobbles a little but does not grow',
            'Stable while ω Δt < 2',
          ],
        },
      },
      { say: "Box2D and many game engines use exactly this. Verlet integration, another favorite for ropes and cloth, has the same good property." },
      {
        solve: {
          title: 'The stability limit',
          prompt: 'With semi-implicit Euler, a spring stays stable only while ω Δt < 2. A very stiff rope segment has ω = 20 rad/s. What is the largest safe time step, in seconds?',
          answer: 0.1,
          tolerance: 0.001,
          unit: 's',
          hints: [
            'Δt < 2/ω.',
            '2 / 20.',
          ],
          solution: 'Δt < 2/ω = 2/20 = 0.1 s. At 1/60 s we are far inside the limit. But a rope ten times stiffer, ω = 200, would need Δt under 0.01 s, so stiffness and step size go together.',
          after: 'So stiff springs need small steps. That is why games run physics on its own fixed clock.',
        },
      },
      { say: "Physics programmers check ω Δt for the stiffest spring in the scene first. That one spring sets the step for everything else." },
      { pause: 'Any questions so far? The difference between the two Euler methods is one line, so ask if it is not clear why it matters.' },
      {
        say: "Second cause, often found with the first: the physics step follows the frame rate. On a slow computer Δt gets big, and the bridge goes unstable.",
        board: {
          title: 'Fixed time step',
          lines: [
            'Run physics at a fixed Δt, such as 1/60 s',
            'Draw frames whenever the screen is ready',
            'Slow frame: take two physics steps, never one big one',
            'Unity, Unreal, Godot all offer a fixed physics step',
          ],
        },
      },
      {
        check: {
          ask: 'The bridge is fine on the studio\'s fast PCs but explodes on an old laptop. What is the most likely cause?',
          replies: ['The laptop has less memory', 'The physics time step grows with a slow frame rate', 'Old laptops have weaker gravity', 'The art is too detailed'],
          right: 1,
          why: 'If Δt follows the frame time, a slow machine takes big steps, ωΔt passes the limit, and energy blows up. A fixed physics step makes every machine behave the same.',
        },
      },
      { say: "Now report it. A good bug report lets someone who never saw the bug find and fix it: what happens, how to make it happen, why, and the fix." },
      {
        code: {
          title: 'The bug report',
          kind: 'write',
          prompt: 'In 60 to 140 words, write the bug report: what the player sees, how to reproduce it, the cause in the integrator, and the fix you propose.',
          starter: 'Bridge broken.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Says how to reproduce it', uses: '(reproduce|steps|repro)', flags: 'i' },
            { name: 'Names the cause: Euler', uses: 'Euler', flags: 'i' },
            { name: 'Mentions energy', uses: 'energy', flags: 'i' },
            { name: 'Mentions the time step', uses: '(time step|timestep|Δt|dt)', flags: 'i' },
          ],
          hints: [
            'Start with what the player sees, then the steps to reproduce.',
            'Cause: explicit Euler adds energy, worse with a big time step. Fix: semi-implicit Euler and a fixed 1/60 s step.',
          ],
          solution: 'Summary: the rope bridge in level 3 swings harder over time and explodes. Steps to reproduce: walk to the middle of the bridge, stop, and wait about ten seconds; it is faster on a slow laptop. Cause: the rope springs use explicit Euler, which adds energy every step, by about 11% per step at our stiffness. The time step also follows the frame rate, so slow machines take bigger steps. Fix: switch to semi-implicit Euler and run physics at a fixed 1/60 s time step.',
          review: 'The professor looks for what is seen, how to reproduce it, a cause tied to the integrator and the time step, and a fix someone can make.',
          after: 'A programmer could fix that tomorrow without asking you a single question.',
        },
      },
      {
        explain: {
          ask: 'Explain to a non-physicist programmer why updating velocity first stops the energy from growing.',
          look: ['velocity', 'position', 'energy', 'step'],
          model: 'Explicit Euler moves with the old velocity, so each step slightly overshoots outward and the spring gains energy. Updating velocity first uses the fresh force, and the errors cancel over a swing instead of piling up.',
        },
      },
      { say: "That ends unit 3. In unit 4 you run your own project: a real experiment on a pendulum you build, with a model, a fit and a report you keep." },
    ],
    recap: [
      'Games step F = ma in small time steps. Explicit Euler multiplies a spring\'s energy by 1 + ω²Δt² each step.',
      'Semi-implicit Euler, velocity first, keeps energy bounded while ω Δt < 2. Box2D and Verlet-based ropes rely on this.',
      'Run physics on a fixed time step, so slow machines take more steps, not bigger ones.',
      'A good bug report gives what is seen, how to reproduce it, the cause and the fix.',
    ],
    words: [
      { term: 'time step', means: 'Δt, the small slice of time a simulation advances in one update' },
      { term: 'explicit Euler', means: 'the simplest stepping method, using old values only; it adds energy to oscillators' },
      { term: 'semi-implicit Euler', means: 'update velocity first, then position with the new velocity; also called symplectic Euler' },
      { term: 'Verlet integration', means: 'a stepping method from positions at two times, stable and popular for ropes and cloth' },
      { term: 'numerical instability', means: 'when a simulation\'s errors grow each step until the result blows up' },
      { term: 'bug report', means: 'a written record of a defect: what happens, how to reproduce it, and what is expected' },
    ],
    homework: {
      deed: 'Simulate a spring two ways in a spreadsheet and chart the energy',
      how: '1. In Google Sheets or LibreOffice, make columns t, x, v and energy E = v² + ω²x² for ω = 20 and Δt = 1/60, starting at x = 1, v = 0.\n2. Fill 120 rows with explicit Euler. Then make a second set of columns with semi-implicit Euler (velocity first).\n3. Chart both energies against time.\n4. Write two sentences under the chart on what you see. Keep the file.',
      link: 'https://box2d.org',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'phys301-13',
    title: 'Your project, step 1: plan a pendulum experiment',
    minutes: 14,
    goals: [
      'Plan a real experiment to measure g and the damping of a pendulum',
      'Predict the periods you expect before you measure',
      'Plan your uncertainty, so you know how good the answer can be',
    ],
    steps: [
      {
        say: "Unit 4 is one project, carried through four lessons and kept. You will build a pendulum, measure g and its damping, and write it up like a physicist.",
        board: {
          title: 'PHYS 301 · Lesson 13: Plan your experiment',
          lines: [
            'The project: measure g with a pendulum you build',
            'Plus its damping: Q from a ring-down',
            'Today: the plan, the predictions, the uncertainty',
            'Then: do it, check it, finish and show it',
          ],
        },
      },
      { say: "Why a pendulum? It is cheap and safe, and it uses this whole class: the oscillator, damping, the physical pendulum and the Lagrangian." },
      { say: "It is a real measurement. Huygens, and later the surveyors who mapped Earth, measured gravity with pendulums. Yours can come within half a percent." },
      {
        say: "First, the kit. Everything here is in most homes, and nothing needs climbing or tools.",
        board: {
          title: 'The kit',
          lines: [
            'Thin string or fishing line, about 1.8 m',
            'A small heavy bob: a padlock or a few metal nuts',
            'A fixed pivot you can reach from the floor',
            'A tape measure, and a phone stopwatch or video',
            'Optional: the free phyphox app for phone sensors',
          ],
        },
      },
      { say: "For the pivot, use an over-the-door hook or a closet rod, about 1.8 m up and within reach from the floor. If yours is lower, shorten every length." },
      {
        say: "The design. Measure T at five lengths, fit a line, and get g from its slope. That beats a single length, because errors show up in the fit.",
        board: {
          title: 'The design',
          lines: [
            'Lengths: 0.4, 0.7, 1.0, 1.3, 1.6 m',
            'L from the pivot to the CENTER of the bob',
            'Time 20 swings, three times at each length',
            'Small swings: under about 10 degrees',
            'Then: one ring-down to find Q',
          ],
        },
      },
      { say: "Why five lengths? If your length is off by the same amount every time, the slope of the fit does not care. One length could not tell you that." },
      {
        check: {
          ask: 'Why time 20 swings and divide, rather than time one swing?',
          replies: ['One swing is too fast to see', 'Your reaction-time error is shared over 20 periods', 'The pendulum speeds up after 20', 'It makes the string stretch less'],
          right: 1,
          why: 'You start and stop the watch once either way, with an error of about 0.2 s. Spread over 20 swings, it is only 0.01 s per period.',
        },
      },
      { say: "Now predictions. Write the period you expect at each length BEFORE you measure. If a measurement is far off, you will notice at once and check it." },
      {
        solve: {
          title: 'A predicted period',
          prompt: 'Predict the period of a simple pendulum with L = 1.2 m, using g = 9.8 m/s².',
          answer: 2.199,
          tolerance: 0.01,
          unit: 's',
          hints: [
            'T = 2π √(L/g).',
            'L/g = 1.2/9.8 = 0.1224. Its root is 0.3499.',
          ],
          solution: 'T = 2π√(1.2/9.8) = 2π × 0.3499 = 2.199 s. So 20 swings should take about 44 seconds.',
          after: 'Write that in your plan table now, beside the 1.2 m row if you use it.',
        },
      },
      {
        say: "Last part of the plan: how good can this be? g = 4π²L/T², so the fractional error in g is twice that in T, plus that in L.",
        board: {
          title: 'Planning the uncertainty',
          lines: [
            'g = 4π² L / T²',
            'δg/g ≈ 2 δT/T + δL/L',
            'Timing: about 0.2 s ÷ 20 swings = 0.01 s per T',
            'Length: about 2 mm in 1 m = 0.2%',
          ],
        },
      },
      {
        solve: {
          title: 'How good can it get?',
          prompt: 'Your period is about 2.2 s, and your timing error per period is 0.01 s. Ignoring the length error, what is the percent uncertainty in g?',
          answer: 0.91,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'δg/g ≈ 2 δT/T.',
            '2 × 0.01 / 2.2 = 0.0091.',
          ],
          solution: 'δg/g ≈ 2 × 0.01/2.2 = 0.0091 = 0.91%. Repeating each timing three times and fitting five lengths brings it down further, toward half a percent.',
          after: 'Under one percent with a phone stopwatch. That is a genuine measurement.',
        },
      },
      { say: "Ring-down for Q is in the plan too: one long swing at 1.6 m, counted until the swing is half as wide. You did this in lesson 5." },
      { pause: 'Any questions so far? A plan is cheap to change now and expensive later, so ask about anything in it.' },
      {
        lab: {
          title: 'A trial run',
          at: 0,
          intro: 'Come to the demonstration table. A string and a padlock hang from the bar. A quick trial run tests your plan before the real thing.',
          steps: [
            {
              do: 'Measure from the bar to the middle of the padlock',
              see: 'The tape reads 1.00 m to the middle of the lock, and 0.97 m to the knot. The 3 cm difference matters.',
            },
            {
              do: 'Time ONE swing, five times',
              see: 'You get 1.8, 2.2, 2.1, 1.9 and 2.0 seconds. The scatter is about 0.2 s: your reaction time.',
            },
            {
              do: 'Time 20 swings once',
              ask: 'It took 40.2 s. What is the period?',
              replies: ['2.01 s', '1.98 s', '40.2 s'],
              right: 0,
              why: '40.2 ÷ 20 = 2.01 s, close to the 2.007 s predicted for 1.00 m. One timing of 20 swings beats five single swings.',
            },
          ],
          record: 'Write what the trial run taught you about measuring L and timing swings.',
          after: 'Good. The plan survived the trial, with one fix: measure to the middle of the bob.',
        },
      },
      {
        check: {
          ask: 'Which is the safest pivot for your pendulum at home?',
          replies: ['A ceiling light fitting', 'A hook or rod you can reach from the floor', 'A shelf you stand on a chair to reach', 'An electrical cable'],
          right: 1,
          why: 'Keep everything at floor-reach height. Never hang anything from lights or cables, and never climb on furniture for a physics project.',
        },
      },
      { say: "Now write the plan down. A short plan with numbers in it is what turns a pastime into an experiment." },
      {
        code: {
          title: 'Your experiment plan',
          kind: 'write',
          prompt: 'In 60 to 140 words, write your plan: what you will measure, the lengths, how you will time it, your predictions, your expected uncertainty and how you will keep it safe.',
          starter: 'I will swing something and time it.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names g or gravity', uses: '(\\bg\\b|gravity)', flags: 'i' },
            { name: 'Gives lengths in meters', uses: '\\d(\\.\\d+)?\\s*(m\\b|meters?)' },
            { name: 'Says how many swings you time', uses: '\\d+\\s*swings', flags: 'i' },
            { name: 'Mentions uncertainty', uses: 'uncertain', flags: 'i' },
            { name: 'Mentions safety', uses: '(safe|safety)', flags: 'i' },
          ],
          hints: [
            'Begin with the aim: measure g and the Q of a pendulum.',
            'Then the five lengths, 20 swings three times each, a predicted period, about 1% uncertainty, and a floor-height pivot.',
          ],
          solution: 'My aim is to measure g and the damping Q of a pendulum I build from fishing line and a padlock. I will use five lengths, 0.4, 0.7, 1.0, 1.3 and 1.6 m, measured to the center of the lock. At each length I will time 20 swings three times with my phone, keeping swings under 10 degrees. I predict 2.01 s at 1.0 m. I expect an uncertainty of about 1% in g. For safety, the pivot is an over-the-door hook I can reach from the floor.',
          review: 'The professor looks for a clear aim, real lengths, a timing method, at least one prediction, an expected uncertainty and a safe setup.',
          after: 'That is a plan a lab partner could follow without asking you anything.',
        },
      },
      {
        note: {
          prompt: 'Write your predicted period for each of your five lengths, using T = 2π√(L/g).',
          example: '0.4 m: 1.27 s. 0.7 m: 1.68 s. 1.0 m: 2.01 s. 1.3 m: 2.29 s. 1.6 m: 2.54 s.',
        },
      },
      { say: "Your homework is to build it and do a trial run. Next lesson we take the real data and fit it." },
    ],
    recap: [
      'The project: measure g and the damping Q of a pendulum you build, then write it up and keep it.',
      'Measure at five lengths, L to the bob\'s center, timing 20 swings three times, with swings under 10 degrees.',
      'Predict every period first: T = 2π√(L/g). Plan the uncertainty: δg/g ≈ 2δT/T + δL/L, about 1%.',
      'Keep it safe: a pivot within reach from the floor, never lights, cables or climbing.',
    ],
    words: [
      { term: 'aim', means: 'the one-sentence statement of what an experiment sets out to measure' },
      { term: 'uncertainty', means: 'how far a measured value could reasonably be from the true value' },
      { term: 'reaction time', means: 'the delay in starting or stopping a stopwatch by hand, about 0.2 s' },
      { term: 'trial run', means: 'a quick first attempt to test the method before the real measurements' },
      { term: 'prediction', means: 'the value you expect, written down before measuring, so surprises stand out' },
    ],
    homework: {
      deed: 'Build your pendulum, write the plan and do a trial run',
      how: '1. Build the pendulum: string or fishing line, a heavy bob, a pivot you can reach from the floor. No climbing, and nothing hung from lights or cables.\n2. Write your plan (60 to 140 words) and a table of the five lengths with predicted periods.\n3. Trial run at about 1 m: time 20 swings once and compare with your prediction.\n4. Take a photo of the setup and keep the plan and the trial number.',
      link: 'https://phyphox.org',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'phys301-14',
    title: 'Your project, step 2: take the data and fit it',
    minutes: 14,
    goals: [
      'Record raw timings cleanly and turn them into periods',
      'Fit T² against L and get g from the slope',
      'Measure Q from a ring-down and record it with its count',
    ],
    steps: [
      {
        say: "Today you do the experiment. Last time you planned it and ran a trial. Now: real timings at five lengths, a fit, and a ring-down.",
        board: {
          title: 'PHYS 301 · Lesson 14: Take the data',
          lines: [
            'Record raw numbers, not just averages',
            'Period = mean time ÷ 20',
            'Plot T² against L: a straight line',
            'g = 4π² ÷ slope',
            'Ring-down: count to half amplitude',
          ],
        },
      },
      { say: "Rule one of lab work: write down what you actually read, the moment you read it. Raw times go in the sheet. Averages come later, by formula." },
      {
        say: "Here is the shape of a good data table. One row per length, three timings, then the sheet does the rest.",
        board: {
          title: 'The data table',
          lines: [
            'L (m) | t1 | t2 | t3 (s, 20 swings) | mean | T | T²',
            '1.00 | 40.2 | 40.0 | 40.4 | 40.2 | 2.01 | 4.04',
            'Mean in the sheet: =AVERAGE(B2:D2)',
            'T = mean / 20;  T² = T^2',
          ],
        },
      },
      { say: "Try one row yourself. These are real-looking numbers, the kind you will get at home." },
      {
        solve: {
          title: 'A period from three timings',
          prompt: 'At L = 1.30 m your three timings of 20 swings are 45.6 s, 46.0 s and 45.8 s. What is the period T?',
          answer: 2.29,
          tolerance: 0.005,
          unit: 's',
          hints: [
            'Average the three: (45.6 + 46.0 + 45.8) / 3.',
            'The mean is 45.8 s. Divide by 20.',
          ],
          solution: 'Mean = 137.4 / 3 = 45.8 s. T = 45.8 / 20 = 2.29 s. The prediction for 1.30 m was 2.288 s, so this row looks right.',
          after: 'And it matches the prediction you wrote down last time. That is what predictions are for.',
        },
      },
      { say: "Keep the swings small and alike. Start the watch as the bob passes the lowest point, where it moves fastest and is easiest to judge." },
      {
        lab: {
          title: 'Timing at the lowest point',
          at: 0,
          intro: 'Come to the demonstration table. The pendulum is set at 1.30 m. We will compare two ways to start the stopwatch.',
          steps: [
            {
              do: 'Start and stop at the far end of the swing',
              see: 'The bob seems to hang there a moment. Your three timings spread over 0.6 s, because the turning point is hard to judge.',
            },
            {
              do: 'Start and stop as it passes the bottom',
              see: 'It flashes past a mark on the floor. Your three timings now agree within 0.4 s: 45.6, 46.0, 45.8.',
            },
            {
              do: 'Compare the two spreads',
              ask: 'Why is the bottom better?',
              replies: ['The bob is moving fastest there, so the moment is sharp', 'Gravity is stronger at the bottom', 'The string is shorter there'],
              right: 0,
              why: 'At the bottom the bob crosses your mark in a split second. At the ends it nearly stops, so the exact moment is blurry.',
            },
          ],
          record: 'Write where you will start the watch, and why.',
          after: 'A small habit, a better measurement. Professionals collect dozens of tricks like that.',
        },
      },
      {
        say: "Now the fit. Square the period: T² = (4π²/g) L. Plotted against L, that is a straight line through zero with slope 4π²/g.",
        board: {
          title: 'The fit',
          lines: [
            'T² = (4π²/g) × L',
            'x: L in meters;  y: T² in s²',
            'Slope: =SLOPE(T² column, L column)',
            'Or add a linear trendline and show its equation',
            'Then g = 4π² ÷ slope',
          ],
        },
      },
      { say: "Five points on a line also show you a bad point at once. It sits off the line, and you know which row to time again." },
      {
        check: {
          ask: 'Why plot T² against L, and not T against L?',
          replies: ['T² is larger, so easier to read', 'T² against L is a straight line, so a line fit gives g', 'Spreadsheets cannot plot T', 'It removes the damping'],
          right: 1,
          why: 'T grows like √L, a curve. T² is proportional to L, a straight line, and a straight-line fit is simple, honest and shows bad points at once.',
        },
      },
      {
        solve: {
          title: 'g from the slope',
          prompt: 'Your five points give a slope of 4.03 s²/m for T² against L. What is g?',
          answer: 9.796,
          tolerance: 0.02,
          unit: 'm/s²',
          hints: [
            'Slope = 4π²/g, so g = 4π²/slope.',
            '4π² = 39.48. Divide by 4.03.',
          ],
          solution: 'g = 4π² / slope = 39.478 / 4.03 = 9.80 m/s². That is a good result for a phone stopwatch and a padlock.',
          after: 'Nine point eight. Not bad for string and a padlock.',
        },
      },
      { say: "Look at the intercept too. It should be close to zero. If it is not, your lengths are off by a constant, which usually means you measured to the knot." },
      { pause: 'Any questions so far? This fit is the heart of the project, so ask about anything in the spreadsheet steps.' },
      {
        say: "Last, the ring-down, from lesson 5. Use your longest length. Pull it to about 10 degrees and count swings until the swing is half as wide.",
        board: {
          title: 'The ring-down',
          lines: [
            'A mark on the floor or a ruler under the bob',
            'Film it: count full swings to half width',
            'Q = π n½ / ln 2 ≈ 4.53 n½',
            'Do it three times; record each count',
          ],
        },
      },
      { say: "Filming is better than watching. Play it back slowly and the half-width swing is easy to pick out against the ruler." },
      {
        solve: {
          title: 'The pendulum\'s Q',
          prompt: 'Your pendulum\'s swing falls to half its width after 40 full swings. What is its Q?',
          answer: 181.3,
          tolerance: 1,
          hints: [
            'Q = π n½ / ln 2.',
            'π × 40 / 0.6931.',
          ],
          solution: 'Q = π × 40 / 0.6931 = 181. A heavy bob on a thin line loses little energy to air, so its Q is high.',
          after: 'High Q: a good pendulum. A light bob, like a ball of paper, would give a Q of maybe 20.',
        },
      },
      {
        check: {
          ask: 'One of your 20-swing timings at 0.7 m is 23.6 s; the other two are 33.6 and 33.5 s. What do you do?',
          replies: ['Average all three anyway', 'Note it, re-time that row, and keep the note', 'Delete it quietly', 'Change the other two to match'],
          right: 1,
          why: 'A 10 s gap means a miscount of swings, not noise. Re-time that row and keep a note of what happened. Never delete data silently or bend good data.',
        },
      },
      { say: "That last check is lab ethics. Your notebook should let anyone see exactly what you did, mistakes included. That is what makes it trustworthy." },
      {
        note: {
          prompt: 'Write your slope, your g, and your Q, each with how you got it.',
          example: 'Slope 4.03 s²/m from SLOPE() on five points, so g = 9.80 m/s². Swing halved after 40 swings, so Q ≈ 181.',
        },
      },
      { say: "Next lesson you check it all and improve it: how far from the true g, why, and what to change." },
    ],
    recap: [
      'Record raw timings the moment you read them; average with a formula; T = mean ÷ 20. Time at the lowest point.',
      'T² against L is a straight line with slope 4π²/g. Fit it with SLOPE() or a trendline: g = 4π² ÷ slope.',
      'The intercept should be near zero; a large one means a constant length error.',
      'Q from a ring-down: Q ≈ 4.53 × the swings to half width. Keep odd data, note it, and re-measure.',
    ],
    words: [
      { term: 'raw data', means: 'the numbers exactly as read from the instrument, before any averaging' },
      { term: 'linear fit', means: 'the straight line that best matches a set of points, with a slope and an intercept' },
      { term: 'slope', means: 'how much y changes for each unit of x along a fitted line' },
      { term: 'intercept', means: 'where a fitted line crosses the y-axis, the value of y at x = 0' },
      { term: 'outlier', means: 'a data point far from the others, often from a slip, to be noted and checked' },
    ],
    homework: {
      deed: 'Time your pendulum at five lengths and fit g in a spreadsheet',
      how: '1. Time 20 swings three times at each of your five lengths, starting at the lowest point. Write every raw time in a spreadsheet.\n2. Compute the mean, T and T² by formula.\n3. Make a scatter chart of T² against L, add a linear trendline, and compute g = 4π² ÷ slope.\n4. Do the ring-down at your longest length three times and compute Q.\n5. Save the sheet with your chart.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'phys301-15',
    title: 'Your project, step 3: check it and make it better',
    minutes: 14,
    goals: [
      'Compare your g with the reference value for where you live',
      'Tell random error from systematic error, and size the amplitude effect',
      'Use residuals and a reader to find what to improve, then improve it',
    ],
    steps: [
      {
        say: "You have a g and a Q. Today you check them hard and improve the weakest part. This step is what separates an experiment from a guess.",
        board: {
          title: 'PHYS 301 · Lesson 15: Check and improve',
          lines: [
            'Compare with the reference value',
            'Is the difference inside your uncertainty?',
            'Hunt the systematic errors',
            'Residuals, a reader, and one real fix',
          ],
        },
      },
      { say: "Nobody trusts a result because the person who made it likes it. They trust it because it was checked against something independent." },
      {
        say: "Your reference is the local value of g. It is not exactly 9.8 everywhere. It depends on your latitude and your height above sea level.",
        board: {
          title: 'The reference value',
          lines: [
            'Equator, sea level: about 9.780 m/s²',
            'Poles: about 9.832 m/s²',
            'Most of the U.S.: about 9.79 to 9.81 m/s²',
            'Higher up: about 0.003 m/s² less per km',
            'NOAA\'s surface gravity tool gives your own value',
          ],
        },
      },
      { say: "Say your g came out 9.74 m/s², and your reference is 9.80. How far off is that, as a percent?" },
      {
        solve: {
          title: 'Percent difference',
          prompt: 'Your measured g is 9.74 m/s². The reference value is 9.80 m/s². By what percent is your value below the reference?',
          answer: 0.61,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'Percent difference = (reference − measured) / reference × 100.',
            '0.06 / 9.80 × 100.',
          ],
          solution: '(9.80 − 9.74) / 9.80 × 100 = 0.06 / 9.80 × 100 = 0.61%. Your result is 0.61% low.',
        },
      },
      { say: "Is 0.61% good? Compare it with your uncertainty, not with zero. If you planned about 1%, the result agrees. That is the honest test." },
      {
        check: {
          ask: 'You report g = 9.74 ± 0.09 m/s². The reference is 9.80 m/s². What do you conclude?',
          replies: ['The experiment failed', 'They agree: the gap of 0.06 is inside ±0.09', 'Physics is wrong here', 'Your uncertainty must be zero'],
          right: 1,
          why: 'Two values agree when their difference is within the uncertainty. 9.80 − 9.74 = 0.06, less than 0.09. A result can be slightly off and still be right.',
        },
      },
      {
        say: "Now hunt systematic errors, the ones that push every timing the same way. Random errors scatter; systematic ones hide inside a neat-looking result.",
        board: {
          title: 'Where the errors hide',
          lines: [
            'Big swings: T grows by about θ₀²/16',
            'L measured to the knot, not the bob\'s center',
            'A stretchy string: L grows under the bob',
            'Miscounted swings: 19 or 21 instead of 20',
            'A large bob: a physical pendulum, not a point',
          ],
        },
      },
      { say: "The first is the one people miss. T = 2π√(L/g) is the small-angle answer. A real swing is a little slower: T ≈ T₀(1 + θ₀²/16), with θ₀ in radians." },
      {
        solve: {
          title: 'The amplitude effect',
          prompt: 'You let your pendulum go from 20 degrees. Using T ≈ T₀(1 + θ₀²/16) with θ₀ in radians, by what percent is the period longer than the small-angle value?',
          answer: 0.76,
          tolerance: 0.02,
          unit: '%',
          hints: [
            '20° = 20 × π/180 = 0.349 rad.',
            'θ₀² / 16 = 0.1218 / 16 = 0.0076.',
          ],
          solution: 'θ₀ = 0.349 rad. θ₀²/16 = 0.1218/16 = 0.0076 = 0.76%. Since g ∝ 1/T², that makes g come out about 1.5% too low. At 10° it would be only 0.19% in T.',
          after: 'So big swings make g read low. Keep them under about 10 degrees.',
        },
      },
      {
        lab: {
          title: 'Small swings against big swings',
          at: 0,
          intro: 'Come to the demonstration table. The pendulum is set at exactly 1.00 m. We will time 20 swings from two different angles.',
          steps: [
            {
              do: 'Release from 5 degrees and time 20 swings',
              see: 'The watch reads 40.14 s, so T = 2.007 s. That is the small-angle value for 1.00 m.',
            },
            {
              do: 'Release from 30 degrees and time 20 swings',
              ask: 'The watch reads 40.83 s. What does that tell you?',
              replies: ['The big swing is slower, as θ₀²/16 predicts', 'You must have miscounted', 'The string stretched'],
              right: 0,
              why: 'At 30°, θ₀ = 0.524 rad and θ₀²/16 = 1.7%. 40.14 × 1.017 = 40.82 s. The effect is real and the formula sizes it.',
            },
            {
              do: 'Work out g from the 30-degree timing',
              see: 'g = 4π² × 1.00 / 2.042² = 9.47 m/s², over 3% low. The method was fine; the swing was too big.',
            },
          ],
          record: 'Write why a big swing gives a g that is too low.',
          after: 'Now you know that error by sight and by number. That is how you learn to trust a measurement.',
        },
      },
      { say: "Here is a gift from your design. A constant length error, such as measuring to the knot, shifts the intercept of T² against L, not the slope." },
      {
        check: {
          ask: 'Every length you measured is 3 cm short, because you measured to the knot. What does that do to g from the slope?',
          replies: ['Nothing much: it shifts the intercept, not the slope', 'g comes out 3% too high', 'g comes out 3% too low', 'The fit becomes a curve'],
          right: 0,
          why: 'T² = (4π²/g)(L + 0.03). The slope is still 4π²/g; only the intercept moves. Measuring at five lengths and fitting protects you from this error.',
        },
      },
      { pause: 'Any questions so far? Random versus systematic error is a real interview question, so ask if the difference is fuzzy.' },
      {
        say: "Next, residuals: the measured T² minus the fitted line, row by row. Plot them against L. They should scatter around zero with no pattern.",
        board: {
          title: 'Reading the residuals',
          lines: [
            'Residual = measured T² − (slope × L + intercept)',
            'Random scatter about zero: the model fits',
            'A curve: something grows with L (a stretchy string?)',
            'One big one: re-time that row',
          ],
        },
      },
      { say: "Then pick ONE improvement and do it. One done well beats five half done. Choose the one your checks say is the weakest part." },
      {
        say: "Good improvements, from cheapest up. Each one targets an error you have now seen for yourself.",
        board: {
          title: 'Improvements that work',
          lines: [
            'Time 50 swings instead of 20',
            'Film in slow motion and count frames',
            'Use phyphox to time the swings with phone sensors',
            'Swap to a heavier bob or a less stretchy line',
          ],
        },
      },
      { say: "Last check: hand your method to a reader, a friend or family member, and ask if they could repeat it. Where they get stuck, your write-up is unclear." },
      {
        explain: {
          ask: 'In your own words: what is the difference between a random error and a systematic error? Give one of each from your pendulum.',
          look: ['random', 'systematic', 'scatter', 'same direction'],
          model: 'A random error scatters results both ways, like reaction time; averaging shrinks it. A systematic error pushes every result the same way, like big swings making T too long; averaging cannot fix it.',
        },
      },
      { say: "Next lesson you finish it: a short report, a chart, and the words to put it on a résumé and talk about it in an interview." },
    ],
    recap: [
      'Compare with your local g, about 9.78 to 9.83 m/s²; results agree when the gap is within the uncertainty.',
      'Random errors scatter and average away; systematic errors push one way. Big swings lengthen T by about θ₀²/16.',
      'Fitting T² against L makes a constant length error move the intercept, not the slope.',
      'Read the residuals, test the method on a reader, then make one real improvement.',
    ],
    words: [
      { term: 'reference value', means: 'an independent, trusted value to compare a measurement with' },
      { term: 'percent difference', means: 'the gap between a measured and a reference value, as a percent of the reference' },
      { term: 'random error', means: 'scatter that pushes results both ways and shrinks when you average' },
      { term: 'systematic error', means: 'a bias that pushes every result the same way and does not average away' },
      { term: 'residual', means: 'a measured value minus the value the fitted model predicts' },
      { term: 'agreement', means: 'when two values differ by less than their uncertainty' },
    ],
    homework: {
      deed: 'Check your g against your local value and make one improvement',
      how: '1. Look up your local g with NOAA\'s free surface gravity tool (U.S.), or use 9.80 m/s² elsewhere, and compute your percent difference.\n2. Add a residuals column and chart to your spreadsheet.\n3. List your three biggest error sources and pick one to fix: more swings, slow-motion video, phyphox, or a heavier bob.\n4. Re-measure at least two lengths with the fix and record the change.\n5. Ask someone to read your method and note where they got stuck.',
      link: 'https://geodesy.noaa.gov/cgi-bin/grav_pdx.prl',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'phys301-16',
    title: 'Your project, step 4: finish, show and name it',
    minutes: 14,
    goals: [
      'Write a short lab report with a result and its uncertainty',
      'Turn the project into résumé lines and an interview story',
      'Choose what to learn next in mechanics and computing',
    ],
    steps: [
      {
        say: "The last lesson. You planned, measured, checked and improved. Today you finish the project, show it, and learn to name it to the people who hire.",
        board: {
          title: 'PHYS 301 · Lesson 16: Finish and show',
          lines: [
            'A two-page lab report',
            'The result: a value, an uncertainty, a unit',
            'Résumé lines and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: "Physicists and engineers write reports in nearly the same shape everywhere. A reader who knows the shape can find anything in seconds." },
      {
        say: "Here is that shape. Keep it to about two pages, with one good chart.",
        board: {
          title: 'The lab report',
          lines: [
            'Aim: one sentence',
            'Method: setup, lengths, timing, a photo',
            'Results: table, T² against L chart, the fit',
            'Analysis: g ± δg, Q, compared with the reference',
            'Conclusion: what agreed, what limits it, what next',
          ],
        },
      },
      { say: "The result line is the most important line in the report. A value, an uncertainty, a unit: g = 9.82 ± 0.07 m/s². Never a bare number." },
      { say: "Where does ± 0.07 come from? Most spreadsheets give the slope's uncertainty. In Google Sheets or Excel, LINEST with its stats option returns it." },
      {
        solve: {
          title: 'Uncertainty in g from the slope',
          prompt: 'Your fit gives a slope of 4.02 ± 0.03 s²/m, so g = 4π²/4.02 = 9.82 m/s². Since δg/g = δslope/slope, what is δg in m/s²?',
          answer: 0.073,
          tolerance: 0.002,
          unit: 'm/s²',
          hints: [
            'δslope/slope = 0.03/4.02.',
            'That is 0.00746. Multiply by g = 9.82.',
          ],
          solution: 'δslope/slope = 0.03/4.02 = 0.00746. δg = 9.82 × 0.00746 = 0.073 m/s². Report g = 9.82 ± 0.07 m/s², rounding the uncertainty to one or two digits.',
          after: 'So the result line reads g = 9.82 ± 0.07 m/s². That is a sentence a physicist believes.',
        },
      },
      {
        check: {
          ask: 'Which is the best way to state your result?',
          replies: ['g = 9.8203145 m/s²', 'g = 9.82 ± 0.07 m/s²', 'g is about right', 'g = 9.82'],
          right: 1,
          why: 'A result needs a value, an uncertainty and a unit, with digits that match the uncertainty. Extra digits pretend to a precision you do not have.',
        },
      },
      { say: "A good report also predicts. Use your own g to predict something you did not measure, then test it. That is the strongest check of all." },
      {
        solve: {
          title: 'A prediction from your own g',
          prompt: 'Using your measured g = 9.82 m/s², predict the period of a pendulum 0.25 m long.',
          answer: 1.003,
          tolerance: 0.005,
          unit: 's',
          hints: [
            'T = 2π√(L/g).',
            '0.25 / 9.82 = 0.02546. Its root is 0.1596.',
          ],
          solution: 'T = 2π√(0.25/9.82) = 2π × 0.1596 = 1.003 s. Time 20 swings at 0.25 m: if you get about 20.06 s, your g has passed a test it was not fitted to.',
          after: 'Go and time it. A prediction that comes true is the best line in any report.',
        },
      },
      { pause: 'Any questions so far? The report is what people will see, so ask about any part of it.' },
      {
        say: "Now the résumé. Hiring managers skim. A good line starts with a strong verb, names the method and tools, and ends with a number.",
        board: {
          title: 'Résumé lines',
          lines: [
            'Verb + what you did + how + the result, with a number',
            'Designed and ran a pendulum experiment...',
            '...fit T² against L in Google Sheets...',
            '...g = 9.82 ± 0.07 m/s², within 0.2% of NOAA\'s value',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did a physics project about pendulums', 'Measured g to 0.7% by fitting pendulum data, within 0.2% of the reference', 'Am passionate about physics', 'Used a pendulum'],
          right: 1,
          why: 'It says what you did, how, and how well, with numbers someone can check. The others could describe anyone.',
        },
      },
      { say: "In an interview, tell the story of one problem you found. The big-swing error is perfect: what you saw, how you sized it, what you changed." },
      { say: "Put the report in a portfolio: a PDF, the spreadsheet and a photo, on a personal site or a GitHub repository. Link to it from your résumé." },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'In 40 to 110 words, write two résumé lines for your project, then a three-sentence interview answer about one problem you found and fixed.',
          starter: 'I did a pendulum.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives a result with ±', uses: '±' },
            { name: 'Gives a unit for g', uses: 'm/s(²|\\^2|2)' },
            { name: 'Names a tool', uses: '(spreadsheet|Sheets|Excel|phyphox|Python)', flags: 'i' },
            { name: 'Talks about a problem or error', uses: '(problem|error|mistake)', flags: 'i' },
          ],
          hints: [
            'Line one: what you measured and how well. Line two: the damping and the tool.',
            'The story: I noticed g came out low, traced it to big swings, sized it with θ₀²/16, and fixed it.',
          ],
          solution: 'Designed and ran a pendulum experiment, measuring g = 9.82 ± 0.07 m/s² by a linear fit in Google Sheets. Measured the damping from a ring-down, Q ≈ 180. In my first run g came out 1.5% low. I traced the error to swings of 20 degrees, which lengthen the period by about 0.8%. I re-timed with swings under 10 degrees and the result moved inside my uncertainty.',
          review: 'The professor looks for a result with an uncertainty and unit, a named tool, and a short story with a problem, its cause and the fix.',
          after: 'That answer shows you can measure, doubt yourself and fix things. It is exactly what interviewers want to hear.',
        },
      },
      {
        say: "What next? This class opens three roads. Pick the one that pulls you most.",
        board: {
          title: 'What to learn next',
          lines: [
            'PHYS 302: quantum mechanics, the next class',
            'Computing: Python with NumPy, SciPy and Matplotlib',
            'Deeper mechanics: Taylor\'s Classical Mechanics',
            'Free: MIT OpenCourseWare mechanics courses',
          ],
        },
      },
      { say: "If you liked unit 3, learn Python first. Simulation is how mechanics is done at work now, from rockets to robots to games." },
      {
        note: {
          prompt: 'Write your final result line, your best résumé line, and the one thing you will learn next.',
          example: 'g = 9.82 ± 0.07 m/s². Measured g to 0.7% with a pendulum and a linear fit. Next: SciPy\'s ODE solver.',
        },
      },
      { say: "That is Classical Mechanics. You can write the equations, solve them, use them at work and run a real experiment. Well done. Good luck!" },
    ],
    recap: [
      'A lab report: aim, method, results, analysis, conclusion, about two pages with one good chart.',
      'State a result as value ± uncertainty and unit, g = 9.82 ± 0.07 m/s², and test it with a prediction.',
      'A résumé line is verb + method + result with a number; an interview story is a problem, its cause and your fix.',
      'Next: PHYS 302, Python simulation with NumPy and SciPy, or deeper mechanics from Taylor or MIT OpenCourseWare.',
    ],
    words: [
      { term: 'lab report', means: 'a short document of an experiment: aim, method, results, analysis and conclusion' },
      { term: 'result line', means: 'the value, uncertainty and unit that sum up a measurement' },
      { term: 'LINEST', means: 'a spreadsheet function that fits a line and can return the slope\'s uncertainty' },
      { term: 'portfolio', means: 'a collection of your finished work that others can look at, often online' },
      { term: 'significant figures', means: 'the digits of a number that are known; they should match its uncertainty' },
    ],
    homework: {
      deed: 'Finish your pendulum report, share it, and write your résumé lines',
      how: '1. Write the two-page report: aim, method with a photo, data table, T² against L chart, g ± δg, Q, comparison with your local g, conclusion.\n2. Test your g with one prediction at a new length and add it.\n3. Save it as a PDF with your spreadsheet, and put both in a portfolio folder or a GitHub repository.\n4. Write your two résumé lines and practise your interview story aloud once.\n5. Send the report to one person and ask for one question back.',
      link: 'https://ocw.mit.edu',
    },
  },
];

export const EXAM = [
  {
    ask: 'A 0.5 kg ball sinks in oil with linear drag, b = 0.25 kg/s. Use g = 9.8 m/s². What is its terminal speed?',
    replies: ['19.6 m/s', '4.9 m/s', '78.4 m/s', '9.8 m/s'],
    right: 0,
    why: 'Terminal speed is where mg = bv, so v_t = mg/b = (0.5 × 9.8) / 0.25 = 19.6 m/s.',
  },
  {
    ask: 'A skydiver in quadratic drag gains four times the mass by carrying gear, with the same pose. How does terminal speed change?',
    replies: ['It stays the same', 'It doubles', 'It quadruples', 'It increases by √2'],
    right: 1,
    why: 'v_t = √(mg/k). Four times the mass inside a square root gives twice the speed.',
  },
  {
    ask: 'A damped oscillator has m = 2 kg and k = 8 N/m. What value of b makes it critically damped?',
    replies: ['4 kg/s', '16 kg/s', '8 kg/s', '2 kg/s'],
    right: 2,
    why: 'Critical damping needs β = b/2m = ω₀ = √(k/m) = 2 per second, so b = 2 × 2 × 2 = 8 kg/s.',
  },
  {
    ask: 'Satellite B orbits the same planet as satellite A, at twice the radius. How long is B\'s period compared with A\'s?',
    replies: ['2 times as long', '4 times as long', '8 times as long', 'About 2.83 times as long'],
    right: 3,
    why: 'Kepler\'s third law: T goes as r^(3/2). Doubling r gives 2^(3/2) = 2.83 times the period, not 2 and not 8.',
  },
  {
    ask: 'A probe near a planet has total energy exactly zero (kinetic plus gravitational potential energy). What is its path?',
    replies: ['A circle', 'A parabola, just escaping', 'A closed ellipse', 'A hyperbola, escaping with speed to spare'],
    right: 1,
    why: 'E < 0 is bound, E > 0 is a hyperbola, and E = 0 is the borderline: a parabola. It just barely escapes and slows toward zero speed.',
  },
  {
    ask: 'A planet moves under the Sun\'s gravity. At 4 units from the Sun it moves at 10 km/s, perpendicular to the Sun line. It later reaches 2 units, again perpendicular. Its speed there?',
    replies: ['20 km/s', '10 km/s', '5 km/s', '40 km/s'],
    right: 0,
    why: 'Angular momentum m r v⊥ is conserved, so halving r doubles the speed: 20 km/s.',
  },
  {
    ask: 'For L = ½mẋ² − ½kx², which equation of motion does Euler-Lagrange give?',
    replies: ['m ẍ = kx', 'm ẍ = −kx²', 'ẍ = −m k x', 'm ẍ = −kx'],
    right: 3,
    why: 'd/dt(∂L/∂ẋ) = m ẍ and ∂L/∂x = −kx. Setting them equal gives m ẍ = −kx, the spring equation.',
  },
  {
    ask: 'In polar coordinates L = ½m(ṙ² + r²φ̇²) − V(r) contains no φ. What does that make conserved?',
    replies: ['The kinetic energy alone', 'The radius r', 'The potential V(r)', 'The angular momentum m r² φ̇'],
    right: 3,
    why: 'A coordinate missing from L has a conserved conjugate momentum. For φ that is p_φ = m r² φ̇, the angular momentum.',
  },
  {
    ask: 'A uniform rod of mass 6 kg and length 1 m turns about an axis through one end, perpendicular to the rod. What is I?',
    replies: ['0.5 kg·m²', '1.5 kg·m²', '2 kg·m²', '6 kg·m²'],
    right: 2,
    why: 'I = (1/3) M L² for a rod about its end: (1/3)(6)(1²) = 2 kg·m². About its center it would be 0.5.',
  },
  {
    ask: 'A hoop and a solid cylinder roll without slipping down the same slope from rest. Which wins, and why?',
    replies: ['The hoop, since it has the larger moment of inertia', 'The solid cylinder, since I/MR² is smaller', 'They tie, since mass and radius are the same', 'The hoop, since it has more rotational energy'],
    right: 1,
    why: 'a = g sin θ / (1 + I/MR²). The cylinder has I/MR² = 0.5 and the hoop has 1, so the cylinder accelerates faster.',
  },
  {
    ask: 'A lightly damped oscillator is let go. Its swing falls to half its starting amplitude after 20 full cycles. About what is its quality factor Q?',
    replies: ['About 91', 'About 20', 'About 14', 'About 6'],
    right: 0,
    why: 'Amplitude falls as e^(−πn/Q), so Q = π n½ / ln 2 = π × 20 / 0.693 ≈ 91.',
  },
  {
    ask: 'A spring with k = 100 N/m and Q = 30 is driven exactly at its natural frequency by a force of amplitude 0.2 N. What is its steady amplitude?',
    replies: ['0.2 cm', '0.67 cm', '6 cm', '60 cm'],
    right: 2,
    why: 'At resonance A = Q F₀ / k = 30 × 0.2 / 100 = 0.06 m = 6 cm, thirty times the static stretch of 0.2 cm.',
  },
  {
    ask: 'A satellite orbits 2,000 km above Earth\'s surface. Which r goes into v = √(μ/r)?',
    replies: ['2,000 km', 'About 4,371 km', 'About 42,164 km', 'About 8,371 km'],
    right: 3,
    why: 'r is measured from Earth\'s center: about 6,371 km plus the 2,000 km altitude, or 8,371 km. Using the altitude alone is the most common orbit slip.',
  },
  {
    ask: 'A bead slides on a frictionless hoop of radius R spinning about its vertical diameter at rate Ω. When can it rest off the bottom?',
    replies: ['Only when Ω² > g/R, at cos θ = g/(RΩ²)', 'At any spin, at θ = 45°', 'Only when Ω = 0', 'Never: the bottom is the only rest point'],
    right: 0,
    why: 'From θ̈ = sinθ(Ω²cosθ − g/R), a second rest point needs cos θ = g/(RΩ²), which is below 1 only when Ω² > g/R.',
  },
  {
    ask: 'A spinning wheel hung by one end of its axle precesses at 1 rad/s. Friction slowly halves its spin. What happens to the precession rate?',
    replies: ['It halves to 0.5 rad/s', 'It stays at 1 rad/s', 'It doubles to 2 rad/s', 'It stops'],
    right: 2,
    why: 'Ω = m g r / (I ω). Halving ω doubles Ω. That is why a slowing top wobbles faster and wider before it falls.',
  },
  {
    ask: 'One corner of a car has sprung mass 400 kg, wheel rate 25,000 N/m and a damper of 1,500 N·s/m. What is its damping ratio ζ?',
    replies: ['About 0.06', 'About 0.24', 'About 0.47', 'About 1.0'],
    right: 1,
    why: 'ζ = b / (2√(km)) = 1,500 / (2 × 3,162) = 0.24: a little under the 0.25 to 0.4 that passenger cars commonly use.',
  },
  {
    ask: 'A thruster has I_sp = 65 s, so v_e ≈ 637 m/s. A 12 kg satellite (without propellant) needs Δv = 56 m/s. About how much propellant, before margin?',
    replies: ['About 0.1 kg', 'About 1.1 kg', 'About 5.6 kg', 'About 12 kg'],
    right: 1,
    why: 'Rocket equation: m₀/m_f = e^(Δv/v_e) = e^(0.088) = 1.092. Propellant = 12 × 0.092 ≈ 1.1 kg, before a margin is added.',
  },
  {
    ask: 'A robot arm link is 0.5 m long and 2 kg, with a 1 kg load at its end. Where must its shoulder motor give the most torque against gravity?',
    replies: ['Pointing straight up', 'Pointing straight down', 'At 45 degrees', 'Held level'],
    right: 3,
    why: 'Gravity\'s torque is g cos θ (m_link L/2 + m_load L), largest with the arm level: 9.8 N·m here. A motor is sized for that worst case.',
  },
  {
    ask: 'A game steps a spring with explicit Euler and its energy keeps growing until it explodes. What is the best fix?',
    replies: ['Add heavy damping to hide it', 'Switch to semi-implicit Euler on a fixed time step', 'Make the time step follow the frame rate', 'Make the spring stiffer'],
    right: 1,
    why: 'Explicit Euler multiplies the energy by 1 + ω²Δt² each step. Updating velocity first, on a fixed small step, keeps the energy bounded.',
  },
  {
    ask: 'In a pendulum experiment you measured every length to the knot, 3 cm short of the bob\'s center. What does that do to g from the slope of T² against L?',
    replies: ['Very little: it shifts the intercept, not the slope', 'It makes g 3% too high', 'It makes g 3% too low', 'It bends the line into a curve'],
    right: 0,
    why: 'T² = (4π²/g)(L + 0.03): the slope is still 4π²/g, and only the intercept moves. Fitting several lengths protects against a constant offset.',
  },
];
