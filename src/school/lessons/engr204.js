// ENGR 204 — Mechanics of Materials. Professor Dariusz Pelczar, the Statics Lab
// (the Forge Hall). Stress and strain and the stress-strain curve, axial loads
// and torsion in shafts, bending with shear and moment diagrams, and deflection,
// buckling and combined loads — how a part is sized so it does not break or sag.
// Its stations: 0 the demonstration table (a beam bent, a ruler column buckled),
// 1 the loaded truss (Jonah), 2 the testing machine (Maribel: the steel bar's
// curve). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'engr204-1',
    title: 'Stress, strain and the stress-strain curve',
    minutes: 13,
    goals: [
      'Calculate stress and strain from a load, an area and a stretch',
      'Read yield, ultimate strength and stiffness off a stress-strain curve',
      'Use a factor of safety to compare a part’s stress with its limit',
    ],
    steps: [
      {
        say: "Welcome back to the Statics Lab. In Statics you found the forces. Now we ask what the material does about them.",
        board: {
          title: 'ENGR 204 · Lesson 1: Stress and strain',
          lines: [
            'Stress: how hard the material is loaded',
            'Strain: how much it stretches',
            'The curve: the metal’s fingerprint',
            'Factor of safety: the margin you can defend',
          ],
        },
      },
      { say: 'For twenty years I inspected bridges. Nobody ever asked me how big a force was. They asked whether the steel would take it.' },
      { say: 'The same force can be harmless or fatal. A hundred newtons pulls a thick rod without a mark and snaps a thin thread. Size matters, so we divide by it.' },
      {
        say: 'Stress is the force spread over the area that carries it. The Greek letter sigma stands for it.',
        board: {
          title: 'Normal stress',
          lines: [
            'σ = F / A',
            'F: force straight along the bar (N) · A: cross-section (mm²)',
            '1 N/mm² = 1 MPa (megapascal)',
            'Example: 10 kN on 100 mm² gives 10,000 / 100 = 100 MPa',
          ],
        },
      },
      { say: 'Use newtons and square millimeters, and the answer comes out in megapascals. That is the unit you will see on every steel datasheet.' },
      {
        check: {
          ask: 'The same pull is put on a rod, then on a second rod of half the diameter. How does the stress in the thinner rod compare?',
          replies: ['Twice as large', 'Four times as large', 'The same, since the force is the same'],
          right: 1,
          why: 'Area goes with diameter squared. Half the diameter is one quarter of the area, so the same force gives four times the stress. Always compare areas, never diameters.',
        },
      },
      {
        say: 'Strain is the stretch compared with the original length. The letter is epsilon. It is a ratio, so it has no units.',
        board: {
          title: 'Normal strain',
          lines: [
            'ε = ΔL / L₀',
            'ΔL: change in length · L₀: original length',
            'A 2,000 mm bar that stretches 1 mm: ε = 0.0005',
            'Often written as a percent: 0.05 %',
          ],
        },
      },
      {
        say: 'For small loads, stress and strain rise together in a straight line. That is Hooke’s law, and its slope is the modulus of elasticity, E.',
        board: {
          title: 'Hooke’s law',
          lines: [
            'σ = E · ε   (below yield)',
            'E is stiffness, a property of the material',
            'Steel: E ≈ 200 GPa = 200,000 MPa',
            'Aluminum: E ≈ 70 GPa',
          ],
        },
      },
      { say: 'Steel is about three times stiffer than aluminum. Same stress, and the aluminum stretches about three times more.' },
      {
        solve: {
          title: 'Stress in a tie rod',
          prompt: 'A round steel tie rod 10 mm in diameter carries a pull of 15 kN. What is the stress in it? (Area of a circle = π d² / 4. Use N and mm to get MPa.)',
          answer: 191,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Area first: π × 10² / 4 = 78.54 mm². Convert the force to newtons: 15 kN = 15,000 N.',
            'σ = 15,000 N ÷ 78.54 mm². Divide and you get about 191 N/mm², which is 191 MPa.',
          ],
          solution: 'A = π d² / 4 = π × 10² / 4 = 78.54 mm². F = 15 kN = 15,000 N. σ = F / A = 15,000 / 78.54 = 191 N/mm² = 191 MPa.',
          after: 'Keep that 191. We will test it against a limit in a few minutes.',
        },
      },
      {
        lab: {
          title: 'Pulling a steel bar apart',
          at: 2,
          intro: 'Come over to the testing machine. Maribel has a steel bar in the grips. We are going to draw its curve, from the first pull to the break.',
          steps: [
            {
              do: 'Load the bar and start the pull',
              see: 'The screen draws a straight line, rising steeply. The bar is only a hair longer. This straight part is Hooke’s law, and its slope is E.',
            },
            {
              do: 'Pull to 150 MPa, then let go',
              ask: 'The load comes off from a stress well below yield. What length does the bar return to?',
              replies: ['A little longer, for good', 'Its original length', 'Shorter than it began'],
              right: 1,
              why: 'Below yield the steel acts like a very stiff spring. The atoms are only stretched apart, and they spring back. That is elastic behavior.',
            },
            {
              do: 'Pull past the knee of the curve',
              see: 'Near 250 MPa the line bends over and runs nearly flat. The steel is flowing: it stretches while the force hardly rises. That is yielding. In mild steel, faint diagonal bands can appear on the bar’s surface.',
            },
            {
              do: 'Unload from well past yield',
              ask: 'You release the load at 3 % strain. What is true of the bar now?',
              replies: ['It is back to its original length', 'It is shorter than before', 'It is permanently longer'],
              right: 2,
              why: 'Past yield the change is plastic: atoms have slipped to new neighbors and stay there. Unloading returns only the elastic part of the stretch.',
            },
            {
              do: 'Keep pulling to the peak',
              see: 'The curve climbs again as the steel strain-hardens, and peaks at the ultimate tensile strength, between 400 and 550 MPa for common structural steel. Then a neck forms: the bar thins in one place.',
            },
            {
              do: 'Watch the bar break',
              ask: 'The plotted stress falls after the peak while the bar is still being pulled. Why?',
              replies: ['The neck is thinning, so the bar can carry less force', 'The steel melts from friction', 'The machine eases off the pull'],
              right: 0,
              why: 'In the neck the bar is thinner, so it carries less force, and the plot divides by the original area. The steel itself is not weaker; its section is smaller.',
            },
          ],
          record: 'In your own words: what is the difference between elastic and plastic behavior, and why does it matter for a bridge?',
          after: 'That curve is the fingerprint. Twenty years of inspections, and I still read it first.',
        },
      },
      {
        say: 'Three points on that curve matter to a designer. Yield strength is where permanent change begins. Ultimate strength is the peak. Fracture is the end.',
        board: {
          title: 'The curve: three points',
          lines: [
            'Yield strength σy: permanent stretch begins',
            'Ultimate tensile strength σu: the highest stress',
            'Fracture: the bar breaks',
            'Structural steel (A36): σy ≈ 250 MPa, σu ≈ 400–550 MPa',
            'Design rule: stay below yield, never near it',
          ],
        },
      },
      { say: 'Why stay below yield? A beam bent past it stays bent. A bridge that has sagged for good has already failed, even if it is standing.' },
      {
        say: 'So engineers keep a margin: the factor of safety. It is the limit divided by the stress you expect.',
        board: {
          title: 'Factor of safety',
          lines: [
            'FS = failure stress / working stress',
            'Failure stress is usually the yield strength',
            'FS = 1 means no margin at all',
            'Codes pick FS to match the risk to people',
          ],
        },
      },
      {
        check: {
          ask: 'A steel part yields at 250 MPa and works at 125 MPa. Its factor of safety is:',
          replies: ['0.5', '125', '2', '375'],
          right: 2,
          why: 'FS = 250 ÷ 125 = 2. Divide the limit by the working stress, not the other way round. A factor below 1 would mean the part is already past its limit.',
        },
      },
      {
        solve: {
          title: 'Factor of safety on the tie rod',
          prompt: 'The tie rod you just checked works at 191 MPa. Its steel yields at 250 MPa. What is the factor of safety against yielding?',
          answer: 1.31,
          tolerance: 0.02,
          hints: [
            'FS = yield strength ÷ working stress.',
            '250 ÷ 191. That is a little over 1.3.',
          ],
          solution: 'FS = σy / σ = 250 / 191 = 1.31. The rod could carry about 31 % more load before it yields. Many structures call for 1.5 or more, so this rod is thin.',
          after: 'Thin for a building, maybe fine for a toy. The code, and the risk, decide.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do we use stress and strain rather than force and stretch to describe a material?',
          look: ['area', 'length', 'size', 'material'],
          model: 'Force and stretch depend on the size of the part. Dividing force by area (stress) and stretch by length (strain) removes size, so the numbers describe the material and apply to a bar of any dimensions.',
        },
      },
      { pause: PAUSE },
      { say: 'In one line: load over area is stress, stretch over length is strain, and you keep the stress well under yield.' },
    ],
    recap: [
      'Stress σ = F / A, in MPa when you use N and mm². Strain ε = ΔL / L₀ has no units.',
      'Below yield, σ = E ε. Steel’s E is about 200 GPa; aluminum’s about 70 GPa.',
      'Yield is where permanent change begins; ultimate strength is the curve’s peak.',
      'Factor of safety = failure stress ÷ working stress. Design to a margin, not to the limit.',
    ],
    words: [
      { term: 'stress', means: 'force per unit area carried inside a material, in MPa' },
      { term: 'strain', means: 'the change in length divided by the original length; it has no units' },
      { term: 'modulus of elasticity', means: 'E, the slope of the straight part of the stress-strain curve: stiffness' },
      { term: 'yield strength', means: 'the stress at which a material starts to change shape permanently' },
      { term: 'ultimate tensile strength', means: 'the highest stress on the curve, before the neck forms' },
      { term: 'elastic', means: 'springs back fully when the load is removed' },
      { term: 'plastic', means: 'stays permanently changed after the load is removed' },
      { term: 'factor of safety', means: 'the failure stress divided by the working stress' },
    ],
    homework: {
      deed: 'Find the real yield and E for three materials, then size a rod',
      how: 'Look up the yield strength and modulus E of structural steel, aluminum 6061-T6 and a wood or plastic of your choice on MatWeb (free). Write them in a table. Then compute the stress in a rod of each, 8 mm in diameter, carrying a hanging load of 1 kN, and its factor of safety.',
      link: 'https://www.matweb.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'engr204-2',
    title: 'Axial loads and torsion in shafts',
    minutes: 13,
    goals: [
      'Calculate how much a bar stretches under an axial load',
      'Find the shear stress in a bolt and in a twisted round shaft',
      'Explain why a hollow shaft can beat a solid one',
    ],
    steps: [
      {
        say: 'Last time we pulled a bar. Today we finish the pull, add a push sideways, and then twist.',
        board: {
          title: 'ENGR 204 · Lesson 2: Axial and torsion',
          lines: [
            'How far does a loaded bar stretch?',
            'Shear: layers sliding past each other',
            'Torsion: a shaft twisted by torque',
            'Power through a shaft: P = T ω',
          ],
        },
      },
      { say: 'Take a bar with a pull straight along it. Combine σ = F/A and σ = Eε, and you can predict how far it stretches before you load it.' },
      {
        say: 'Put the two laws together. It gives you one formula you will use for the rest of your career.',
        board: {
          title: 'Axial deformation',
          lines: [
            'ε = σ / E = P / (A E)',
            'δ = ε · L = P L / (A E)',
            'δ: stretch (mm) · P: load (N) · L: length (mm)',
            'A: area (mm²) · E: modulus (MPa)',
            'Longer stretches more. Thicker or stiffer stretches less.',
          ],
        },
      },
      {
        check: {
          ask: 'A steel cable is replaced by one of the same steel, the same load and twice the length and twice the area. The stretch is:',
          replies: ['Four times larger', 'Half as large', 'The same as before', 'Twice as large'],
          right: 2,
          why: 'δ = PL / (AE). Doubling L doubles the stretch and doubling A halves it, so the two cancel. The stress is also halved, but the stretch is unchanged.',
        },
      },
      {
        solve: {
          title: 'How far does the rod stretch?',
          prompt: 'A steel rod, 1.5 m long, area 250 mm², carries a pull of 40 kN. E = 200,000 MPa. How many millimeters does it stretch? Use δ = P L / (A E) in N and mm.',
          answer: 1.2,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'Convert first: P = 40,000 N, L = 1,500 mm.',
            'δ = (40,000 × 1,500) / (250 × 200,000) = 60,000,000 / 50,000,000.',
          ],
          solution: 'δ = P L / (A E) = (40,000 × 1,500) / (250 × 200,000) = 6.0 × 10⁷ / 5.0 × 10⁷ = 1.2 mm. The stress is 40,000 / 250 = 160 MPa, below yield, so the stretch is elastic.',
          after: 'Barely over a millimeter on a 1.5 m rod. That is why we do not see steel stretch.',
        },
      },
      {
        say: 'Now shear. Pull and push make normal stress. Shear is two layers sliding past each other, like the blades of scissors on a thread.',
        board: {
          title: 'Shear stress in a bolt',
          lines: [
            'τ = V / A   (τ is "tau")',
            'V: the force that slices, parallel to the area',
            'Single shear: one area cut. Double shear: two areas cut.',
            'Bolt 12 mm, 10 kN, single shear: A = 113 mm², τ = 88 MPa',
          ],
        },
      },
      { say: 'A pin loaded in double shear is cut in two places at once. Two areas share the load, so the stress is half. That is why heavy pins sit in a clevis.' },
      { say: 'Shear also tears the head off a bolt and punches a hole in a plate. A good designer checks it every time, not only the pull.' },
      { say: 'Now twist. Take a round shaft, a driveshaft or a drill bit. A torque twists it, and every slice turns a little against its neighbor.' },
      {
        say: 'The twist makes shear stress. It is zero on the axis and largest at the outer surface. The formula uses J, the polar moment of inertia.',
        board: {
          title: 'Torsion of a round shaft',
          lines: [
            'τ = T r / J      τmax = T (d/2) / J at the surface',
            'Solid circle: J = π d⁴ / 32',
            'Hollow: J = π (D⁴ − d⁴) / 32',
            'Angle of twist: φ = T L / (G J), in radians',
            'G: shear modulus. Steel: about 80 GPa',
          ],
        },
      },
      { say: 'Torsion is the same idea as stretch, turned around the axis. Torque makes twist the way force makes stretch, and G does the work of E.' },
      { say: 'Look at the diameter in J: it is raised to the fourth power. Double the diameter and the shaft is sixteen times stiffer in twist.' },
      {
        check: {
          ask: 'The same torque is applied to a shaft, and then to one of twice the diameter. The maximum shear stress in the bigger shaft is:',
          replies: ['One half', 'One quarter', 'One eighth', 'The same'],
          right: 2,
          why: 'τmax = T r / J. Doubling d doubles r but multiplies J by 16, so τ becomes 2 ÷ 16 = 1/8 of the old value. Twist angle falls by sixteen.',
        },
      },
      {
        solve: {
          title: 'Stress in a drive shaft',
          prompt: 'A solid steel shaft 40 mm in diameter carries a torque of 500 N·m. Find the maximum shear stress. (Use T in N·mm = 500,000, J = π d⁴ / 32, r = 20 mm.)',
          answer: 39.8,
          tolerance: 0.5,
          unit: 'MPa',
          hints: [
            'J = π × 40⁴ / 32 = π × 2,560,000 / 32 ≈ 251,300 mm⁴.',
            'τmax = T r / J = 500,000 × 20 / 251,300. That is about 39.8 MPa.',
          ],
          solution: 'J = π d⁴ / 32 = π × 40⁴ / 32 = 251,327 mm⁴. τmax = T r / J = 500,000 × 20 / 251,327 = 39.8 MPa. The same result comes from 16 T / (π d³).',
          after: 'Nearly 40 MPa, far under the shear strength of steel. The shaft is comfortable.',
        },
      },
      { say: 'Design runs the other way: you know the torque and the allowed stress, and solve for the diameter. For a solid shaft, τ = 16 T / (π d³).' },
      {
        solve: {
          title: 'Size a shaft',
          prompt: 'A solid steel shaft must carry 500 N·m (500,000 N·mm) and its shear stress may not pass 60 MPa. What is the smallest diameter? Solve τ = 16 T / (π d³) for d.',
          answer: 34.9,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'Rearrange: d³ = 16 T / (π τ) = 16 × 500,000 / (π × 60).',
            'd³ = 8,000,000 / 188.5 ≈ 42,440 mm³. The cube root of that is about 34.9 mm.',
          ],
          solution: 'd³ = 16 T / (π τ) = 16 × 500,000 / (π × 60) = 42,441 mm³, so d = 34.9 mm. In practice you round up to a stock size, such as 35 or 40 mm. The 40 mm shaft you checked ran at 39.8 MPa.',
          after: 'That is sizing: the limit goes in, the diameter comes out. Round up, never down.',
        },
      },
      {
        say: 'Where does the middle of a shaft do any work? Almost nowhere: the stress there is near zero. So aircraft and race cars use hollow shafts.',
        board: {
          title: 'Hollow beats solid',
          lines: [
            'Stress is highest at the surface, so metal there works hard',
            'Metal near the axis is nearly idle',
            'A tube gives most of the stiffness for far less weight',
            'The wall must stay thick enough not to wrinkle',
          ],
        },
      },
      {
        say: 'One more link: power. A shaft carries power equal to torque times angular speed. Check your units, and use radians per second.',
        board: {
          title: 'Power in a shaft',
          lines: [
            'P = T ω   (watts = N·m × rad/s)',
            'ω = 2π n / 60, with n in rpm',
            '1200 rpm = 125.7 rad/s',
            'More power at the same speed means more torque, more stress',
          ],
        },
      },
      {
        check: {
          ask: 'A shaft turns at 100 rad/s while carrying a torque of 200 N·m. What power does it carry?',
          replies: ['2 W', '300 W', '2,000 W', '20,000 W'],
          right: 3,
          why: 'P = T ω = 200 × 100 = 20,000 W, or 20 kW. Double the speed with the same power and the torque would fall to half.',
        },
      },
      {
        note: {
          prompt: 'Write in your own words why doubling a shaft’s diameter does far more than double its strength.',
          example: 'Stress depends on r / J, and J grows with d⁴, so the shaft gets much stronger and stiffer.',
        },
      },
      { pause: PAUSE },
      { say: 'Stretch is PL over AE, shear is force over the area that is cut, and torsion depends on the fourth power of the diameter. Keep those three.' },
    ],
    recap: [
      'A bar stretches δ = P L / (A E). It is elastic as long as the stress stays below yield.',
      'Shear stress τ = V / A. A pin in double shear has twice the area, half the stress.',
      'In a round shaft, τmax = T r / J, with J = π d⁴ / 32 for a solid circle.',
      'Power is P = T ω. A hollow shaft puts its metal where the stress is.',
    ],
    words: [
      { term: 'axial load', means: 'a force acting straight along a member’s length' },
      { term: 'shear stress', means: 'stress from layers sliding past each other, force over the area cut' },
      { term: 'torque', means: 'a twisting moment about a shaft’s axis, in N·m' },
      { term: 'polar moment of inertia', means: 'J, a shape’s resistance to twist; π d⁴ / 32 for a solid circle' },
      { term: 'angle of twist', means: 'how far one end of a shaft turns against the other, φ = T L / (G J)' },
      { term: 'shear modulus', means: 'G, the material’s stiffness in shear; about 80 GPa for steel' },
    ],
    homework: {
      deed: 'Size a hollow shaft against a solid one',
      how: 'Take a solid steel shaft 40 mm across and a tube with a 40 mm outside diameter and a 30 mm bore. Find J for each (J = π d⁴ / 32, and π (D⁴ − d⁴) / 32), the ratio of their stiffness in twist, and the ratio of their weight (area ratio). Then write two lines on why the tube is the better buy.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'engr204-3',
    title: 'Bending: shear and moment diagrams',
    minutes: 14,
    goals: [
      'Find the reactions and draw shear and moment diagrams for a simple beam',
      'Read the largest bending moment off the diagram',
      'Compute the bending stress in a rectangular beam',
    ],
    steps: [
      {
        say: 'So much of what we build is loaded in bending: floors, diving boards, wing spars. Today you learn the picture that engineers use for it.',
        board: {
          title: 'ENGR 204 · Lesson 3: Bending',
          lines: [
            'Reactions from equilibrium',
            'Shear force V and bending moment M along the beam',
            'The diagrams show where it is loaded hardest',
            'Bending stress σ = M y / I',
          ],
        },
      },
      { say: 'Start with a plank across a stream. You stand in the middle. Where does it break? Almost surely in the middle. The diagrams show why.' },
      { say: 'Every beam problem starts the same way. Draw it, free it from its supports, and replace the supports with forces.' },
      {
        say: 'First, reactions. Use Statics: forces add to zero, moments add to zero. Cut the beam at any point and look at one side.',
        board: {
          title: 'Reactions: a worked case',
          lines: [
            'Beam 6 m long, pin at A (left) and roller at B (right)',
            'Load 12 kN down, 2 m from A',
            'ΣM about A: RB × 6 = 12 × 2, so RB = 4 kN',
            'ΣFy: RA + 4 = 12, so RA = 8 kN',
          ],
        },
      },
      {
        say: 'Cut the beam at a distance x. Shear V is the sum of the forces left of the cut. Moment M is their turning effect about it.',
        board: {
          title: 'V and M, the sign rule',
          lines: [
            'V: add up the vertical forces left of the cut, up = +',
            'M: moment of those forces about the cut, sagging = +',
            'Sagging: beam bows down in the middle like a smile',
            'A point load makes V jump; M has a corner there',
          ],
        },
      },
      { say: 'The sign rule is only a bookkeeping habit. Pick one convention, keep it for the whole problem, and the diagram will check itself at the far support.' },
      {
        say: 'Go along the beam. Left of the 12 kN load, V is the reaction, +8 kN. Past the load, it drops by 12 to −4 kN.',
        board: {
          title: 'The diagrams for that beam',
          lines: [
            'V: +8 kN from 0 to 2 m, then −4 kN from 2 to 6 m',
            'M at x = 2 m: 8 × 2 = 16 kN·m',
            'M at x = 6 m: 16 − 4 × 4 = 0, as it must be at a roller',
            'M is largest where V crosses zero: under the load',
          ],
        },
      },
      {
        check: {
          ask: 'For that same beam, what is the bending moment at x = 1 m, one meter from the left support?',
          replies: ['16 kN·m', '8 kN·m', '4 kN·m', '12 kN·m'],
          right: 1,
          why: 'Only RA acts to the left of the cut: M = 8 kN × 1 m = 8 kN·m. Moment grows in a straight line from 0 to 16 as you walk toward the load.',
        },
      },
      { say: 'You could cut the beam at every point and sum forces, but the diagrams do it all at once. A good one fits on a napkin.' },
      {
        say: 'There is a rule that saves work. The slope of the moment diagram at any point is the shear there. Where V passes through zero, M is at a peak.',
        board: {
          title: 'The link between the diagrams',
          lines: [
            'dM/dx = V     the slope of M is the shear',
            'dV/dx = −w    the slope of V is minus the load per length',
            'Point load at midspan of a simple beam: Mmax = P L / 4',
            'Uniform load w over a simple beam: Mmax = w L² / 8',
          ],
        },
      },
      {
        solve: {
          title: 'The largest moment',
          prompt: 'The 6 m beam from the board: pin at A, roller at B, a 12 kN load 2 m from A, reactions 8 kN and 4 kN. What is the largest bending moment?',
          answer: 16,
          tolerance: 0.1,
          unit: 'kN·m',
          hints: [
            'The peak is where V changes sign. That is under the load, 2 m from A.',
            'M = RA × 2 m = 8 kN × 2 m. Check from the other side: 4 kN × 4 m is the same.',
          ],
          solution: 'The shear changes from +8 to −4 kN at x = 2 m, so M peaks there. M = RA × 2 = 8 × 2 = 16 kN·m. From the right: RB × 4 = 4 × 4 = 16 kN·m, the same.',
          after: 'Two sides, one answer. If they ever disagree, you made an error somewhere.',
        },
      },
      {
        lab: {
          title: 'Bending a foam beam',
          at: 0,
          intro: 'Come to the demonstration table. I have a foam beam with a grid drawn on its side, and a steel ruler. Bend it and watch the lines.',
          steps: [
            {
              do: 'Bend the foam beam, sagging',
              see: 'The grid lines near the top move together. The bottom lines spread apart. Somewhere in the middle the lines hold their length: the neutral axis.',
            },
            {
              do: 'Compare top and bottom',
              ask: 'Bent so it sags, which part of the beam is in compression?',
              replies: ['The top', 'The bottom', 'The neutral axis only'],
              right: 0,
              why: 'The top gets shorter, so it is squeezed. The bottom stretches, so it is in tension. The neutral axis is the line between them, with no stress at all.',
            },
            {
              do: 'Press a ruler across two books, flat',
              see: 'A 20 mm wide, 2 mm thick steel ruler lies flat across the gap. A finger on the middle bends it easily. It sags a long way.',
            },
            {
              do: 'Turn the ruler on its edge',
              ask: 'Same ruler, same push, now on its edge (20 mm deep). It is stiffer by about:',
              replies: ['2 times', '10 times', '100 times'],
              right: 2,
              why: 'Stiffness follows I = b h³ / 12. Depth went from 2 mm to 20 mm, which cubed is 1,000 times, but width fell from 20 mm to 2 mm, a factor of 10 the other way. Net: 100 times.',
            },
            {
              do: 'Notice where the shape puts its material',
              see: 'An I-beam model beside it has most of its steel in the top and bottom flanges, and a thin web between. It is nearly as stiff as a solid bar and far lighter.',
            },
          ],
          record: 'In your own words: why is a floor joist set on its edge, not laid flat?',
          after: 'Material far from the neutral axis does the work. That is why beams are tall, and why I-beams look the way they do.',
        },
      },
      { say: 'You now know where the moment peaks. The next question is what that moment does to the material inside.' },
      { say: 'Bending a beam shortens the top fibers and stretches the bottom ones. Between them sits a line that does neither.' },
      {
        say: 'Now the stress. Material farther from the neutral axis stretches or squeezes more, and strain turns into stress through E.',
        board: {
          title: 'The flexure formula',
          lines: [
            'σ = M y / I   (y: distance from the neutral axis)',
            'Largest at the outer surface: σmax = M c / I = M / S',
            'Rectangle b × h: I = b h³ / 12,  S = b h² / 6',
            'Units: M in N·mm, S in mm³ gives σ in MPa',
          ],
        },
      },
      {
        check: {
          ask: 'A rectangular beam’s depth is doubled, width unchanged. For the same moment, the maximum bending stress becomes:',
          replies: ['Half', 'One quarter', 'One eighth', 'The same'],
          right: 1,
          why: 'S = b h² / 6 grows with the square of the depth, so σ = M / S falls to a quarter. Depth is the cheapest thing to add to a beam.',
        },
      },
      {
        solve: {
          title: 'Stress in a wooden beam',
          prompt: 'A beam is 50 mm wide and 100 mm deep and carries a maximum moment of 6 kN·m. Find the maximum bending stress. (S = b h² / 6; 6 kN·m = 6,000,000 N·mm.)',
          answer: 72,
          tolerance: 0.5,
          unit: 'MPa',
          hints: [
            'S = 50 × 100² / 6 = 83,333 mm³.',
            'σ = M / S = 6,000,000 / 83,333 = 72 MPa.',
          ],
          solution: 'S = b h² / 6 = 50 × 100² / 6 = 83,333 mm³. σmax = M / S = 6,000,000 / 83,333 = 72 MPa, in tension at the bottom and in compression at the top.',
          after: '72 MPa is no trouble for steel, but far above what common wood allows. Compare it with a datasheet.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the bending moment largest where the shear force is zero?',
          look: ['slope', 'shear', 'zero', 'peak'],
          model: 'The shear force is the slope of the moment diagram. Where the slope is zero, the moment has stopped rising and has not yet begun to fall, so it is at a peak.',
        },
      },
      { pause: PAUSE },
      { say: 'Find the reactions, walk along the beam for V and M, and take the largest M to the flexure formula. That is every beam problem in outline.' },
    ],
    recap: [
      'Reactions come from equilibrium. Then V and M are found by cutting the beam and summing one side.',
      'The slope of M is V. The largest moment sits where V crosses zero.',
      'Sagging puts the top in compression and the bottom in tension. The neutral axis has none.',
      'σmax = M / S, with S = b h² / 6 for a rectangle. Depth counts most.',
    ],
    words: [
      { term: 'reaction', means: 'the force a support pushes back with' },
      { term: 'shear force', means: 'V, the vertical force at a cut that tries to slide one side past the other' },
      { term: 'bending moment', means: 'M, the turning effect at a cut that bends the beam' },
      { term: 'neutral axis', means: 'the line through a bent beam where the stress is zero' },
      { term: 'moment of inertia', means: 'I, a shape’s resistance to bending; b h³ / 12 for a rectangle' },
      { term: 'section modulus', means: 'S = I / c, so that σmax = M / S' },
      { term: 'sagging', means: 'bending so the beam bows downward in the middle' },
    ],
    homework: {
      deed: 'Draw the shear and moment diagrams for a shelf or a plank',
      how: 'Pick a plank or shelf, such as a bookshelf board resting on two supports. Measure its length. Put a known weight (use a few books and look up their mass) in the middle. Find the reactions, draw V and M on paper, and compute Mmax = P L / 4. Then lay it flat and on edge and say which is stiffer and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'engr204-4',
    title: 'Deflection, buckling and combined loads',
    minutes: 14,
    goals: [
      'Estimate how far a beam sags with a deflection formula',
      'Find the Euler buckling load of a slender column',
      'Add axial and bending stresses for a combined load',
    ],
    steps: [
      {
        say: 'A beam can be strong enough and still be too bendy. A floor that bounces is not broken, but nobody will live above it.',
        board: {
          title: 'ENGR 204 · Lesson 4: Deflection and buckling',
          lines: [
            'Deflection: how far it sags',
            'Buckling: a slender column suddenly bows out',
            'Combined loads: add the stresses',
            'Last: a checklist for sizing a part',
          ],
        },
      },
      { say: 'Deflection follows the same ingredients as stress: the load, the length, the material’s E and the shape’s I. The bigger EI, the stiffer.' },
      { say: 'Two checks apply to every beam. Is the stress under yield with a margin, and is the sag small enough for the job? Either can govern.' },
      { say: 'Stiffness in a beam is E times I. E comes from the material and I from the shape, so you can fix a floppy beam by making it deeper.' },
      {
        say: 'Here are three standard cases for a beam of uniform section. Handbooks list dozens. You will often just look one up.',
        board: {
          title: 'Standard deflections',
          lines: [
            'Simple beam, load P at midspan: δ = P L³ / (48 E I)',
            'Simple beam, uniform load w: δ = 5 w L⁴ / (384 E I)',
            'Cantilever, load P at the tip: δ = P L³ / (3 E I)',
            'Length is cubed or to the fourth: span matters most',
          ],
        },
      },
      {
        check: {
          ask: 'A simply supported beam carries a load at its middle. If the span doubles and nothing else changes, the deflection becomes:',
          replies: ['Twice as large', 'Eight times as large', 'Four times as large'],
          right: 1,
          why: 'δ = P L³ / (48 E I), and 2³ = 8. Beams get floppy very fast as they get longer, which is why long spans are deep or trussed.',
        },
      },
      {
        solve: {
          title: 'How far does the beam sag?',
          prompt: 'A simply supported steel beam, span 2,000 mm, carries 1,000 N at its middle. E = 200,000 MPa and I = 720,000 mm⁴ (a 40 × 60 mm rectangle on edge). Find the deflection with δ = P L³ / (48 E I).',
          answer: 1.157,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'P L³ = 1,000 × 2,000³ = 8 × 10¹² N·mm³.',
            '48 E I = 48 × 200,000 × 720,000 = 6.912 × 10¹². Divide the first by the second.',
          ],
          solution: 'δ = P L³ / (48 E I) = (1,000 × 2,000³) / (48 × 200,000 × 720,000) = 8.0 × 10¹² / 6.912 × 10¹² = 1.157 mm.',
          after: 'About 1.2 mm over two meters. Building codes often limit sag to a fraction of the span, such as L/360 for floors.',
        },
      },
      { say: 'Now a failure that is not about strength at all. Push on a long thin stick end to end. It does not crush. It bows sideways and gives way.' },
      {
        say: 'That is buckling. Euler found the load at which a perfect slender column turns unstable. His formula has no strength in it, only stiffness and length.',
        board: {
          title: 'Euler buckling',
          lines: [
            'Pcr = π² E I / (K L)²',
            'I: the smaller of the two moments of the cross-section',
            'K L is the effective length',
            'K: pinned-pinned 1.0 · fixed-fixed 0.5 · fixed-free 2.0',
            'Valid only for long slender columns, below yield',
          ],
        },
      },
      {
        check: {
          ask: 'Two identical columns: one pinned at both ends, one fixed at the bottom and free at the top like a flagpole. Which buckles at the lower load?',
          replies: ['The pinned-pinned column', 'They buckle at the same load', 'The flagpole column'],
          right: 2,
          why: 'The flagpole has K = 2, so its effective length is twice as long, and Pcr falls to a quarter of the pinned-pinned value. Fixing both ends raises it.',
        },
      },
      {
        solve: {
          title: 'When does the rod buckle?',
          prompt: 'A steel rod 20 mm in diameter and 1,000 mm long is pinned at both ends. E = 200,000 MPa. I = π d⁴ / 64. Find the Euler buckling load.',
          answer: 15.5,
          tolerance: 0.2,
          unit: 'kN',
          hints: [
            'I = π × 20⁴ / 64 = π × 160,000 / 64 ≈ 7,854 mm⁴. K = 1.',
            'Pcr = π² × 200,000 × 7,854 / 1,000² = 15,503 N, so about 15.5 kN.',
          ],
          solution: 'I = π d⁴ / 64 = 7,854 mm⁴. With K = 1, Pcr = π² E I / L² = 9.8696 × 200,000 × 7,854 / 1,000,000 = 15,503 N = 15.5 kN. Crushing that rod takes over 78 kN at 250 MPa, so it buckles first.',
          after: 'Buckling, not crushing, sets the limit on slender things. That is why tall legs are tubes, braced across.',
        },
      },
      {
        lab: {
          title: 'Buckling a ruler',
          at: 0,
          intro: 'Back at the demonstration table. I have a steel ruler and a small brass plate to press it down with. Push it end to end.',
          steps: [
            {
              do: 'Stand the long ruler on end and press',
              see: 'The ruler stays straight for a moment, then suddenly bows out sideways with a small push. When you let go, it springs back to straight.',
            },
            {
              do: 'Swap in a ruler half as long',
              ask: 'The same ruler cut to half the length. What happens to the load that bows it?',
              replies: ['It stays the same', 'It falls by half', 'It rises to about four times'],
              right: 2,
              why: 'Pcr goes with 1/L². Half the length means four times the buckling load. A short, stout column fails by crushing instead.',
            },
            {
              do: 'Hold the top so it cannot swing',
              see: 'With the top held in a slot and the bottom held too, both ends are fixed. It now resists far more before it bows, and it bows in one wide arch with the ends held straight.',
            },
            {
              do: 'Press again and watch which way it bows',
              ask: 'It always bows the thin way. Why?',
              replies: ['The smaller I is the weaker direction', 'The ruler is heavier on that side', 'Heat makes it bend that way'],
              right: 0,
              why: 'Buckling picks the direction of least stiffness, which is the smaller I. A flat strip bends the way it is thin, as you saw. Bracing that side raises the load.',
            },
          ],
          record: 'In your own words: why does a taller column of the same size need bracing to carry the same load?',
          after: 'Everything in the shop that stands in the open is braced against this, from scaffolds to the legs of a crane.',
        },
      },
      { say: 'Euler’s formula assumes a perfectly straight column. Real ones start a little crooked, so codes cut his number down by a good margin.' },
      {
        say: 'Real parts take several loads at once. A hook has a pull and a bend. In the elastic range, find each load’s effect alone and add: superposition.',
        board: {
          title: 'Combined loads: add the stresses',
          lines: [
            'Find the stress from each load by itself',
            'Pull, then bending: σ = P / A ± M c / I',
            'Add the signs: tension +, compression −',
            'Check each surface; the worst one decides',
            'Mixed twist and shear: see a handbook or a later class',
          ],
        },
      },
      {
        solve: {
          title: 'A bar that is pulled and bent',
          prompt: 'A square bar, 30 mm × 30 mm, has a pull of 9 kN and a bending moment of 90 N·m (90,000 N·mm). What is the largest tensile stress? (σ = P/A + M/S, S = b h²/6.)',
          answer: 30,
          tolerance: 0.5,
          unit: 'MPa',
          hints: [
            'A = 900 mm², so P/A = 9,000 / 900 = 10 MPa. S = 30 × 30² / 6 = 4,500 mm³.',
            'M/S = 90,000 / 4,500 = 20 MPa. On the tension side the two add: 10 + 20 = 30 MPa.',
          ],
          solution: 'P / A = 9,000 / 900 = 10 MPa. S = b h² / 6 = 4,500 mm³, so M / S = 90,000 / 4,500 = 20 MPa. On the side that is stretched by the bend, σ = 10 + 20 = 30 MPa. On the other side it is 10 − 20 = −10 MPa, in compression.',
          after: 'The pull and the bend add on one side and fight on the other. Check both before you sign anything.',
        },
      },
      { say: 'Most real failures I inspected were not one big load. They were a smaller load in the wrong place, or two loads added that nobody had added.' },
      {
        say: 'You now have the whole kit. Here is the order a designer works in, and you can use it on the next thing you build.',
        board: {
          title: 'Sizing a part: a checklist',
          lines: [
            '1. Find the loads and the reactions (Statics)',
            '2. Find the worst V, M and T along the part',
            '3. Check stress against yield with a safety factor',
            '4. Check deflection against the limit',
            '5. For slender compression, check buckling',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a slender column buckle at a load far below the one that would crush it?',
          look: ['slender', 'stiffness', 'unstable', 'sideways'],
          model: 'Buckling is a loss of stability, not strength. A long thin column can shift sideways once the load passes Pcr, which depends on stiffness EI and length. Crushing needs stress to reach yield, which a slender column never reaches.',
        },
      },
      { pause: PAUSE },
      { say: 'Stress, then deflection, then buckling, with a margin on each. That is what an engineer signs her name to.' },
    ],
    recap: [
      'Deflection depends on P, L, E and I. A simple beam’s midspan load gives δ = P L³ / (48 E I).',
      'Euler buckling: Pcr = π² E I / (K L)². Longer, or less fixed, means a much lower load.',
      'Slender columns fail by buckling, not crushing, in the direction of the smaller I.',
      'For combined loads, add the stresses from each load surface by surface, with signs.',
    ],
    words: [
      { term: 'deflection', means: 'how far a beam sags under load' },
      { term: 'cantilever', means: 'a beam held at one end only and free at the other' },
      { term: 'buckling', means: 'sudden sideways bowing of a slender member under compression' },
      { term: 'Euler load', means: 'the critical load Pcr = π² E I / (K L)² at which a column buckles' },
      { term: 'effective length', means: 'K L, the column’s length corrected for how its ends are held' },
      { term: 'superposition', means: 'finding each load’s effect alone and adding the results' },
    ],
    homework: {
      deed: 'Buckle a drinking straw or ruler and check Euler’s idea',
      how: 'Take a plastic ruler or a long plastic drinking straw. Press its ends together by hand until it bows, and note roughly how hard you push. Cut it in half and try again. Then write three lines: what changed, how that matches Pcr = π² E I / (K L)², and which way it bowed and why.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bar with a cross-section of 100 mm² carries a pull of 25 kN. What is the stress in it?',
    replies: ['2.5 MPa', '25 MPa', '250 MPa', '2,500 MPa'],
    right: 2,
    why: 'σ = F / A = 25,000 N ÷ 100 mm² = 250 MPa. Convert kN to N first, and the answer comes out in megapascals.',
  },
  {
    ask: 'A steel bar is stretched past its yield point and the load is then removed. What do you find?',
    replies: ['It is longer than it began, for good', 'It returns exactly to its first length', 'It is shorter than it began', 'It is back to length but weaker'],
    right: 0,
    why: 'Past yield the atoms have slipped to new neighbors. Only the elastic part of the stretch comes back, and the rest stays as permanent set.',
  },
  {
    ask: 'A 1 m steel bar (E = 200 GPa) carries a stress of 200 MPa, below yield. How much does it stretch?',
    replies: ['0.1 mm', '0.5 mm', '10 mm', '1 mm'],
    right: 3,
    why: 'ε = σ / E = 200 / 200,000 = 0.001. Over 1,000 mm that is 1 mm. Steel is very stiff: even a high stress gives a small stretch.',
  },
  {
    ask: 'The same torque is applied to a solid shaft, then to a solid shaft of the same steel and twice the diameter. The maximum shear stress falls to:',
    replies: ['One half', 'One eighth', 'One quarter', 'It does not change'],
    right: 1,
    why: 'τ = T r / J, and J grows with d⁴. Twice the diameter doubles r and multiplies J by 16, so τ falls to 2/16 = 1/8.',
  },
  {
    ask: 'A simply supported beam 8 m long carries a single 10 kN load at its middle. What is the largest bending moment?',
    replies: ['20 kN·m', '40 kN·m', '80 kN·m', '10 kN·m'],
    right: 0,
    why: 'Mmax = P L / 4 = 10 × 8 / 4 = 20 kN·m. Check: each reaction is 5 kN, and 5 kN × 4 m is also 20 kN·m.',
  },
  {
    ask: 'A rectangular beam sags under a load. Where in the depth of a cross-section is the bending stress largest?',
    replies: ['At the neutral axis', 'It is equal across the whole depth', 'At the outermost top and bottom surfaces', 'Where the shear force is largest'],
    right: 2,
    why: 'Bending stress grows with distance from the neutral axis: σ = M y / I. It is zero on the axis and largest on the top and bottom faces.',
  },
  {
    ask: 'A simply supported beam carries a central load. Another is the same, but twice as long. By what factor is its deflection larger?',
    replies: ['Twice', 'Eight times', 'Four times', 'Sixteen times'],
    right: 1,
    why: 'Deflection is δ = P L³ / (48 E I). Doubling L multiplies it by 2³ = 8. Long spans get very flexible very fast.',
  },
  {
    ask: 'Four identical slender columns differ only in how their ends are held. Which one buckles at the lowest load?',
    replies: ['Fixed at both ends', 'Fixed at one end, pinned at the other', 'Pinned at both ends', 'Fixed at one end, free at the other'],
    right: 3,
    why: 'The fixed-free column (a flagpole) has K = 2, so its effective length is double, and Pcr is a quarter of the pinned-pinned load.',
  },
  {
    ask: 'A bar carries an axial tensile stress of 10 MPa and, at the same time, a bending stress of ±8 MPa at its surfaces. What are the two surface stresses?',
    replies: ['18 MPa and 2 MPa', '8 MPa and −8 MPa', '10 MPa and 10 MPa', '2 MPa and −18 MPa'],
    right: 0,
    why: 'Add the stresses from each load with signs: 10 + 8 = 18 MPa on the side the bend stretches, and 10 − 8 = 2 MPa on the other side.',
  },
  {
    ask: 'A rod yields at 300 MPa and works at 100 MPa. What is its factor of safety against yielding?',
    replies: ['0.33', '3', '30', '200'],
    right: 1,
    why: 'FS = failure stress ÷ working stress = 300 ÷ 100 = 3. A factor under 1 would mean the rod is already past its limit.',
  },
];
