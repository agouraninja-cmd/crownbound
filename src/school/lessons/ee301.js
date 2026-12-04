// EE 301 — Electromagnetics. Professor Folake Ogunleye, the Spark Room (the Coilworks).
// Electric fields, Gauss's law and capacitance; magnetic fields, Ampère's law, Faraday's law
// and inductance; Maxwell's four equations and the waves they predict; transmission lines
// and antennas. Stations: 0 the demonstration table, 1 the circuit bench (Imani), 2 the
// spark tower (Teodor). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ee301-1',
    title: 'Fields as Vectors: Gauss’s Law and Capacitance',
    minutes: 14,
    goals: [
      'Find the electric field of a point charge and add fields as vectors',
      'Use Gauss’s law with symmetry to find a field',
      'Compute the capacitance and stored energy of parallel plates',
    ],
    steps: [
      {
        say: 'Welcome back to the Spark Room. In circuits you tracked voltage and current in wires. Now we ask what is happening in the space around them.',
        board: {
          title: 'EE 301 · Lesson 1: Electric fields',
          lines: [
            'A charge changes the space around it',
            'That change is the electric field E',
            'Gauss’s law finds E from symmetry',
            'Capacitors store energy in E',
          ],
        },
      },
      { say: 'You met Coulomb’s law in physics. We start there, then switch to a better way of thinking: forget the force, and describe the field.' },
      {
        say: 'Coulomb’s law: two point charges push or pull with a force that falls as the square of the distance. Like charges repel. Opposite charges attract.',
        board: {
          title: 'Coulomb’s law',
          lines: [
            'F = k q₁ q₂ ÷ r²',
            'k = 8.99 × 10⁹ N·m²/C²  (use 9 × 10⁹)',
            'k = 1 ÷ (4π ε₀),  ε₀ = 8.85 × 10⁻¹² F/m',
            'Force is a vector, along the line between the charges',
          ],
        },
      },
      {
        say: 'Now define the field. Put a tiny positive test charge anywhere. The force on it, per coulomb, is E. Every point in space gets an arrow.',
        board: {
          title: 'The electric field',
          lines: [
            'E = F ÷ q          units: N/C = V/m',
            'Point charge Q:  E = k Q ÷ r²',
            'Points away from +, toward −',
            'Example: Q = 1 nC at r = 1 m',
            'E = 9 × 10⁹ × 10⁻⁹ ÷ 1 = 9 N/C',
          ],
        },
      },
      { say: 'Fields from several charges add as vectors, point by point. That is superposition, the one trick for any pile of charges.' },
      {
        check: {
          ask: 'Two equal positive charges Q sit 2 m apart. What is the net field at the exact midpoint?',
          replies: ['2kQ/(1 m)², toward the left charge', 'kQ/(1 m)², pointing right', 'Zero, the two fields cancel', 'kQ/(2 m)², pointing up'],
          right: 2,
          why: 'Each charge pushes the test charge away from itself: one pushes right, the other left, same size at the midpoint. Vectors that are equal and opposite add to zero.',
        },
      },
      { say: 'We draw fields as lines. They start on positive charge, end on negative, never cross, and crowd together where the field is strong.' },
      {
        say: 'Count the lines through a surface and you have flux. Gauss’s law says the flux out of any closed surface depends only on the charge inside.',
        board: {
          title: 'Gauss’s law',
          lines: [
            '∮ E · dA = Q_enclosed ÷ ε₀',
            'Closed surface: any shape you like',
            'Charge outside adds nothing to the net flux',
            'Net flux out = charge inside ÷ ε₀',
          ],
        },
      },
      {
        say: 'It pays off with symmetry. For a sphere of charge Q, draw a sphere of radius r around it. E is the same all over it, so E × 4πr² = Q ÷ ε₀.',
      },
      {
        say: 'That gives Coulomb’s law back. Now a flat sheet of charge, σ coulombs per square meter. Gauss gives σ over 2ε₀, straight out at any distance.',
        board: {
          title: 'Gauss with symmetry',
          lines: [
            'Sphere:  E = Q ÷ (4π ε₀ r²) = k Q ÷ r²',
            'One sheet:  E = σ ÷ 2ε₀',
            'Two opposite sheets: fields add between, cancel outside',
            'Between the plates:  E = σ ÷ ε₀',
            'Uniform field:  V = E × d,  so  E = V ÷ d',
          ],
        },
      },
      {
        check: {
          ask: 'A closed surface holds +3 nC and −3 nC. The net flux through it is zero. Is E zero at every point on it?',
          replies: ['Yes, zero flux means zero field', 'No, the field can be large; the inward and outward flux just cancel', 'Yes, but only on a sphere', 'No, the net flux must be positive'],
          right: 1,
          why: 'Gauss’s law only fixes the total. Near the +3 nC charge the field points out and is strong, near the −3 nC it points in. The two cancel in the sum, not point by point.',
        },
      },
      { say: 'Conductors: in equilibrium E is zero inside the metal. Charge sits on the surface, and E just outside points straight out.' },
      { say: 'Charge crowds at sharp points, so the field there is huge. Air breaks down near 3 million volts per meter. That is why a lightning rod is a point.' },
      {
        lab: {
          title: 'Sparks across a gap',
          at: 2,
          intro: 'Come over to the spark tower. Teodor has a pair of polished balls and a needle. We will watch where the field breaks the air.',
          steps: [
            {
              do: 'Set a 2 mm gap between two smooth balls',
              ask: 'Air breaks down near 3 MV/m. About what voltage makes this gap spark?',
              replies: ['About 6 kV', 'About 60 V', 'About 600 kV'],
              right: 0,
              why: 'E = V ÷ d, so V = E × d = 3 × 10⁶ V/m × 0.002 m = 6,000 V. Real sparks vary with humidity and ball shape, but the size is right.',
            },
            {
              do: 'Swap one ball for a sharp needle',
              see: 'The spark now jumps at a far lower voltage, and a faint hiss and purple glow appear at the tip first. Charge crowds at a point, so the field there is huge.',
            },
            {
              do: 'Widen the gap to five times, same voltage',
              ask: 'With V the same, what happens to E = V ÷ d between the balls?',
              replies: ['It rises to five times', 'It stays the same', 'It falls to a fifth, so no spark'],
              right: 2,
              why: 'Spreading the same voltage across five times the distance gives a fifth of the field. It sits far below 3 MV/m, so the air holds.',
            },
            {
              do: 'Send a spark to the cage around the tower’s base',
              see: 'The sparks hit the metal cage and run to ground. Inside it, Teodor’s hand is untouched: E inside a conductor’s shell is zero. A hard-topped metal car is safe in a storm for the same reason.',
            },
          ],
          record: 'In your own words: why does a sharp point spark at a lower voltage than a smooth ball?',
          after: 'Teodor keeps one hand in his pocket anyway. The physics says it is safe. His habits keep him alive.',
        },
      },
      {
        say: 'Now the capacitor. Two conductors, one holding +Q and the other −Q. The voltage between them is proportional to Q. The ratio is the capacitance.',
        board: {
          title: 'Capacitance',
          lines: [
            'Q = C V          unit: farad (F)',
            'Parallel plates:  C = ε₀ A ÷ d',
            'With a dielectric:  C = εᵣ ε₀ A ÷ d',
            'Energy:  U = ½ C V² = ½ Q V',
            'Example: A = 0.04 m², d = 2 mm: C = 177 pF',
          ],
        },
      },
      { say: 'A dielectric is an insulator between the plates. It lets more charge sit there. Water has εᵣ near 80, and some ceramics reach thousands.' },
      {
        solve: {
          title: 'Field of a point charge',
          prompt: 'A 2 nC point charge sits in air. What is the size of the electric field 0.3 m away? Use k = 9 × 10⁹ N·m²/C².',
          answer: 200,
          tolerance: 2,
          unit: 'N/C',
          hints: [
            'Use E = k Q ÷ r². Convert 2 nC to coulombs first: 2 × 10⁻⁹ C.',
            'r² = 0.09 m². Then E = 9 × 10⁹ × 2 × 10⁻⁹ ÷ 0.09.',
          ],
          solution: 'E = kQ ÷ r² = (9 × 10⁹)(2 × 10⁻⁹) ÷ 0.3² = 18 ÷ 0.09 = 200 N/C, pointing away from the charge, since it is positive.',
          after: 'Move to 0.6 m and the field is a quarter as strong: twice as far, a quarter of the field.',
        },
      },
      {
        solve: {
          title: 'A plate capacitor',
          prompt: 'Two square plates, 10 cm on a side, face each other 1 mm apart in air. What is the capacitance? Use ε₀ = 8.85 × 10⁻¹² F/m.',
          answer: 88.5,
          tolerance: 0.5,
          unit: 'pF',
          hints: [
            'Area A = 0.1 m × 0.1 m = 0.01 m². The gap d is 0.001 m. Use C = ε₀ A ÷ d.',
            'C = 8.85 × 10⁻¹² × 0.01 ÷ 0.001 = 8.85 × 10⁻¹¹ F. A picofarad is 10⁻¹² F.',
          ],
          solution: 'C = ε₀A ÷ d = 8.85 × 10⁻¹² × 0.01 ÷ 0.001 = 8.85 × 10⁻¹¹ F = 88.5 pF. At 100 V it stores ½CV² = 0.44 µJ. Real capacitors reach farads by rolling huge areas into tiny gaps.',
          after: 'Halve the gap and C doubles. That one rule explains every capacitor you will pick up.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does Gauss’s law let you find a field without adding up every charge?',
          look: ['symmetry', 'surface', 'enclosed', 'flux', 'same'],
          model: 'Gauss’s law ties the flux through a closed surface to the charge inside it. When symmetry makes E the same size everywhere on a well-chosen surface, the flux is just E times the area, so you solve for E directly.',
        },
      },
      { pause: PAUSE },
      { say: 'One line to keep: a charge makes a field, the field’s flux counts the charge, and a capacitor is a field you can store.' },
    ],
    recap: [
      'The electric field E = F ÷ q is a vector at every point. A point charge gives E = kQ/r², and fields from many charges add as vectors.',
      'Gauss’s law: the flux out of a closed surface is the enclosed charge over ε₀. With symmetry it hands you E directly.',
      'Inside a conductor in equilibrium E is zero, and charge crowds at points. Air breaks down near 3 MV/m.',
      'Parallel plates: C = ε₀A/d, Q = CV, stored energy ½CV². A dielectric multiplies C by εᵣ.',
    ],
    words: [
      { term: 'electric field', means: 'force per unit charge at a point, a vector, in newtons per coulomb or volts per meter' },
      { term: 'flux', means: 'the field’s component through a surface, summed over it: ∮E · dA' },
      { term: 'Gauss’s law', means: 'net flux out of a closed surface equals the enclosed charge divided by ε₀' },
      { term: 'superposition', means: 'fields from separate charges add as vectors' },
      { term: 'capacitance', means: 'charge stored per volt, in farads: C = Q ÷ V' },
      { term: 'dielectric', means: 'an insulator between the plates that raises capacitance by εᵣ' },
    ],
    homework: {
      deed: 'Map the electric field of two charges in the PhET simulator',
      how: 'Open the free PhET simulation Charges and Fields. Place one positive and one negative charge, drop in field sensors and sketch the arrows. Then put two equal positive charges and find the point between them where the field is zero.',
      link: 'https://phet.colorado.edu/en/simulations/charges-and-fields',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ee301-2',
    title: 'Magnetic Fields, Inductance and Faraday’s Law',
    minutes: 14,
    goals: [
      'Find the magnetic field of a wire and a solenoid with Ampère’s law',
      'Use Faraday’s law and Lenz’s law to find an induced voltage',
      'Use inductance to relate voltage and current in a coil',
    ],
    steps: [
      {
        say: 'Last time, charges at rest. Now motion. Currents make magnetic fields, and changing fields make voltage. A power grid sits in that sentence.',
        board: {
          title: 'EE 301 · Lesson 2: Magnetic fields',
          lines: [
            'Moving charge makes B',
            'Ampère’s law finds B from currents',
            'Faraday’s law: changing flux makes voltage',
            'Inductance: a coil resists changes in current',
          ],
        },
      },
      {
        say: 'The magnetic field B is measured in teslas. Earth’s field is around 50 microteslas. A hospital MRI machine runs at 1.5 to 3 teslas.',
        board: {
          title: 'Force from a magnetic field',
          lines: [
            'Moving charge:  F = q v × B',
            'Perpendicular to v and B: it bends, never speeds up',
            'Wire:  F = B I L sin θ',
            'Circle radius in a field:  r = m v ÷ (q B)',
          ],
        },
      },
      { say: 'That wire force is every electric motor. Put a current-carrying coil in a field and each side is pushed. The pushes turn the coil.' },
      {
        say: 'Where does B come from? From currents. Ampère’s law: add up B along any closed loop, and you get μ₀ times the current that passes through the loop.',
        board: {
          title: 'Ampère’s law',
          lines: [
            '∮ B · dl = μ₀ I_enclosed',
            'μ₀ = 4π × 10⁻⁷ T·m/A',
            'Pick a loop where B is the same size all along it',
            'Right-hand rule: thumb with I, fingers curl with B',
          ],
        },
      },
      {
        say: 'Long straight wire. Draw a circle of radius r around it. B is the same all round it, so B times the circumference equals μ₀ times I.',
      },
      {
        say: 'Coil the wire into a long solenoid. Inside, the field is nearly uniform, and outside nearly zero. An iron core multiplies it by hundreds.',
        board: {
          title: 'Fields of a wire and a solenoid',
          lines: [
            'Wire:  B = μ₀ I ÷ (2π r) = 2 × 10⁻⁷ × I ÷ r',
            'Example: 1 A at 1 cm gives 20 µT',
            'Solenoid, inside:  B = μ₀ n I   (n = turns per meter)',
            'Example: n = 1,000 per m, I = 2 A',
            'B = 4π × 10⁻⁷ × 1,000 × 2 = 2.5 mT',
          ],
        },
      },
      {
        check: {
          ask: 'A solenoid’s current is doubled, and its turns are wound twice as tightly. What happens to B inside?',
          replies: ['It doubles', 'It stays the same', 'It halves', 'It quadruples'],
          right: 3,
          why: 'B = μ₀ n I. Doubling n doubles B, and doubling I doubles it again. Two doublings make four times the field.',
        },
      },
      {
        say: 'Now flux. The magnetic flux through a loop is B times its area times the cosine of the angle between B and the loop’s normal. Its unit is the weber.',
        board: {
          title: 'Faraday’s law',
          lines: [
            'Φ = ∫ B · dA = B A cos θ       unit: weber (Wb)',
            'emf = −N dΦ/dt',
            'N = turns. The minus sign is Lenz’s law',
            'Induced current opposes the change in flux',
          ],
        },
      },
      { say: 'Flux changes three ways: B changes, the area changes, or the angle does. Spin a loop in a field and the angle changes steadily. That is a generator.' },
      {
        check: {
          ask: 'You push the north pole of a magnet toward a coil. Which face of the coil does the induced current make?',
          replies: ['A south face, to pull the magnet in', 'A north face, to push the magnet away', 'No face, the current has no field', 'It alternates every second'],
          right: 1,
          why: 'Lenz’s law: the coil opposes the growing flux. A north face repels the approaching north pole. Your hand has to do work, and that work becomes the electrical energy.',
        },
      },
      {
        lab: {
          title: 'A magnet through a coil',
          at: 0,
          intro: 'Come over to the demonstration table. A bar magnet, a coil with a few hundred turns, and a scope. Watch what the voltage does.',
          steps: [
            {
              do: 'Hold the magnet still inside the coil',
              see: 'The trace sits flat at zero. A steady flux makes no voltage, however strong the magnet is. Faraday’s law cares only about change.',
            },
            {
              do: 'Push the magnet into the coil',
              see: 'A pulse jumps to one side of the line, then returns to zero as the magnet stops. Voltage appears only while the flux is changing.',
            },
            {
              do: 'Pull the magnet back out at the same speed',
              ask: 'What does the pulse look like this time?',
              replies: ['Same side, same size', 'The opposite side, about the same size', 'No pulse: pulling makes no voltage'],
              right: 1,
              why: 'The flux is now falling instead of rising, so the induced emf reverses. Lenz’s law: the coil always fights whatever the flux is doing.',
            },
            {
              do: 'Push the magnet in twice as fast',
              ask: 'Compared with the first push, the pulse is…',
              replies: ['Twice as tall and half as long', 'The same height, twice as long', 'Half as tall'],
              right: 0,
              why: 'emf = −N dΦ/dt, so twice the rate gives twice the voltage. The total flux change is the same, so the pulse is half as long. Its area stays equal.',
            },
            {
              do: 'Swap in a coil with twice the turns',
              see: 'Every pulse doubles in height. Each turn adds its own emf in series: emf = N × dΦ/dt. Generators are wound with thousands of turns for this reason.',
            },
          ],
          record: 'In your own words: why did holding the magnet still give no voltage, however strong it was?',
          after: 'A generator is this experiment run on a loop. Steam or water keeps the flux changing, and power flows.',
        },
      },
      {
        say: 'Now turn Faraday on the coil itself. Its current makes flux through its own turns. Change the current and a voltage appears. That is inductance.',
        board: {
          title: 'Inductance',
          lines: [
            'L = N Φ ÷ I           unit: henry (H)',
            'v = L di/dt           (EE 201’s inductor law)',
            'Solenoid:  L = μ₀ N² A ÷ ℓ',
            'Example: N = 100, Φ = 50 µWb at 0.5 A:  L = 10 mH',
            'Energy stored:  U = ½ L I²',
          ],
        },
      },
      { say: 'A coil stores energy in its field. Cut its current suddenly and di/dt is huge, so it throws a voltage spike. An ignition coil does that on purpose.' },
      { say: 'Two coils sharing flux couple by mutual inductance. That is the transformer, which EE 302 builds on. Motors and relays use a diode to catch the spike.' },
      {
        check: {
          ask: 'A 10 mH inductor’s current rises steadily from 0 to 2 A in 4 ms. What voltage is across it?',
          replies: ['0.05 V', '20 V', '5 V', '0.5 V'],
          right: 2,
          why: 'di/dt = 2 A ÷ 0.004 s = 500 A/s. v = L di/dt = 0.010 × 500 = 5 V. If you dropped the milli in mH you got 5,000 V.',
        },
      },
      {
        solve: {
          title: 'Field beside a power cord',
          prompt: 'A long straight wire carries 10 A. What is the size of the magnetic field 5 cm from it? Use μ₀ = 4π × 10⁻⁷ T·m/A. Give the answer in microteslas.',
          answer: 40,
          tolerance: 0.4,
          unit: 'µT',
          hints: [
            'Use B = μ₀ I ÷ (2π r), which is 2 × 10⁻⁷ × I ÷ r in teslas. Convert 5 cm to 0.05 m.',
            'B = 2 × 10⁻⁷ × 10 ÷ 0.05 = 4 × 10⁻⁵ T. One microtesla is 10⁻⁶ T.',
          ],
          solution: 'B = μ₀I ÷ (2πr) = (2 × 10⁻⁷)(10) ÷ 0.05 = 4 × 10⁻⁵ T = 40 µT. That is about Earth’s own field, so a compass sitting near that wire would swing.',
          after: 'And it falls as one over r. Move the compass to 10 cm and the wire’s field is halved.',
        },
      },
      {
        solve: {
          title: 'A field switched off',
          prompt: 'A 500-turn coil has a square loop 10 cm on a side, held face-on in a uniform 0.2 T field. The field switches off in 0.05 s. What average emf is induced?',
          answer: 20,
          tolerance: 0.2,
          unit: 'V',
          hints: [
            'Flux per turn is B × A = 0.2 T × 0.01 m². Its change is that whole amount, since it goes to zero.',
            'ΔΦ = 0.002 Wb. emf = N ΔΦ ÷ Δt = 500 × 0.002 ÷ 0.05.',
          ],
          solution: 'Area = 0.1 × 0.1 = 0.01 m². ΔΦ = 0.2 × 0.01 = 0.002 Wb. emf = N ΔΦ ÷ Δt = 500 × 0.002 ÷ 0.05 = 20 V, in the direction that tries to keep the field up.',
          after: 'More turns, or a faster change, and the voltage rises. That is the whole recipe for a generator.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a strong magnet dropped down a copper pipe fall slowly, though copper is not magnetic?',
          look: ['flux', 'induced', 'current', 'oppose', 'Lenz'],
          model: 'As the magnet falls, the flux through each ring of pipe changes, so Faraday’s law induces swirling currents. By Lenz’s law their fields oppose the magnet’s motion, so it is pulled back as it falls. Its energy ends up as heat in the copper.',
        },
      },
      { pause: PAUSE },
      { say: 'To keep: currents make B, a changing flux makes voltage, and a coil’s voltage is L times di/dt.' },
    ],
    recap: [
      'A long wire makes B = μ₀I/(2πr). A solenoid makes B = μ₀nI inside. Both come from Ampère’s law with a symmetric loop.',
      'Faraday’s law: emf = −N dΦ/dt. No change in flux means no voltage. The minus sign is Lenz’s law.',
      'Inductance L = NΦ/I gives v = L di/dt and stored energy ½LI². A broken coil current throws a spike.',
      'A force acts on a moving charge or a current in a field: F = qv × B, F = BIL. That is the motor.',
    ],
    words: [
      { term: 'tesla', means: 'the unit of magnetic field B; Earth’s field is about 50 microteslas' },
      { term: 'magnetic flux', means: 'B times area, through a loop, in webers' },
      { term: 'Faraday’s law', means: 'induced emf equals minus the number of turns times the rate of change of flux' },
      { term: 'Lenz’s law', means: 'the induced current’s field opposes the change in flux that made it' },
      { term: 'inductance', means: 'flux linkage per amp, in henries; a coil’s voltage is L di/dt' },
      { term: 'solenoid', means: 'a long coil of wire; inside it B = μ₀nI' },
    ],
    homework: {
      deed: 'Induce a voltage with a magnet and a coil of wire',
      how: 'Wind about 100 turns of thin wire on a cardboard tube and tape the ends to a cheap multimeter set to its lowest DC voltage range. Push a strong magnet in and out at different speeds. Write down what the meter shows each time. No coil handy? PhET Faraday’s Electromagnetic Lab does the same.',
      link: 'https://phet.colorado.edu/en/simulations/faradays-law',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ee301-3',
    title: 'Maxwell’s Equations and Electromagnetic Waves',
    minutes: 14,
    goals: [
      'Say what each of Maxwell’s four equations means in plain words',
      'Explain how changing fields sustain each other as a wave',
      'Use c = fλ and the relation between E and B for a wave',
    ],
    steps: [
      {
        say: 'Today the four laws come together. By 1860 each was known alone. Maxwell tidied them, spotted a hole and fixed it. The fix predicted light.',
        board: {
          title: 'EE 301 · Lesson 3: Maxwell’s equations',
          lines: [
            'Four laws, written together',
            'One missing term, added in the 1860s',
            'Changing E and changing B sustain each other',
            'The result is a wave at the speed of light',
          ],
        },
      },
      {
        say: 'Here they are in integral form, the version you can read as pictures. Each gets a line of plain English on the next slides.',
        board: {
          title: 'Maxwell’s four equations',
          lines: [
            '1  Gauss:        ∮E·dA = Q ÷ ε₀',
            '2  No monopoles: ∮B·dA = 0',
            '3  Faraday:      ∮E·dl = −dΦ_B/dt',
            '4  Ampère–Maxwell: ∮B·dl = μ₀ (I + ε₀ dΦ_E/dt)',
          ],
        },
      },
      { say: 'Equation one: electric charge is the source of electric field. Field lines begin on positive charge and end on negative. You met it last lesson.' },
      { say: 'Equation two: magnetic field lines never begin or end. They close into loops. Cut a magnet in half and you get two magnets, never a lone pole.' },
      { say: 'Equation three is Faraday’s law. A changing magnetic flux makes an electric field that circles around it. That runs every generator.' },
      {
        say: 'Equation four. Ampère said current makes B circle around it. But a charging capacitor has current in its wires and none across the gap.',
      },
      { say: 'Between the plates E is changing. Maxwell added a term for that: a changing E makes B circle, just as current does. Without it the law breaks.' },
      {
        check: {
          ask: 'Which of Maxwell’s equations says that no isolated magnetic charge exists?',
          replies: ['Gauss’s law for E', 'Gauss’s law for B, ∮B·dA = 0', 'Faraday’s law', 'The Ampère–Maxwell law'],
          right: 1,
          why: 'If a north pole could exist alone, field lines would start on it and the flux out of a closed surface would not be zero. ∮B·dA = 0 says the lines only ever close into loops.',
        },
      },
      { say: 'Now see the symmetry. A changing B makes an E. A changing E makes a B. In empty space, each one keeps making the other.' },
      {
        say: 'Maxwell worked out what such a disturbance does. It travels, at a speed set only by the two constants μ₀ and ε₀.',
        board: {
          title: 'The speed of the wave',
          lines: [
            'c = 1 ÷ √(μ₀ ε₀)',
            'μ₀ = 1.257 × 10⁻⁶,  ε₀ = 8.854 × 10⁻¹²',
            'μ₀ε₀ = 1.113 × 10⁻¹⁷  →  √ = 3.336 × 10⁻⁹',
            'c = 2.998 × 10⁸ m/s',
            'The measured speed of light',
          ],
        },
      },
      { say: 'That matched the measured speed of light, so light is an electromagnetic wave. Hertz made radio waves in his lab in the 1880s and confirmed it.' },
      {
        say: 'A plane wave in free space has a clean structure. E and B are at right angles to each other and to the travel direction, and rise and fall together.',
        board: {
          title: 'Anatomy of a wave',
          lines: [
            'E ⊥ B ⊥ direction of travel',
            'E and B in step (in phase)',
            'E = c B     (sizes, in free space)',
            'c = f λ',
            'Energy flows along E × B (Poynting vector)',
          ],
        },
      },
      {
        check: {
          ask: 'A wave in free space has an electric field amplitude of 150 V/m. How is its magnetic field amplitude found?',
          replies: ['B = E × c, about 4.5 × 10¹⁰ T', 'B = E ÷ c, about 0.5 µT', 'B = E, 150 T', 'B = E ÷ c², about 1.7 × 10⁻¹⁵ T'],
          right: 1,
          why: 'In free space E = cB, so B = E ÷ c = 150 ÷ (3 × 10⁸) = 5 × 10⁻⁷ T = 0.5 µT. B is tiny in tesla because c is huge.',
        },
      },
      {
        say: 'They are all the same wave, told apart by frequency: radio, Wi-Fi, heat, light, X-rays. And c = f × λ turns frequency into wavelength.',
        board: {
          title: 'The electromagnetic spectrum',
          lines: [
            'AM radio  ~1 MHz  → 300 m',
            'FM radio  100 MHz → 3 m',
            'Wi-Fi  2.4 GHz → 12.5 cm',
            'Visible light  400–700 nm  (about 430–750 THz)',
            'Then ultraviolet, X-rays, gamma rays',
          ],
        },
      },
      {
        say: 'Waves carry power, and intensity goes as the square of E. Sunlight on a clear day delivers about a thousand watts per square meter.',
        board: {
          title: 'Intensity',
          lines: [
            'I = ½ ε₀ c E₀²      (watts per m²)',
            'Sunlight, 1,000 W/m²:  E₀ ≈ 870 V/m',
            'B₀ = E₀ ÷ c ≈ 2.9 µT',
            'A point source spreads over 4π r²:  I = P ÷ 4π r²',
          ],
        },
      },
      {
        check: {
          ask: 'A radar pulse bounces off the Moon, 384,000 km away. About how long until you hear the echo?',
          replies: ['0.13 s', '1.3 s', '2.6 s', '26 s'],
          right: 2,
          why: 'The pulse travels out and back: 768,000 km. At 300,000 km/s that takes 768,000 ÷ 300,000 ≈ 2.6 s. The one-way trip alone would be 1.3 s.',
        },
      },
      {
        solve: {
          title: 'The wavelength of an FM station',
          prompt: 'A radio station broadcasts at 100 MHz. What is the wavelength of its signal, in meters? Use c = 3 × 10⁸ m/s.',
          answer: 3,
          tolerance: 0.02,
          unit: 'm',
          hints: [
            'Use c = f λ, so λ = c ÷ f. Change 100 MHz to hertz: 100 × 10⁶ Hz.',
            'λ = 3 × 10⁸ ÷ 1 × 10⁸.',
          ],
          solution: 'λ = c ÷ f = (3 × 10⁸ m/s) ÷ (100 × 10⁶ Hz) = 3 m. That is why FM receivers can get away with a rod near a meter and a half long, half a wavelength.',
          after: 'Keep that 3 m. The last lesson uses it to size an antenna.',
        },
      },
      {
        solve: {
          title: 'The magnetic field of a wave',
          prompt: 'A plane wave in free space has an electric field amplitude of 300 V/m. What is its magnetic field amplitude, in microteslas? Use c = 3 × 10⁸ m/s.',
          answer: 1,
          tolerance: 0.01,
          unit: 'µT',
          hints: [
            'In free space E = c B, so B = E ÷ c.',
            'B = 300 ÷ (3 × 10⁸) = 1 × 10⁻⁶ T.',
          ],
          solution: 'B = E ÷ c = 300 V/m ÷ (3 × 10⁸ m/s) = 1 × 10⁻⁶ T = 1 µT. Its intensity would be ½ε₀cE₀² ≈ 120 W/m², about an eighth of full sunlight.',
          after: 'Both fields carry energy in equal measure. Electric and magnetic parts are always a matched pair.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a wave travel through empty space with nothing to wave in?',
          look: ['changing', 'electric', 'magnetic', 'each other', 'field'],
          model: 'The wave is made of the fields themselves. A changing electric field creates a magnetic field, and a changing magnetic field creates an electric field, so the two keep regenerating each other along the direction of travel. No medium is needed.',
        },
      },
      { pause: PAUSE },
      { say: 'One line to keep: four equations, one added term, and out comes a wave at the speed of light. Everything wireless is an application.' },
    ],
    recap: [
      'Maxwell’s equations: charge makes E; there are no magnetic charges; a changing flux of B makes E; current and a changing flux of E make B.',
      'Maxwell’s added term, the changing E, lets the fields sustain each other as a wave at c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s.',
      'In a free-space wave E and B are perpendicular to each other and to the travel direction, in phase, with E = cB.',
      'Frequency and wavelength are tied by c = fλ. Radio, Wi-Fi, light and X-rays are one wave at different frequencies.',
    ],
    words: [
      { term: 'Maxwell’s equations', means: 'the four laws governing E and B: Gauss for E, Gauss for B, Faraday, Ampère–Maxwell' },
      { term: 'displacement current', means: 'Maxwell’s added term: a changing electric field acts like a current in making B' },
      { term: 'electromagnetic wave', means: 'self-sustaining E and B fields traveling together at the speed of light' },
      { term: 'wavelength', means: 'the distance one cycle of a wave covers: λ = c ÷ f' },
      { term: 'Poynting vector', means: 'E × B ÷ μ₀: the direction and rate of a wave’s energy flow per area' },
      { term: 'spectrum', means: 'all electromagnetic waves ordered by frequency, from radio to gamma rays' },
    ],
    homework: {
      deed: 'Convert five frequencies you use daily into wavelengths',
      how: 'Look up the frequencies of your Wi-Fi network (2.4 or 5 GHz), a local FM station, your phone’s cell band, a microwave oven (about 2.45 GHz) and red light. Use λ = c ÷ f for each. Write the five in a table and note which wavelength is closest to the size of an everyday object.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ee301-4',
    title: 'Transmission Lines and Antennas',
    minutes: 14,
    goals: [
      'Say when a wire must be treated as a transmission line',
      'Find the characteristic impedance and reflection coefficient of a line',
      'Size a dipole antenna for a given frequency',
    ],
    steps: [
      {
        say: 'Everything so far leads here: guiding a wave along a cable, and letting it go into the air. These are the last two links of every wireless system.',
        board: {
          title: 'EE 301 · Lesson 4: Lines and antennas',
          lines: [
            'A long wire is a transmission line',
            'Z₀ and reflections at the end',
            'Antennas launch the wave into space',
            'Dipoles, gain and the cost of distance',
          ],
        },
      },
      {
        say: 'When is a wire more than a wire? When a signal takes a real fraction of its period to cross it. Rule of thumb: over a tenth of a wavelength.',
        board: {
          title: 'When is a wire a line?',
          lines: [
            'Length > λ ÷ 10  →  treat it as a transmission line',
            '60 Hz:  λ = 5,000 km, so house wiring is just wire',
            '1 GHz:  λ = 30 cm in air, so a 3 cm trace is borderline',
            'Slower in cable: λ is shorter there',
          ],
        },
      },
      {
        say: 'Two conductors side by side, coax or a pair, guide a wave between them. Each meter has a little series inductance and a little shunt capacitance.',
        board: {
          title: 'Per-meter parameters',
          lines: [
            'Series inductance L′ (H/m), shunt capacitance C′ (F/m)',
            'Z₀ = √(L′ ÷ C′)',
            'Speed on the line:  v = 1 ÷ √(L′ C′)',
            'Example: L′ = 250 nH/m, C′ = 100 pF/m',
            'Z₀ = 50 Ω,  v = 2 × 10⁸ m/s',
          ],
        },
      },
      { say: 'Z₀ is not the wire’s resistance. It is the voltage-to-current ratio of a wave going one way. A pulse sees a 50 Ω cable as 50 Ω at any length.' },
      { say: 'Common values: 50 Ω for lab gear and radios, 75 Ω for cable TV, about 100 Ω for Ethernet pairs. Polyethylene coax runs at about two thirds of c.' },
      {
        say: 'At the far end, a load equal to Z₀ absorbs the wave whole. Any other load can’t take the wave’s voltage-to-current ratio, so part reflects.',
        board: {
          title: 'Reflection coefficient',
          lines: [
            'Γ = (Z_L − Z₀) ÷ (Z_L + Z₀)',
            'Matched Z_L = Z₀:  Γ = 0',
            'Open end:  Γ = +1     Short:  Γ = −1',
            'Example: 50 Ω line, 150 Ω load: Γ = 100 ÷ 200 = 0.5',
            'VSWR = (1+|Γ|)÷(1−|Γ|) = 3 here;  power back = Γ² = 25%',
          ],
        },
      },
      {
        check: {
          ask: 'A pulse travels down a 50 Ω line whose far end is shorted. What reflects back?',
          replies: ['An inverted pulse of the same size', 'A pulse of the same sign and size', 'Nothing, a short absorbs it', 'A pulse half as large and inverted'],
          right: 0,
          why: 'A short forces the voltage to zero. Γ = (0 − 50) ÷ (0 + 50) = −1. The reflection is inverted and full size, so it cancels the incoming pulse at the short.',
        },
      },
      { say: 'Engineers also quote the standing wave ratio, VSWR. A perfect match is 1, and bigger is worse. A ratio of 2 reflects about 11% of the power.' },
      { say: 'Reflections matter. On a fast digital line they ring and corrupt bits. In a radio they can overheat the transmitter. The fix is a termination of Z₀.' },
      {
        lab: {
          title: 'Echoes in a cable',
          at: 1,
          intro: 'Come over to the circuit bench. Imani has a fast pulse generator, a scope and a spool of 50 Ω coax. This is time-domain reflectometry.',
          steps: [
            {
              do: 'Send a step down 10 m of coax, far end open',
              ask: 'The wave moves at 2 × 10⁸ m/s. What delay will the echo show?',
              replies: ['100 ns', '50 ns', '10 ns'],
              right: 0,
              why: 'The pulse goes 10 m out and 10 m back: 20 m. Time = distance ÷ speed = 20 ÷ (2 × 10⁸) = 10⁻⁷ s = 100 ns.',
            },
            {
              do: 'Watch the open end’s echo',
              see: 'A second step of the same sign rides on the first and the level climbs to double. Γ = +1 at an open end: everything comes back, same sign.',
            },
            {
              do: 'Short the far end with a clip',
              see: 'The echo is inverted and cancels the step: after the delay the level falls to zero. That is Γ = −1, a short.',
            },
            {
              do: 'Terminate the far end with 50 Ω',
              see: 'One clean step and no echo. All the energy went into the resistor. A matched line has Γ = 0. This is how digital designers stop ringing.',
            },
            {
              do: 'Check a spool of unknown length: echo at 50 ns',
              ask: 'How long is the cable?',
              replies: ['10 m', '2.5 m', '5 m'],
              right: 2,
              why: '50 ns is the round trip. The wave went out and back at 2 × 10⁸ m/s: 2 × 10⁸ × 50 × 10⁻⁹ = 10 m total, so the cable is 5 m.',
            },
          ],
          record: 'In your own words: what tells you at a glance whether the far end is open, shorted or matched?',
          after: 'Telephone and power crews use this to find a cut in a buried cable. The echo’s time says where.',
        },
      },
      {
        say: 'An antenna is a line that opens out into space. A changing current sheds a wave. The line brings the power, and the antenna launches it.',
      },
      {
        say: 'The classic is the half-wave dipole: two rods, each a quarter wavelength, fed in the middle. In practice it is cut about 5% short.',
        board: {
          title: 'Half-wave dipole',
          lines: [
            'Length ≈ λ ÷ 2   (cut to about 0.95 × λ ÷ 2)',
            'Feed impedance ≈ 73 Ω in free space',
            'Pattern: a doughnut around the rod, nothing off its ends',
            'Gain 2.15 dBi over an isotropic radiator',
            'Quarter-wave whip on a ground plane: about 36 Ω',
          ],
        },
      },
      { say: 'Gain does not make power. It steers it. A dish or a Yagi squeezes the doughnut into a beam. Add 3 dB and the intensity in that direction doubles.' },
      {
        say: 'Then distance. A wave spreads over a bigger sphere, so power falls with distance squared. A small isotropic antenna at higher frequency catches less.',
        board: {
          title: 'Free-space path loss',
          lines: [
            'FSPL (dB) = 92.45 + 20 log₁₀ f(GHz) + 20 log₁₀ d(km)',
            'Doubling distance: +6 dB of loss',
            'Doubling frequency: +6 dB (isotropic antennas)',
            'Example: 1 GHz, 1 km → 92.45 dB',
          ],
        },
      },
      {
        check: {
          ask: 'A Wi-Fi signal at 2.4 GHz has λ of 12.5 cm. How long is an ideal quarter-wave antenna for it?',
          replies: ['About 3.1 cm', 'About 12.5 cm', 'About 6.2 cm', 'About 31 cm'],
          right: 0,
          why: 'A quarter wave is 12.5 ÷ 4 = 3.125 cm. That is why the antennas in laptops and phones are tiny: the wavelength is small at gigahertz.',
        },
      },
      {
        check: {
          ask: 'You move a receiver from 1 km away to 2 km, keeping the same antennas and frequency. How much more path loss do you get?',
          replies: ['About 3 dB', 'About 6 dB', 'About 12 dB', 'About 20 dB'],
          right: 1,
          why: 'The loss goes as 20 log₁₀ of the distance. 20 log₁₀(2) = 6.02 dB. Double the distance, quarter the power. Every 6 dB is a factor of four in power.',
        },
      },
      {
        solve: {
          title: 'The impedance of a line',
          prompt: 'A cable has 250 nH of inductance and 100 pF of capacitance per meter. What is its characteristic impedance?',
          answer: 50,
          tolerance: 0.5,
          unit: 'Ω',
          hints: [
            'Z₀ = √(L′ ÷ C′). Put both in base units: 250 × 10⁻⁹ H/m and 100 × 10⁻¹² F/m.',
            'L′ ÷ C′ = 250 × 10⁻⁹ ÷ 100 × 10⁻¹² = 2,500. Take the square root.',
          ],
          solution: 'Z₀ = √(L′ ÷ C′) = √(250 × 10⁻⁹ ÷ 100 × 10⁻¹²) = √2,500 = 50 Ω. The wave speed is 1 ÷ √(L′C′) = 2 × 10⁸ m/s, two thirds the speed of light.',
          after: 'That is a standard 50 Ω coax. The numbers describe geometry, not length.',
        },
      },
      {
        solve: {
          title: 'A mismatch on a 50 Ω line',
          prompt: 'A 50 Ω line feeds a 150 Ω load. What is the reflection coefficient Γ?',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'Γ = (Z_L − Z₀) ÷ (Z_L + Z₀). Here Z_L = 150 Ω and Z₀ = 50 Ω.',
            'Γ = (150 − 50) ÷ (150 + 50) = 100 ÷ 200.',
          ],
          solution: 'Γ = (150 − 50) ÷ (150 + 50) = 100 ÷ 200 = 0.5. The reflected power is Γ² = 25%, and the VSWR is (1 + 0.5) ÷ (1 − 0.5) = 3.',
          after: 'A quarter of the power comes back, so a radio feeding this load would want a matching network.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a load that is not equal to Z₀ send part of the wave back?',
          look: ['ratio', 'voltage', 'current', 'reflect', 'load'],
          model: 'A wave on the line carries voltage and current in the fixed ratio Z₀. A load that wants a different ratio cannot absorb the wave as it comes, so the difference goes back down the line as a reflected wave. Only Z_L = Z₀ absorbs everything.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the class. Fields, flux, waves, lines and antennas. You can now follow a signal from a wire into the sky and back.' },
    ],
    recap: [
      'A wire longer than about λ/10 behaves as a transmission line, with characteristic impedance Z₀ = √(L′/C′) and wave speed 1/√(L′C′).',
      'A load that differs from Z₀ reflects part of the wave: Γ = (Z_L − Z₀)/(Z_L + Z₀). Open is +1, short is −1, matched is 0.',
      'A half-wave dipole is about λ/2 long, fed at 73 Ω, and radiates in a doughnut. Gain steers power but never creates it.',
      'Free-space path loss rises 6 dB each time distance doubles, and, for isotropic antennas, each time frequency doubles.',
    ],
    words: [
      { term: 'transmission line', means: 'two conductors that guide a wave, where the wire’s length matters to the signal' },
      { term: 'characteristic impedance', means: 'Z₀ = √(L′/C′), the voltage-to-current ratio of a wave on the line' },
      { term: 'reflection coefficient', means: 'Γ = (Z_L − Z₀)/(Z_L + Z₀): the fraction of the wave’s voltage that comes back' },
      { term: 'VSWR', means: 'voltage standing wave ratio; 1 is a perfect match, larger is worse' },
      { term: 'dipole', means: 'an antenna of two rods fed in the middle; the half-wave dipole is about λ/2 long' },
      { term: 'path loss', means: 'power lost as a wave spreads out over distance; 6 dB for every doubling of distance' },
    ],
    homework: {
      deed: 'Work out the antenna length for three signals you use',
      how: 'Pick three frequencies from your life: an FM station, your Wi-Fi band and your phone’s cell band. For each, find the wavelength (λ = c ÷ f) and the length of a half-wave and a quarter-wave antenna. Then look at a real antenna on a router, radio or car, and say which one it most resembles.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A closed surface encloses a net charge of +4 nC. Using Gauss’s law, what is the net electric flux out of it?',
    replies: ['4 N·m²/C', '36 N·m²/C', 'About 450 N·m²/C', 'Zero, since charges inside cannot make flux'],
    right: 2,
    why: 'Flux = Q ÷ ε₀ = 4 × 10⁻⁹ ÷ 8.85 × 10⁻¹² ≈ 452 N·m²/C. Only the enclosed charge counts, whatever the surface’s shape.',
  },
  {
    ask: 'A 1 µC point charge sits in air. What is the size of the field 3 m away? (k = 9 × 10⁹ N·m²/C².)',
    replies: ['1,000 N/C', '3,000 N/C', '9,000 N/C', '333 N/C'],
    right: 0,
    why: 'E = kQ ÷ r² = 9 × 10⁹ × 10⁻⁶ ÷ 9 = 1,000 N/C. Squaring the distance gives 9, not 3.',
  },
  {
    ask: 'A charged parallel-plate capacitor stays connected to its battery while you pull the plates to twice the gap. What happens to its stored charge?',
    replies: ['It doubles', 'It halves', 'It stays the same', 'It drops to zero'],
    right: 1,
    why: 'C = ε₀A ÷ d halves when d doubles. The battery holds V fixed, so Q = CV halves too, and the extra charge flows back to the battery.',
  },
  {
    ask: 'Compared with the field 2 cm from a long straight wire carrying current, how strong is the field 4 cm from it?',
    replies: ['One quarter as strong', 'Four times as strong', 'The same', 'Half as strong'],
    right: 3,
    why: 'Around a long wire B = μ₀I ÷ (2πr). It falls as 1 over r, not 1 over r². Twice the distance gives half the field.',
  },
  {
    ask: 'A 50-turn coil sees the flux through it fall from 3 mWb to 1 mWb in 0.01 s. What average emf is induced?',
    replies: ['1 V', '5 V', '10 V', '100 V'],
    right: 2,
    why: 'emf = N ΔΦ ÷ Δt = 50 × 0.002 Wb ÷ 0.01 s = 10 V. A mistake with milli (mWb) would put you a factor of a thousand off.',
  },
  {
    ask: 'A 50 mH inductor’s current rises steadily at 100 A/s. What voltage is across it?',
    replies: ['5 V', '0.5 V', '5,000 V', '2,000 V'],
    right: 0,
    why: 'v = L di/dt = 0.050 H × 100 A/s = 5 V. Treating mH as H would give 5,000 V.',
  },
  {
    ask: 'What did Maxwell add to Ampère’s law, and why did it matter?',
    replies: [
      'The magnetic monopole, so that B had sources',
      'A term for a changing electric field, which also makes B and let waves exist',
      'A minus sign, so currents oppose each other',
      'A speed-of-light constant, so that c was measured',
    ],
    right: 1,
    why: 'Maxwell added the changing electric field as a source of B. With it, a changing E makes B and a changing B makes E, so the pair can sustain itself as a wave at c.',
  },
  {
    ask: 'A radio signal has a frequency of 300 MHz. What is its wavelength in free space?',
    replies: ['0.1 m', '10 m', '3 m', '1 m'],
    right: 3,
    why: 'λ = c ÷ f = 3 × 10⁸ ÷ 3 × 10⁸ = 1 m. A quick check: 100 MHz is 3 m, so three times the frequency is a third of the wavelength.',
  },
  {
    ask: 'A 50 Ω transmission line feeds a 75 Ω load. What is the reflection coefficient?',
    replies: ['0.5', '0.67', '0.2', '1.5'],
    right: 2,
    why: 'Γ = (75 − 50) ÷ (75 + 50) = 25 ÷ 125 = 0.2. Only 0.2² = 4% of the power reflects. A small mismatch is usually fine.',
  },
  {
    ask: 'What is the ideal length of a half-wave dipole for a 150 MHz signal?',
    replies: ['1 m', '2 m', '0.5 m', '4 m'],
    right: 0,
    why: 'λ = 3 × 10⁸ ÷ 150 × 10⁶ = 2 m. Half of that is 1 m. In practice it is cut about 5% shorter, near 0.95 m.',
  },
];
