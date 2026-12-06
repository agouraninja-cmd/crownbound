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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'engr204-5',
    title: 'Practice: stepped bars and heat',
    minutes: 13,
    goals: [
      'Add up the stretch of a bar made of several segments',
      'Find how far a heated bar grows, and the stress when it cannot',
      'Catch the unit and area mistakes that wreck axial answers',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. You know the formulas. Now we use them on parts that look like real parts, until the method is automatic.',
        board: {
          title: 'ENGR 204 · Lesson 5: Axial practice',
          lines: [
            'Stepped bars: stretch each segment, then add',
            'Heat makes a bar grow, with no load at all',
            'Held in place, that growth turns into stress',
            'Then the mistakes that catch everyone once',
          ],
        },
      },
      { say: 'Real bars are rarely one size. A shaft has a thick middle and thin ends. A tie rod has a threaded stretch where the area is smaller.' },
      { say: 'Each segment has its own area and length, so each stretches by its own amount. The load through them is the same if nothing is pulled off between.' },
      {
        say: 'The method is short. Work out δ = P L / (A E) for every segment and add the answers. Here is one done in full.',
        board: {
          title: 'A stepped bar, worked',
          lines: [
            'Pull 40 kN. Steel, E = 200,000 MPa',
            'Segment 1: L = 1,000 mm, A = 300 mm²',
            'δ₁ = 40,000 × 1,000 / (300 × 200,000) = 0.67 mm',
            'Segment 2: L = 1,500 mm, A = 150 mm²: δ₂ = 2.00 mm',
            'Total stretch = 0.67 + 2.00 = 2.67 mm',
          ],
        },
      },
      { say: 'Notice the thin segment is half as long again but stretches three times as much. The small area does the damage, both for stretch and for stress.' },
      {
        check: {
          ask: 'In that bar, which segment has the higher stress under the 40 kN pull?',
          replies: ['Segment 1, the thick one', 'Segment 2, the thin one', 'Both the same, the force is the same'],
          right: 1,
          why: 'σ = P / A, and the force is the same in both. The 150 mm² segment carries 267 MPa, the 300 mm² segment 133 MPa. The thin one is where the bar yields first.',
        },
      },
      {
        solve: {
          title: 'Your stepped bar',
          prompt: 'A steel bar (E = 200,000 MPa) carries a 30 kN pull. Segment A: 800 mm long, 400 mm². Segment B: 1,200 mm long, 200 mm². What is the total stretch?',
          answer: 1.2,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'Do each segment alone. δA = 30,000 × 800 / (400 × 200,000).',
            'δA = 0.30 mm and δB = 30,000 × 1,200 / (200 × 200,000) = 0.90 mm. Add them.',
          ],
          solution: 'δA = 30,000 × 800 / (400 × 200,000) = 0.30 mm. δB = 30,000 × 1,200 / (200 × 200,000) = 0.90 mm. Total = 1.20 mm. Stress in B is 150 MPa, so the bar is elastic.',
          after: 'Good. When you check your own work, say the stress aloud: 150 MPa is under yield for mild steel, so the whole bar is in the elastic range.',
        },
      },
      { say: 'Now heat. A bar warmed with nothing pulling on it still grows. That is why bridges have expansion joints and rails have gaps.' },
      {
        say: 'Thermal growth follows the same pattern as strain: the change in length is a coefficient times the temperature change times the length.',
        board: {
          title: 'Thermal expansion',
          lines: [
            'δT = α L ΔT      ε = α ΔT',
            'Steel: α ≈ 12 × 10⁻⁶ per °C',
            'Aluminum: α ≈ 23 × 10⁻⁶ per °C',
            'Example: 30 m steel girder, 40 °C swing',
            'δT = 12e-6 × 30,000 mm × 40 = 14.4 mm',
          ],
        },
      },
      { say: 'Fourteen millimeters on a thirty meter girder is easy to build around. Block the growth and it becomes a force instead.' },
      { say: 'Engineers handle it one of two ways: give the part room to move, or make it strong enough to take the squeeze. Both are choices, never accidents.' },
      {
        say: 'If both ends are held rigidly, the bar cannot grow, so it is squeezed back to its length. That squeeze is stress, and no outside load is needed.',
        board: {
          title: 'Held bar: thermal stress',
          lines: [
            'Free to grow: δT = α L ΔT, no stress',
            'Fully held: σ = E α ΔT (compression when heated)',
            'Steel, heated 50 °C: 200,000 × 12e-6 × 50 = 120 MPa',
            'Length drops out: a long bar and a short bar match',
          ],
        },
      },
      {
        check: {
          ask: 'A steel bar is held rigidly between two walls and heated. Which makes its thermal stress larger?',
          replies: ['A longer bar', 'A larger temperature rise', 'A thicker bar'],
          right: 1,
          why: 'σ = E α ΔT has no L and no A in it. Only the material and the temperature change matter. A thicker bar carries a bigger force but the same stress.',
        },
      },
      {
        lab: {
          title: 'A heated rod between walls',
          at: 0,
          intro: 'Come to the demonstration table. A steel rod is clamped between two rigid blocks, with a strain gauge on it and a heater below.',
          steps: [
            {
              do: 'Warm a free rod and measure it',
              see: 'The dial shows the free rod growing by about a third of a millimeter as it warms. No stress shows on the gauge: it is free to expand.',
            },
            {
              do: 'Clamp both ends and heat 40 °C',
              ask: 'The rod cannot grow. What does the strain gauge show?',
              replies: ['Compressive stress', 'Tensile stress', 'Nothing, since the length did not change'],
              right: 0,
              why: 'The rod wants to grow but the blocks push it back, so the material is squeezed. Stress shows even though the length stays the same.',
            },
            {
              do: 'Read the stress at 40 °C',
              ask: 'Steel, E = 200,000 MPa, α = 12e-6 per °C. What stress does E α ΔT give for 40 °C?',
              replies: ['96 MPa', '9.6 MPa', '960 MPa'],
              right: 0,
              why: '200,000 × 12e-6 × 40 = 96 MPa. The gauge reads about that, a third of steel’s yield strength, from heat alone.',
            },
            {
              do: 'Swap in an aluminum rod, same heat',
              see: 'The aluminum rod grows more when free and, held, builds a lower stress, because its E is much smaller. Both effects are in the formula.',
            },
          ],
          record: 'In your own words: why does a bridge need expansion joints?',
          after: 'Heat is a load with no hand on it. Always ask whether a part can move when the weather changes.',
        },
      },
      {
        solve: {
          title: 'A rail held in place',
          prompt: 'A steel rail (E = 200,000 MPa, α = 12e-6 per °C) is fixed so it cannot grow. The temperature rises 40 °C. What compressive stress builds up?',
          answer: 96,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'σ = E α ΔT. The length does not appear.',
            '200,000 × 12e-6 = 2.4 MPa per degree. Times 40.',
          ],
          solution: 'σ = E α ΔT = 200,000 × 12e-6 × 40 = 96 MPa, compressive. Long rails under that much squeeze can buckle sideways, which is why continuous welded rail is laid at a set temperature and anchored.',
          after: 'That 96 MPa is real, and it is why rail temperature is a safety matter on hot days.',
        },
      },
      {
        say: 'Now the mistakes. Most wrong answers in this unit come from one of four slips, and you can learn to catch them before anyone else does.',
        board: {
          title: 'Four slips to check for',
          lines: [
            '1. Mixed units: kN with mm, or m with mm²',
            '2. One area used for a part with two sizes',
            '3. Diameter used where area was needed',
            '4. A stress above yield, but you trusted it anyway',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the four slips in your own words, and add one check you will do before you trust an axial answer.',
          example: 'My check: say the stress in MPa and compare it with the yield for the metal.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep this habit: estimate first, calculate second, then ask if the answer is the right size. Steel stretches about 1 mm per meter at 200 MPa.' },
    ],
    recap: [
      'For a stepped bar, find δ = P L / (A E) for each segment and add them. The thinnest segment is usually the weak one.',
      'A free bar grows δT = α L ΔT. A held bar builds σ = E α ΔT, whatever its length.',
      'Steel α ≈ 12e-6 per °C, aluminum ≈ 23e-6 per °C.',
      'Before you trust an answer, check units, areas, and compare the stress with yield.',
    ],
    words: [
      { term: 'stepped bar', means: 'a bar made of segments with different areas or lengths in line' },
      { term: 'thermal expansion', means: 'the growth of a material when its temperature rises' },
      { term: 'coefficient of thermal expansion', means: 'α, the strain per degree of temperature change' },
      { term: 'thermal stress', means: 'stress that builds when heat-driven growth is held back' },
      { term: 'expansion joint', means: 'a gap or sliding detail that lets a structure grow and shrink freely' },
    ],
    homework: {
      deed: 'Work out how much a real bridge or railing grows between winter and summer',
      how: '1. Pick a steel structure you know (a bridge, a long fence, a railing) and estimate its length from a map or by pacing it. 2. Take a cold-day and a hot-day temperature for where you live. 3. Compute δT = 12e-6 × L × ΔT in millimeters. 4. Search for a photo of an expansion joint and say how much movement the joint must allow. 5. Save a one-page note with your numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'engr204-6',
    title: 'Practice: from motor power to shaft size',
    minutes: 13,
    goals: [
      'Turn a power and a speed into a torque',
      'Find the smallest solid shaft diameter for an allowed shear stress',
      'Work in consistent units and avoid the common torsion slips',
    ],
    steps: [
      {
        say: 'A customer never says torque. They say, "I have an eleven kilowatt motor, and it turns at fifteen hundred." You turn that into a shaft you can trust.',
        board: {
          title: 'ENGR 204 · Lesson 6: Sizing shafts',
          lines: [
            'Power and speed give torque: T = P / ω',
            'Allowed shear stress gives the diameter',
            'Check the twist if the shaft must stay accurate',
            'Units are where this goes wrong',
          ],
        },
      },
      { say: 'In lesson two you met P = T ω. Turn it around and you have T. The one thing to be careful about is that ω must be in radians per second.' },
      { say: 'A motor’s nameplate gives you both numbers: the power in watts or horsepower, and the speed in rpm. One horsepower is about 746 watts.' },
      {
        say: 'Motors are rated in revolutions per minute. One revolution is 2π radians and a minute is 60 seconds.',
        board: {
          title: 'From rpm to torque',
          lines: [
            'ω = 2π N / 60     (N in rpm, ω in rad/s)',
            'T = P / ω         (P in watts, T in N·m)',
            '1,500 rpm: ω = 157.1 rad/s',
            '11 kW: T = 11,000 / 157.1 = 70.0 N·m',
          ],
        },
      },
      { say: 'Next, the diameter. We rearrange τmax = T r / J for a solid round shaft. Cubing appears because J goes as d⁴ and r as d, leaving d³.' },
      {
        say: 'Here is the whole design step. Choose an allowable shear stress, put in the torque in N·mm, and take a cube root.',
        board: {
          title: 'Smallest solid shaft',
          lines: [
            'd³ = 16 T / (π τallow)',
            'T = 70,000 N·mm, τallow = 40 MPa',
            'd³ = 16 × 70,000 / (π × 40) = 8,913',
            'd = 20.7 mm, so choose the next stock size up: 22 mm',
          ],
        },
      },
      { say: 'We round up, never down. Stock bar comes in sizes like 20, 22 and 25 millimeters, and the shaft must be at least what the calculation says.' },
      { say: 'Once you pick a stock size, recompute the stress it really has. It comes out a little under your allowed value, and that gap is margin.' },
      {
        check: {
          ask: 'The calculation for a shaft gives d = 18.4 mm. Stock bars are 16, 18, 20 and 25 mm. Which do you choose?',
          replies: ['18 mm, the nearest size', '16 mm, to save weight', '20 mm, the next size up', '25 mm, always the biggest'],
          right: 2,
          why: 'The calculated diameter is a minimum. 18 mm is below it, so the stress would be above your allowed value. The next stock size at or above 18.4 mm is 20 mm.',
        },
      },
      {
        solve: {
          title: 'Torque from a motor',
          prompt: 'A 7.5 kW motor turns a shaft at 1,000 rpm. What torque does the shaft carry? Give it in N·m.',
          answer: 71.6,
          tolerance: 0.5,
          unit: 'N·m',
          hints: [
            'ω = 2π × 1,000 / 60 = 104.7 rad/s.',
            'T = 7,500 W / 104.7 rad/s. That is about 71.6 N·m.',
          ],
          solution: 'ω = 2π × 1,000 / 60 = 104.72 rad/s. T = P / ω = 7,500 / 104.72 = 71.6 N·m. Convert to N·mm (71,600) before using the shaft formula.',
          after: 'Note that torque jumped when the speed dropped: the same power at half the speed is double the torque.',
        },
      },
      {
        solve: {
          title: 'Size that shaft',
          prompt: 'The shaft carries T = 71,600 N·mm. The allowed shear stress is 50 MPa. What is the smallest solid diameter, in mm? Use d³ = 16 T / (π τallow).',
          answer: 19.4,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'd³ = 16 × 71,600 / (π × 50) = 1,145,600 / 157.08.',
            'd³ = 7,293. The cube root of 7,293 is about 19.4.',
          ],
          solution: 'd³ = 16 T / (π τallow) = 16 × 71,600 / (π × 50) = 7,293 mm³. d = 19.4 mm. The next stock size is 20 mm.',
          after: 'With the 20 mm bar the stress is about 45 MPa, comfortably under your 50.',
        },
      },
      {
        say: 'Strength is only half the question. A strong shaft can still twist so far that gears mesh badly or a pump loses its timing.',
        board: {
          title: 'Check the twist',
          lines: [
            'φ = T L / (G J), in radians. × 57.3 for degrees',
            'T = 200 N·m, L = 800 mm, d = 30 mm, G = 80,000 MPa',
            'J = π × 30⁴ / 32 = 79,520 mm⁴',
            'φ = 200,000 × 800 / (80,000 × 79,520) = 0.0252 rad',
            'That is 1.44°. Each machine sets its own allowed twist',
          ],
        },
      },
      {
        check: {
          ask: 'A shaft is long and thin. Which check is more likely to decide its diameter, strength or twist?',
          replies: ['Strength', 'Twist', 'They are never different'],
          right: 1,
          why: 'Twist angle grows with length: φ = T L / (G J). A long shaft can pass the stress check and still wind up too far. Always check both.',
        },
      },
      {
        lab: {
          title: 'Twisting a stick of chalk',
          at: 0,
          intro: 'Come to the demonstration table. We twist a stick of chalk in a hand fixture, and then a rod of clay. Watch how each lets go.',
          steps: [
            {
              do: 'Twist the chalk slowly',
              see: 'The chalk turns, the torque dial rises, and then the stick snaps. The break is not flat across: it runs in a spiral at about 45° to the axis.',
            },
            {
              do: 'Look at the broken faces',
              ask: 'Chalk is brittle: it is weak in tension. The spiral crack follows the plane of greatest...',
              replies: ['Tension', 'Compression', 'Heat'],
              right: 0,
              why: 'Pure twist makes shear on the shaft’s surface, which is the same as tension and compression on planes at 45°. Brittle chalk fails along the tension plane.',
            },
            {
              do: 'Twist the clay rod',
              see: 'The clay twists far around before it finally tears. It is ductile in shear, so it shows a big twist first and no sharp snap.',
            },
            {
              do: 'Compare the twist before failing',
              ask: 'Which is the better warning before a shaft fails, brittle or ductile behavior?',
              replies: ['Brittle, it snaps clean', 'Ductile, it twists visibly first', 'Neither gives any warning'],
              right: 1,
              why: 'A ductile shaft shows a large twist, noise or heat before it lets go. That is why most machine shafts are steel, not cast iron or ceramic.',
            },
          ],
          record: 'In your own words: how does a torsion failure differ in chalk and in clay?',
          after: 'The chalk’s 45° crack is how a materials engineer reads a broken shaft years later.',
        },
      },
      {
        say: 'Here are the mistakes I see most. Each one turns a good shaft into a bad answer, and each one can be caught by reading your own working.',
        board: {
          title: 'Torsion slips',
          lines: [
            'rpm used as if it were rad/s',
            'T in N·m used with d in mm (needs N·mm)',
            'd³ and d⁴ mixed up: J uses d⁴, d from the cube root',
            'Rounded the diameter down',
            'Forgot keyways and shoulders raise stress',
          ],
        },
      },
      { say: 'The last one matters on the job. A keyway or a sharp step in a shaft raises the local stress above the formula. Designers allow for it.' },
      {
        explain: {
          ask: 'In your own words: how do you go from a motor’s power and speed to the smallest shaft diameter?',
          look: ['torque', 'rad', 'cube', 'stress'],
          model: 'Convert rpm to rad/s with ω = 2πN/60, get torque T = P/ω, then use d³ = 16T/(πτallow) with T in N·mm, take the cube root, and round up to a stock size.',
        },
      },
      { pause: PAUSE },
      { say: 'Do these three steps on every shaft: torque from power, diameter from stress, twist from length. Then round up and check again.' },
    ],
    recap: [
      'ω = 2πN/60 converts rpm to rad/s, and T = P/ω gives torque. Half the speed means double the torque.',
      'Smallest solid shaft: d³ = 16 T / (π τallow), with T in N·mm. Round up to a stock size.',
      'Check twist too, φ = T L / (G J). A long shaft may be limited by twist, not stress.',
      'Watch rpm, N·m versus N·mm, and d³ versus d⁴. Keyways raise stress.',
    ],
    words: [
      { term: 'torque', means: 'a twisting effect, force times distance, in N·m' },
      { term: 'angular speed', means: 'ω, how fast a shaft turns, in radians per second' },
      { term: 'allowable stress', means: 'the stress a designer permits, after a safety factor' },
      { term: 'keyway', means: 'a slot cut along a shaft to hold a gear or pulley, which raises stress' },
      { term: 'angle of twist', means: 'how far one end of a shaft turns relative to the other' },
    ],
    homework: {
      deed: 'Read a motor nameplate and find the torque it makes',
      how: '1. Find a device with a motor you can look at without opening it: a fan, a washing machine, a power drill (unplugged). 2. Find the power rating (W or hp) and the speed (rpm) on its label. 3. Convert to watts (1 hp = 746 W) and compute T = P / (2πN / 60). 4. Write the torque and the smallest solid steel shaft diameter for 40 MPa. 5. Save a photo of the label with your numbers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'engr204-7',
    title: 'Practice: spread loads and beam diagrams',
    minutes: 13,
    goals: [
      'Find reactions and the largest moment for a uniform load',
      'Read the maximum moment from a cantilever and a simple beam',
      'Check a diagram with the shear and moment link',
    ],
    steps: [
      {
        say: 'Point loads are tidy. Real beams carry spread loads: a floor, a shelf of books, snow on a roof. Today you draw diagrams for those.',
        board: {
          title: 'ENGR 204 · Lesson 7: Beam practice',
          lines: [
            'Uniform load w, in kN per meter',
            'Reactions from equilibrium, then V and M',
            'A cantilever carries its worst moment at the wall',
            'Checks: V ends at zero, M ends at zero',
          ],
        },
      },
      { say: 'A uniform load w spread over a length is the same as one force w times that length, acting at the middle. Statics gives you the reactions that way.' },
      { say: 'Only use that one force for the reactions. When you cut the beam to find V and M, the load left of the cut is the spread load itself, w times x.' },
      {
        say: 'Here is a simply supported beam with a uniform load. Walk through it once, and then you will do the next one.',
        board: {
          title: 'Uniform load, worked',
          lines: [
            'Beam 5 m, w = 4 kN/m: total load 20 kN at the middle',
            'By symmetry RA = RB = 10 kN',
            'V = 10 − 4x. V = 0 at x = 2.5 m',
            'M = 10x − 2x². At x = 2.5: 25 − 12.5 = 12.5 kN·m',
            'Check: w L² / 8 = 4 × 25 / 8 = 12.5',
          ],
        },
      },
      { say: 'See the shape. Shear is a straight line sloping down, and moment is a curve, a parabola, peaking exactly where shear passes through zero.' },
      {
        check: {
          ask: 'For a simply supported beam with a uniform load, where is the bending moment largest?',
          replies: ['At the supports', 'At midspan', 'A quarter of the way in'],
          right: 1,
          why: 'By symmetry shear is zero at midspan, and moment peaks where shear is zero. At the supports the moment is zero, because nothing turns the beam there.',
        },
      },
      {
        solve: {
          title: 'A shelf of books',
          prompt: 'A simply supported shelf 4 m long carries a uniform load of 6 kN/m (including its own weight). What is the largest bending moment? Use M = w L² / 8.',
          answer: 12,
          tolerance: 0.1,
          unit: 'kN·m',
          hints: [
            'M = w L² / 8 with w = 6 and L = 4.',
            '6 × 16 / 8 = 12.',
          ],
          solution: 'Mmax = w L² / 8 = 6 × 4² / 8 = 12 kN·m, at midspan. Each reaction is 6 × 4 / 2 = 12 kN. As a check, V is ±12 at the supports and zero in the middle.',
          after: 'Doubling the span would have quadrupled that moment. Length is expensive in beams.',
        },
      },
      {
        say: 'Now a cantilever: fixed at one end, free at the other, like a balcony or a diving board. The wall must hold both the force and the turning effect.',
        board: {
          title: 'A cantilever',
          lines: [
            'Fixed at the wall, free at the tip',
            'Tip load P at distance L: V = P everywhere',
            'M at the wall = P L (hogging, taken as −)',
            'M falls straight to zero at the tip',
            'Uniform load w: M at the wall = w L² / 2',
          ],
        },
      },
      { say: 'The wall takes the worst moment. If a balcony fails, it fails at the wall. That is where the top steel or the top fibers are in tension.' },
      { say: 'That is also why a concrete balcony slab has its reinforcing bars near the top surface, not the bottom: the top is where it is pulled.' },
      {
        solve: {
          title: 'A bracket arm',
          prompt: 'A cantilever arm 2 m long carries a 3 kN load at its free end. What is the largest bending moment, in kN·m?',
          answer: 6,
          tolerance: 0.1,
          unit: 'kN·m',
          hints: [
            'M at the wall = P × L.',
            '3 kN × 2 m = 6 kN·m.',
          ],
          solution: 'Mmax = P L = 3 × 2 = 6 kN·m, at the wall. The moment drops in a straight line to zero at the tip, and V = 3 kN along the whole length.',
          after: 'Now put it in a section: that 6 kN·m is what the arm’s root must resist.',
        },
      },
      {
        lab: {
          title: 'Moving a load along a beam',
          at: 0,
          intro: 'Come to the demonstration table. A model beam lies on two scales, one under each support. We will move a weight and read both.',
          steps: [
            {
              do: 'Put the weight at midspan',
              ask: 'The weight is 10 kN-equivalent. What do the two scales read?',
              replies: ['5 and 5', '10 and 0', '7.5 and 2.5'],
              right: 0,
              why: 'In the middle both supports share the load equally. Moments about either support balance: R × L = 10 × L/2, so R = 5.',
            },
            {
              do: 'Slide it to a quarter of the span',
              see: 'The nearer scale climbs to 7.5 and the far one drops to 2.5. The nearer support is doing more of the work.',
            },
            {
              do: 'Push it right over the near support',
              ask: 'The weight sits on the support itself. What does the far scale read?',
              replies: ['About 5', 'About 10', 'About 0'],
              right: 2,
              why: 'The far support carries R = P × (distance from near support) / L, and that distance is nearly zero. The near support takes almost all of it, and the beam bends hardly at all.',
            },
            {
              do: 'Compare the largest moment in each position',
              see: 'The midspan load gives the largest bending moment, P L / 4. As the load slides to a support, the moment shrinks. Designers put the worst position into the design.',
            },
          ],
          record: 'In your own words: where should a heavy load sit on a beam to cause the largest bending moment?',
          after: 'A moving load can be anywhere, so you design for the worst place.',
        },
      },
      {
        say: 'Let us go from moment to stress. Moment is not the end. The beam must still carry it, and the stress depends on the section.',
        board: {
          title: 'Moment to stress',
          lines: [
            'σ = M / S, where S = I / c is the section modulus',
            'Rectangle: S = b h² / 6',
            '50 × 100 mm: S = 50 × 100² / 6 = 83,333 mm³',
            'M = 1 kN·m = 1,000,000 N·mm: σ = 12 MPa',
          ],
        },
      },
      {
        check: {
          ask: 'A rectangular beam is laid flat, then stood on its narrow edge. Same moment, same section. How does the bending stress change?',
          replies: ['It falls, since depth is squared in S', 'It rises, because the beam is narrower', 'It does not change'],
          right: 0,
          why: 'S = b h² / 6 grows with the square of the depth. On edge, a plank is much stiffer and stronger in bending than flat, which is why joists stand tall.',
        },
      },
      {
        say: 'And the habit that keeps you out of trouble: check the diagram yourself. Three quick tests find most mistakes before anyone else sees them.',
        board: {
          title: 'Check your diagrams',
          lines: [
            'V returns to zero at the free end or the last support',
            'M is zero at a pin, a roller and a free end',
            'M peaks where V crosses zero',
            'Total area under V from end to peak equals Mmax',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the three checks in your own words, and say which of them would have caught a missing reaction.',
          example: 'V must return to zero at the far end. A missing reaction leaves it off the line.',
        },
      },
      { pause: PAUSE },
      { say: 'Draw it, check it, then calculate the stress. A neat diagram is how an engineer explains the beam to the next person who reads the page.' },
      { say: 'When you hand a diagram to a colleague, label the units and mark the peak values. A diagram without numbers is only a picture.' },
    ],
    recap: [
      'A uniform load is w × L acting at the middle. Simply supported: Mmax = w L² / 8 at midspan.',
      'A cantilever has its worst moment at the wall: P L for a tip load, w L² / 2 for a uniform load.',
      'σ = M / S, and for a rectangle S = b h² / 6. Depth counts twice.',
      'Check that V and M return to zero where they should, and that M peaks where V crosses zero.',
    ],
    words: [
      { term: 'uniform load', means: 'a load spread evenly along a beam, in kN per meter' },
      { term: 'cantilever', means: 'a beam fixed at one end and free at the other' },
      { term: 'hogging', means: 'bending that makes a beam bow upward, with tension on top' },
      { term: 'section modulus', means: 'S = I / c: the section’s bending strength, in mm³' },
      { term: 'reaction', means: 'the force a support pushes back with to hold a beam still' },
    ],
    homework: {
      deed: 'Draw the shear and moment diagram for a real shelf or plank',
      how: '1. Choose a shelf or plank at home and measure the span between its supports in meters. 2. Estimate the load on it in kg, convert to newtons (× 9.81), and turn it into a uniform load w in kN per meter. 3. Compute the reactions and Mmax = w L² / 8. 4. Draw the V and M diagrams on paper, with numbers on both. 5. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'engr204-8',
    title: 'Practice: which limit decides the size?',
    minutes: 14,
    goals: [
      'Check a beam for stress and for deflection and say which governs',
      'Compute a column’s buckling load from its end conditions',
      'Choose the change that fixes the limit that fails',
    ],
    steps: [
      {
        say: 'One part has several limits: stress, deflection, buckling. It must pass all of them. Today you check them one after another and see which one decides.',
        board: {
          title: 'ENGR 204 · Lesson 8: What governs?',
          lines: [
            'Stress: will it yield?',
            'Deflection: will it sag too far?',
            'Buckling: will a slender part bow out?',
            'The first one to fail is the one that governs',
          ],
        },
      },
      { say: 'In the last lesson we sized for strength. A real part has to be checked a second way as well, and often that second check is the one that decides.' },
      { say: 'A floor that does not break can still bounce so much that the plaster cracks and people feel uneasy. That is why serviceability is its own check.' },
      { say: 'Deflection limits are set by codes and by the job. Floors, roofs and machine parts each have their own, and the code or the customer tells you which.' },
      {
        say: 'A common limit for floor beams is a span over 360 for the live load. A 3 m span may sag about 8 mm. Here is a wooden beam checked both ways.',
        board: {
          title: 'A wooden beam, both checks',
          lines: [
            '50 × 150 mm, span 3 m, load 2 kN at midspan, E = 10 GPa',
            'I = 50 × 150³ / 12 = 14,062,500 mm⁴',
            'σ = M / S = 1.5e6 / 187,500 = 8.0 MPa',
            'δ = P L³ / (48 E I) = 8.0 mm',
            'Limit L/360 = 8.33 mm: passes, barely',
          ],
        },
      },
      { say: 'The numbers are real for ordinary softwood. E is about 10 GPa, a twentieth of steel, which is why wood beams sag long before they break.' },
      { say: 'The 10 MPa is an allowable stress I am giving you for practice. For a real job you take it from the code tables for the grade of lumber you buy.' },
      {
        check: {
          ask: 'The beam has an allowable stress of 10 MPa and a sag limit of 8.33 mm. At 2 kN it shows 8.0 MPa and 8.0 mm. Which limit is closer to failing?',
          replies: ['The stress limit', 'The deflection limit', 'Neither, both are far off'],
          right: 1,
          why: '8.0 of 10 MPa is 80 percent of the stress limit. 8.0 of 8.33 mm is 96 percent of the sag limit. Deflection is nearly used up first.',
        },
      },
      {
        solve: {
          title: 'More load on the same beam',
          prompt: 'The same 50 × 150 mm beam (span 3 m, E = 10,000 MPa) now carries 2.5 kN at midspan. Deflection scales with load. What is the midspan deflection?',
          answer: 10,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Deflection is directly proportional to the load. The earlier answer was 8.0 mm at 2 kN.',
            '8.0 × (2.5 / 2) = 10.0 mm.',
          ],
          solution: 'δ = P L³ / (48 E I) = 2,500 × 3,000³ / (48 × 10,000 × 14,062,500) = 10.0 mm. That is over the 8.33 mm limit, so the beam fails the sag check, while the stress (10 MPa) has only just reached its allowable value.',
          after: 'So sag is the limit that fails first. Notice what that tells you about the fix.',
        },
      },
      {
        say: 'What fixes a sag? Deflection goes as 1 over E I, and I goes with depth cubed, so more depth is the cheap fix. A stronger wood has the same E.',
        board: {
          title: 'Fixing the limit that fails',
          lines: [
            'Sag too big: deepen the section (I ∝ h³)',
            'Stress too big: deepen it (S ∝ h²) or shorten the span',
            'Too flexible but strong: a higher-strength grade does not help',
            'Depth 150 to 175 mm: I × 1.59, sag falls 37 %',
          ],
        },
      },
      {
        check: {
          ask: 'A beam sags too much but is strong enough. Which change helps most?',
          replies: ['A stronger grade of the same wood', 'A deeper beam of the same wood', 'A narrower beam of the same depth'],
          right: 1,
          why: 'Sag depends on E and I, not on strength. Depth enters I as a cube, so a little more depth cuts the sag a lot. A stronger grade has about the same E.',
        },
      },
      {
        say: 'Now buckling, a limit that has nothing to do with the material’s strength. A column fails by bowing sideways at a load far under its crushing load.',
        board: {
          title: 'Euler column, again',
          lines: [
            'Pcr = π² E I / (K L)²',
            'Pinned–pinned K = 1 · fixed–free K = 2',
            'Round steel rod d = 16 mm, L = 1 m, E = 200,000 MPa',
            'I = π d⁴ / 64 = 3,217 mm⁴',
            'Pcr = 9.87 × 200,000 × 3,217 / 1,000² = 6,350 N',
          ],
        },
      },
      {
        solve: {
          title: 'Will the strut buckle?',
          prompt: 'A pinned–pinned steel rod (E = 200,000 MPa), 12 mm in diameter, 800 mm long. Find its buckling load. I = π d⁴ / 64. Give the answer in kN.',
          answer: 3.1,
          tolerance: 0.1,
          unit: 'kN',
          hints: [
            'I = π × 12⁴ / 64 = π × 20,736 / 64 = 1,018 mm⁴.',
            'Pcr = π² × 200,000 × 1,018 / 800² = 3,140 N, so about 3.1 kN.',
          ],
          solution: 'I = π d⁴ / 64 = 1,018 mm⁴. Pcr = π² E I / L² = 9.870 × 200,000 × 1,018 / 640,000 = 3,140 N = 3.1 kN. Crushing would need σy × A = 250 × 113 = 28 kN, nine times more.',
          after: 'Look at that gap. The rod would carry 28 kN in crushing but bows out at 3.1. Buckling decided.',
        },
      },
      {
        lab: {
          title: 'Which truss bar fails first?',
          at: 1,
          intro: 'Come to the loaded truss. Jonah has strain gauges on every bar. We will load it and see which bar is closest to its limit.',
          steps: [
            {
              do: 'Hang the first weight and read the gauges',
              see: 'The bottom chord near the middle shows the highest tension, and the diagonals near the supports are in compression. Several bars work at different levels.',
            },
            {
              do: 'Compare a short and a long compression bar',
              ask: 'Both compression bars have the same section and carry the same force. Which one buckles first?',
              replies: ['The shorter one', 'The longer one', 'They buckle together'],
              right: 1,
              why: 'Pcr falls with the square of the length, so doubling the length cuts Pcr to a quarter. Compression bars are kept short or made stouter than tension bars.',
            },
            {
              do: 'Raise the load until a bar bows',
              see: 'The long compression diagonal bows out sideways with a visible kink, long before any bar shows yield. Jonah unloads, and it springs straight again.',
            },
            {
              do: 'Brace the long bar at its middle',
              ask: 'A brace at midlength holds the bar from bowing sideways there. What happens to Pcr?',
              replies: ['It stays the same', 'It rises, roughly fourfold', 'It halves'],
              right: 1,
              why: 'The brace halves the free length, and Pcr goes with 1 over L squared, so it rises about four times. Bracing is the cheapest cure for buckling.',
            },
          ],
          record: 'In your own words: why are compression members designed differently from tension members?',
          after: 'Jonah says that is how the truss wins: tension bars are thin, compression bars are stout or braced.',
        },
      },
      {
        say: 'Put it in order. When you check a part, run all three. Write down the margin for each and the one that governs.',
        board: {
          title: 'A governing-limit table',
          lines: [
            'Stress: used 8 of 10 MPa → 80 %',
            'Deflection: used 8.0 of 8.33 mm → 96 %',
            'Buckling: not needed for a beam',
            'Governs: deflection. Fix with depth.',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why check stress, deflection and buckling separately instead of just one?',
          look: ['governs', 'fail', 'limit', 'different'],
          model: 'Each limit has its own cause. A part can be strong enough yet sag too far, or be strong in crushing yet bow out and buckle. The first limit reached governs the design, so all must be checked.',
        },
      },
      { pause: PAUSE },
      { say: 'The table of margins is a habit worth keeping. It tells the next reader in ten seconds where the part is tight.' },
      { say: 'And when you find the governing limit, say what you changed and show the new numbers. A fix you do not recheck is only a guess.' },
    ],
    recap: [
      'Check stress, deflection and buckling. The one with the smallest margin governs.',
      'For sag, E and I matter and strength does not. Deepening a section raises I as depth cubed.',
      'Pcr = π² E I / (K L)². Halving the free length, by bracing, makes Pcr about four times bigger.',
      'Compression bars are stout or braced, tension bars can be slim.',
    ],
    words: [
      { term: 'serviceability', means: 'whether a part works comfortably in use, for example without too much sag' },
      { term: 'governing limit', means: 'the check that is closest to failing and so decides the size' },
      { term: 'deflection limit', means: 'the largest sag allowed, often the span divided by 360' },
      { term: 'brace', means: 'a support that holds a slender member from bowing sideways' },
      { term: 'effective length', means: 'K times L: the length that sets a column’s buckling load' },
    ],
    homework: {
      deed: 'Measure a shelf’s sag and compare it with the number you calculate',
      how: '1. Pick a shelf board with books on it and measure its span, width and thickness in mm. 2. Stretch a string tight along its underside and measure the sag at the middle with a ruler. 3. Compute I = b h³ / 12 and the sag for that load with δ = 5 w L⁴ / (384 E I), taking E = 8,000 MPa for plywood or 10,000 for solid pine. 4. Compare the two, and say whether it passes L/360. 5. Keep your page and a photo.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'engr204-9',
    title: 'On the job: checking a hanger and writing the answer',
    minutes: 14,
    goals: [
      'Turn a plain request into loads, a stress check and a factor of safety',
      'Name the weakest link in a hanging load, not only the rod',
      'Write a short answer that leads with the result and states its limits',
    ],
    steps: [
      {
        say: 'Now we leave the practice problems. Today a real request lands in your inbox, and you must answer it the way an engineer is paid to.',
        board: {
          title: 'ENGR 204 · Lesson 9: A hanger request',
          lines: [
            'The request: is this hanger safe?',
            'The facts you must ask for',
            'The check: stress and factor of safety',
            'The weakest link, and who signs',
            'The answer: a short email',
          ],
        },
      },
      { say: 'Dana runs a small workshop. She writes: "We hang a pipe rack from the ceiling on two threaded rods. It holds about 500 kilos. Is that okay?"' },
      { say: 'That is a typical job. No drawing, no numbers beyond the weight, and a person who wants a clear answer, not a lecture on stress.' },
      {
        say: 'Before any calculation, you ask. Every number you use must come from somewhere, and a guess you do not name is a trap.',
        board: {
          title: 'Questions to ask first',
          lines: [
            'How heavy is the load, and could it ever be heavier?',
            'What is the rod: size and grade?',
            'What is it fixed to above, and how?',
            'Does anything move, swing or get bumped?',
            'Does anyone work or walk underneath?',
          ],
        },
      },
      { say: 'The last question sets how careful you are. A rack over an empty corner and a rack over a workbench can have the same load and different margins.' },
      { say: 'Dana answers: two M12 rods, carbon steel, class 4.6, anchored into a concrete ceiling. The rack never moves. People do stand under it.' },
      {
        say: 'Class 4.6 is a real marking: it means a yield strength of about 240 MPa and a tensile strength of 400. Now do the check, in newtons.',
        board: {
          title: 'The hanger check',
          lines: [
            'Load: 500 kg × 9.81 = 4,905 N, shared by two rods',
            'Each rod: 2,452 N',
            'M12 stress area: 84.3 mm² (not the plain shank)',
            'σ = 2,452 / 84.3 = 29.1 MPa',
            'FS against yield = 240 / 29.1 = 8.2',
          ],
        },
      },
      { say: 'Why 84.3 and not the plain circle? The thread cuts away metal. The stress area is a standard table figure that already allows for it.' },
      {
        check: {
          ask: 'Why do we use the tensile stress area of a thread rather than the area of the full rod?',
          replies: ['The thread cuts into the metal, so less steel carries the pull', 'The nut adds extra steel to the rod', 'It makes the answer look more conservative'],
          right: 0,
          why: 'In the threaded part the cross-section is smaller than the plain shank. The stress area (84.3 mm² for M12) is the value the tables give for the pulled section.',
        },
      },
      {
        say: 'A factor of 8 on the rods looks very safe. But a chain fails at its weakest link, and the rod is rarely that link. Look above and below it.',
        board: {
          title: 'Find the weakest link',
          lines: [
            'Rod in tension: the check we just did',
            'Anchor pulling out of the concrete',
            'Nut stripping, or rod bending at a bad angle',
            'The rack’s own brackets and welds',
            'Use the maker’s rated loads, not guesses',
          ],
        },
      },
      { say: 'Anchors and beam clamps come with a maker’s published rating. Read it, compare it with the load per anchor, and quote its source.' },
      {
        check: {
          ask: 'The rods have a factor of safety of 8. What should you say about the anchors into the concrete?',
          replies: ['They must be fine too, since the rods are strong', 'Check the anchor maker’s rated load; it may be the weak link', 'Anchors never fail in tension'],
          right: 1,
          why: 'The system is only as strong as its weakest part. Anchors in concrete have their own published ratings and can govern. A good rod does not make a good anchor.',
        },
      },
      {
        solve: {
          title: 'A single hanger rod',
          prompt: 'A workshop hangs a 250 kg load on ONE M10 class 4.6 rod. Weight = mass × 9.81. The M10 stress area is 58 mm². What is the tensile stress in the rod, in MPa?',
          answer: 42.3,
          tolerance: 0.5,
          unit: 'MPa',
          hints: [
            'Force = 250 × 9.81 = 2,452 N.',
            'σ = 2,452 / 58 = 42.3 MPa.',
          ],
          solution: 'F = 250 × 9.81 = 2,452 N. σ = F / As = 2,452 / 58 = 42.3 MPa. Against 240 MPa yield the factor of safety is 5.7, so the rod itself is fine; the anchor and the fixing still need checking.',
          after: 'A factor of 5.7 looks big, but whether it is enough depends on the code and on who stands below.',
        },
      },
      {
        say: 'Ethics now. When people can be hurt, the stakes change who may decide. A calculation is not a certificate.',
        board: {
          title: 'Who signs, and what you say',
          lines: [
            'Public safety comes first in every engineering code',
            'In the U.S., a licensed engineer signs for structures',
            'Check your state for what needs a stamp',
            'State the assumptions and what you did not check',
            'Never say "guaranteed" or "perfectly safe"',
          ],
        },
      },
      { say: 'You can honestly say: on these assumptions the rods pass with a factor of 8, but the anchors and a licensed engineer’s sign-off are still needed.' },
      {
        say: 'And the answer itself. Dana reads the first two lines and may never read more, so the verdict goes first and the details follow.',
        board: {
          title: 'The shape of the email',
          lines: [
            '1. The answer in one sentence',
            '2. The numbers it rests on',
            '3. The assumptions you made',
            '4. What you did not check, and what to do next',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write Dana a short reply (60 to 140 words). Lead with your answer on the rods. Give the load (4,905 N) and the factor of safety, say what you assumed, and say what must still be checked and by whom.',
          starter: 'It should be fine. Don’t worry about it.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Gives the load: 4,905 N or 4.9 kN', uses: '4[.,]9' },
            { name: 'Names a factor of safety or a margin', uses: 'safety|margin' },
            { name: 'States an assumption', uses: 'assum' },
            { name: 'Names the anchors as still to be checked', uses: 'anchor' },
            { name: 'Does not promise absolute safety', lacks: 'guarante|perfectly safe|100 ?%' },
          ],
          hints: [
            'Open with the answer: on the numbers you have, the two rods pass.',
            'Then the numbers: 4,905 N shared by two rods, about 29 MPa each, a factor of safety near 8.',
            'Close with what you did not check: the anchors in the concrete, and a licensed engineer’s sign-off since people stand below.',
          ],
          solution: 'Dana, on the numbers you gave me, the two M12 rods are fine. The rack weighs about 500 kg, which is 4,905 N, so each rod carries about 2,450 N, or 29 MPa. Class 4.6 steel yields near 240 MPa, so the factor of safety is about 8. I assumed the rack never gets heavier and never swings. I have not checked the anchors in the concrete. Please send me the maker’s rating for them. Since people stand under it, a licensed engineer should sign off before you rely on this.',
          after: 'That is an email an employer would be glad to receive: answer first, then why, then what is left.',
        },
      },
      {
        note: {
          prompt: 'Write the questions you would ask before answering a request like Dana’s, and the one you would never skip.',
          example: 'Never skip: does anyone stand underneath? It sets how careful I must be.',
        },
      },
      { pause: PAUSE },
      { say: 'Answer first, numbers second, limits last. Do that every time and people will trust your work.' },
    ],
    recap: [
      'Start a job by asking for the load, the parts, the fixings and who is exposed. Name every assumption.',
      'Hanger rods: use the thread’s stress area (M12: 84.3 mm²), compute stress, divide the yield by it.',
      'The weakest link may be the anchor or a bracket, not the rod. Use the makers’ published ratings.',
      'Lead an email with the answer, give the numbers and assumptions, say what is unchecked, and leave sign-off to the licensed engineer.',
    ],
    words: [
      { term: 'stress area', means: 'the effective cross-section of a threaded rod or bolt, from standard tables' },
      { term: 'property class', means: 'the marking on a bolt, like 4.6 or 8.8, that tells its strength' },
      { term: 'anchor', means: 'a fastener set into concrete or masonry to hold a load' },
      { term: 'assumption', means: 'a fact you have chosen to use without proof, which you must state' },
      { term: 'sign-off', means: 'a licensed engineer’s formal approval of a design' },
      { term: 'weakest link', means: 'the part of a load path that will fail first' },
    ],
    homework: {
      deed: 'Check a hanging load at home on paper and write the reply',
      how: '1. Pick something hung from a wall or ceiling in your home (a planter, a shelf, a bike hook). Do not test it by loading it. 2. Weigh the load and find the size of the hardware. 3. Compute the force (× 9.81), the stress in the rod or bolt (use a stress area from a bolt table), and the factor of safety. 4. Name the weakest link (the screw in wood or plaster, usually). 5. Write a five-line reply that leads with the answer. If anyone sits or swings on it, ask a pro.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'engr204-10',
    title: 'On the job: swapping steel for aluminum',
    minutes: 13,
    goals: [
      'Compare two materials from their datasheet numbers for stiffness and weight',
      'Say which limit decides a swap: strength or stiffness',
      'Read a rated load as a factor of safety on a real product',
    ],
    steps: [
      {
        say: 'Today a customer asks for something lighter. Choosing a material from a datasheet is half the job. Knowing what the sheet omits is the other half.',
        board: {
          title: 'ENGR 204 · Lesson 10: Choosing a material',
          lines: [
            'The request: make it lighter',
            'The numbers: yield, E and density',
            'Which limit decides: strength or stiffness?',
            'What the datasheet leaves out',
          ],
        },
      },
      { say: 'Marco builds small trailers. His ramp uses a flat steel bar 5 millimeters thick. He asks, "Could we use aluminum? It would be easier to lift."' },
      { say: 'Start with the supplier’s datasheet: yield strength, modulus E and density. Always note which grade and temper the numbers belong to.' },
      {
        say: 'Here are typical values for the two metals. They are real, rounded numbers for ordinary structural grades.',
        board: {
          title: 'Typical datasheet numbers',
          lines: [
            'A36 steel: yield 250 MPa, E 200 GPa, 7,850 kg/m³',
            '6061-T6 aluminum: yield about 275 MPa typical',
            '   (the minimum guaranteed is lower, near 240 MPa)',
            '   E about 69 GPa, density about 2,700 kg/m³',
          ],
        },
      },
      { say: 'See the surprise. The aluminum is about as strong as the steel but only a third as stiff. Strength and stiffness are different properties.' },
      {
        say: 'For a bar loaded in bending, the stress and the sag depend differently on thickness. That decides what the swap needs.',
        board: {
          title: 'Equal strength versus equal stiffness',
          lines: [
            'Stress in bending goes as 1 / t²',
            'Sag goes as 1 / (E t³)',
            'Equal strength: t about the same (yields are close)',
            'Equal stiffness: t × (200 / 69)^⅓ = t × 1.43',
          ],
        },
      },
      {
        check: {
          ask: 'A flat steel bar is replaced by aluminum of the same width and thickness. What happens under the same load?',
          replies: ['It sags about three times more', 'It sags about the same', 'It sags about three times less'],
          right: 0,
          why: 'Same shape means same I, so sag goes as 1 / E. Steel’s E is about three times aluminum’s, so the aluminum bar sags about three times as far.',
        },
      },
      {
        solve: {
          title: 'The ramp, same stiffness',
          prompt: 'The steel ramp bar is 5 mm thick. How thick (mm) must a bar of aluminum of the same width be to sag the same? Use t × (200 / 69)^(1/3), a factor of 1.426.',
          answer: 7.13,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'The factor is 1.426. Multiply the thickness by it.',
            '5 × 1.426 = 7.13 mm.',
          ],
          solution: 'For equal sag, E t³ must match: t_Al = t_steel × (200 / 69)^(1/3) = 5 × 1.426 = 7.13 mm. In practice you would pick the next stock size, 8 mm.',
          after: 'And the stress in that thicker bar is lower than in the steel one. Strength was never the problem; stiffness was.',
        },
      },
      {
        say: 'Now the payoff. The aluminum is thicker, but it is also far lighter per volume. Multiply the thickness ratio by the density ratio.',
        board: {
          title: 'Weight of the swap',
          lines: [
            'Thickness ratio 1.426',
            'Density ratio 2,700 / 7,850 = 0.344',
            'Weight ratio = 1.426 × 0.344 = 0.49',
            'About half the weight for the same sag',
          ],
        },
      },
      {
        solve: {
          title: 'How much lighter',
          prompt: 'The ramp’s aluminum bar is 1.426 times as thick as the steel one, and aluminum is 0.344 times as dense. What fraction of the steel bar’s weight is the aluminum one?',
          answer: 0.49,
          tolerance: 0.01,
          hints: [
            'Weight per area goes as thickness times density.',
            '1.426 × 0.344 = 0.49.',
          ],
          solution: 'Weight per square meter of bar goes as thickness × density: 1.426 × 0.344 = 0.49. The aluminum bar is about half the weight of the steel one with the same sag.',
          after: 'That is a result Marco can use: half the weight, for the same ramp.',
        },
      },
      { say: 'Now what the datasheet leaves out. Marco will weld the ramp, so we look at welding first, because it changes the numbers.' },
      {
        say: 'Welding 6061-T6 heats the metal beside the weld and softens it. The yield there drops a lot, and the datasheet number no longer applies at that spot.',
        board: {
          title: 'What a datasheet does not tell you',
          lines: [
            'Welded 6061-T6 loses much of its strength near the weld',
            'Aluminum touching steel in water: galvanic corrosion',
            'Fatigue: aluminum has no true endurance limit',
            'Cost, availability, and who can weld it',
          ],
        },
      },
      {
        check: {
          ask: 'Marco plans to weld the aluminum ramp. What is the honest thing to say?',
          replies: ['Use the full 275 MPa yield everywhere, it is on the datasheet', 'The metal beside each weld is weaker, so the check must use a reduced value there', 'Aluminum cannot be welded at all'],
          right: 1,
          why: 'The heat of welding anneals 6061-T6 beside the weld. Designers use a lower strength in that zone, from the aluminum code or the supplier. The datasheet is for unwelded metal.',
        },
      },
      {
        say: 'Where did the numbers come from? Real steel arrives with a mill test report: the measured strength of the very batch you bought.',
        board: {
          title: 'Documents of this job',
          lines: [
            'Datasheet: typical or minimum values for a grade',
            'Mill test report: measured values for your batch',
            'Specification: the standard the part must meet',
            'Your note: the comparison table and your advice',
          ],
        },
      },
      { say: 'Words matter. Say "typical" when it is typical and "minimum" when it is the guaranteed floor. Never design to a typical value silently.' },
      {
        explain: {
          ask: 'In your own words: why did the aluminum bar have to be thicker, even though its yield strength is about the same as steel?',
          look: ['stiffness', 'E', 'sag', 'modulus'],
          model: 'The limit that decides was stiffness, not strength. Aluminum’s modulus E is about a third of steel’s, so it must be about 1.4 times as thick to sag the same. Its yield is close to steel’s, so strength was not the problem.',
        },
      },
      { pause: PAUSE },
      { say: 'A good materials answer says: here is what changes, here is what stays, and here is what I could not tell from the sheet.' },
    ],
    recap: [
      '6061-T6 aluminum is about as strong as A36 steel but only about a third as stiff (E near 69 against 200 GPa).',
      'For equal sag, aluminum must be about 1.43 times as thick, and the swap weighs about half as much.',
      'Welding weakens 6061-T6 near the weld, so the datasheet yield does not apply there.',
      'Say whether a number is typical or minimum, and keep the mill test report that shows your own batch.',
    ],
    words: [
      { term: 'datasheet', means: 'a supplier’s page of properties for a grade of material' },
      { term: 'temper', means: 'the heat treatment of an aluminum alloy, like T6, which sets its strength' },
      { term: 'mill test report', means: 'a document with the measured properties of the batch you bought' },
      { term: 'specification', means: 'a written standard a part or material must meet' },
      { term: 'galvanic corrosion', means: 'faster rusting where two different metals touch in water' },
      { term: 'heat-affected zone', means: 'the metal beside a weld, whose properties were changed by the heat' },
    ],
    homework: {
      deed: 'Find the rated load and breaking load of a real strap or chain',
      how: '1. Pick a load-carrying product you own or can read about online: a ratchet strap, a tie-down or a chain with a working load limit printed on its tag. (Climbing gear and locks list only a breaking strength, so skip those.) 2. Find its working load limit (or rated load) and its breaking strength on the tag or datasheet. 3. Divide the breaking strength by the working load. That is the factor of safety the maker built in. 4. Write the two numbers, the factor, and one sentence on why a maker would choose it. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'engr204-11',
    title: 'On the job: a cracked bracket and the log entry',
    minutes: 14,
    goals: [
      'Explain how a crack grows from a stress concentration under repeated loads',
      'Read a broken part’s surface for where and how it failed',
      'Write a plain, honest log entry about a failed part',
    ],
    steps: [
      {
        say: 'The most useful thing in the tray of broken bolts is the quiet kind of failure. Today, a real one: a crack found before the part let go.',
        board: {
          title: 'ENGR 204 · Lesson 11: A cracked bracket',
          lines: [
            'Stress concentrations: where the stress piles up',
            'Fatigue: failure by repetition',
            'Reading a fracture surface',
            'What to do, and what to write down',
          ],
        },
      },
      { say: 'Priya is a maintenance technician. She finds a hairline crack at a hole in a conveyor bracket. Her manager asks, "Can it run until Friday?"' },
      { say: 'Before the answer, understand why a crack can start at a hole. In our formulas the stress is spread evenly. In real parts it is not.' },
      {
        say: 'A hole, a sharp corner or a notch makes the stress pile up beside it. The peak is the nominal stress times a factor Kt.',
        board: {
          title: 'Stress concentration',
          lines: [
            'σmax = Kt × σnominal',
            'Small round hole in a wide plate in tension: Kt ≈ 3',
            'Sharp inside corner: Kt can be higher still',
            'Bigger radius, smaller Kt',
            'Nominal 40 MPa at a hole: peak ≈ 120 MPa',
          ],
        },
      },
      {
        solve: {
          title: 'The peak beside the hole',
          prompt: 'Away from the hole a steel plate carries a nominal stress of 40 MPa in tension. A small round hole has Kt = 3. What is the peak stress at the edge of the hole?',
          answer: 120,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'σmax = Kt × σnominal.',
            '3 × 40 = 120.',
          ],
          solution: 'σmax = Kt σnominal = 3 × 40 = 120 MPa at the edge of the hole. That is still under yield for mild steel, which is why a single pull does no harm. The trouble is repetition.',
          after: 'A peak of 120 MPa once is nothing. A peak of 120 MPa millions of times is the problem.',
        },
      },
      { say: 'This is fatigue. Metal at a stress far below yield can still crack if the stress comes and goes enough times. The crack grows a little each cycle.' },
      { say: 'Cycles pile up faster than you think. A conveyor that loads a bracket twenty times a minute does it all shift, every shift.' },
      { say: 'Fatigue cracks are sly. They show no stretching and no warning, so the first sign may be a hairline crack, or the part simply letting go.' },
      {
        check: {
          ask: 'A bracket works at a stress well under its yield, yet it cracks after years of use. What is the likely cause?',
          replies: ['The steel was too soft to start with', 'Fatigue: a crack grew from a stress concentration over many cycles', 'The yield strength slowly fell with age'],
          right: 1,
          why: 'Repeated stress can start a crack at a hole or corner even far below yield. The crack grows a little each cycle until the rest of the part cannot carry the load.',
        },
      },
      {
        solve: {
          title: 'How many cycles a year',
          prompt: 'A bracket is loaded 20 times a minute, 16 hours a day, 250 days a year. How many load cycles in a year? (Minutes per hour: 60.)',
          answer: 4800000,
          hints: [
            'Cycles per hour = 20 × 60 = 1,200.',
            '1,200 × 16 hours × 250 days = 4,800,000.',
          ],
          solution: '20 × 60 = 1,200 cycles an hour; × 16 = 19,200 a day; × 250 = 4,800,000 a year. A part that is fine for ten thousand cycles may crack within a few years of this duty.',
          after: 'Almost five million a year. This is why fatigue brings down more machines than a single big overload.',
        },
      },
      {
        lab: {
          title: 'Reading two broken bolts',
          at: 0,
          intro: 'Come to the demonstration table. Two broken bolts lie under the lamp. One failed in a single pull, the other cracked a little with every load.',
          steps: [
            {
              do: 'Look at the first bolt’s break',
              see: 'The face is rough and the metal is stretched into a cup and cone, with a thinned neck. It was overloaded once and pulled in two.',
            },
            {
              do: 'Look at the second bolt’s break',
              see: 'One part of the face is smooth, with fine curved lines like the rings on a beach, spreading from one edge. The rest is rough and bright, a small leftover patch.',
            },
            {
              do: 'Find where the crack began',
              ask: 'The smooth beach-mark region spreads out from a point. Where did the crack start?',
              replies: ['At the center of the rough patch', 'At the point where the rings begin, at the edge', 'It started everywhere at once'],
              right: 1,
              why: 'Beach marks are the crack’s pause lines, and they spread outward from where it began. The rough patch is the last bit that was left when the bolt could carry no more.',
            },
            {
              do: 'Judge the size of the last patch',
              ask: 'The rough leftover patch is small and the smooth region large. What does that tell you about the load?',
              replies: ['The load was low, so the crack had to grow far first', 'The load was huge', 'The bolt was never loaded'],
              right: 0,
              why: 'At a low stress the crack must grow a long way before the remaining metal fails. A small final patch means a low working stress, and a large one means the part was heavily loaded.',
            },
          ],
          record: 'In your own words: how can you tell a fatigue failure from a single overload when you look at the break?',
          after: 'Maribel says investigators do exactly this: read the surface, find the start, and then ask what made the stress there.',
        },
      },
      {
        say: 'Back to Priya. The crack is real, at a hole, in a part that is loaded all day. Here is what a careful person does, in order.',
        board: {
          title: 'What Priya does',
          lines: [
            '1. Stop the machine: lock out and tag it',
            '2. Photograph the crack, with a ruler for scale',
            '3. Do not weld over it or drill it on a guess',
            '4. Tell the supervisor and the engineer',
            '5. Replace the part with a corrected design',
          ],
        },
      },
      { say: 'The answer to "can it run until Friday" is no. A crack in a loaded part grows faster as it grows, and nobody can promise the date it lets go.' },
      { say: 'Why does a longer crack grow faster? Less metal is left to carry the same load, and the crack’s own tip is a sharper notch with a bigger Kt.' },
      {
        check: {
          ask: 'Priya finds a hairline crack at a hole in a loaded bracket. What is the right first step?',
          replies: ['Run it until the shift ends and look again', 'Stop and lock out the machine, then report the crack', 'Weld over the crack right away'],
          right: 1,
          why: 'A crack in a loaded part can grow without warning. Stop the machine safely first. Any repair must be approved by the person who designs the part, not guessed on the floor.',
        },
      },
      {
        say: 'Now the fix at the design level. The cure for a stress concentration is shape: more material, a smoother path for the load, and a bigger radius.',
        board: {
          title: 'Designing out the crack',
          lines: [
            'Round every inside corner: bigger radius',
            'Move holes away from high-stress edges',
            'Smooth the surface where the crack started',
            'Lower the repeated load or share it',
            'Choose a thicker section at the hole',
          ],
        },
      },
      {
        code: {
          title: 'The log entry',
          kind: 'write',
          prompt: 'Write the maintenance log entry for the cracked bracket (50 to 110 words). Say what you saw and where, the action you took, and what is needed next. Keep to facts, in plain words.',
          starter: 'Bracket broke. Fixed it.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Says where the crack is (the hole)', uses: 'hole' },
            { name: 'Says the machine was stopped or locked out', uses: 'stopp|lock|tag|out of service' },
            { name: 'Says what is needed next', uses: 'replace|engineer|inspect|report' },
            { name: 'Does not guess the cause as certain', lacks: 'definitely|obviously|certainly' },
            { name: 'Has at least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with what you saw: where, how long, which part.',
            'Then what you did: stopped and locked out the conveyor, took photos.',
            'End with next steps: the engineer to review it, a replacement part, and an inspection of the other brackets.',
          ],
          solution: 'On the morning round I found a hairline crack, about 15 mm long, running from the edge of the roller bracket’s mounting hole on conveyor 3. I stopped the conveyor, locked it out and tagged it. I took photos with a ruler in view. I did not touch the crack. The engineer has been told. The bracket should be replaced, and the other brackets on the line should be inspected before the conveyor runs again. The cause is not yet known.',
          after: 'Facts, the action, the next step, and no guessing. A log entry like that protects you and your team.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a short, honest log entry better than a long, confident one?',
          example: 'It records what I saw, so the engineer is not misled by my guess.',
        },
      },
      { pause: PAUSE },
      { say: 'Cracks do not heal, and a short honest note beats a long confident one. Write what you saw, do what is safe, and let the designer decide the fix.' },
    ],
    recap: [
      'A hole or sharp corner raises the local stress: σmax = Kt × σnominal, with Kt near 3 for a small round hole.',
      'Fatigue is failure by repetition at stresses below yield; millions of cycles come quickly in a machine.',
      'A fatigue break shows smooth beach marks from the start point and a rough final patch.',
      'Stop and lock out a cracked loaded part, report it, and log the facts. The designer approves the repair.',
    ],
    words: [
      { term: 'stress concentration', means: 'a place, like a hole or sharp corner, where stress is higher than average' },
      { term: 'fatigue', means: 'cracking from stresses that repeat many times, even below yield' },
      { term: 'Kt', means: 'the factor by which a notch or hole multiplies the nominal stress' },
      { term: 'beach marks', means: 'curved lines on a fatigue break showing how the crack advanced' },
      { term: 'lockout/tagout', means: 'shutting off and tagging a machine so it cannot be started during work' },
      { term: 'nominal stress', means: 'the average stress, as the plain formula gives it' },
    ],
    homework: {
      deed: 'Find five stress concentrations around you and say how to ease each',
      how: '1. Look around your home, street or campus for five objects with a sharp inside corner, a hole near an edge or a notch (a bracket, a chair leg joint, a tool handle). Look, do not climb or take anything apart. 2. Photograph each. 3. Beside each, write where the stress would pile up and one change that would ease it (a rounded corner, a bigger radius, a thicker section). 4. Keep the five photos and notes together in one file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'engr204-12',
    title: 'On the job: the calc sheet and the handoff',
    minutes: 14,
    goals: [
      'Lay out a calculation so another engineer can check it line by line',
      'Run stress and deflection checks and report a pass or a fail',
      'Hand off a result, with its limits, to the person who needs it',
    ],
    steps: [
      {
        say: 'An engineer’s work is not finished when the answer is right. It is finished when someone else can follow it and trust it. Today we write that page.',
        board: {
          title: 'ENGR 204 · Lesson 12: The calc sheet',
          lines: [
            'What a calculation page must show',
            'A real check: stress and deflection',
            'A second person checks it',
            'The handoff to the owner',
          ],
        },
      },
      { say: 'Sam owns a machine shop and wants a short beam to hang a chain hoist, over a work bay. It must carry five kilonewtons across three meters.' },
      { say: 'For lifting, add a margin on the hoist load for the jerk of a lift. Shops often use about 25 percent, but the code or the maker gives the real number.' },
      {
        say: 'Here is how a good page is laid out. Inputs at the top, each with a unit and a source. Then the steps, in order, then the checks.',
        board: {
          title: 'Layout of a calc sheet',
          lines: [
            'Header: job, date, who did it, who checked it',
            'Inputs: value, unit, and where it came from',
            'Steps: one formula per line, with units',
            'Checks: result, limit, pass or fail',
            'Notes: assumptions and what was not checked',
          ],
        },
      },
      { say: 'In a spreadsheet each input sits in its own labeled cell. Formulas point at those cells, so if Sam changes the span, every line updates.' },
      {
        say: 'Now the real check. A hollow steel tube, 100 deep by 50 wide with 4 mm walls. Steel yields at 250 MPa, E is 200 GPa, and the span is 3 m.',
        board: {
          title: 'Hoist beam: tube 100 × 50 × 4',
          lines: [
            'Design load = 5 kN × 1.25 = 6.25 kN at midspan',
            'I = (50 × 100³ − 42 × 92³) / 12 = 1,441,000 mm⁴',
            'S = I / 50 = 28,800 mm³',
            'M = P L / 4 = 4.69e6 N·mm → σ = 163 MPa, FS = 1.5',
            'δ = P L³ / (48 E I) = 12.2 mm, limit L/360 = 8.3 mm',
          ],
        },
      },
      { say: 'Read the two checks side by side. The stress check passes with a factor of 1.5. The deflection check fails: 12.2 millimeters against a limit of 8.3.' },
      {
        check: {
          ask: 'The tube passes the stress check and fails the sag check. What should your calc sheet say?',
          replies: ['Pass, because strength is what matters', 'Fail on deflection; the tube needs to be stiffer', 'Pass, since the average of the two is fine'],
          right: 1,
          why: 'Every check must pass. One failing check means the design fails, whatever the others show. A deeper tube would raise I and bring the sag in line.',
        },
      },
      {
        check: {
          ask: 'You want a stiffer tube with the same span and load. Which change helps the sag most?',
          replies: ['Thicker paint on the tube', 'A tube that is deeper', 'A tube of the same size in a stronger steel'],
          right: 1,
          why: 'Sag goes as 1 / (E I), and depth raises I as a cube. Stronger steel has the same E, so it sags just as much. Depth is what stiffens.',
        },
      },
      {
        solve: {
          title: 'A deeper tube: sag',
          prompt: 'Try a tube 120 deep × 60 wide with 4 mm walls: I = (60 × 120³ − 52 × 112³) / 12 = 2,552,000 mm⁴. For P = 6,250 N, L = 3,000 mm, E = 200,000 MPa, what is the midspan deflection? δ = P L³ / (48 E I).',
          answer: 6.9,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Top: 6,250 × 3,000³ = 1.6875e14.',
            'Bottom: 48 × 200,000 × 2,552,000 = 2.45e13. Divide: about 6.9 mm.',
          ],
          solution: 'δ = P L³ / (48 E I) = 6,250 × 3,000³ / (48 × 200,000 × 2,552,000) = 6.9 mm. That is under the limit of 8.3 mm, so the sag now passes.',
          after: 'Passing, with some room. A bigger section solved it, and the sheet shows why.',
        },
      },
      {
        solve: {
          title: 'A deeper tube: stress',
          prompt: 'For the 120 × 60 × 4 tube, S = I / 60 = 42,530 mm³ and M = P L / 4 = 4,687,500 N·mm. What is the maximum bending stress?',
          answer: 110,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'σ = M / S.',
            '4,687,500 / 42,530 = 110 MPa.',
          ],
          solution: 'σ = M / S = 4,687,500 / 42,530 = 110 MPa. Against 250 MPa yield the factor of safety is 2.3, up from 1.5 on the smaller tube.',
          after: 'Stronger and stiffer at once. Now the page is ready for someone to check.',
        },
      },
      {
        say: 'Then a checker reads it. A good check is not a glance. The second person redoes the key number by another route and compares.',
        board: {
          title: 'How a check is done',
          lines: [
            'Are the inputs right, and is each sourced?',
            'Are the units consistent on every line?',
            'Redo the key number a different way',
            'Does the answer feel the right size?',
            'Initial and date the page',
          ],
        },
      },
      { say: 'A slip like a span typed as 300 instead of 3,000 is easy to miss. A quick hand estimate of the sag by another route catches it in a minute.' },
      {
        say: 'Last, the handoff. Sam does not want the sheet. He wants to know what to buy and what to do next, with the limits said plainly.',
        board: {
          title: 'The handoff to Sam',
          lines: [
            'Use the 120 × 60 × 4 tube, not the 100 × 50',
            'It passes stress (FS 2.3) and sag (6.9 mm, limit 8.3)',
            'Based on a 5 kN hoist, 25 % allowance, 3 m span',
            'Not checked: own weight, supports, sideways buckling',
            'Lifting beams must be reviewed by a licensed engineer',
          ],
        },
      },
      { say: 'Notice the last line. Hoists have their own safety standards, in the U.S. the ASME B30 series, and a beam carrying one needs a licensed engineer.' },
      {
        explain: {
          ask: 'In your own words: what makes a calculation page trustworthy to a person who did not write it?',
          look: ['units', 'inputs', 'check', 'assumptions'],
          model: 'It shows each input with its unit and source, one formula per line, the checks against their limits, and the assumptions. A second person can follow it, redo the key number another way, and sign it.',
        },
      },
      { pause: PAUSE },
      { say: 'Write it so the next person can follow it without you. That person may be you, six months from now.' },
    ],
    recap: [
      'A calc sheet has a header, inputs with units and sources, steps one per line, checks with pass or fail, and notes.',
      'A part must pass every check. The tube passed stress and failed sag, so the design fails until the section is stiffer.',
      'A checker redoes the key number by a different route and looks at units and inputs.',
      'A handoff says what to do, the numbers it rests on, the assumptions, and what needs a licensed engineer.',
    ],
    words: [
      { term: 'calc sheet', means: 'a page showing a calculation step by step so others can check it' },
      { term: 'hollow section', means: 'a tube-shaped beam, strong and stiff for its weight' },
      { term: 'design load', means: 'the load you design for, including allowances' },
      { term: 'handoff', means: 'passing a result and its limits to the person who will use it' },
      { term: 'checker', means: 'a second person who verifies a calculation independently' },
    ],
    homework: {
      deed: 'Build a spreadsheet beam check with pass and fail flags',
      how: '1. Open Google Sheets or Excel and make labeled input cells: load, span, E, I, S, yield, sag limit factor. 2. Write formulas for M = P L / 4, σ = M / S, δ = P L³ / (48 E I), the factor of safety and a pass or fail cell for each check (an IF formula). 3. Test it on the hoist beam: 100 × 50 × 4 should fail sag (12.2 mm) and 120 × 60 × 4 should pass (6.9 mm). 4. Add a notes box for your assumptions. 5. Keep the file.',
      link: 'https://docs.google.com/spreadsheets',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'engr204-13',
    title: 'Project: plan a beam test and make a prediction',
    minutes: 14,
    goals: [
      'Turn a question into a test with a rig, a method and safety rules',
      'Predict a beam’s failure load and sag from its size, as a range',
      'Write a one-paragraph test plan another person could follow',
    ],
    steps: [
      {
        say: 'This is your project. Over four lessons you will predict how strong a wooden stick is, break it, and find out how good your prediction was.',
        board: {
          title: 'ENGR 204 · Lesson 13: Plan the project',
          lines: [
            'Project: predict, then break, a wooden beam',
            'Today: the question, the rig, the prediction',
            'Next: build it and take careful data',
            'Then: compare, improve, retest, and show it',
          ],
        },
      },
      { say: 'Real engineers predict first, test second, and learn most from the gap between the two. You will do the same, at kitchen-table size.' },
      {
        say: 'Start with one clear question. A vague project gives vague data. Write the question so that a number answers it.',
        board: {
          title: 'The question',
          lines: [
            'How much load at midspan breaks my stick?',
            'How far does it sag at half that load?',
            'Stick: a flat wooden paint stirrer or craft stick',
            'Span: 250 mm between two supports',
          ],
        },
      },
      { say: 'You need almost nothing: a flat wooden stick, a ruler, two stacks of books for supports, string, a bag or small bucket, and water in a measuring jug.' },
      { say: 'A flat stick is a real beam. On two supports with a weight at the middle, it is the beam you drew diagrams for in lessons three and seven.' },
      { say: 'Water is a good weight. One liter weighs one kilogram, so a measuring jug tells you the load. A kitchen scale works too.' },
      {
        say: 'Now the measurements. Strength depends on the cross-section, so measure the width and the thickness of your stick as carefully as you can.',
        board: {
          title: 'What to measure',
          lines: [
            'Width b and thickness h, in mm, at three places',
            'Span L between the support edges',
            'Mass of the stick, and the load in each step',
            'Sag at midspan: measure the drop with a ruler',
          ],
        },
      },
      { say: 'Wood varies from one stick to the next, and from one end of a stick to the other. That is why you will average three width and thickness readings.' },
      { say: 'If you have calipers, use them. With a ruler, read to the nearest half millimeter and say so in your plan. That uncertainty carries into your answer.' },
      {
        say: 'Next the prediction. You will assume values for wood now, and the test will tell you how wrong they were. That is the point of the exercise.',
        board: {
          title: 'The prediction, worked',
          lines: [
            'Stick 30 mm wide, 3 mm thick, span 250 mm',
            'I = b h³ / 12 = 67.5 mm⁴ · S = b h² / 6 = 45 mm³',
            'Assume bending strength 60 MPa: Mfail = 60 × 45 = 2,700 N·mm',
            'Pfail = 4 M / L = 4 × 2,700 / 250 = 43 N, about 4.4 kg',
            'Assume E = 10 GPa: sag at 20 N = 9.6 mm',
          ],
        },
      },
      {
        check: {
          ask: 'Why do we give the prediction as a range (say 20 to 40 N) rather than one number?',
          replies: ['Wood varies a lot, and the strength and E we assumed are rough', 'A range looks more professional', 'The math cannot give a single number'],
          right: 0,
          why: 'Strength and stiffness of wood differ from stick to stick. A range tells the reader the uncertainty. A single number would claim more precision than the data can support.',
        },
      },
      {
        solve: {
          title: 'Predict your stick’s failure load',
          prompt: 'A stick is 20 mm wide and 3 mm thick, with span 250 mm and an assumed bending strength of 60 MPa. Find the load at midspan that breaks it, in newtons. S = b h² / 6, then P = 4 σ S / L.',
          answer: 28.8,
          tolerance: 0.3,
          unit: 'N',
          hints: [
            'S = 20 × 3² / 6 = 30 mm³. Mfail = 60 × 30 = 1,800 N·mm.',
            'P = 4 × 1,800 / 250 = 28.8 N.',
          ],
          solution: 'S = b h² / 6 = 20 × 9 / 6 = 30 mm³. Mfail = σ S = 60 × 30 = 1,800 N·mm. For a central load M = P L / 4, so P = 4 M / L = 4 × 1,800 / 250 = 28.8 N, about 2.9 kg.',
          after: 'About three kilograms of water. That is a safe, small load to work with.',
        },
      },
      {
        solve: {
          title: 'Predict the sag',
          prompt: 'The same stick (I = 20 × 3³ / 12 = 45 mm⁴, span 250 mm) carries 10 N at midspan. Assume E = 10,000 MPa. What is the sag? δ = P L³ / (48 E I).',
          answer: 7.2,
          tolerance: 0.15,
          unit: 'mm',
          hints: [
            'Top: 10 × 250³ = 156,250,000. Bottom: 48 × 10,000 × 45 = 21,600,000.',
            'Divide: about 7.2 mm.',
          ],
          solution: 'δ = P L³ / (48 E I) = 10 × 250³ / (48 × 10,000 × 45) = 1.5625e8 / 2.16e7 = 7.2 mm. Easy to see with a ruler.',
          after: 'Seven millimeters is a drop you can read. You can plan your measurements around numbers like that.',
        },
      },
      {
        say: 'Safety is part of the plan, and it comes before the test. Wood can snap with a crack and throw splinters. Plan that in.',
        board: {
          title: 'Safety rules for the test',
          lines: [
            'Wear safety glasses for every break',
            'Keep the load low: a pillow under the bucket',
            'Keep hands, face and feet clear of the beam',
            'Stop the test if the stick sags more than 25 mm',
            'Work on a floor you can clean, with a helper',
          ],
        },
      },
      {
        check: {
          ask: 'You hang a bucket from the middle of the stick. Where do you put a cushion?',
          replies: ['On top of the stick', 'Just under the bucket, so the fall is short', 'Under your hand'],
          right: 1,
          why: 'When the stick breaks the bucket drops. A cushion just below keeps the fall short and spares your floor, your feet and the water jug.',
        },
      },
      {
        code: {
          title: 'Your test plan',
          kind: 'write',
          prompt: 'Write your test plan in one paragraph (70 to 160 words). State the question, the stick and span, what you will measure, your predicted failure load as a range, and your safety steps.',
          starter: 'I will break a stick and see what happens.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Gives a span in mm', uses: 'span|\\d+ ?mm' },
            { name: 'States a prediction with a number in newtons', uses: '\\d+ ?(N|newton)' },
            { name: 'Gives a range with the word "to" or "between"', uses: ' to |between' },
            { name: 'Mentions safety glasses or goggles', uses: 'glasses|goggles' },
            { name: 'Says what will be measured', uses: 'measure|sag|width|thickness' },
          ],
          hints: [
            'Say the question first: what load at midspan breaks the stick, and how much does it sag at half that?',
            'Give the numbers: span 250 mm, a stick about 20 mm wide and 3 mm thick, and a prediction such as 20 to 40 N.',
            'Finish with safety: glasses, a cushion under the bucket, hands clear, stop at 25 mm of sag.',
          ],
          solution: 'My question is how much load at midspan breaks a flat wooden stick, and how far it sags at half that load. The stick is about 20 mm wide and 3 mm thick, laid across two stacks of books with a span of 250 mm. I will measure its width and thickness in three places, then hang a bucket from its middle and add water in steps, measuring the sag with a ruler each time. My prediction is a failure load between 20 and 40 N. I will wear safety glasses, put a cushion under the bucket, keep my hands clear, and stop if it sags more than 25 mm.',
          after: 'That is a plan someone else could follow. Keep it, because you will compare your results with it in lesson fifteen.',
        },
      },
      {
        note: {
          prompt: 'Write the measurements you will take and what each one is for.',
          example: 'Width and thickness: they give S and I. Span: it sets M. Sag: it gives E.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan done. Your homework is the real start: measure your stick, write the plan, and work out your range, before touching a single weight.' },
    ],
    recap: [
      'A good project has one question a number can answer, a simple rig, and a plan for what to measure.',
      'Predict first. For a central load, S = b h² / 6, Pfail = 4 σ S / L, and sag δ = P L³ / (48 E I).',
      'Give a range, because wood varies and your assumed strength and E are rough.',
      'Write the safety steps into the plan: glasses, a cushion, clear hands, a stop rule.',
    ],
    words: [
      { term: 'prediction', means: 'a number you calculate before the test, to compare with the result' },
      { term: 'test rig', means: 'the simple setup that holds the part and applies and measures the load' },
      { term: 'span', means: 'the distance between two supports of a beam' },
      { term: 'bending strength', means: 'the surface stress at which a beam breaks in bending' },
      { term: 'uncertainty', means: 'how far a number could be off, shown as a range' },
    ],
    homework: {
      deed: 'Measure your stick, set up the rig, and write your prediction',
      how: '1. Get a flat wooden stick (a paint stirrer or craft stick) and measure its width and thickness at three places in mm, then average them. 2. Lay it across two stacks of books and set the span at about 250 mm. 3. Compute S, I, and a failure load as a range, using bending strength 40 to 80 MPa. Also predict the sag at 10 N with E = 10,000 MPa. 4. Write your plan in one paragraph. 5. Do not load the stick yet. Photograph the rig and your plan page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'engr204-14',
    title: 'Project: take careful data, then break the beam',
    minutes: 14,
    goals: [
      'Run a loading test in steps and record each reading with its unit',
      'Work out E from one load and one sag reading',
      'Break the beam safely and note what the break shows',
    ],
    steps: [
      {
        say: 'Today the project becomes real. You load the stick, take careful readings, then take it to failure. Neatness here is worth more than any formula.',
        board: {
          title: 'ENGR 204 · Lesson 14: Do the test',
          lines: [
            'Zero the rig, then load in small steps',
            'Record load and sag each time, with units',
            'Unload and check it returns to zero',
            'Then break it, with glasses on',
          ],
        },
      },
      { say: 'Before the first weight, record the zero: the height of the stick’s middle above a fixed mark, empty bag hanging. Every sag is measured from it.' },
      {
        say: 'Add the load in steps, about one third of your predicted failure at most for the first part. Write down every reading as you go, not afterwards.',
        board: {
          title: 'The data table',
          lines: [
            'Columns: step · water (L) · load (N) · sag (mm)',
            'Load N = kg × 9.81. One liter of water = 1 kg',
            'Step 0: bag only, sag 0.0 mm (the zero)',
            'Steps of 0.5 L: wait, then read the drop',
          ],
        },
      },
      {
        solve: {
          title: 'From water to newtons',
          prompt: 'You have added 3.2 liters of water (3.2 kg) to the bag. Ignoring the bag, what load is that in newtons? Use g = 9.81 m/s².',
          answer: 31.4,
          tolerance: 0.2,
          unit: 'N',
          hints: [
            'Weight = mass × 9.81.',
            '3.2 × 9.81 = 31.4 N.',
          ],
          solution: 'Weight = mass × g = 3.2 kg × 9.81 = 31.4 N. Remember to add the weight of the bag and string if it is not negligible: weigh them and add them to the first step.',
          after: 'A habit to keep: write the weight of the empty bag at the top of the table, once.',
        },
      },
      { say: 'Wait a few seconds after each step. Wood creeps, so the sag keeps growing slowly. Read it at the same delay every time, for example ten seconds.' },
      { say: 'Take the sag reading by holding a ruler upright beside the stick’s middle, or by photographing it against the ruler so you can read it again later.' },
      {
        lab: {
          title: 'A model beam test, rehearsed',
          at: 0,
          intro: 'Come to the demonstration table. A model beam sits on two supports with a dial gauge under the middle. Follow the same steps you will do at home.',
          steps: [
            {
              do: 'Record the zero with the empty hanger',
              see: 'The dial reads 0.00 mm with only the hanger on. That is your starting number, and every later reading is the drop from it.',
            },
            {
              do: 'Add one weight and wait ten seconds',
              see: 'The needle drops to 1.1 mm, creeps to 1.15 and settles. Reading at a fixed delay keeps your numbers comparable.',
            },
            {
              do: 'Add a second equal weight',
              ask: 'One weight gave 1.1 mm. The beam is elastic. About what should two weights give?',
              replies: ['About 2.2 mm', 'About 1.1 mm', 'About 4.4 mm'],
              right: 0,
              why: 'Below yield, sag is proportional to load: double the load, double the sag. Points that do not line up like that tell you that something went wrong or the part is damaged.',
            },
            {
              do: 'Take all the weight off',
              ask: 'The load is off. The dial reads 0.00 mm again. What does that tell you?',
              replies: ['The beam stayed elastic: nothing was damaged', 'The dial is broken', 'The beam is perfectly rigid'],
              right: 0,
              why: 'A beam that returns to zero has not yielded or cracked. If it had stayed bent, you would see a permanent set, and the next test would start from a damaged beam.',
            },
          ],
          record: 'In your own words: why do you read the gauge at a fixed delay and recheck the zero after unloading?',
          after: 'Jonah says labs live or die by their notebook. Do it the same way every step, and write it down.',
        },
      },
      {
        say: 'From one good reading you can work out the stiffness of your own stick. Rearrange the sag formula for E, using your measured I.',
        board: {
          title: 'E from a reading',
          lines: [
            'δ = P L³ / (48 E I), so E = P L³ / (48 I δ)',
            'Stick 30 × 3 mm: I = 67.5 mm⁴, span 250 mm',
            'Measured: 20 N gives 8.0 mm of sag',
            'E = 20 × 250³ / (48 × 67.5 × 8.0) = 12,060 MPa',
          ],
        },
      },
      {
        solve: {
          title: 'The stiffness of your stick',
          prompt: 'A stick has I = 45 mm⁴ and a span of 250 mm. At 15 N it sags 10.8 mm. Find E from E = P L³ / (48 I δ), in MPa (use N and mm).',
          answer: 10050,
          tolerance: 100,
          unit: 'MPa',
          hints: [
            'Top: 15 × 250³ = 234,375,000. Bottom: 48 × 45 × 10.8 = 23,328.',
            'Divide: 234,375,000 / 23,328 is about 10,050 MPa.',
          ],
          solution: 'Top: 15 × 15,625,000 = 234,375,000. Bottom: 48 × 45 × 10.8 = 23,328. E = 234,375,000 / 23,328 = 10,050 MPa, about 10 GPa, a normal figure for wood.',
          after: 'Ten thousand megapascals is right in the range for softwood. Your own sticks will differ.',
        },
      },
      { say: 'Compare your E with the range for wood, roughly six to fourteen thousand megapascals. A far-off number says a dimension or the sag was misread.' },
      {
        check: {
          ask: 'You calculate E = 45,000 MPa for a wooden stick. What is your best next step?',
          replies: ['Report it, since a calculation is a calculation', 'Recheck the measurements and the arithmetic, because it is far too stiff for wood', 'Assume the wood is a rare hardwood and move on'],
          right: 1,
          why: 'Wood sits around 6,000 to 14,000 MPa. A value that far outside means a reading, a dimension or a unit is wrong. Check before you report.',
        },
      },
      {
        say: 'Now the break. Glasses on, cushion in place, hands clear. Add water slowly, and stop when the stick starts to crack. Note the final load.',
        board: {
          title: 'Taking it to failure',
          lines: [
            'Glasses on, helper present, cushion under the bag',
            'Add water in half-liter steps, waiting at each',
            'Read the sag at each step as before',
            'Note the load at the first crack, and at the break',
            'Photograph the break, with a ruler beside it',
          ],
        },
      },
      { say: 'Wood often cracks on the underside first, the tension side. You may hear a faint tick before the break. Write down the load when you hear it.' },
      { say: 'Keep the pieces. The break face will show the grain direction, any knot, and whether the crack began at the bottom.' },
      { say: 'If the stick has not broken by your sag limit of 25 millimeters, stop, unload, and write that down. A result that did not break is still a result.' },
      {
        check: {
          ask: 'The stick sags more and more, then breaks with the crack starting at the bottom face. Why the bottom?',
          replies: ['The bottom face is stretched, so cracks and flaws open up there', 'The bottom is hotter', 'The water drips on the bottom'],
          right: 0,
          why: 'In a sagging beam the bottom face is stretched and the top is squeezed. Flaws and grain breaks open as cracks on the stretched face, so a break is often seen starting there.',
        },
      },
      {
        note: {
          prompt: 'After the break, write what the surface showed: where it began, the grain, and any knot or flaw.',
          example: 'It cracked at a small knot near the middle, starting on the underside.',
        },
      },
      { pause: PAUSE },
      { say: 'Good data is written once, at the time, with units. Do three sticks if you can, and keep every result, even the odd one.' },
    ],
    recap: [
      'Record the zero, then load in steps, reading at a fixed delay; write down every number with its unit.',
      'Load in newtons is kg × 9.81. One liter of water is one kilogram.',
      'E = P L³ / (48 I δ). Wood is about 6,000 to 14,000 MPa, so a far-off answer says check your readings.',
      'Break the stick with glasses on and a cushion below, and note where the crack began and anything odd in the wood.',
    ],
    words: [
      { term: 'zero reading', means: 'the starting measurement before any load, from which sag is measured' },
      { term: 'data table', means: 'a written record of each step’s load and measurement' },
      { term: 'creep', means: 'slow extra sag under a steady load' },
      { term: 'permanent set', means: 'bend that stays after the load is taken off' },
      { term: 'failure load', means: 'the load at which a part breaks' },
    ],
    homework: {
      deed: 'Run the beam test on three sticks and record the data',
      how: '1. Put on safety glasses and set a cushion under the bag. 2. For each of three sticks, measure b and h, then load in half-liter steps and record load (N) and sag (mm) in a table, waiting ten seconds each time. 3. After the elastic steps, unload and check it returns to zero. 4. Then add water until it breaks and note the load. 5. Photograph each break next to a ruler. Keep the tables and photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'engr204-15',
    title: 'Project: compare, find the gap and improve it',
    minutes: 14,
    goals: [
      'Compare a prediction with a result and give the error as a percent',
      'List real sources of error and say which matter most',
      'Predict and test one improvement',
    ],
    steps: [
      {
        say: 'You have data and a broken stick. Now comes the most useful step in any project: compare the result with your prediction and find out why they differ.',
        board: {
          title: 'ENGR 204 · Lesson 15: Check and improve',
          lines: [
            'Compare the prediction and the result',
            'Find the sources of the difference',
            'Turn the break into a stress, and into an E',
            'Predict one improvement, and test it',
          ],
        },
      },
      { say: 'A difference is not a failure. A perfect match would have taught you little. The size and direction of the gap are the lesson.' },
      { say: 'When I inspected bridges, an unexpected reading was the one I trusted least and checked first. A surprise usually points at something real.' },
      {
        say: 'Express the gap as a percent of the prediction, with its sign. Then say it in words: higher or lower than predicted.',
        board: {
          title: 'The gap, as a percent',
          lines: [
            'error % = (measured − predicted) / predicted × 100',
            'Predicted 28.8 N, measured 36 N',
            '(36 − 28.8) / 28.8 × 100 = +25 %',
            'The stick was 25 % stronger than assumed',
          ],
        },
      },
      {
        solve: {
          title: 'The prediction error',
          prompt: 'You predicted a failure load of 30 N. The stick broke at 24 N. What is the error as a percent of the prediction? Use (measured − predicted) / predicted × 100.',
          answer: -20,
          tolerance: 0.5,
          unit: '%',
          hints: [
            '24 − 30 = −6.',
            '−6 / 30 × 100 = −20 %.',
          ],
          solution: '(24 − 30) / 30 × 100 = −20 %. The stick was 20 percent weaker than predicted. A negative error means your assumed strength was too optimistic, which is the dangerous direction.',
          after: 'Overestimating is the error that hurts people. When it happens, find out why before anything else.',
        },
      },
      {
        say: 'Now turn the failure load into the stress it really broke at. This is the number the wood actually has, not the one you assumed.',
        board: {
          title: 'The measured strength',
          lines: [
            'M = P L / 4   (central load)',
            'σ = M / S, with S = b h² / 6',
            'Stick 20 × 3 mm, broke at 36 N, span 250 mm',
            'M = 2,250 N·mm · S = 30 mm³ · σ = 75 MPa',
          ],
        },
      },
      {
        solve: {
          title: 'The stress at the break',
          prompt: 'A stick 20 mm wide and 3 mm thick broke at 36 N on a 250 mm span. What was the bending stress at the break, in MPa? M = P L / 4, S = b h² / 6.',
          answer: 75,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'M = 36 × 250 / 4 = 2,250 N·mm. S = 20 × 9 / 6 = 30 mm³.',
            'σ = 2,250 / 30 = 75 MPa.',
          ],
          solution: 'M = P L / 4 = 36 × 250 / 4 = 2,250 N·mm. S = b h² / 6 = 30 mm³. σ = M / S = 75 MPa. That is your stick’s measured bending strength, to compare with the 60 you assumed.',
          after: 'Seventy-five is inside the range for clear wood. Your measured value is now data, not a guess.',
        },
      },
      {
        say: 'Next, why did the numbers differ? List the sources honestly, then rank them. A real report names its weak points before the reader finds them.',
        board: {
          title: 'Sources of error',
          lines: [
            'Thickness read to 0.5 mm: S goes with h²',
            'Grain, knots and moisture vary between sticks',
            'Load not at midspan, supports not at 250 mm',
            'Bag and string weight left out',
            'Supports that crush or roll',
          ],
        },
      },
      {
        check: {
          ask: 'Your thickness is 3.0 mm but could be off by 0.2 mm. Which quantity feels that most?',
          replies: ['The span, since it is squared', 'The strength S = b h² / 6, since thickness is squared', 'The width, because width is cubed'],
          right: 1,
          why: 'S depends on h squared, so a 7 percent error in h makes about a 14 percent error in S and the strength. Thickness is the dimension to measure most carefully.',
        },
      },
      {
        lab: {
          title: 'Reading a load–stretch curve',
          at: 2,
          intro: 'Come to the testing machine. Maribel has a plot of load against stretch for a bar. Your load against sag plot should look like the first part of it.',
          steps: [
            {
              do: 'Look at the first part of the plot',
              see: 'The line is straight, rising steadily. Straight means the load and the movement are proportional, and the part is elastic. Your first few readings should also fall on a line.',
            },
            {
              do: 'Find where the line starts to curve',
              ask: 'The plot bends over and flattens. What is happening in the part?',
              replies: ['It is starting to yield or crack', 'The machine is wearing out', 'The scale has been reset'],
              right: 0,
              why: 'When the load stops being proportional to the movement, the material is no longer purely elastic. Something is yielding or cracking. In wood it is often the start of a crack.',
            },
            {
              do: 'Measure the slope of the straight part',
              ask: 'The slope tells you the part’s stiffness. For your beam, which formula links that slope to E?',
              replies: ['E from P L³ / (48 I δ), using load over sag', 'σ = F / A', 'δT = α L ΔT'],
              right: 0,
              why: 'For a central load, the slope of load against sag is P / δ = 48 E I / L³. From the slope and your measured I and L you can find E, and use the whole line instead of one point.',
            },
          ],
          record: 'In your own words: what does a straight line on your load–sag plot tell you, and where would you expect it to end?',
          after: 'Plot your points. A line through many points beats a number from one.',
        },
      },
      { say: 'Fit a straight line by eye through your elastic points and read its slope. E from the whole line beats E from a single point.' },
      { say: 'Write each source of error with a direction: "my thickness reading may be high, so my strength may be low." Reviewers want that.' },
      { say: 'The fresh stick matters for the retest. A stick that has already been loaded to near failure is no longer the stick you measured.' },
      { say: 'Compare the sticks with each other too. If three like sticks broke at 24, 31 and 38 newtons, that spread is itself a result worth reporting.' },
      {
        say: 'Now improve. Pick one change, predict its effect with the formulas, and test the prediction. Halving the span is the simplest.',
        board: {
          title: 'Improve it: halve the span',
          lines: [
            'M = P L / 4, so for the same stress P ∝ 1 / L',
            'Span 250 mm → 125 mm: predict 2 × the load',
            'Measured 36 N at 250 mm → predict 72 N',
            'Very short spans: wood may split along the grain first',
          ],
        },
      },
      {
        check: {
          ask: 'A stick breaks at 36 N on a 250 mm span. You halve the span and test a fresh, identical stick. What is your best prediction for the load?',
          replies: ['About 18 N', 'About 36 N, no change', 'About 72 N, though it might split along the grain first'],
          right: 2,
          why: 'For a central load, Pfail = 4 σ S / L, so halving L doubles it. For short spans shear along the grain can win, so the true value may fall short of 72.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it useful to find that your prediction was wrong?',
          look: ['assumed', 'measured', 'learn', 'error'],
          model: 'The gap shows which assumption was off, such as the strength I assumed or the thickness I measured. Finding out why teaches me more than a lucky match, and it makes my next prediction better.',
        },
      },
      { pause: PAUSE },
      { say: 'Test your improvement on a fresh stick, because a stick already broken is not the same stick. Record, compare, and write down what surprised you.' },
    ],
    recap: [
      'Error % = (measured − predicted) / predicted × 100. A negative sign means the part was weaker than predicted.',
      'Turn the failure load into stress with M = P L / 4 and σ = M / S, to get the stick’s real strength.',
      'List errors and rank them: thickness enters S squared, so it is the dimension to measure well.',
      'Predict an improvement, such as a halved span doubling the load, then test it on a fresh stick.',
    ],
    words: [
      { term: 'percent error', means: 'the gap between measured and predicted as a percent of the prediction' },
      { term: 'source of error', means: 'a reason a result differs from the prediction' },
      { term: 'load–sag plot', means: 'a graph of the load on one axis and the sag on the other' },
      { term: 'slope', means: 'how steeply a graph line rises, here the stiffness' },
      { term: 'fresh specimen', means: 'an untested piece, not one already loaded or broken' },
    ],
    homework: {
      deed: 'Compare prediction with result, list errors, and test one improvement',
      how: '1. Make a table of your predicted failure load, measured failure load and the percent error for each of your three sticks. 2. Compute the stress at each break (σ = M / S). 3. Plot load against sag for one stick and fit a line by eye. 4. List three sources of error and rank them. 5. Pick one improvement (halved span, a deeper stick), predict its result, and test it on a fresh stick with glasses on. Keep the table, the plot and photos.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'engr204-16',
    title: 'Project: finish it, show it and say it',
    minutes: 14,
    goals: [
      'Write a one-page test report that a stranger could follow',
      'Describe the project on a résumé and in an interview, truthfully',
      'Name the next steps for learning more mechanics',
    ],
    steps: [
      {
        say: 'You have a plan, data, a break and an improvement. Today you finish it, so that the work can be shown to someone who was not in your kitchen.',
        board: {
          title: 'ENGR 204 · Lesson 16: Show it',
          lines: [
            'A one-page report: question to result',
            'A figure that says it at a glance',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'An engineer’s work is read more often than seen. A clear page is how a result travels: to a boss, a client, a professor, or a future you.' },
      {
        say: 'The page has a fixed order. Readers know where to look, and you will never wonder what to include.',
        board: {
          title: 'One-page report',
          lines: [
            'Title and date',
            'Question and method, in four sentences',
            'Results: a table and one plot',
            'Comparison: predicted, measured, percent error',
            'Conclusions, errors, and what to try next',
          ],
        },
      },
      { say: 'Lead with the finding. Do not make the reader wade through method to learn that the stick broke at 36 N, 25 percent above prediction.' },
      {
        check: {
          ask: 'Where in a one-page report should the main finding go?',
          replies: ['At the very end, after the method', 'Near the top, in the first sentences', 'Only in the photographs'],
          right: 1,
          why: 'Readers may read only the opening lines. Put the finding first, then the method, data and comparison for anyone who wants to check it.',
        },
      },
      { say: 'Keep one figure: load against sag, with the break marked. It shows a straight line, a bend at the end, and the break. Label both axes with units.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Your best stick was predicted at 28.8 N and broke at 32.4 N. What is the percent error of the prediction? Use (measured − predicted) / predicted × 100.',
          answer: 12.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            '32.4 − 28.8 = 3.6.',
            '3.6 / 28.8 × 100 = 12.5 %.',
          ],
          solution: '(32.4 − 28.8) / 28.8 × 100 = 12.5 %. The stick was 12.5 percent stronger than predicted, which is close for wood. This is the sort of number you put in the first sentence.',
          after: 'Twelve and a half percent, on a first try with a paint stick. That is a result you can be proud of.',
        },
      },
      {
        say: 'Now how to describe it to others. A résumé line has a verb, what you did, a number, and the result. It is true, short, and specific.',
        board: {
          title: 'A résumé line',
          lines: [
            'Predicted and tested the bending strength of wooden beams;',
            'measured E and failure stress from load–sag data,',
            'with a prediction error of 12 % on the best of three sticks',
            'Rule: only what you really did, with real numbers',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the best for this project?',
          replies: ['Expert in structural engineering', 'Predicted beam failure load to within 13 % and measured the wood’s E from test data', 'Did a school project about wood'],
          right: 1,
          why: 'The best line says what you did, uses a real number, and claims nothing beyond it. "Expert" overclaims and "a school project" says nothing a reader can use.',
        },
      },
      {
        code: {
          title: 'Your résumé line and your story',
          kind: 'write',
          prompt: 'Write one résumé bullet and then a three-sentence interview story (35 to 90 words in all). Use a verb, a real number from your project, and say what you learned.',
          starter: 'I did a beam project.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Uses an action verb about the work', uses: 'predict|test|measur|calculat|built|compar' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Says what was learned', uses: 'learn|found|showed|realiz' },
            { name: 'Has at least three sentences', sentences: [3, null] },
            { name: 'Does not overclaim', lacks: 'expert|world.?class|professional engineer' },
          ],
          hints: [
            'Start the bullet with a verb: predicted, tested, measured. Add one real number, such as your percent error.',
            'The story: the situation (a wooden stick), what you did (predicted, then broke it), and the result with what you learned.',
            'Keep it honest. If the error was 25 percent, say 25 percent and what you learned from it.',
          ],
          solution: 'Predicted and tested the bending strength of wooden beams, then measured the wood’s stiffness from load and sag data. I wanted to know whether the formulas from my mechanics class work on real wood. I predicted a failure load of 29 N, and the stick broke at 36 N, 25 percent higher. I found my assumed strength was low and that thickness errors matter most, so I measured more carefully on the second trial.',
          after: 'True, numerical and modest. An interviewer will ask about the gap, and you will have a good answer.',
        },
      },
      {
        say: 'In an interview, tell the story in four beats: the situation, the task, what you did, and the result. Your project already has all four.',
        board: {
          title: 'The interview story',
          lines: [
            'Situation: I wanted to test beam formulas on real wood',
            'Task: predict the failure load, then check it',
            'Action: measured, predicted, loaded in steps, broke it',
            'Result: 25 % off; learned thickness matters most',
          ],
        },
      },
      { say: 'Practice the story aloud once, in under a minute. A story told smoothly and honestly is worth more than a long list of facts.' },
      { say: 'Be ready to say what you would change: a better tool for thickness, a longer span, ten sticks, not three. That shows judgment.' },
      {
        say: 'Put the page where it can be found: a folder, a simple portfolio page, or a post to a classmate. Include photos of the rig and the break.',
        board: {
          title: 'Where to keep it',
          lines: [
            'A folder with the report, data and photos',
            'A portfolio page or a PDF you can send',
            'Date it and keep the spreadsheet',
            'Never claim it was a professional job',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did the project teach you about the difference between a formula and a real part?',
          look: ['assumed', 'wood', 'varies', 'measure'],
          model: 'The formulas are exact for an ideal beam, but a real stick has its own strength, stiffness and flaws that vary. I had to measure the part itself, and the gap between prediction and test showed what my assumptions missed.',
        },
      },
      {
        say: 'Where next? Materials science explains the metals, CAD lets you draw the part, and finite element software finds stress in complex shapes.',
        board: {
          title: 'What to learn next',
          lines: [
            'ENGR 206 Materials Science: why materials behave so',
            'ENGR 102 CAD: draw and dimension a part',
            'Finite element analysis: stress in complex shapes',
            'In the U.S.: the Fundamentals of Engineering exam',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'You have used what this class teaches on a real object in your own home. Keep the report, and add the next project to the folder.' },
    ],
    recap: [
      'A one-page report leads with the finding, then question, method, results with one labeled plot, comparison, and next steps.',
      'A résumé line has a verb, the action, a real number and the result, and claims nothing more than you did.',
      'The interview story has four beats: situation, task, action, result, and what you would change.',
      'Next: materials science, CAD, finite element analysis, and, in the U.S., the Fundamentals of Engineering exam.',
    ],
    words: [
      { term: 'test report', means: 'a short document giving question, method, results and conclusions' },
      { term: 'portfolio', means: 'a collection of your work that you can show an employer' },
      { term: 'résumé bullet', means: 'one line on a résumé describing something you did, with a result' },
      { term: 'finite element analysis', means: 'computer software that finds stress in complicated shapes' },
      { term: 'Fundamentals of Engineering exam', means: 'the first U.S. exam on the path to a professional engineering license' },
    ],
    homework: {
      deed: 'Write the one-page report, a résumé line and your interview story',
      how: '1. Write a one-page report with the question, method, a data table, one load–sag plot with labeled axes and units, the predicted-versus-measured comparison with percent error, sources of error, and next steps. 2. Add photos of the rig and a break. 3. Write one résumé bullet and a four-beat interview story, with real numbers. 4. Show the page to one person (a friend, classmate or teacher) and ask what was unclear. 5. Save everything in one folder.',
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
  {
    ask: 'A steel bar of two segments carries a 20 kN pull. Segment 1: 1,000 mm, 200 mm². Segment 2: 500 mm, 100 mm². E = 200,000 MPa. What is the total stretch?',
    replies: ['1.00 mm', '0.50 mm', '1.50 mm', '0.75 mm'],
    right: 0,
    why: 'δ1 = 20,000 × 1,000 / (200 × 200,000) = 0.50 mm and δ2 = 20,000 × 500 / (100 × 200,000) = 0.50 mm. Add the segments: 1.00 mm.',
  },
  {
    ask: 'A steel bar (E = 200,000 MPa, α = 12e-6 per °C) is fixed between rigid walls and heated by 25 °C. What compressive stress builds up?',
    replies: ['30 MPa', '120 MPa', '300 MPa', '60 MPa'],
    right: 3,
    why: 'σ = E α ΔT = 200,000 × 12e-6 × 25 = 60 MPa. The bar’s length does not matter.',
  },
  {
    ask: 'A 5 kW motor turns a shaft at 500 rpm. About what torque does the shaft carry?',
    replies: ['10 N·m', '95 N·m', '2,500 N·m', '250 N·m'],
    right: 1,
    why: 'ω = 2π × 500 / 60 = 52.4 rad/s. T = P / ω = 5,000 / 52.4 = 95 N·m. Half the speed doubles the torque.',
  },
  {
    ask: 'A beam passes its stress check but sags more than its limit. Which change helps the sag most?',
    replies: ['A stronger grade of the same material', 'Painting the beam', 'A deeper section of the same material', 'A narrower section of the same depth'],
    right: 2,
    why: 'Sag depends on E and I, not on strength. Depth enters I as a cube, so a deeper section cuts the sag most. A stronger grade has about the same E.',
  },
  {
    ask: 'A trailer ramp uses steel flat bar. You replace it with aluminum of the same width and the same sag. How thick should the aluminum be compared with the steel?',
    replies: ['About the same', 'About half as thick', 'About 1.4 times as thick', 'About 3 times as thick'],
    right: 2,
    why: 'Sag goes as 1 / (E t³). Aluminum’s E is about 69 against 200 GPa, so t must be (200 / 69)^(1/3) = 1.43 times as thick for equal sag.',
  },
  {
    ask: 'A technician finds a hairline crack at a hole in a loaded steel bracket. What should she do first?',
    replies: ['Weld over the crack and run the machine', 'Stop and lock out the machine and report the crack', 'Keep running until the end of the shift', 'Drill a hole beyond the crack tip on her own'],
    right: 1,
    why: 'A cracked loaded part can fail without warning. Stop and lock out the machine and report it. Repairs are decided by the person who designs the part.',
  },
  {
    ask: 'A hoist beam passes the stress check with a factor of safety of 1.5 but fails the sag limit. What does the calc sheet say?',
    replies: ['Pass, since strength is what matters', 'Pass, since 1.5 is above 1', 'Fail, because every check must pass', 'Pass, if the sag is rounded off'],
    right: 2,
    why: 'A design must pass every check. A failed sag limit means the design fails until the section is stiffer, however good the stress margin is.',
  },
  {
    ask: 'You halve the span of a test beam of the same wood and shape. For a bending failure, what happens to the central failure load?',
    replies: ['It halves', 'It stays the same', 'It rises by about a quarter', 'It about doubles'],
    right: 3,
    why: 'Pfail = 4 σ S / L, so halving L about doubles it. A very short wooden beam might split along the grain first, but bending predicts a doubling.',
  },
  {
    ask: 'You compute E = 45,000 MPa from your wooden stick’s load and sag. What should you do?',
    replies: ['Report it as a new wood', 'Recheck dimensions, units and sag readings, since that is far too stiff for wood', 'Average it with the 10,000 you assumed', 'Ignore the sag and trust the break'],
    right: 1,
    why: 'Wood is about 6,000 to 14,000 MPa. A value that far outside means a mis-read dimension, unit or sag. Check before you report.',
  },
  {
    ask: 'A simply supported beam 6 m long carries a uniform load of 4 kN/m. What is the largest bending moment?',
    replies: ['18 kN·m', '12 kN·m', '24 kN·m', '36 kN·m'],
    right: 0,
    why: 'Mmax = w L² / 8 = 4 × 36 / 8 = 18 kN·m, at midspan. Check: each reaction is 12 kN, and the shear is zero at the middle.',
  },
];
