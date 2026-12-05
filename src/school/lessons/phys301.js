// PHYS 301 — Classical Mechanics. Professor Davit Mkrtchyan, the Tower Room, in
// the Hall of Mathematics & Physics. Four lessons and the final test; the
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
];
