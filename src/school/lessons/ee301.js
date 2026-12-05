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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ee301-5',
    title: 'Field Practice: Superposition, Symmetry and Capacitors',
    minutes: 14,
    goals: [
      'Add the fields of several charges with signs, and find where they cancel',
      'Pick the right Gauss surface for a line or a shell of charge',
      'Combine capacitors in series and parallel and check the answer',
    ],
    steps: [
      {
        say: 'Unit two is practice: the same ideas on harder cases, until you are sure. Today: several charges, symmetry and capacitors.',
        board: {
          title: 'EE 301 · Lesson 5: Field practice',
          lines: [
            'Superposition with signs, on one axis',
            'Gauss surfaces: line and shell',
            'Capacitors in series and in parallel',
            'Checks that catch most mistakes',
          ],
        },
      },
      {
        say: 'Superposition on a line. Put +4 nC at x = 0 and −4 nC at x = 2 m. Pick +x as positive. Find each charge’s field at the point, with its own sign.',
        board: {
          title: 'Worked case: two charges',
          lines: [
            'E = kQ ÷ r² = 9×10⁹ × 4×10⁻⁹ ÷ r² = 36 ÷ r² N/C',
            'At x = 1 m: both arrows point +x',
            '+36 and +36  →  E = +72 N/C',
            'At x = 3 m: from + is +4 (away), from − is −36 (toward)',
            'E = 4 − 36 = −32 N/C, so 32 N/C toward −x',
          ],
        },
      },
      { say: 'The midpoint did not cancel. In unit one both charges were positive. Here they are opposite, so the arrows agree. Draw the arrows first.' },
      {
        check: {
          ask: 'In the case above, what is the field at x = 3 m, to the right of both charges?',
          replies: ['40 N/C toward +x', '32 N/C toward −x', '32 N/C toward +x', '4 N/C toward +x'],
          right: 1,
          why: 'The nearer charge is the negative one, 1 m away, so its 36 N/C pull toward −x beats the positive charge’s 4 N/C push. The net is −32 N/C. Adding the sizes instead of the signs gives the wrong answer.',
        },
      },
      {
        say: 'Sanity-check the direction: the nearer charge wins. If your answer disagrees with that, hunt for the sign slip.',
      },
      { say: 'That zero is a landmark: on one side of it the field points one way, on the other side the other way.' },
      {
        solve: {
          title: 'Where the field vanishes',
          prompt: 'A +3 nC charge and a +12 nC charge sit 3 m apart. On the line between them, how far from the 3 nC charge is the field zero?',
          answer: 1,
          unit: 'm',
          hints: [
            'Between two positive charges the arrows oppose. Set kQ₁ ÷ x² = kQ₂ ÷ (3 − x)², and k cancels.',
            '3 ÷ x² = 12 ÷ (3 − x)². Take the square root of both sides: (3 − x) ÷ x = 2.',
          ],
          solution: 'The two fields oppose, so set 3 ÷ x² = 12 ÷ (3 − x)². Then (3 − x) ÷ x = √4 = 2, so 3 − x = 2x and x = 1 m. Check: at 1 m, 3 ÷ 1 = 3 and at 2 m, 12 ÷ 4 = 3. The zero sits nearer the weaker charge.',
          after: 'The zero is always closer to the smaller charge. If you got a point nearer the big one, the algebra slipped.',
        },
      },
      { say: 'Gauss is the shortcut when the shape is symmetric. Choose a surface where E is constant, and the integral turns into a product.' },
      {
        say: 'Gauss again, two new shapes. A long line of charge, λ per meter: draw a cylinder round it. Only the curved wall counts, area 2πrL.',
        board: {
          title: 'Two more Gauss results',
          lines: [
            'Line:  E × 2πrL = λL ÷ ε₀   →   E = λ ÷ (2π ε₀ r) = 2kλ ÷ r',
            'Falls as 1/r, not 1/r²',
            '1 nC/m at 0.5 m:  E = 2 × 9×10⁹ × 10⁻⁹ ÷ 0.5 = 36 N/C',
            'Shell Q, radius R:  inside E = 0',
            'Outside it acts like a point charge: E = kQ ÷ r²',
          ],
        },
      },
      {
        check: {
          ask: 'A thin spherical shell carries +2 nC, radius 0.1 m. What is E at r = 0.05 m, inside the shell?',
          replies: ['Zero', '3,600 N/C', '7,200 N/C', '1,800 N/C'],
          right: 0,
          why: 'A Gauss sphere of radius 0.05 m inside the shell encloses no charge, so the flux is zero and, by symmetry, so is E. The 7,200 N/C value would be kQ ÷ r² applied wrongly inside the shell.',
        },
      },
      { say: 'Don’t use 1/r² for everything. The exponent follows the surface: a sphere grows as r², a cylinder as r, a flat sheet not at all.' },
      { say: 'Next, capacitors. The same geometric thinking applies: a capacitor is just two conductors and the field between them.' },
      {
        say: 'Capacitors. In parallel they add. In series the reciprocals add, so the total is below the smallest, and each holds the same charge.',
        board: {
          title: 'Capacitor combinations',
          lines: [
            'Parallel:  C = C₁ + C₂',
            'Series:  1/C = 1/C₁ + 1/C₂,  or  C = C₁C₂ ÷ (C₁ + C₂)',
            '4 µF and 12 µF in series:  48 ÷ 16 = 3 µF',
            'In series the charge Q is common; V splits as 1/C',
            'Plates:  C = ε₀ε_r A ÷ d',
          ],
        },
      },
      {
        check: {
          ask: 'You put a 100 nF capacitor in series with a 10 nF capacitor. What is close to the total?',
          replies: ['110 nF', '55 nF', '9.1 nF', '1 nF'],
          right: 2,
          why: 'C = (100 × 10) ÷ 110 = 9.09 nF. Series always gives less than the smaller part. If you got 110 nF, you used the parallel rule.',
        },
      },
      { say: 'Rather than trust algebra alone, let’s check the rules against a real meter at the circuit bench.' },
      {
        lab: {
          title: 'Capacitors in series and parallel',
          at: 1,
          intro: 'Circuit bench. Imani has two 100 nF ceramic capacitors and an LCR meter. We will check the rules against a real meter.',
          steps: [
            {
              do: 'Measure each capacitor on its own',
              see: 'They read 96 nF and 104 nF. Ceramics carry a tolerance, often ±10% or ±20%, so a reading near the label is normal.',
            },
            {
              do: 'Put the two in parallel and read',
              ask: 'About what will the meter show?',
              replies: ['About 50 nF', 'About 200 nF', 'About 100 nF'],
              right: 1,
              why: 'Parallel capacitances add: 96 + 104 = 200 nF. The plates’ areas simply add.',
            },
            {
              do: 'Now put them in series and read',
              ask: 'About what will the meter show?',
              replies: ['About 50 nF', 'About 200 nF', 'About 10 nF'],
              right: 0,
              why: 'C = (96 × 104) ÷ 200 = 49.9 nF. Series means the plate gap adds, so the capacitance halves.',
            },
            {
              do: 'Series a 100 nF with a 10 nF capacitor',
              see: 'The meter reads about 9 nF. The small capacitor dominates, just as the formula said.',
            },
          ],
          record: 'In your own words: how can you tell at a glance which rule, series or parallel, a pair of capacitors needs?',
          after: 'Always check one number with a meter if you can. A reading in the right range beats a calculation you only hope is right.',
        },
      },
      {
        solve: {
          title: 'Voltage across a series pair',
          prompt: 'A 4 µF and a 12 µF capacitor are in series across a 12 V supply. What is the voltage across the 4 µF capacitor?',
          answer: 9,
          unit: 'V',
          hints: [
            'First find the series capacitance: 4 × 12 ÷ 16 = 3 µF. Then the common charge Q = C V.',
            'Q = 3 µF × 12 V = 36 µC. The voltage on one capacitor is Q ÷ C. Use the 4 µF one.',
          ],
          solution: 'C_series = 48 ÷ 16 = 3 µF. Q = 3 µF × 12 V = 36 µC on each. V across 4 µF = 36 ÷ 4 = 9 V. Across 12 µF it is 36 ÷ 12 = 3 V. Check: 9 + 3 = 12 V.',
          after: 'The smaller capacitor takes the larger voltage. That is why series stacks of capacitors use balancing resistors.',
        },
      },
      { say: 'Notice that I checked the answer by adding the two voltages back to 12 V. Closing the loop like that costs five seconds.' },
      {
        note: {
          prompt: 'Write the three checks you will make on any field or capacitor answer before you trust it.',
          example: 'Direction by drawing arrows; one limit case (far away, or one charge only); units, including nano and micro.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice means being sure. Redo the two-charge case with the −4 nC moved to x = 4 m. If the arrows and your signs agree, you have the habit.' },
    ],
    recap: [
      'Add fields as signed vectors on a chosen axis; between like charges the zero lies nearer the weaker one.',
      'The exponent in E depends on the symmetry: a point or shell falls as 1/r², a long line as 1/r. Inside a shell E is zero.',
      'Capacitors in parallel add; in series the total is smaller than the smallest, the charge is common, and the smaller one takes more voltage.',
      'Check every answer by direction, by a limit case and by units; then compare with a meter when you can.',
    ],
    words: [
      { term: 'superposition', means: 'adding the fields of separate charges as vectors to get the total field' },
      { term: 'line charge', means: 'charge spread along a line, measured in coulombs per meter (λ)' },
      { term: 'shell', means: 'charge on a thin spherical surface; inside it the field is zero' },
      { term: 'series capacitors', means: 'capacitors in one chain; same charge on each, total less than the smallest' },
      { term: 'tolerance', means: 'how far a real part’s value may be from its label, such as ±10%' },
    ],
    homework: {
      deed: 'Make a foil-and-paper capacitor and calculate its capacitance',
      how: '1. Cut two sheets of aluminum foil about 20 cm × 20 cm and a sheet of printer paper slightly bigger. 2. Stack foil, paper, foil, with no foil edges touching, and measure the paper’s thickness (a ream of 500 sheets is about 5 cm, so a sheet is about 0.1 mm). 3. Compute C = ε₀ ε_r A ÷ d with ε_r near 3 for paper. 4. If you own a meter with a capacitance range, read the real value and compare. Never connect it to any supply. Photograph it with your calculation.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ee301-6',
    title: 'Magnetics Practice: Forces, Solenoids and Induced Voltage',
    minutes: 14,
    goals: [
      'Compute the force on a wire and the field inside a solenoid with the right units',
      'Find the voltage induced in a moving rod and in a spinning coil',
      'Use L di/dt to predict the spike when a coil is switched off',
    ],
    steps: [
      {
        say: 'Now magnetic fields. You know Ampère, Faraday and inductance. Today you use them on numbers, and learn where the unit slips hide.',
        board: {
          title: 'EE 301 · Lesson 6: Magnetics practice',
          lines: [
            'Force on a wire: F = B I L',
            'Solenoid field: B = μ₀ n I',
            'Induced voltage: moving rod, spinning coil',
            'The spike when a coil is switched off',
          ],
        },
      },
      {
        say: 'Force on a wire first. A straight wire of length L carrying current I across a field B feels F = B I L. It points at right angles to both.',
        board: {
          title: 'Force on a wire',
          lines: [
            'F = B I L sin θ    (θ = angle between wire and B)',
            'Example: B = 0.5 T, I = 2 A, L = 0.3 m, θ = 90°',
            'F = 0.5 × 2 × 0.3 = 0.3 N',
            'Wire along B: θ = 0, no force',
            'Direction: right-hand rule, I × B',
          ],
        },
      },
      { say: 'The right-hand rule gives the direction. Point your fingers along the current, curl them toward B, and your thumb shows the force.' },
      {
        say: 'A solenoid is a long coil. Inside, the field is nearly uniform: B = μ₀ n I, where n is turns per meter, not the total number of turns.',
        board: {
          title: 'The solenoid',
          lines: [
            'B = μ₀ n I,  μ₀ = 4π × 10⁻⁷ T·m/A',
            'n = N ÷ length.  1,000 turns on 0.5 m: n = 2,000 per m',
            'Air core, 2,000 /m, 2 A: B = 5.03 mT',
            'Iron core multiplies B by μ_r (often hundreds)',
            'Until it saturates, near 1.5–2 T',
          ],
        },
      },
      { say: 'Think of n as how crowded the turns are. A tightly wound coil gives a stronger field for the same current.' },
      {
        check: {
          ask: 'A 500-turn coil is wound on a 0.25 m tube. What is n for the formula B = μ₀ n I?',
          replies: ['500 turns per meter', '125 turns per meter', '2,000 turns per meter', '0.0005 turns per meter'],
          right: 2,
          why: 'n = N ÷ length = 500 ÷ 0.25 = 2,000 turns per meter. The most common slip is using the total 500 as n. The units tell you: n must be per meter.',
        },
      },
      { say: 'Unit slips are the real enemy: milliteslas, square centimeters, millihenries. Convert to base units before you multiply.' },
      {
        solve: {
          title: 'The field in a solenoid',
          prompt: 'A 1,000-turn air-core solenoid is 0.5 m long and carries 2 A. What is the field inside, in millitesla? Use μ₀ = 4π × 10⁻⁷.',
          answer: 5.03,
          tolerance: 0.05,
          unit: 'mT',
          hints: [
            'n = 1,000 ÷ 0.5 = 2,000 turns per meter. Then B = μ₀ n I with I = 2 A.',
            'B = 4π × 10⁻⁷ × 2,000 × 2 = 5.03 × 10⁻³ T. Convert to millitesla.',
          ],
          solution: 'n = 1,000 ÷ 0.5 = 2,000 per m. B = μ₀ n I = 4π × 10⁻⁷ × 2,000 × 2 = 5.03 × 10⁻³ T = 5.03 mT. Earth’s field is about 0.05 mT, so this coil is about a hundred times stronger.',
          after: 'Put an iron core in and the same current gives hundreds of times more. That is how an electromagnet lifts a car.',
        },
      },
      {
        say: 'Induced voltage, two cases. A rod sliding across a field makes emf = B L v. A spinning coil makes a peak emf = N B A ω.',
        board: {
          title: 'Two ways to induce voltage',
          lines: [
            'Moving rod:  emf = B L v   (0.2 T, 0.4 m, 5 m/s = 0.4 V)',
            'Spinning coil:  emf peak = N B A ω,  ω = 2π f',
            'N = 100, B = 0.2 T, A = 0.01 m², f = 60 Hz',
            'ω = 377 rad/s  →  emf peak = 75.4 V',
            'Twice as fast: twice the voltage and twice the frequency',
          ],
        },
      },
      {
        check: {
          ask: 'A generator coil spins twice as fast in the same field. What happens to the peak voltage and the frequency of its output?',
          replies: ['Voltage doubles, frequency stays', 'Voltage stays, frequency doubles', 'Both double', 'Both stay the same'],
          right: 2,
          why: 'Peak emf is N B A ω, so it rises with ω. The output’s frequency is the spin rate itself, so it doubles too. A wind turbine’s output swings in both for exactly this reason.',
        },
      },
      { say: 'Let’s see induced voltage with our own hands, at the demonstration table.' },
      {
        lab: {
          title: 'A hand-cranked generator',
          at: 0,
          intro: 'Demonstration table. There is a coil on a hand crank between two magnets, and a scope on the output. We will test the emf formula.',
          steps: [
            {
              do: 'Crank slowly and read the peak voltage',
              see: 'The scope shows a sine wave, peak about 1 V, a few cycles a second.',
            },
            {
              do: 'Crank twice as fast',
              ask: 'What happens to the scope trace?',
              replies: ['Peak doubles and the wave is twice as busy', 'Only the peak doubles', 'Only the frequency doubles'],
              right: 0,
              why: 'emf peak = N B A ω. Doubling ω doubles the peak, and the wave repeats twice as often.',
            },
            {
              do: 'Swap in a coil with twice the turns',
              ask: 'At the same speed, what is the new peak?',
              replies: ['Unchanged', 'Doubled', 'Four times as large'],
              right: 1,
              why: 'N sits in the formula once, so doubling the turns doubles the emf. Each turn adds its own induced voltage in series.',
            },
            {
              do: 'Stop cranking with the coil in a magnet’s gap',
              see: 'The trace goes flat. A steady flux induces nothing, only a changing flux does.',
            },
          ],
          record: 'In your own words: what are the three things you can change to make a generator’s voltage larger?',
          after: 'Every power plant in the world spins a coil or a magnet. The same formula sets the size of the generator.',
        },
      },
      {
        say: 'An inductor resists change: v = L di/dt. Cut the current fast and di/dt is huge, so the voltage is huge. That is a relay’s spike.',
        board: {
          title: 'The kickback spike',
          lines: [
            'v = L × di/dt',
            'Relay coil: L = 100 mH, I = 0.2 A, switched off in 20 µs',
            'v = 0.1 × 0.2 ÷ 20×10⁻⁶ = 1,000 V',
            'Cure: a diode across the coil, so current has a path',
            'Energy stored: ½ L I² = 2 mJ',
          ],
        },
      },
      { say: 'Real relay drivers carry this diode every time. Without it, the spike can destroy the transistor that switches the coil.' },
      {
        check: {
          ask: 'A diode is placed across a relay coil, backward to the supply. Why does it stop the spike when the switch opens?',
          replies: ['It stores the energy forever', 'It lets the coil’s current keep flowing in a loop through it', 'It raises the supply voltage', 'It stops the current at once'],
          right: 1,
          why: 'The coil insists on keeping its current. When the switch opens, the diode gives that current a path, so di/dt stays small and the voltage stays near 0.7 V. The energy dies away as heat.',
        },
      },
      {
        solve: {
          title: 'Peak voltage of a generator',
          prompt: 'A 100-turn coil of area 0.01 m² spins at 60 Hz in a 0.2 T field. What is the peak emf, in volts? Use ω = 2πf.',
          answer: 75.4,
          tolerance: 0.5,
          unit: 'V',
          hints: [
            'Peak emf = N B A ω. First find ω = 2π × 60 = 377 rad/s.',
            '100 × 0.2 × 0.01 × 377 = 0.2 × 377.',
          ],
          solution: 'ω = 2π × 60 = 377 rad/s. Peak emf = N B A ω = 100 × 0.2 T × 0.01 m² × 377 = 75.4 V. The rms value is the peak divided by √2, about 53 V.',
          after: 'Mind the area: in cm² you would have been out by a factor of ten thousand.',
        },
      },
      { say: 'Notice that three of today’s sums are one idea: a changing flux, or a changing current, makes a voltage. That is Faraday every time.' },
      {
        explain: {
          ask: 'In your own words: why does opening a switch in series with a coil make a large voltage, and what do engineers do about it?',
          look: ['current', 'change', 'inductor', 'di/dt', 'diode'],
          model: 'An inductor opposes any change in its current. Cut the current quickly and di/dt is huge, so v = L di/dt is huge. Engineers give the current a path, usually a diode across the coil, so it can decay slowly instead.',
        },
      },
      { pause: PAUSE },
      { say: 'Before you leave, run the three checks you wrote last time: direction, a limit case, units. They work on magnetics exactly as they did on fields.' },
    ],
    recap: [
      'F = B I L sin θ for a wire. For a solenoid B = μ₀ n I, with n in turns per meter; an iron core multiplies B until it saturates.',
      'Moving rod: emf = B L v. Spinning coil: peak emf = N B A ω. Doubling the speed doubles both the voltage and the frequency.',
      'v = L di/dt predicts the spike when a coil’s current is cut. A diode across the coil gives the current a path.',
      'Convert to base units first: tesla, meters, square meters, henries. Most wrong answers are a unit slip.',
    ],
    words: [
      { term: 'solenoid', means: 'a long coil of wire; inside, the magnetic field is nearly uniform' },
      { term: 'turns per meter', means: 'n, the number of turns divided by the coil’s length' },
      { term: 'motional emf', means: 'voltage induced in a conductor moving across a magnetic field: B L v' },
      { term: 'flyback diode', means: 'a diode across a coil that gives its current a path when the switch opens' },
      { term: 'saturation', means: 'the point where an iron core cannot carry more field and stops adding to it' },
    ],
    homework: {
      deed: 'Measure a magnet’s field against distance with your phone',
      how: '1. Install a free magnetometer app (your phone has a magnetic sensor; many sensor apps show it in µT). 2. Read Earth’s field at home; it is usually 25–65 µT. 3. Hold a small fridge magnet at 2, 4 and 8 cm from the phone’s sensor (check where it sits) and write each reading minus Earth’s. 4. A magnet’s field falls roughly as 1/r³, so each doubling should cut it to about an eighth. Compare and note why yours differs. If the reading maxes out, start farther away. Keep magnets away from cards and from anyone with a pacemaker.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ee301-7',
    title: 'Wave Practice: Speed, Decibels and Field Strength',
    minutes: 14,
    goals: [
      'Find the wavelength of a signal inside a circuit-board material',
      'Convert between watts, milliwatts, dB and dBm and add gains correctly',
      'Turn a wave’s intensity into its electric field strength',
    ],
    steps: [
      {
        say: 'Today the wave gets engineers’ numbers: speed in a material, decibels, and field strength. Then you will measure a delay in a cable.',
        board: {
          title: 'EE 301 · Lesson 7: Wave practice',
          lines: [
            'Speed in a material: v = c ÷ √ε_r',
            'Decibels: dB and dBm',
            'Intensity to field: E = √(2ηI)',
            'Delay and phase in a cable',
          ],
        },
      },
      {
        say: 'In a material the wave slows. Relative permittivity ε_r sets the speed: v = c ÷ √ε_r. Frequency stays put, so the wavelength shrinks.',
        board: {
          title: 'A wave inside a material',
          lines: [
            'v = c ÷ √ε_r,   λ = v ÷ f',
            'Circuit-board fiberglass (FR-4): ε_r ≈ 4.3',
            'v = 3×10⁸ ÷ 2.07 = 1.45×10⁸ m/s',
            'At 1 GHz: λ = 14.5 cm in the board, 30 cm in air',
            'A trace on top sees a bit less, about ε_r ≈ 3',
          ],
        },
      },
      {
        say: 'That matters for the λ/10 rule. In a board the wave is shorter than in air, so a trace becomes a line at a shorter length.',
      },
      {
        solve: {
          title: 'Wavelength in a material',
          prompt: 'A 2 GHz signal travels in a material with relative permittivity 4. What is its wavelength in centimeters? Use c = 3 × 10⁸ m/s.',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'cm',
          hints: [
            'Speed in the material: v = c ÷ √ε_r = 3×10⁸ ÷ 2.',
            'λ = v ÷ f = 1.5×10⁸ ÷ 2×10⁹ = 0.075 m. Convert to centimeters.',
          ],
          solution: 'v = c ÷ √4 = 1.5 × 10⁸ m/s. λ = v ÷ f = 1.5 × 10⁸ ÷ 2 × 10⁹ = 0.075 m = 7.5 cm. In air it would be 15 cm: the material halves it.',
          after: 'A trace over 7.5 mm long here is already worth treating as a line.',
        },
      },
      { say: 'Before decibels, remember what a wavelength is for: it tells you how long a trace may run before it needs a transmission line’s rules.' },
      {
        say: 'Now decibels. RF people never write watts, because a signal can lose a trillionfold on its way. A decibel is ten times the log of a power ratio.',
        board: {
          title: 'Decibels',
          lines: [
            'dB = 10 log₁₀(P₂ ÷ P₁)      (for fields: 20 log₁₀)',
            '+3 dB is ×2,  +10 dB is ×10,  −3 dB is ÷2',
            'dBm is dB relative to 1 mW:  0 dBm = 1 mW',
            '20 dBm = 100 mW,  30 dBm = 1 W,  −30 dBm = 1 µW',
            'Gains add: dBm + dB = dBm.  Never add dBm + dBm.',
          ],
        },
      },
      {
        check: {
          ask: 'A Wi-Fi radio puts out 100 mW. What is that in dBm?',
          replies: ['10 dBm', '20 dBm', '100 dBm', '2 dBm'],
          right: 1,
          why: '100 mW is 100 times 1 mW, and 10 log₁₀(100) = 20. So 20 dBm. Every tenfold is 10 dB, so 1 mW, 10 mW and 100 mW are 0, 10 and 20 dBm.',
        },
      },
      { say: 'So 0 dBm is 1 mW, and every ten dB is a factor of ten. Keep that little table in your head.' },
      {
        say: 'Use it on a chain. A 200 mW radio is 23 dBm. A cable loses 3 dB. An antenna adds 6 dBi. Add them: 23 − 3 + 6 = 26 dBm of radiated power (EIRP).',
      },
      {
        check: {
          ask: 'A signal of 10 dBm meets another of 10 dBm in one amplifier. What is a sensible total power?',
          replies: ['20 dBm', '13 dBm', '100 dBm', '10 dBm'],
          right: 1,
          why: 'Combining two equal powers is a doubling: +3 dB, so 13 dBm. Adding dBm to dBm as if they were plain numbers gives nonsense; you must convert to milliwatts first.',
        },
      },
      {
        solve: {
          title: 'Radiated power (EIRP)',
          prompt: 'A radio puts out 200 mW (23 dBm). The cable loses 3 dB and the antenna has a gain of 6 dBi. What is the radiated power in dBm?',
          answer: 26,
          tolerance: 0.2,
          unit: 'dBm',
          hints: [
            '200 mW is 10 log₁₀(200) = 23 dBm. Gains and losses simply add and subtract in dB.',
            '23 − 3 + 6.',
          ],
          solution: '200 mW = 23 dBm. After the cable, 23 − 3 = 20 dBm. The antenna adds 6 dB: 26 dBm, which is about 400 mW in the antenna’s strongest direction. Gain does not create power, it steers it.',
          after: 'That is a dBm budget. Every wireless design starts from one.',
        },
      },
      {
        say: 'From power to field. A plane wave of intensity I has peak field E₀ = √(2ηI), where η ≈ 377 Ω is the impedance of free space.',
        board: {
          title: 'From intensity to field',
          lines: [
            'η = √(μ₀ ÷ ε₀) = 377 Ω',
            'E₀ = √(2 η I)   (peak),   E_rms = √(η I)',
            'I = 1 W/m²:  E_rms = 19.4 V/m,  E₀ = 27.5 V/m',
            'Four times the power: only twice the field',
            'B₀ = E₀ ÷ c = 92 nT here',
          ],
        },
      },
      { say: 'Notice that η is to a wave what R is to a circuit: it ties the field to the power it carries.' },
      { say: 'Waves take time to cross a wire. Let’s see that on the scope.' },
      {
        lab: {
          title: 'Delay and phase in a cable',
          at: 1,
          intro: 'Circuit bench. Imani sends a 10 MHz sine down 5 m of coax and shows input and output together on the scope. Waves take time.',
          steps: [
            {
              do: 'Work out the delay in 5 m of coax at 2 × 10⁸ m/s',
              ask: 'What delay do you expect?',
              replies: ['25 ns', '2.5 ns', '250 ns'],
              right: 0,
              why: 'Delay = distance ÷ speed = 5 ÷ (2 × 10⁸) = 2.5 × 10⁻⁸ s = 25 ns. Cable is slower than air, because of its insulation.',
            },
            {
              do: 'Look at the two traces at 10 MHz',
              see: 'The output lags the input by a quarter of a cycle. The period is 100 ns, and 25 ns is a quarter of it, so the lag is 90°.',
            },
            {
              do: 'Raise the frequency to 20 MHz',
              ask: 'What phase lag will the scope show now?',
              replies: ['45°', '90°', '180°'],
              right: 2,
              why: 'The delay is still 25 ns, but at 20 MHz the period is 50 ns. 25 ns is half a period, so the lag is 180°. Phase = 360° × f × delay.',
            },
            {
              do: 'Cut the cable to 2.5 m and read again at 20 MHz',
              see: 'The lag falls to 90°. Half the cable, half the delay, half the phase. This is why a long cable is trouble only at high frequency.',
            },
          ],
          record: 'In your own words: why does a cable that is harmless at 60 Hz matter at 1 GHz?',
          after: 'Phase is just delay seen through frequency. Whenever you see a phase shift, ask what distance caused it.',
        },
      },
      { say: 'Phase is delay seen through frequency, so a phase shift can tell you how long a cable is.' },
      {
        check: {
          ask: 'A wave’s power is cut to a quarter. By what factor does its electric field strength change?',
          replies: ['Quarter', 'Half', 'Unchanged', 'Double'],
          right: 1,
          why: 'Power goes as E². A quarter the power is √(1/4) = half the field. In dB that is the same thing as −6 dB, which is 20 log₁₀(1/2) for the field.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a decibel useful, and what is the one rule for adding gains and losses?',
          look: ['ratio', 'log', 'add', 'dBm', 'gain'],
          model: 'A decibel is a log of a ratio, so very large and small ratios become small numbers and chains of gains simply add. A level in dBm plus a gain or loss in dB gives a level in dBm. Two levels in dBm are never added directly.',
        },
      },
      { pause: PAUSE },
      { say: 'Always ask: is it power or field? Power uses ten times the log, field twenty. That is where the 3 dB versus 6 dB mix-up begins.' },
    ],
    recap: [
      'In a material a wave goes at c ÷ √ε_r, so its wavelength shrinks: about 14.5 cm at 1 GHz in circuit-board fiberglass.',
      'Decibels are logs of ratios: +3 dB doubles power, +10 dB is ten times. dBm is relative to 1 mW. Add gains; never add two dBm levels.',
      'E₀ = √(2ηI) with η = 377 Ω. Four times the power is only twice the field.',
      'Phase lag is 360° × frequency × delay, so a cable matters only at high frequency.',
    ],
    words: [
      { term: 'permittivity', means: 'a material’s response to an electric field; ε_r is its value relative to empty space' },
      { term: 'decibel', means: 'ten times the log of a power ratio; adds up along a chain of gains and losses' },
      { term: 'dBm', means: 'power in decibels relative to one milliwatt; 20 dBm is 100 mW' },
      { term: 'EIRP', means: 'effective radiated power: transmitter power minus cable loss plus antenna gain' },
      { term: 'impedance of free space', means: 'η ≈ 377 Ω, the ratio of E to H in a wave in empty space' },
    ],
    homework: {
      deed: 'Write a dB cheat sheet and use it on three real radios',
      how: '1. On one page, write the dB rules: +3 doubles, +10 is ten times, dBm is relative to 1 mW, with milliwatts for 0, 10, 20 and 30 dBm. 2. Look up the maximum transmit power in the spec sheets of three devices you own or know: a Wi-Fi router, a Bluetooth earbud or speaker, and a phone (cell phones transmit at most about 23 dBm). 3. Convert each to milliwatts and dBm. 4. Say which is strongest and by how many dB. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ee301-8',
    title: 'Line and Link Practice: Matching and Margins',
    minutes: 14,
    goals: [
      'Turn a load impedance into return loss, VSWR and mismatch loss',
      'Design a quarter-wave matching section',
      'Add up a link budget in dB and find the margin',
    ],
    steps: [
      {
        say: 'Last lesson of practice. Today reflection and path loss become the figures engineers quote, and the budget that says if a link works.',
        board: {
          title: 'EE 301 · Lesson 8: Line and link practice',
          lines: [
            'Γ to return loss and mismatch loss',
            'A quarter-wave matching section',
            'A link budget, line by line',
            'The margin, and what it is for',
          ],
        },
      },
      {
        say: 'Start with a 25 Ω load on a 50 Ω line. Γ = (25 − 50) ÷ (25 + 50) = −1/3. The minus sign only says the echo is inverted. The size is what matters.',
        board: {
          title: 'From Γ to the numbers on a datasheet',
          lines: [
            'Γ = (Z_L − Z₀) ÷ (Z_L + Z₀) = −0.333 for 25 Ω',
            'VSWR = (1 + |Γ|) ÷ (1 − |Γ|) = 2',
            'Return loss = −20 log₁₀|Γ| = 9.54 dB',
            'Power reflected = Γ² = 11.1%',
            'Mismatch loss = −10 log₁₀(1 − Γ²) = 0.51 dB',
          ],
        },
      },
      { say: 'A 100 Ω load gives Γ = +1/3, the same VSWR of 2. Twice or half the line impedance is equally bad: match is a ratio.' },
      { say: 'Say it in words: return loss is how far the echo sits below what you sent, in dB.' },
      {
        check: {
          ask: 'A 50 Ω line feeds a 75 Ω load, so |Γ| = 0.2. About how much of the power is lost to the mismatch?',
          replies: ['About 0.18 dB, a tiny loss', 'About 3 dB, half the power', 'About 20 dB', 'Nothing, the line is matched'],
          right: 0,
          why: 'Reflected power is 0.2² = 4%, so 96% gets through: −10 log₁₀(0.96) = 0.18 dB. A small mismatch costs little. Return loss, 14 dB, is a different figure: how far down the echo is.',
        },
      },
      {
        solve: {
          title: 'Return loss of a 75 Ω load',
          prompt: 'A 50 Ω line feeds a 75 Ω load, so |Γ| = 0.2. What is the return loss, −20 log₁₀|Γ|, in dB?',
          answer: 14,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'Return loss = −20 log₁₀(0.2). Remember that log₁₀(0.2) is negative.',
            'log₁₀(0.2) = −0.699, times −20.',
          ],
          solution: 'Return loss = −20 log₁₀(0.2) = −20 × (−0.699) = 13.98 dB. A bigger number is better: it says the echo is that many dB below the signal that went in.',
          after: 'Datasheets often ask for a return loss of at least 10 to 15 dB. You just did the same sum.',
        },
      },
      {
        say: 'To match a load that is not Z₀, put a quarter-wave section of line between. Its impedance is the geometric mean: Z_T = √(Z₀ Z_L).',
        board: {
          title: 'Quarter-wave transformer',
          lines: [
            'Z_T = √(Z₀ × Z_L)',
            '50 Ω to 200 Ω:  √(50 × 200) = 100 Ω',
            'Length = λ ÷ 4 along that line',
            'At 100 MHz on 0.66 c line: λ = 1.98 m, λ ÷ 4 = 0.495 m',
            'Perfect only at one frequency; works over a band',
          ],
        },
      },
      {
        solve: {
          title: 'A matching section',
          prompt: 'You must match a 50 Ω line to a 200 Ω load with a quarter-wave section. What characteristic impedance, in ohms, must that section have?',
          answer: 100,
          tolerance: 1,
          unit: 'Ω',
          hints: [
            'It is the geometric mean of the two impedances: √(Z₀ × Z_L).',
            '√(50 × 200) = √10,000.',
          ],
          solution: 'Z_T = √(50 × 200) = √10,000 = 100 Ω. Check: the section turns the 200 Ω load into 100² ÷ 200 = 50 Ω at its input, matching the line.',
          after: 'Radio makers use this trick everywhere, in a few centimeters of printed trace.',
        },
      },
      { say: 'The λ/4 section works because it turns a high load into a low input: Z_in = Z_T² ÷ Z_L.' },
      { say: 'Now the budget: a table with one line for everything the signal meets, each in dB, from transmitter to receiver. Add as you go.' },
      {
        say: 'Example, a 5.8 GHz link of 2 km. Transmitter 20 dBm, cable 2 dB loss, antennas 12 dBi each, path loss 113.7 dB, receiver cable 1 dB.',
        board: {
          title: 'A link budget, 5.8 GHz, 2 km',
          lines: [
            'Transmit power              +20.0 dBm',
            'Cable at the transmitter     −2.0 dB;  antenna  +12.0 dBi',
            'Path loss: 92.45 + 15.27 + 6.02   −113.7 dB',
            'Receive antenna +12.0 dBi,  cable −1.0 dB',
            'Received power: −72.7 dBm',
          ],
        },
      },
      {
        say: 'Compare that with the receiver’s sensitivity, the weakest signal it can use. If sensitivity is −85 dBm, the margin is −72.7 − (−85) = 12.3 dB.',
      },
      {
        check: {
          ask: 'A link budget gives a received level of −72.7 dBm and the receiver needs −85 dBm. What is the margin, and is it comfortable?',
          replies: ['−12.3 dB, the link fails', '12.3 dB, a fair cushion for fading', '157.7 dB, a huge cushion', '12.3 dBm, which is fine'],
          right: 1,
          why: 'Margin = received − sensitivity = −72.7 − (−85) = 12.3 dB. A cushion of about 10 to 20 dB is usual for fading from rain, trees and weather. Margin is a difference of two dBm levels, so it is in dB.',
        },
      },
      {
        say: 'Mistakes to look for: a forgotten cable, meters mixed with kilometers, dBm added to dBm, an antenna gain counted once for two ends.',
      },
      { say: 'Now the bench. A vector analyzer does in one sweep what we just did on paper.' },
      {
        lab: {
          title: 'Return loss on a vector analyzer',
          at: 1,
          intro: 'Circuit bench. Imani has a small vector network analyzer with a 50 Ω port. We will read return loss for known loads and compare it with the formulas.',
          steps: [
            {
              do: 'Connect a 50 Ω terminator and read return loss',
              see: 'It reads better than 30 dB, near the instrument’s floor. A matched load reflects almost nothing.',
            },
            {
              do: 'Leave the port open',
              see: 'Return loss is nearly 0 dB. Γ is about +1, so almost everything comes back.',
            },
            {
              do: 'Connect a 100 Ω resistor',
              ask: 'What return loss do you expect?',
              replies: ['About 6 dB', 'About 9.5 dB', 'About 20 dB'],
              right: 1,
              why: 'Γ = (100 − 50) ÷ 150 = 1/3. Return loss = −20 log₁₀(1/3) = 9.54 dB. The same as for 25 Ω: only the ratio counts.',
            },
            {
              do: 'Connect a 75 Ω resistor',
              ask: 'Should it read better or worse than the 100 Ω load?',
              replies: ['Better, about 14 dB', 'Worse, about 6 dB', 'The same'],
              right: 0,
              why: '75 Ω is closer to 50 Ω, so Γ is only 0.2 and the return loss is 14 dB. The nearer the match, the larger the return loss.',
            },
          ],
          record: 'In your own words: what do a large return loss and a small VSWR both say about a load?',
          after: 'Imani checks every antenna this way before it leaves the bench. A bad match shows up in seconds.',
        },
      },
      {
        solve: {
          title: 'The link margin',
          prompt: 'A link has +20 dBm transmit power, 2 dB of cable loss, 12 dBi at each antenna, 113.7 dB path loss and 1 dB of cable at the receiver. The receiver needs −85 dBm. What is the margin?',
          answer: 12.3,
          tolerance: 0.3,
          unit: 'dB',
          hints: [
            'Add up the budget: 20 − 2 + 12 − 113.7 + 12 − 1 gives the received level in dBm.',
            'Received = −72.7 dBm. Margin = received minus the receiver’s −85 dBm.',
          ],
          solution: 'Received = 20 − 2 + 12 − 113.7 + 12 − 1 = −72.7 dBm. Margin = −72.7 − (−85) = 12.3 dB. That is about 17 times the power the receiver needs.',
          after: 'If the margin were 2 dB, one wet afternoon could break the link. Twelve is a fair design.',
        },
      },
      {
        note: {
          prompt: 'Write the budget line by line for a link of your own choosing, even a guess, and mark where a mistake could hide.',
          example: 'Tx power; cable loss; Tx antenna gain; path loss for f and d; Rx antenna gain; cable loss; compare with sensitivity.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next is the job: how people paid for this work take a problem from a client to a written answer.' },
    ],
    recap: [
      'Γ gives every mismatch figure: VSWR = (1+|Γ|)÷(1−|Γ|), return loss = −20 log₁₀|Γ|, power reflected = Γ². A match is a ratio, not a difference.',
      'A quarter-wave section matches two impedances with Z_T = √(Z₀ Z_L), perfect at one frequency.',
      'A link budget adds each gain and loss in dB from transmitter to receiver; margin is the received level minus sensitivity.',
      'Check budgets for forgotten cables, kilometers versus meters, and dBm added to dBm.',
    ],
    words: [
      { term: 'return loss', means: 'how far the echo is below the signal sent: −20 log₁₀|Γ|, bigger is better' },
      { term: 'mismatch loss', means: 'power lost to reflection: −10 log₁₀(1 − Γ²)' },
      { term: 'quarter-wave transformer', means: 'a λ/4 line section that matches two impedances, with Z = √(Z₁Z₂)' },
      { term: 'link budget', means: 'a table of gains and losses in dB from transmitter to receiver' },
      { term: 'sensitivity', means: 'the weakest signal a receiver can use' },
      { term: 'link margin', means: 'received power minus sensitivity; the cushion for fading' },
    ],
    homework: {
      deed: 'Build a link-budget spreadsheet and test it on one real link',
      how: '1. In Excel or Google Sheets, make a table with one row for each: transmit power (dBm), cable loss, transmit antenna gain, frequency, distance, path loss formula, receive gain, receive cable loss, received power, sensitivity and margin. 2. Fill it in for your Wi-Fi at 2.4 GHz and a distance of 10 m using typical numbers (20 dBm, 2 dBi antennas, −85 dBm sensitivity). 3. Change the distance to 20 m and 40 m and watch the margin fall. 4. Save the file.',
      link: 'https://en.wikipedia.org/wiki/Link_budget',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ee301-9',
    title: 'On the Job: A Board That Fails Its Emissions Pre-Scan',
    minutes: 14,
    goals: [
      'Read an emissions limit and say how far over it a board is',
      'Estimate the radiation of a loop and rank the fixes by cost',
      'Report the result to a client in a short, honest email',
    ],
    steps: [
      {
        say: 'Unit three is the job: one case a lesson, as you would meet it at work. Today a client’s product fails a test, and you must fix it and report.',
        board: {
          title: 'EE 301 · Lesson 9: Emissions on the job',
          lines: [
            'The case: a sensor board fails its pre-scan',
            'The limit, and the margin over it',
            'The loop that radiates, and the fixes',
            'The email to the client',
          ],
        },
      },
      { say: 'Dana’s small company makes a battery sensor for farms. Her board ran a radio-noise pre-scan, and one line on the plot stuck out above the limit.' },
      {
        say: 'Every electronic product sold in the U.S. must not interfere with radios. The limits are in FCC Part 15. A home product falls under Class B.',
        board: {
          title: 'Class B limit, measured 3 m away',
          lines: [
            '30–88 MHz:        40 dBµV/m',
            '88–216 MHz:       43.5 dBµV/m',
            '216–960 MHz:      46 dBµV/m',
            'Above 960 MHz:    54 dBµV/m',
            'dBµV/m = 20 log₁₀ of the field in µV/m',
          ],
        },
      },
      { say: 'Other countries use similar limits, often written in a standard called CISPR 32 or EN 55032. Check the limits for wherever the product will be sold.' },
      { say: 'Dana’s plot shows a spike at 144 MHz of 47 dBµV/m. The limit there is 43.5. So the board is 3.5 dB over, which means about 2.2 times too much power.' },
      {
        say: 'Why 144 MHz? Her board has a 48 MHz clock. A square wave carries odd harmonics: 48, 144, 240 MHz. The third harmonic is the culprit.',
      },
      {
        say: 'Clock current round a loop radiates like a small antenna. The board has a rough worst-case estimate. Area and frequency are the big levers.',
        board: {
          title: 'Radiation from a small current loop',
          lines: [
            'E ≈ 131.6×10⁻¹⁶ × f² × A × I ÷ r     (V/m)',
            'f in Hz, area A in m², current I in A, r in m',
            'f = 144 MHz, A = 2 cm², I = 10 mA, r = 3 m',
            'E = 182 µV/m = 45 dBµV/m',
            'Close to what Dana measured: the loop is the cause',
          ],
        },
      },
      {
        check: {
          ask: 'Dana cuts the loop area from 2 cm² to 0.5 cm² and nothing else changes. About how much does the radiated field drop?',
          replies: ['About 3 dB', 'About 6 dB', 'About 12 dB', 'About 24 dB'],
          right: 2,
          why: 'E is proportional to area, and the area fell by a factor of 4. A field ratio of 4 is 20 log₁₀(4) = 12 dB. Frequency is squared, but area is not.',
        },
      },
      {
        say: 'Fixes, cheapest first. Shrink the loop with a solid ground plane under the signal, and put decoupling capacitors next to the chip.',
        board: {
          title: 'Fixes, in order of cost',
          lines: [
            '1  Ground plane under the clock; short return path',
            '2  0.1 µF capacitors at the chip’s power pins',
            '3  A 33 Ω series resistor to slow the clock’s edges',
            '4  A ferrite bead on the cable (it is the real antenna)',
            '5  A metal shield: the costly last resort',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a solid ground plane directly under a clock trace reduce radiation?',
          replies: ['The plane absorbs the signal as heat', 'The return current flows right beneath the trace, so the loop area is tiny', 'The plane makes the clock slower', 'The plane removes the harmonics'],
          right: 1,
          why: 'High-frequency return current takes the path of least inductance, right under the trace. That makes the loop thin, so it radiates little. A gap in the plane forces a bigger loop.',
        },
      },
      {
        lab: {
          title: 'Sniffing the board with a near-field probe',
          at: 1,
          intro: 'Circuit bench. Imani has Dana’s board, a small loop probe and a spectrum analyzer. A pre-scan finds the loud places before an expensive test lab does.',
          steps: [
            {
              do: 'Hold the probe over the 48 MHz oscillator',
              see: 'The analyzer shows strong lines at 48, 144 and 240 MHz, with weaker lines between. A clean square wave has mostly odd harmonics.',
            },
            {
              do: 'Predict the next strong line above 240 MHz',
              ask: 'Which frequency should stand out next?',
              replies: ['336 MHz', '300 MHz', '288 MHz'],
              right: 0,
              why: 'The odd multiples of 48 MHz are 48, 144, 240, 336. A line at 288 MHz would be an even harmonic, which a 50% clock mostly lacks.',
            },
            {
              do: 'Replace the clock’s 0 Ω link with a 33 Ω resistor',
              see: 'The edges slow down, and the lines fall: a few dB at 144 MHz and more at 336 MHz and above. Slower edges carry less high-frequency energy.',
            },
            {
              do: 'Clip a ferrite bead on the battery cable and re-check',
              see: 'The line at 144 MHz near the cable falls again. Noise current had been riding the cable, and the cable was the antenna.',
            },
            {
              do: 'Shrink the loop under the oscillator, 2 cm² down to 0.5 cm²',
              ask: 'What change do you expect at 144 MHz?',
              replies: ['About 3 dB lower', 'About 12 dB lower', 'About 40 dB lower'],
              right: 1,
              why: 'The area fell by 4, so the field falls by 4: 20 log₁₀(4) = 12 dB. That alone would put Dana about 8 dB under the limit.',
            },
          ],
          record: 'In your own words: why are the cable and the loop area the first places to look when a board is too noisy?',
          after: 'A bench pre-scan costs little. An accredited lab charges by the hour, so you arrive at that lab already clean.',
        },
      },
      {
        say: 'A pre-scan is not the official test; an accredited lab runs that. Aim for 3 to 6 dB under the limit, since labs read a little differently.',
      },
      {
        solve: {
          title: 'The value of a smaller loop',
          prompt: 'A loop of 4 cm² radiates at 144 MHz. You redesign it to 1 cm², with the same current. By how many dB does the radiated field fall?',
          answer: 12,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'Field is proportional to area. The area ratio is 4 ÷ 1.',
            'A field ratio is 20 log₁₀(ratio). Use 20 log₁₀(4).',
          ],
          solution: 'The field is proportional to loop area, so the ratio is 4. 20 log₁₀(4) = 12.04 dB. If you had used the 10 log₁₀ rule for a power ratio, you would have got 6 dB: fields use 20.',
          after: 'Twelve decibels is enough to rescue most boards that are just over the limit.',
        },
      },
      {
        say: 'Rules to work by: report what you measured, never what you hoped. Never nudge the data. A product that fails harms real radios.',
      },
      {
        say: 'Now the message. Dana is not an EMC engineer. She needs three things in plain words: the result, the cause and the plan.',
      },
      {
        code: {
          title: 'Status email to the client',
          kind: 'write',
          prompt: 'Write a short email to Dana. Say the 144 MHz reading (47 dBµV/m) against the limit (43.5), the likely cause (a 2 cm² loop), the fix you will try, and when you will retest.',
          starter: 'Hi Dana,\n\n',
          tests: [
            { name: 'Starts with a greeting', uses: '^\\s*(Hi|Hello|Dear)\\b', flags: 'i' },
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'Gives the 144 MHz result', uses: '144\\s*MHz' },
            { name: 'States the limit', uses: '43\\.5|limit', flags: 'i' },
            { name: 'Names the cause or the fix', uses: 'ground|resistor|loop', flags: 'i' },
            { name: 'Says when you will retest', uses: 're-?test', flags: 'i' },
          ],
          hints: [
            'Open with the result: the 144 MHz line reads 47 dBµV/m and the limit is 43.5.',
            'Then the cause (a small loop under the oscillator), then what you will do (a ground pour, a 33 Ω resistor), then when you will retest.',
          ],
          solution: 'Hi Dana,\n\nThe pre-scan found one problem. The 144 MHz line, the third harmonic of your 48 MHz clock, reads 47 dBµV/m. The Class B limit there is 43.5, so we are 3.5 dB over.\n\nThe likely cause is a 2 cm² loop under the oscillator. I will add a ground pour beneath it and a 33 Ω resistor on the clock line, which I expect to bring us under the limit with some margin. I will retest on Friday and send you the plot.\n\nThanks,\nSam',
          review: 'Does the email give the result with its number and the limit, the cause, the plan and a date? Is it plain enough for a client who is not an EMC engineer?',
          after: 'That email says what happened, why, what you will do and when. A client can act on it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a smaller loop radiate less, and what is the next fix after it?',
          look: ['loop', 'area', 'current', 'ferrite', 'cable'],
          model: 'A loop radiates in proportion to its area, so cutting the area cuts the field. A ground plane under the trace does that by keeping the return current close. After that come decoupling, slower edges and a ferrite on the cable, which is often the real antenna.',
        },
      },
      { pause: PAUSE },
      { say: 'Before you ship anything: your name goes on the result. Mean the numbers, keep your plots, and write down what you changed between each scan.' },
    ],
    recap: [
      'U.S. products must meet FCC Part 15; a home product is Class B, for example 43.5 dBµV/m at 3 m between 88 and 216 MHz.',
      'A small loop radiates in proportion to f² × area × current. A 48 MHz square-wave clock puts harmonic lines at 144 MHz and 240 MHz.',
      'Fix in order of cost: ground plane and short returns, decoupling, slower edges, a ferrite on the cable, then shielding.',
      'Pre-scan at the bench, test at an accredited lab, aim for 3 to 6 dB of margin, and report in plain words.',
    ],
    words: [
      { term: 'EMC', means: 'electromagnetic compatibility: a product that does not disturb others and is not disturbed itself' },
      { term: 'Class B', means: 'the stricter FCC emission limits for products used in homes' },
      { term: 'harmonic', means: 'a whole-number multiple of a signal’s frequency; a square wave has strong odd ones' },
      { term: 'pre-scan', means: 'an informal bench check of a product’s emissions before the official test' },
      { term: 'ferrite bead', means: 'a small ferrite part on a cable that blocks high-frequency noise current' },
      { term: 'return current', means: 'the current that flows back to the source, close beneath a signal trace at high frequency' },
    ],
    homework: {
      deed: 'Find the compliance marks on three devices and sniff them with an AM radio',
      how: '1. Find the regulatory label or screen on three electronics you own (on a phone, Settings, About, Regulatory labels; on a router or charger, the underside). Write down any FCC ID and the Part 15 sentence. 2. Tune a battery AM radio between stations. Hold it near a laptop, a phone charger and an LED bulb, all plugged in as normal, and note which ones hiss or buzz. 3. In five sentences say what the noise is, why it is a harmonic or switching noise, and one change that would reduce it. Do not open any device. Keep the page.',
      link: 'https://en.wikipedia.org/wiki/Electromagnetic_compatibility',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ee301-10',
    title: 'On the Job: Will a Wireless Link Reach the Barn?',
    minutes: 14,
    goals: [
      'Check a path for clearance using the first Fresnel zone',
      'Choose radios and antennas from datasheet numbers and a budget',
      'Write a one-page feasibility note a non-engineer can act on',
    ],
    steps: [
      {
        say: 'Today’s case. A farm manager, Marcus, wants a camera on a barn 1.5 km from his office, with no trenching for cable. Can a wireless link do it?',
        board: {
          title: 'EE 301 · Lesson 10: A link for the barn',
          lines: [
            'Survey the path on a map',
            'Clearance: the Fresnel zone',
            'Radios, antennas and the budget',
            'Risks, safety and the one-page note',
          ],
        },
      },
      { say: 'Step one is free: open a map with an elevation profile, such as Google Earth, and draw the path. Look for hills, trees and buildings.' },
      {
        say: 'Seeing the far end is not enough. A radio wave spreads, so it needs open space around the line. That space is the first Fresnel zone, a long ellipse.',
        board: {
          title: 'The first Fresnel zone',
          lines: [
            'r₁ = 17.3 √( d₁ d₂ ÷ (f d) )   meters',
            'd₁, d₂, d in km (to each end, and total); f in GHz',
            'Barn link: d₁ = d₂ = 0.75 km, d = 1.5 km, f = 5.8 GHz',
            'r₁ = 17.3 × √0.0647 = 4.4 m at the middle',
            'Keep 60% clear: 0.6 × 4.4 = 2.6 m',
          ],
        },
      },
      { say: 'In plain words: at the middle of the path, nothing should poke into the space about 2.6 m around the line. Tall crops, trees and a tractor shed count.' },
      { say: 'At 1.5 km the Earth’s curve rises only centimeters at the middle, so ignore it. On a 30 km path it matters, and you add it.' },
      {
        check: {
          ask: 'A hilltop just touches the straight line between the two antennas at the middle of the path. Is the path clear?',
          replies: ['Yes, the line of sight is not blocked', 'No, the wave loses several dB; you need the line well clear of the hill', 'Yes, but only at low frequency', 'No, the link is certain to fail'],
          right: 1,
          why: 'With the line just grazing the hill, half the first zone is blocked, and the signal loses roughly 6 dB. The link may still work, but you spent your cushion. Aim for 60% of the zone clear.',
        },
      },
      {
        say: 'Next, hardware, from datasheets. Read three things: transmit power, antenna gain, and receiver sensitivity at the data rate you need.',
        board: {
          title: 'Reading the datasheet',
          lines: [
            'Typical 5.8 GHz radio: transmit 22 dBm',
            'Sensitivity gets worse as the speed rises',
            'Slow rate: about −90 dBm.  Fast rate: about −70 dBm',
            'A camera needs a few Mbit/s: a mid rate, say −75 dBm',
            'Panel antenna: 16 dBi.  Cable: 1 dB each end',
          ],
        },
      },
      {
        say: 'Now the budget, as in lesson eight. Path loss at 5.8 GHz over 1.5 km is 111.2 dB. Add up the chain.',
        board: {
          title: 'The barn link budget',
          lines: [
            'Transmit +22 dBm, cable −1 dB, antenna +16 dBi',
            'Path loss −111.2 dB',
            'Receive antenna +16 dBi, cable −1 dB',
            'Received: 22 − 1 + 16 − 111.2 + 16 − 1 = −59.2 dBm',
            'Needs −75 dBm, so the margin is 15.8 dB',
          ],
        },
      },
      { say: 'Is 15.8 dB enough? Rain costs little at 5.8 GHz here, but leaves, a wet roof and a user on your channel eat margin. Ten or more is good.' },
      {
        check: {
          ask: 'A link has a computed margin of 3 dB. Marcus asks whether it will work. What is the honest answer?',
          replies: ['Yes, any positive margin is fine', 'It might on a good day, but it has no room for fading', 'No, a margin below 10 dB never works', 'Yes, margin does not affect reliability'],
          right: 1,
          why: 'Margin is the cushion for everything the paper model leaves out. At 3 dB, ordinary fading will drop the link now and then. Add antenna gain or shorten the hop, and say so plainly.',
        },
      },
      {
        say: 'Rules first. Use only the radio’s legal setting for your country and never unlock its power. In the U.S., check the FCC rules for the band.',
      },
      { say: 'Radiated power is capped by law, and the cap depends on the band. Within it, a bigger antenna is the usual way to buy margin.' },
      {
        say: 'Mounting is a separate trade: masts and roofs are for trained climbers. Stay clear of power lines, and aim a dish away from people.',
      },
      {
        lab: {
          title: 'A link on the bench with attenuators',
          at: 1,
          intro: 'Circuit bench. Imani has a radio pair joined by cable and attenuator pads, standing in for kilometers of air. We will watch the link fall off.',
          steps: [
            {
              do: 'Send 0 dBm through a 60 dB pad to the receiver',
              ask: 'What power does the receiver read?',
              replies: ['−60 dBm', '+60 dBm', '−30 dBm'],
              right: 0,
              why: 'A 60 dB loss takes 0 dBm down to −60 dBm. Losses subtract in dB, so 0 − 60 = −60.',
            },
            {
              do: 'Check the link status at −60 dBm',
              see: 'The link is up at the top data rate, rock steady.',
            },
            {
              do: 'Add 10 dB at a time and watch the data rate',
              see: 'Near −70 dBm the radio steps down to a slower rate to hold on. Weaker signals can only carry slower data.',
            },
            {
              do: 'Keep adding until the link dies',
              see: 'The link drops at a total of about 90 dB of attenuation, which is −90 dBm at the receiver. That is the receiver’s limit at the slowest rate.',
            },
            {
              do: 'Compare the −60 dBm start with that −90 dBm limit',
              ask: 'How much margin did the first setup have, for the slowest rate?',
              replies: ['30 dB', '60 dB', '90 dB'],
              right: 0,
              why: 'Margin = received minus the limit = −60 − (−90) = 30 dB. The 60 and 90 dB are the losses, not the margin.',
            },
          ],
          record: 'In your own words: why does the radio slow down before it drops?',
          after: 'Cheap radios do this quietly. A camera that stutters in summer may be a link running at its limit.',
        },
      },
      {
        solve: {
          title: 'Clearance at the middle',
          prompt: 'On the 1.5 km, 5.8 GHz barn link, the first Fresnel zone has a radius of 4.4 m at the middle. How many meters must stay clear around the line if you keep 60% of it clear?',
          answer: 2.64,
          tolerance: 0.05,
          unit: 'm',
          hints: [
            'You need 60% of the zone’s radius clear: 0.6 × 4.4.',
            '0.6 × 4.4 = 2.64.',
          ],
          solution: '0.6 × 4.4 m = 2.64 m. So the antennas should sit at least about 2.6 m above the tallest thing under the middle of the path, and leaves in summer grow taller than they are in March.',
          after: 'Mount height is the cheapest antenna gain there is.',
        },
      },
      {
        solve: {
          title: 'Sizing the antennas',
          prompt: 'The 5.8 GHz link has 22 dBm transmit power, 1 dB of cable at each end and 111.2 dB path loss, and the receiver needs −75 dBm. What gain in dBi, equal at both ends, leaves a 10 dB margin?',
          answer: 13.1,
          tolerance: 0.2,
          unit: 'dBi',
          hints: [
            'Received = 22 − 1 + g − 111.2 + g − 1 = 2g − 91.2. You want it to equal −75 + 10 = −65 dBm.',
            '2g = −65 + 91.2 = 26.2, so g = 13.1.',
          ],
          solution: 'Received = 2g − 91.2 dBm. For a margin of 10 dB it must be −75 + 10 = −65 dBm. So 2g = 26.2 and g = 13.1 dBi each. A 16 dBi panel gives 6 dB to spare.',
          after: 'You have just done the arithmetic that decides what Marcus buys.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the Fresnel zone, and why can a link fail even when you can see the far antenna?',
          look: ['space', 'around', 'line', 'blocked', 'margin'],
          model: 'A wave does not travel on a thin line. It needs open space around the line, the first Fresnel zone. If trees, a hill or a roof intrudes into it, the signal loses power even though the far antenna is visible. Clear about 60% of the zone and keep a margin for fading.',
        },
      },
      { pause: PAUSE },
      { say: 'The takeaway: a link is three questions. Can the wave get there? Is there enough power? Is there room for a bad day?' },
      {
        say: 'Finish with a one-page note: the recommendation and its margin, the risks, a rough cost and the next step, in Marcus’s words.',
      },
    ],
    recap: [
      'Survey the path on a map, then check clearance: keep about 60% of the first Fresnel zone clear, r₁ = 17.3 √(d₁d₂ ÷ f d).',
      'Read three datasheet numbers: transmit power, antenna gain, and sensitivity at the rate you need; the budget gives the margin.',
      'Ten or more dB of margin is a fair design; a tiny margin means fading will drop the link.',
      'Use legal settings, hire out climbing and roof work, stay clear of power lines, and write a plain one-page note.',
    ],
    words: [
      { term: 'Fresnel zone', means: 'the ellipse of space around a radio path that should be kept clear of obstacles' },
      { term: 'line of sight', means: 'a straight, unblocked view between two antennas; needed but not enough' },
      { term: 'point-to-point link', means: 'a wireless link between two fixed antennas that aim at each other' },
      { term: 'rate adaptation', means: 'a radio’s habit of lowering its data rate as the signal weakens' },
      { term: 'fade margin', means: 'spare signal above the receiver’s need, kept for weather, leaves and interference' },
    ],
    homework: {
      deed: 'Check a real path of about 1 km for clearance and write a recommendation',
      how: '1. Pick two points about a kilometer apart that you can see on a map, such as your home and a tall landmark. 2. In Google Earth or a similar free map, draw the path and read the elevation profile. 3. In a spreadsheet, compute the first Fresnel radius at the middle for 5.8 GHz and the 60% clearance. 4. Write five sentences: is the path clear, what might intrude, what margin would you want, and what you would check on site. You are only planning, so transmit nothing and do not climb anything.',
      link: 'https://earth.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ee301-11',
    title: 'On the Job: Choosing an Inductor From a Datasheet',
    minutes: 14,
    goals: [
      'Compute the ripple and peak current an inductor must carry',
      'Compare datasheet ratings: saturation current, heating current and DCR',
      'Write the part choice as a short note for a design review',
    ],
    steps: [
      {
        say: 'Today’s case. Priya designs a supply that steps 5 V down to 3.3 V at 2 A. Its inductor stores the energy. Her manager asks which to buy.',
        board: {
          title: 'EE 301 · Lesson 11: Picking an inductor',
          lines: [
            'The job of the inductor in a buck converter',
            'Ripple and peak current from v = L di/dt',
            'Saturation, heating and shielding',
            'The note for the design review',
          ],
        },
      },
      {
        say: 'A switch joins the inductor to 5 V for part of each cycle, and its current ramps up. Then the current ramps down. The average is 2 A.',
      },
      {
        say: 'You already have the tool: v = L di/dt. Volts across the inductor are 5 − 3.3 = 1.7 V. The on-time is the duty cycle D = 3.3 ÷ 5 over 500 kHz.',
        board: {
          title: 'Ripple current, step by step',
          lines: [
            'D = 3.3 ÷ 5 = 0.66.   On-time = 0.66 ÷ 500 kHz = 1.32 µs',
            'Slope = v ÷ L = 1.7 V ÷ 10 µH = 0.17 A per µs',
            'Ripple ΔI = 0.17 × 1.32 = 0.224 A peak to peak',
            'Peak current = 2 A + ΔI ÷ 2 = 2.11 A',
            'Energy at the peak: ½ L I² = 22 µJ',
          ],
        },
      },
      { say: 'The ripple matters because the part must survive the peak, not just the average. Choosing by the 2 A average is the classic mistake.' },
      {
        say: 'A datasheet has many numbers. Few decide the choice: inductance and tolerance, saturation current, heating current, DCR and shielding.',
        board: {
          title: 'The datasheet words',
          lines: [
            'L: 10 µH, tolerance ±20%',
            'I_sat: current where L has fallen 20–30%',
            'I_rms: current that heats the part by about 40 °C',
            'DCR: wire resistance; loss = I² × DCR',
            'Shielded or not: how much field leaks out',
          ],
        },
      },
      {
        say: 'Why saturation matters: the core holds field only up to a limit. Past it, the inductance collapses and the current shoots up.',
      },
      {
        check: {
          ask: 'When an inductor saturates, why does its current suddenly climb steeply?',
          replies: ['Its resistance suddenly falls to zero', 'Its inductance collapses, so di/dt = v ÷ L jumps', 'Its core becomes a capacitor', 'The supply voltage rises'],
          right: 1,
          why: 'In a saturated core the field barely grows with more current, so L drops. With the same volts across a much smaller L, di/dt = v ÷ L rises sharply, and the switching transistor may be destroyed.',
        },
      },
      {
        say: 'Here are three candidates, all 10 µH. Rule of thumb for the margin: I_sat should be at least 25% above the peak, so about 2.6 A or more here.',
        board: {
          title: 'Three candidates, peak 2.11 A',
          lines: [
            'A:  I_sat 2.4 A,  I_rms 3.2 A,  DCR 18 mΩ,  unshielded',
            'B:  I_sat 3.5 A,  I_rms 3.0 A,  DCR 22 mΩ,  shielded',
            'C:  I_sat 2.1 A,  I_rms 4.0 A,  DCR 12 mΩ,  shielded',
            'Need: I_sat ≥ 2.6 A, I_rms ≥ 2 A',
            'B passes both; A has thin margin; C saturates at the peak',
          ],
        },
      },
      {
        check: {
          ask: 'Using the rule of thumb, which part should Priya choose?',
          replies: ['A, it has the lowest cost', 'B, its saturation current clears the peak with room to spare', 'C, it has the lowest DCR', 'Any of them, they are all 10 µH'],
          right: 1,
          why: 'Only B has an I_sat above 2.6 A, and its I_rms is above 2 A too. C has the lowest loss but saturates right at the peak. A is only about 14% over the peak and leaks field.',
        },
      },
      {
        say: 'Heat next. At 2 A through 22 mΩ the wire loses 4 × 0.022 = 88 mW. Small, but a hot part ages faster, hence the I_rms limit.',
      },
      {
        say: 'Shielding links to emissions. An unshielded inductor leaks field into nearby traces and radiates. A shielded one keeps most inside.',
      },
      { say: 'Let’s watch a real inductor saturate at the bench, so the datasheet’s curve is more than a line on paper.' },
      {
        lab: {
          title: 'Saturating an inductor on the bench',
          at: 1,
          intro: 'Circuit bench. Imani has a 10 µH power inductor, an LCR meter with a DC bias, and a scope to watch current. We will push it past its rating.',
          steps: [
            {
              do: 'Measure the inductance with no bias current',
              see: 'It reads 9.4 µH. The label says 10 µH ±20%, so anything from 8 to 12 is fine.',
            },
            {
              do: 'Raise the DC bias to the part’s rated I_sat, 3.5 A',
              ask: 'About what should the meter read now?',
              replies: ['About 6.6 µH, down 30%', 'About 9.4 µH, unchanged', 'About 0 µH'],
              right: 0,
              why: 'For this part I_sat is the current where L has fallen by 30% (some makers use 20%): 9.4 × 0.7 = 6.6 µH. The part has not failed. It is just past where the designer should stay.',
            },
            {
              do: 'Raise the bias to twice the rated current',
              see: 'The reading collapses to a small fraction of the starting value. The core is saturated and the part is acting almost like a bare coil of wire.',
            },
            {
              do: 'Look at the current waveform in a test circuit at this point',
              see: 'The neat triangular ramp bends into a hockey stick: slow, then a steep rise. That steep part is the dangerous spike.',
            },
          ],
          record: 'In your own words: what does the datasheet’s saturation current tell you, and what happens when you go past it?',
          after: 'A part running just over its limit can work for weeks and then fail in hot weather. Leave margin.',
        },
      },
      {
        solve: {
          title: 'Ripple current',
          prompt: 'A buck converter drops 5 V to 3.3 V at 500 kHz with a 10 µH inductor. The on-time is 1.32 µs. What is the peak-to-peak ripple current, in amps?',
          answer: 0.224,
          tolerance: 0.005,
          unit: 'A',
          hints: [
            'During the on-time the inductor sees 5 − 3.3 = 1.7 V. Use di = v × dt ÷ L.',
            '1.7 × 1.32×10⁻⁶ ÷ 10×10⁻⁶ = 0.224.',
          ],
          solution: 'ΔI = (Vin − Vout) × t_on ÷ L = 1.7 V × 1.32 µs ÷ 10 µH = 0.224 A. The peak is 2 A + 0.112 A = 2.11 A. If L is 20% low at 8 µH, the ripple rises to 0.28 A.',
          after: 'More inductance means less ripple, but a bigger and costlier part. Every design is a trade.',
        },
      },
      {
        solve: {
          title: 'Heat in the winding',
          prompt: 'Candidate B has a DC resistance of 22 mΩ and carries 2 A. How much power does the winding lose, in milliwatts?',
          answer: 88,
          tolerance: 1,
          unit: 'mW',
          hints: [
            'Power in a resistor is I² × R. Put the resistance in ohms: 22 mΩ = 0.022 Ω.',
            '2² × 0.022 = 0.088 W.',
          ],
          solution: 'P = I² R = 4 × 0.022 Ω = 0.088 W = 88 mW. On a 6.6 W output that is about 1.3%. Core loss adds to it, so check the datasheet’s temperature rise against I_rms.',
          after: 'Small numbers add up. Ten parts like this on a board is nearly a watt of heat.',
        },
      },
      { say: 'Notice that every step used the course: v = L di/dt, stored energy, and the limit on field in a core.' },
      {
        explain: {
          ask: 'In your own words: why is a part’s saturation current more important than the average current when choosing a power inductor?',
          look: ['peak', 'ripple', 'saturate', 'inductance', 'margin'],
          model: 'The current in the inductor ripples, so it reaches an average plus half the ripple. If that peak goes past the saturation current, the inductance collapses and the current spikes. So you choose the part by its saturation current against the peak, with 20 to 30 percent to spare, not by the average.',
        },
      },
      { pause: PAUSE },
      {
        say: 'The review note has five lines: the choice, its numbers, the runner-up, the risk, a second source. Keep derating rules even when price tempts.',
      },
    ],
    recap: [
      'The current in a buck inductor ripples: ΔI = (Vin − Vout) × t_on ÷ L from v = L di/dt, and the part sees the peak, not the average.',
      'Datasheet numbers that decide the choice: L and its tolerance, I_sat (L down 20–30%), I_rms (heating), DCR, and shielding.',
      'Keep I_sat at least about 25% above the peak current; past saturation the inductance collapses and the current spikes.',
      'Write the choice as a short note: the part, its numbers, an alternate, the risk and a second source.',
    ],
    words: [
      { term: 'buck converter', means: 'a switching power supply that steps a voltage down efficiently' },
      { term: 'ripple current', means: 'the up-and-down swing of current in an inductor around its average' },
      { term: 'saturation current', means: 'the current at which an inductor’s inductance has fallen by a stated amount, often 30%' },
      { term: 'DCR', means: 'DC resistance of the winding; it makes heat as I² × DCR' },
      { term: 'shielded inductor', means: 'an inductor built to keep most of its magnetic field inside' },
    ],
    homework: {
      deed: 'Read a real inductor datasheet and write a part-choice note',
      how: '1. Search for a 10 µH power inductor datasheet from any maker, such as Coilcraft, Würth Elektronik or Bourns. 2. Find its inductance tolerance, saturation current, heating current, DCR and whether it is shielded. 3. Using the 5 V to 3.3 V, 2 A, 500 kHz example, compute the ripple and peak current. 4. Decide whether the part passes the 25% margin rule and write a five-line note: choice, numbers, runner-up, risk, second source. Save the datasheet and the note.',
      link: 'https://www.coilcraft.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ee301-12',
    title: 'On the Job: An RF Exposure Check and a Safety Report',
    minutes: 14,
    goals: [
      'Estimate the power density at a distance from an antenna',
      'Compare it with the U.S. general-population limit',
      'Write a plain report for a worried neighbor, with its limits stated',
    ],
    steps: [
      {
        say: 'Last case of the unit. A company puts an antenna on a roof. A neighbor, Mr. Okoye, 20 m away, asks if it is safe. You check and write it up.',
        board: {
          title: 'EE 301 · Lesson 12: An exposure check',
          lines: [
            'What the limits are, and why',
            'Power density from a known antenna',
            'Comparing with the limit',
            'The report, and who else is needed',
          ],
        },
      },
      {
        say: 'Strong radio waves heat tissue. The limits sit far below that, with big safety factors, averaged over time. In the U.S. the FCC sets them.',
      },
      {
        say: 'The limits depend on frequency, and on who is exposed. The lower limit is for the general public, who do not know the antenna is there.',
        board: {
          title: 'FCC limit, general public (power density)',
          lines: [
            '30–300 MHz:         0.2 mW/cm²',
            '300–1,500 MHz:      f ÷ 1,500 mW/cm²   (f in MHz)',
            '1.5–100 GHz:        1.0 mW/cm²',
            'Averaged over 30 minutes',
            'Trained workers get a higher limit',
          ],
        },
      },
      { say: 'Other countries use limits from a body called ICNIRP, often a bit different. As always, check the rules for the place where the antenna stands.' },
      {
        say: 'To estimate exposure in the far field, spread the power over a sphere. S = EIRP ÷ (4π r²). Convert to the limit’s units: 1 mW/cm² equals 10 W/m².',
        board: {
          title: 'Power density from an antenna',
          lines: [
            'S = EIRP ÷ (4π r²)    (W/m²)',
            '1 mW/cm² = 10 W/m²',
            'EIRP = 1,000 W (60 dBm), 1.9 GHz, limit 1 mW/cm² = 10 W/m²',
            'r for the limit: √(1,000 ÷ (4π × 10)) = 2.8 m',
            'At 20 m: 1,000 ÷ (4π × 400) = 0.20 W/m² = 0.02 mW/cm²',
          ],
        },
      },
      { say: 'So at Mr. Okoye’s window, 20 m away, the estimate is 0.02 mW/cm². The limit at that frequency is 1.0. He is at about 2% of the limit.' },
      {
        check: {
          ask: 'If Mr. Okoye’s window were twice as far away, 40 m instead of 20 m, About how does the power density change?',
          replies: ['It halves', 'It falls to a quarter', 'It falls to an eighth', 'It stays the same'],
          right: 1,
          why: 'Power density goes as 1 ÷ r². Double the distance and it is one quarter: 0.02 becomes 0.005 mW/cm². Halving would only be right if it fell as 1 ÷ r.',
        },
      },
      {
        say: 'Know what the formula assumes, and say so in the report.',
        board: {
          title: 'What the estimate assumes',
          lines: [
            'Far field: not reliable close to the antenna',
            'Uses the largest possible EIRP: a worst case',
            'Real antennas are directional: weaker behind and below',
            'It ignores reflections, which can raise a spot',
            'So: an estimate, not a measurement',
          ],
        },
      },
      {
        check: {
          ask: 'You compute 0.2 W/m² at a window. What is that in the limit’s units, mW/cm²?',
          replies: ['0.02 mW/cm²', '2 mW/cm²', '0.2 mW/cm²', '200 mW/cm²'],
          right: 0,
          why: '1 mW/cm² is 10 W/m², so 0.2 W/m² is 0.2 ÷ 10 = 0.02 mW/cm². Getting the units wrong by a factor of ten is the most common slip in these reports.',
        },
      },
      { say: 'Say the result in words: “At your window the estimate is about two percent of the legal limit.” A neighbor can use that sentence.' },
      {
        say: 'Who does what: a qualified professional does the formal study. Workers near antennas need training, and sites mark zones that could exceed the limit.',
      },
      {
        say: 'RF is not the only hazard at a site: high voltage, batteries and heights are separate dangers. Only qualified people touch live gear.',
      },
      {
        lab: {
          title: 'Walking away from an antenna',
          at: 0,
          intro: 'Demonstration table. Here is a small test antenna on a stand and a field probe. We will watch how the reading falls as you walk away.',
          steps: [
            {
              do: 'Place the probe 1 m in front of the antenna',
              see: 'The meter reads 16 units. We will use this as the reference.',
            },
            {
              do: 'Move the probe to 2 m, straight ahead',
              ask: 'What should it read if power density follows 1 ÷ r²?',
              replies: ['8 units', '4 units', '2 units'],
              right: 1,
              why: 'Twice the distance means a quarter of the power density: 16 ÷ 4 = 4 units.',
            },
            {
              do: 'Move to 4 m, still straight ahead',
              see: 'It reads close to 1 unit, one sixteenth of the starting value. Four times the distance, a sixteenth the density.',
            },
            {
              do: 'Go back to 1 m, but stand behind the antenna',
              see: 'It reads far less than in front, about a twentieth. The antenna sends its power into a beam, and little leaves the back.',
            },
          ],
          record: 'In your own words: why is the distance in front of a directional antenna the one to check?',
          after: 'That is why a real report names the direction it checked and uses the worst case.',
        },
      },
      {
        solve: {
          title: 'Power density at the window',
          prompt: 'An antenna has an EIRP of 1,000 W. What is the power density 20 m away, in mW/cm²? Use S = EIRP ÷ (4π r²), and 1 W/m² = 0.1 mW/cm².',
          answer: 0.02,
          tolerance: 0.001,
          unit: 'mW/cm²',
          hints: [
            'S = 1,000 ÷ (4π × 20²) in W/m². 4π × 400 is about 5,027.',
            'S ≈ 0.199 W/m². Multiply by 0.1 to get mW/cm².',
          ],
          solution: 'S = 1,000 ÷ (4π × 400) = 1,000 ÷ 5,027 = 0.199 W/m². With 1 W/m² = 0.1 mW/cm², that is 0.0199 mW/cm², about 0.02. Against a limit of 1.0 mW/cm², it is 2%.',
          after: 'Two percent of the limit, and the report can say so with the working shown.',
        },
      },
      {
        solve: {
          title: 'The distance for the limit',
          prompt: 'For the same 1,000 W EIRP and a limit of 10 W/m², how far from the antenna, in meters, does the power density reach the limit?',
          answer: 2.8,
          tolerance: 0.05,
          unit: 'm',
          hints: [
            'Solve S = EIRP ÷ (4π r²) for r: r = √(EIRP ÷ (4π S)).',
            'r = √(1,000 ÷ (4π × 10)) = √7.96.',
          ],
          solution: 'r = √(1,000 ÷ (4π × 10)) = √(1,000 ÷ 125.7) = √7.96 = 2.82 m. Inside about 3 m of the antenna, in the beam, exposure could exceed the limit, so a site marks it off.',
          after: 'That is the zone a sign or fence should mark. It is small, and not where anyone lives.',
        },
      },
      { say: 'Keep your working. If someone questions the number, you can show every step.' },
      {
        explain: {
          ask: 'In your own words: what are the steps and the limits of a simple RF exposure estimate, and why should a report say what it did not check?',
          look: ['EIRP', 'distance', 'limit', 'worst case', 'estimate'],
          model: 'Take the largest EIRP, spread it over a sphere to get power density at the distance, and compare it with the limit for that frequency. It is an estimate, reliable only far from the antenna, and a formal study is still done by a qualified person. A report should say what it did not check so the reader is not given false certainty.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Write the report in five parts: question, method, numbers, conclusion, limits. For a neighbor, put one plain sentence with the result first.',
      },
    ],
    recap: [
      'U.S. general-public limits are 0.2 mW/cm² for 30–300 MHz, f ÷ 1,500 mW/cm² for 300–1,500 MHz and 1.0 mW/cm² above 1.5 GHz, averaged over 30 minutes.',
      'Far-field estimate: S = EIRP ÷ (4π r²), and 1 mW/cm² is 10 W/m². Doubling the distance quarters the power density.',
      'The estimate uses the worst-case EIRP and fails close to the antenna; a qualified professional does the formal study.',
      'A good report states the question, method, numbers, conclusion and its limits, in plain words.',
    ],
    words: [
      { term: 'power density', means: 'RF power per area, in W/m² or mW/cm²; falls as 1 ÷ r² from an antenna' },
      { term: 'EIRP', means: 'the power an ideal all-direction antenna would need to give the same signal in the beam’s direction' },
      { term: 'general population limit', means: 'the lower exposure limit, applying where people are not aware of or trained about RF' },
      { term: 'far field', means: 'the region far enough from an antenna that waves spread as simple spheres' },
      { term: 'compliance study', means: 'a formal check, by a qualified person, that a site meets exposure limits' },
    ],
    homework: {
      deed: 'Estimate the RF exposure from your Wi-Fi router and write the report',
      how: '1. Find your router’s transmit power on its spec sheet or label; if you cannot, use 20 dBm with a 3 dBi antenna, an EIRP of about 23 dBm or 0.2 W. 2. Compute S = EIRP ÷ (4π r²) at 0.5 m and 3 m, and convert to mW/cm². 3. Compare with the 1.0 mW/cm² limit that applies above 1.5 GHz, and give each as a percent of it. 4. Write the five-part report in under half a page, with the limits of the estimate stated. Show someone and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ee301-13',
    title: 'Your Project 1: Plan a Home Wi-Fi Coverage Study',
    minutes: 14,
    goals: [
      'Turn a vague worry into a question you can answer with numbers',
      'Predict signal strength from path loss before you measure',
      'Plan the measurements so they are fair and safe',
    ],
    steps: [
      {
        say: 'Unit four is your project. One real study, in your own home, four sittings, yours to keep. Today you plan it. Nothing is measured yet.',
        board: {
          title: 'EE 301 · Lesson 13: Plan the study',
          lines: [
            'The project: map your home’s Wi-Fi signal',
            'A question, a prediction, a plan',
            'Lesson 14 measure · 15 explain and improve',
            'Lesson 16 report and show',
          ],
        },
      },
      { say: 'You need only your laptop and your own Wi-Fi: ten spots, two bands, an explanation from this course, one change, and a result to show.' },
      {
        say: 'A study starts with a question numbers can answer. “Is my Wi-Fi good?” can’t be. “Is the bedroom weaker, and will moving the router help?” can.',
        board: {
          title: 'The shape of the study',
          lines: [
            '1  A question with a number in its answer',
            '2  A prediction, written down first',
            '3  Measurements, the same way every time',
            '4  Compare with the prediction and explain the gap',
            '5  Change one thing, measure again, report',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the best question for the project?',
          replies: ['Is my Wi-Fi any good?', 'By how many dB is the bedroom weaker, and does moving the router help?', 'Is wireless better than cable?', 'Why is my neighbor’s Wi-Fi faster?'],
          right: 1,
          why: 'It asks for a number (dB), compares two places you control, and names a change you can test. The others are vague or about things you cannot measure.',
        },
      },
      {
        say: 'The measure is signal strength in dBm, which your laptop reports, plus a speed test. Strength is cleaner; speed also depends on your plan.',
      },
      {
        say: 'You will meet these dBm values, so remember them. Closer to zero is stronger: −30 is very strong, −90 is almost nothing.',
        board: {
          title: 'Reading Wi-Fi signal in dBm',
          lines: [
            '−30 to −50 dBm:  excellent, near the router',
            '−50 to −67 dBm:  good; video calls are fine',
            '−67 to −70 dBm:  fair; videos may stall',
            '−70 to −80 dBm:  weak; slow and dropping',
            'Below −80 dBm:   unusable',
          ],
        },
      },
      { say: 'Plan the spots next. A good plan covers near, far, and through walls, so the data can show what walls do.' },
      { say: 'Sketch your floor plan. Mark the router and ten numbered spots, one in every room and one in the farthest corner. Count walls to each.' },
      {
        say: 'Now predict. Free-space path loss from lesson four gives the best case. Walls and furniture add loss on top, so use it as a first guess.',
        board: {
          title: 'The first prediction',
          lines: [
            'FSPL = 92.45 + 20 log₁₀ f(GHz) + 20 log₁₀ d(km)',
            '10 m (0.01 km), 2.4 GHz:  60.0 dB',
            '10 m, 5 GHz:  66.4 dB,  6.4 dB more',
            'Router 20 dBm, laptop about 0 dBi: −40 and −46 dBm',
            'Each drywall wall adds roughly 3–5 dB; yours may differ',
          ],
        },
      },
      { say: 'Your readings will be lower than the free-space guess. The gap is the finding: walls, floors, furniture and the laptop’s own antenna.' },
      {
        check: {
          ask: 'Why write your prediction down before you measure anything?',
          replies: ['Predictions are required by the router’s maker', 'So you cannot unconsciously bend the result to match what you expected', 'It makes the readings come out stronger', 'It saves time during measuring'],
          right: 1,
          why: 'If you guess after seeing the data, every result looks like what you expected. A prediction made first can be wrong, and a wrong prediction is how you learn something.',
        },
      },
      {
        say: 'Plan the controls: same laptop, lid at the same angle, same table height, router unmoved, same time of day. Three readings per spot.',
      },
      {
        say: 'Keep it safe and fair. Use only your own network and router. Never change a landlord’s or neighbor’s equipment or record their network names.',
      },
      { say: 'Let’s check the prediction arithmetic together, since a slip here carries into every later step.' },
      {
        solve: {
          title: 'Path loss at 5 GHz',
          prompt: 'Using FSPL = 92.45 + 20 log₁₀ f(GHz) + 20 log₁₀ d(km), what is the free-space path loss at 5 GHz over 10 m (0.01 km)?',
          answer: 66.4,
          tolerance: 0.2,
          unit: 'dB',
          hints: [
            '20 log₁₀(5) = 13.98 and 20 log₁₀(0.01) = −40.',
            '92.45 + 13.98 − 40.',
          ],
          solution: 'FSPL = 92.45 + 20 log₁₀(5) + 20 log₁₀(0.01) = 92.45 + 13.98 − 40 = 66.43 dB. At 2.4 GHz the same distance gives 60.05 dB, about 6.4 dB less.',
          after: 'That 6.4 dB is the price of the higher band, before any wall.',
        },
      },
      {
        solve: {
          title: 'The band gap',
          prompt: 'At the same distance in free space, by how many dB is 5 GHz weaker than 2.4 GHz? Use 20 log₁₀ of the frequency ratio.',
          answer: 6.4,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'Only the frequency term differs: 20 log₁₀(5) − 20 log₁₀(2.4), or 20 log₁₀(5 ÷ 2.4).',
            '5 ÷ 2.4 = 2.083. log₁₀ of that is 0.319.',
          ],
          solution: '20 log₁₀(5 ÷ 2.4) = 20 × 0.319 = 6.4 dB. Only the ratio of frequencies matters. Path loss rises as f², so it is 20 log₁₀ of the ratio, not 10. In real homes the gap is often larger, because walls absorb 5 GHz more.',
          after: 'Keep 6.4 dB as your reference. You will test it with your own readings.',
        },
      },
      {
        code: {
          title: 'Your question and prediction',
          kind: 'write',
          prompt: 'In two or three sentences write your study’s question and your prediction. Name both bands (2.4 and 5 GHz), say dBm, and say what you expect.',
          starter: 'My question: ',
          tests: [
            { name: '30 to 90 words', words: [30, 90] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names the 2.4 GHz band', uses: '2\\.4' },
            { name: 'Names the 5 GHz band', uses: '5\\s*GHz', flags: 'i' },
            { name: 'Gives readings in dBm or dB', uses: 'dBm|dB' },
            { name: 'States a prediction', uses: 'predict|expect|I think', flags: 'i' },
          ],
          hints: [
            'Start with the question: how much weaker is one room than another, and will a change help?',
            'Then a sentence beginning “I predict” with a number in dB, and one saying what you expect from moving the router.',
          ],
          solution: 'My question: how much weaker is the Wi-Fi signal in my bedroom than in my living room, and does moving the router help? I predict the bedroom will read about 15 dB weaker than the living room on both 2.4 GHz and 5 GHz, with 5 GHz a few dB lower still. I expect moving the router to the hall will raise the bedroom by at least 6 dB.',
          review: 'Is the question answerable with numbers? Does the prediction give a number the data can prove wrong? Does it name both bands and a change to test?',
          after: 'A prediction with a number can be wrong, and that is exactly why it is worth writing.',
        },
      },
      {
        note: {
          prompt: 'Write the controls for your study: what you will keep the same at every spot.',
          example: 'Same laptop, lid at the same angle, same table height, router unmoved, three readings, same hour.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Turn a worry into a question with a number in its answer, then write a prediction with a number before you measure.',
      'Signal in dBm: −50 to −67 is good, −70 and below is weak. Free-space loss at 5 GHz is about 6.4 dB more than at 2.4 GHz.',
      'Plan the spots, the controls and the number of readings, and keep it safe: only your own network and equipment.',
      'The gap between prediction and measurement is the finding: walls, floors and furniture.',
    ],
    words: [
      { term: 'RSSI', means: 'received signal strength indicator: the signal level a device reports, in dBm' },
      { term: 'prediction', means: 'a result written down before measuring, so the data can prove it wrong' },
      { term: 'controls', means: 'the things you keep the same at every measurement so the comparison is fair' },
      { term: 'band', means: 'a range of frequencies; Wi-Fi uses 2.4 GHz, 5 GHz and, newer, 6 GHz' },
    ],
    homework: {
      deed: 'Write your Wi-Fi study plan: question, sketch, ten spots, prediction',
      how: '1. Write your question in one sentence. 2. Sketch your floor plan, mark the router, and number ten spots, with the distance in steps or meters and the number of walls to each. 3. For three of the spots compute the free-space loss at 2.4 and 5 GHz and the predicted signal (router 20 dBm, laptop 0 dBi). 4. List your controls. 5. Keep the page or a photo of it; lesson 14 uses it.',
      link: 'https://en.wikipedia.org/wiki/Free-space_path_loss',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ee301-14',
    title: 'Your Project 2: Take the Measurements Cleanly',
    minutes: 14,
    goals: [
      'Read signal strength on your laptop and record it in a clean table',
      'Say how big the noise in a reading is, and why it matters',
      'Spot a reading that cannot be trusted and repeat it',
    ],
    steps: [
      {
        say: 'Today you collect the data. The rule for good data is simple: careful beats fast. A tidy table now saves the whole project later.',
        board: {
          title: 'EE 301 · Lesson 14: Measure',
          lines: [
            'The table you will fill in',
            'How to read dBm on your laptop',
            'Noise in a reading, and fading',
            'A check that the data is sound',
          ],
        },
      },
      { say: 'Good data starts before the first reading. Decide how you will record it, so every number lands in the same place.' },
      {
        say: 'Make the table before you start. One row for each spot and band. Fill in what you know first: the spot, the room, the distance and the walls.',
        board: {
          title: 'Your data table',
          lines: [
            'Spot · room · distance · walls · band',
            'Reading 1 · Reading 2 · Reading 3  (dBm)',
            'Mean · range (highest minus lowest)',
            'Speed down and up, in Mbit/s',
            'Time and any notes: “door open”, “someone walked by”',
          ],
        },
      },
      { say: 'Write down what you see, not what you wished you saw. Never fix a number afterwards. If a reading looks odd, keep it, mark it, and measure again.' },
      {
        say: 'Reading the signal. On a Mac, Option-click the Wi-Fi icon for RSSI. Windows shows a percent. Linux’s iw command prints dBm.',
        board: {
          title: 'Reading the signal',
          lines: [
            'Mac: Option-click the Wi-Fi icon, read “RSSI”',
            'Windows: netsh wlan show interfaces, read “Signal”',
            'Windows percent to dBm:  dBm ≈ percent ÷ 2 − 100',
            'Linux: iw dev wlan0 link (nmcli shows only a percent)',
            'Many phone apps also show dBm',
          ],
        },
      },
      { say: 'Put the laptop at the same table height each time, on a tape mark so it returns to the same place. Wait ten seconds before reading.' },
      {
        check: {
          ask: 'Windows reports a signal of 70%. About what is that in dBm, using dBm = percent ÷ 2 − 100?',
          replies: ['−30 dBm', '−35 dBm', '−65 dBm', '−70 dBm'],
          right: 2,
          why: '70 ÷ 2 = 35, and 35 − 100 = −65 dBm. The conversion is only approximate, but it puts a percent on the same scale as everyone else’s numbers.',
        },
      },
      {
        say: 'Take three readings per spot, seconds apart, then one speed test. If every strong spot shows one speed, your plan is the cap, not the Wi-Fi.',
      },
      {
        say: 'Here is a trap from lesson four. Waves bounce off walls and add or cancel, so readings jump over a few centimeters.',
        board: {
          title: 'Fading',
          lines: [
            '2.4 GHz: wavelength 12.5 cm, half of it about 6 cm',
            '5 GHz: wavelength 6 cm, half of it about 3 cm',
            'Reflected waves add in one place and cancel in another',
            'Move a few cm and the reading can jump several dB',
            'So: mark the spot, take three readings, average',
          ],
        },
      },
      {
        check: {
          ask: 'Two spots read −61 and −63 dBm, but your three readings at each spot vary by 5 dB. What can you honestly say?',
          replies: ['The first spot is clearly stronger', 'They are about the same, because the 2 dB difference is smaller than the noise', 'The second spot is broken', 'The router is failing'],
          right: 1,
          why: 'A 2 dB difference is smaller than the 5 dB scatter of repeat readings, so it tells you nothing. Treat differences below about 3 dB as noise unless you have many readings.',
        },
      },
      { say: 'Let’s see how big the noise in a single reading really is, with Imani at the bench.' },
      {
        lab: {
          title: 'How noisy is one reading?',
          at: 1,
          intro: 'Circuit bench. Imani has a router, a laptop, a tape mark and a notepad. She will show you exactly how much a reading wobbles.',
          steps: [
            {
              do: 'Take three readings at one marked spot',
              see: 'They read −61, −64 and −58 dBm. The range is 6 dB, with no change in the setup. That scatter is the noise of the method.',
            },
            {
              do: 'Slide the laptop 6 cm along the table and read again',
              see: 'The reading jumps to −69 dBm. At 2.4 GHz half a wavelength is about 6 cm, so you have stepped from a peak toward a null, where reflections cancel.',
            },
            {
              do: 'Work out half a wavelength at 5 GHz',
              ask: 'About how far is a half wavelength at 5 GHz?',
              replies: ['About 3 cm', 'About 6 cm', 'About 12 cm'],
              right: 0,
              why: 'λ = 3 × 10⁸ ÷ 5 × 10⁹ = 6 cm, so half is 3 cm. Higher frequency, shorter wavelength, and fading changes over a shorter distance.',
            },
            {
              do: 'Take the mean of the three readings',
              ask: 'What is the mean of −61, −64 and −58 dBm?',
              replies: ['−58 dBm', '−61 dBm', '−64 dBm'],
              right: 1,
              why: '(−61 − 64 − 58) ÷ 3 = −61 dBm. When readings are close together the plain mean of dBm values is fine. If they are spread over tens of dB, convert to milliwatts first.',
            },
          ],
          record: 'In your own words: why do you take three readings, and what does the range tell you?',
          after: 'Imani never trusts one reading. The range tells her how much to trust the mean.',
        },
      },
      {
        say: 'Quality check: re-measure spot one at the end. If it moved more than about 3 dB, something changed. Note what.',
      },
      {
        say: 'Be safe and polite. Don’t carry a hot laptop on a bed or cushion. Ask before entering someone’s room. Read only your own network.',
      },
      {
        solve: {
          title: 'From percent to dBm',
          prompt: 'A Windows laptop shows a signal of 70%. Using dBm = percent ÷ 2 − 100, what is the signal in dBm?',
          answer: -65,
          tolerance: 0.5,
          unit: 'dBm',
          hints: [
            'Half of 70 is 35.',
            '35 − 100.',
          ],
          solution: 'dBm = 70 ÷ 2 − 100 = 35 − 100 = −65 dBm. By the table from lesson 13 that is a good signal, just below the −67 dBm line for smooth video.',
          after: 'Now every spot can sit on one scale, whichever laptop you use.',
        },
      },
      {
        solve: {
          title: 'How much power is 14 dB?',
          prompt: 'One room reads −58 dBm and another −72 dBm. How many times more power does the first room receive? Use 10^(dB ÷ 10).',
          answer: 25.1,
          tolerance: 0.5,
          hints: [
            'The difference is 72 − 58 = 14 dB.',
            '10^(14 ÷ 10) = 10^1.4.',
          ],
          solution: 'The difference is 14 dB. 10^(1.4) = 25.1. So the first room gets about 25 times the power of the second, which is why 14 dB feels like a big step.',
          after: 'Ten dB is ten times, so 14 is about 25. Keep that handy for lesson 15.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can two readings a few centimeters apart differ by several dB, and what do you do about it?',
          look: ['reflect', 'cancel', 'wavelength', 'average', 'three'],
          model: 'Waves reflect off walls and add or cancel at different spots. At 2.4 GHz the pattern changes over a few centimeters, so a reading can jump by several dB. Fix the laptop’s spot with a mark, take several readings and use their mean, and treat small differences as noise.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now go and measure. Forty minutes, ten spots, one sitting so the conditions are the same. Fill the table as you go and keep every number.',
      },
    ],
    recap: [
      'Make the table first: spot, room, distance, walls, band, three readings, mean, range, speed and notes.',
      'Read dBm from the Mac RSSI, from the Windows percent (dBm ≈ percent ÷ 2 − 100), or from iw on Linux.',
      'Three readings per spot; the range is the noise. Differences under about 3 dB are not meaningful.',
      'Re-measure spot one at the end, and never fix a number after the fact.',
    ],
    words: [
      { term: 'range', means: 'the highest reading minus the lowest at one spot; it shows how noisy the method is' },
      { term: 'fading', means: 'rises and dips in signal as reflected waves add or cancel, over distances of a few centimeters' },
      { term: 'null', means: 'a spot where reflected waves cancel and the signal dips sharply' },
      { term: 'data table', means: 'the clean record of every reading, kept exactly as taken' },
    ],
    homework: {
      deed: 'Measure the signal at ten spots on both bands and fill your table',
      how: '1. Build the table from your plan: one row per spot and band. 2. Leave the router where it normally is. Use one laptop. Mark each spot with tape. 3. At each spot take three signal readings on each band (connect to each band’s network name; if your router uses one name for both, record one band and say so), then run one speed test. 4. Re-measure spot one at the end. 5. Save the file or photograph the sheet. Read signal strength only on your own network; do not capture traffic or record neighbors’ names.',
      link: 'https://www.speedtest.net',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ee301-15',
    title: 'Your Project 3: Compare, Explain and Improve',
    minutes: 14,
    goals: [
      'Fit a path-loss exponent and a wall loss to your own readings',
      'Change exactly one thing and measure the effect fairly',
      'Report a result honestly, even when it is small or zero',
    ],
    steps: [
      {
        say: 'You have data. Today you turn it into an explanation and test one improvement. This is the step that makes it a real study.',
        board: {
          title: 'EE 301 · Lesson 15: Explain and improve',
          lines: [
            'Plot the data, color the floor plan',
            'Compare with your prediction',
            'Path-loss exponent and wall loss',
            'Change one thing and measure again',
          ],
        },
      },
      { say: 'First, look at it. Plot mean signal against distance, and color the dots on your floor plan: green above −60, yellow to −70, red below.' },
      {
        say: 'Compare with your prediction. The residual is measured minus predicted. Spots 10 to 20 dB low are walls, floors and furniture.',
      },
      {
        say: 'Real homes lose more than free space. The path-loss exponent n says how fast: 2 in free space, usually 2 to 4 indoors. Fit it from two spots.',
        board: {
          title: 'Fitting the exponent',
          lines: [
            'Loss rises 10 n dB for each factor of ten in distance',
            'P₂ − P₁ = −10 n log₁₀(d₂ ÷ d₁)',
            '−45 dBm at 5 m, −63 dBm at 20 m',
            '18 dB over a factor of 4:  n = 18 ÷ (10 × 0.602) = 3.0',
            'Larger n: more clutter and walls',
          ],
        },
      },
      {
        check: {
          ask: 'A house has n = 3 and the distance to the router doubles. By roughly how many dB does the signal drop, from distance alone?',
          replies: ['About 3 dB', 'About 6 dB', 'About 9 dB', 'About 30 dB'],
          right: 2,
          why: 'Loss = 10 n log₁₀(2) = 10 × 3 × 0.301 = 9 dB. In free space, n = 2 gives 6 dB per doubling, which you saw in lesson 4. Clutter makes each doubling cost more.',
        },
      },
      { say: 'So n is a fingerprint of your house. It predicts the signal at other distances in the same rooms.' },
      {
        say: 'Wall loss comes from two spots at nearly the same distance, one with a wall in between and one without. The difference in signal is that wall’s cost.',
      },
      {
        say: 'Also check the band gap. Free space says 5 GHz is 6.4 dB weaker than 2.4 GHz. A bigger gap means your walls absorb 5 GHz more.',
        board: {
          title: 'Comparing the two bands',
          lines: [
            'Free space: 5 GHz is 6.4 dB weaker',
            'Your gap: mean at 2.4 GHz minus mean at 5 GHz',
            'A gap near 6 dB: distance explains it',
            'A gap of 10 dB or more: walls absorb 5 GHz more',
            'Choose the band by room, not by habit',
          ],
        },
      },
      {
        say: 'Know your noise. Your range at each spot, a few dB, is the smallest difference you can trust. Do not claim a 2 dB effect when the scatter is 5 dB.',
      },
      {
        say: 'Now improve something. Pick one change: move the router to a central or higher spot, turn its antennas, change channel, or add a foil reflector.',
        board: {
          title: 'One change at a time',
          lines: [
            'Pick ONE: position, antenna angle, channel, or reflector',
            'Keep the same ten spots and the same method',
            'Table: before, after, change (dB) at each spot',
            'Mean change across the spots',
            '+3 dB doubles the power, +10 dB is ten times',
          ],
        },
      },
      {
        check: {
          ask: 'You move the router and change its channel at once, and the bedroom gains 6 dB. What can you conclude?',
          replies: ['The move helped by 6 dB and the channel by 0', 'The channel helped by 6 dB and the move by 0', 'Something helped, but you cannot tell which change did it', 'Both changes together always give 12 dB'],
          right: 2,
          why: 'Two changes at once mix their effects. The 6 dB could come from either or from both. Change one thing at a time, then you know what to credit.',
        },
      },
      { say: 'Be honest about the result. If the change did nothing, say so. “No change within the noise” is a real finding.' },
      {
        say: 'Safety: unplug the router before moving it and never open it. Change settings only on your own router. Do not climb to mount it.',
      },
      { say: 'Before you change your own router, let’s watch one simple change, a reflector, at the demonstration table.' },
      {
        lab: {
          title: 'A foil reflector behind an antenna',
          at: 0,
          intro: 'Demonstration table. Here is a small router antenna with a curved aluminum-foil sheet behind it, and a signal meter across the room.',
          steps: [
            {
              do: 'Read the signal with no reflector',
              see: 'The meter reads −62 dBm across the room, in front of the antenna.',
            },
            {
              do: 'Put the curved foil reflector behind the antenna',
              see: 'The reading rises to about −58 dBm, a gain of about 4 dB in front. The foil sends back the waves that would have gone behind.',
            },
            {
              do: 'Move the meter behind the reflector',
              ask: 'What should the reading do there?',
              replies: ['Rise by 4 dB again', 'Fall, because the power was steered the other way', 'Stay exactly the same'],
              right: 1,
              why: 'A reflector does not make power. It steers it. Gain in front is paid for by less behind, just like the gain of a dish antenna from lesson four.',
            },
            {
              do: 'Compare the gain with what it is worth',
              ask: 'A 4 dB gain multiplies the power by about how much?',
              replies: ['About 1.5', 'About 2.5', 'About 4'],
              right: 1,
              why: '10^(4 ÷ 10) = 2.5. So 4 dB is roughly two and a half times the power, a real but modest gain.',
            },
          ],
          record: 'In your own words: where did the extra signal in front come from?',
          after: 'Hobbyists build these from foil and card. The measurement, before and after, is the only honest test.',
        },
      },
      {
        solve: {
          title: 'The path-loss exponent',
          prompt: 'Your laptop reads −50 dBm at 4 m and −68 dBm at 16 m. Using P₂ − P₁ = −10 n log₁₀(d₂ ÷ d₁), what is n? Use log₁₀(4) = 0.602.',
          answer: 3,
          tolerance: 0.05,
          hints: [
            'The drop is 18 dB. The distance ratio is 16 ÷ 4 = 4.',
            '18 = 10 n × 0.602, so n = 18 ÷ 6.02.',
          ],
          solution: 'The drop is 68 − 50 = 18 dB, and the distance ratio is 4. 18 = 10 n log₁₀(4) = 6.02 n, so n = 2.99, about 3. That is typical for a home with walls, higher than free space’s 2.',
          after: 'An exponent of 3 means each doubling of distance costs about 9 dB.',
        },
      },
      {
        solve: {
          title: 'Is the gain real?',
          prompt: 'After moving the router, your mean signal at the weakest spot goes from −70 dBm to −61 dBm. How many times more power is that? Use 10^(dB ÷ 10).',
          answer: 7.94,
          tolerance: 0.1,
          hints: [
            'The improvement is 9 dB.',
            '10^(0.9) = 7.94.',
          ],
          solution: 'The change is −61 − (−70) = 9 dB. 10^(9 ÷ 10) = 7.94, so about eight times the power. Check that 9 dB is bigger than your noise range before you claim it.',
          after: 'Eight times the power can turn a stuttering room into a working one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you change only one thing at a time when you test an improvement?',
          look: ['one', 'effect', 'cannot', 'tell', 'cause'],
          model: 'If two things change together, any improvement could come from either. Changing one thing at a time, with everything else held the same, lets you credit the improvement to that change alone and repeat it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Compare data with prediction: the gap is walls, floors and furniture. Fit n from P₂ − P₁ = −10 n log₁₀(d₂ ÷ d₁); indoors n is usually 2 to 4.',
      'Wall loss is the signal difference between two spots at the same distance, one through a wall; 5 GHz usually loses more to walls than 2.4 GHz.',
      'Change one thing, keep the spots and method the same, and compare before and after; only trust changes bigger than your noise.',
      'Report honestly: “no change within the noise” is a result. Unplug before moving gear, and use only your own equipment.',
    ],
    words: [
      { term: 'path-loss exponent', means: 'n in a model where loss grows as 10 n log₁₀(distance); 2 in free space, 2 to 4 indoors' },
      { term: 'residual', means: 'measured minus predicted; the part the model did not explain' },
      { term: 'wall loss', means: 'the extra dB a wall costs, found by comparing spots with and without it' },
      { term: 'reflector', means: 'a metal sheet that steers power one way, trading signal behind for signal in front' },
      { term: 'confound', means: 'two changes made at once so their effects cannot be told apart' },
    ],
    homework: {
      deed: 'Analyze your data, change one thing and measure again',
      how: '1. In your spreadsheet, plot mean signal against distance and color the dots on your floor plan. 2. Fit n from two spots (or, better, a trendline through all ten against log distance) and estimate one wall’s loss from two spots at similar distance. 3. Compare the two bands. 4. Choose ONE change (router position, antenna angle, channel or a foil reflector), unplugging the router before you move it. 5. Repeat all ten spots the same way, and make a before, after and change table. 6. Write three sentences on what the numbers show, including whether the change beat your noise.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ee301-16',
    title: 'Your Project 4: Report, Show and Tell',
    minutes: 14,
    goals: [
      'Write a one-page report with the data, the finding and its limits',
      'Describe the project on a résumé in one strong line',
      'Tell the project in an interview in under a minute, honestly',
    ],
    steps: [
      {
        say: 'Last lesson. You did the work. Now make it something others can read, trust and remember. A study nobody can see might as well not exist.',
        board: {
          title: 'EE 301 · Lesson 16: Finish and show',
          lines: [
            'The one-page report',
            'Showing data so it reads at a glance',
            'A résumé line and a portfolio entry',
            'The 60-second interview story, and what next',
          ],
        },
      },
      {
        say: 'One page is enough. It must work for a reader who has never seen your house. Put the finding near the top, then evidence, then the limits.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and the question, one sentence',
            'Method: laptop, ten spots, two bands, three readings',
            'Results: floor plan with colored dots, and one table',
            'Explanation: n, wall loss, the band gap',
            'The change, the before and after, and the limits',
          ],
        },
      },
      { say: 'Show data so it reads at a glance. The colored floor plan is the star. Label axes with units, write dBm every time, and caption each picture.' },
      {
        say: 'State findings with numbers. “Better” says nothing. “Moving the router raised the weakest room by 9 dB, eight times the power” says a lot.',
      },
      {
        check: {
          ask: 'Which sentence belongs in the report’s results?',
          replies: ['My Wi-Fi is much better now.', 'Moving the router raised the weakest room from −70 to −61 dBm, a gain of 9 dB.', 'I learned a lot from this project.', 'The router is a good one.'],
          right: 1,
          why: 'It gives the before, the after and the change, with units. A reader can check it against your table. The other three cannot be checked.',
        },
      },
      {
        say: 'State the limits too. One laptop, one day, ten spots, a scatter of about 3 dB. This does not weaken the study. It shows you know how far to trust it.',
      },
      {
        say: 'Now the résumé. A good line starts with a strong verb, says what you did, and ends with a number. Avoid “responsible for” and “helped with”.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you did + how much + the result',
            'Weak: Responsible for testing Wi-Fi.',
            'Strong: Measured and mapped Wi-Fi signal at 10 points in a',
            'home on 2.4 and 5 GHz; fitted path loss n = 3.0; raised',
            'the weakest room by 9 dB by moving the router.',
          ],
        },
      },
      { say: 'Claim only what you did. You measured and analyzed; you did not “design a network”. An honest, small, true line beats a big one.' },
      {
        check: {
          ask: 'Which résumé line is strongest and honest for this project?',
          replies: ['Helped with Wi-Fi at home', 'Designed a campus-wide wireless network', 'Mapped home Wi-Fi at 10 points on two bands and raised the weakest room by 9 dB', 'Responsible for improving internet speed'],
          right: 2,
          why: 'It begins with a strong verb, says what and how many, and ends with a number. The campus network line claims something you did not do, and the others are vague.',
        },
      },
      {
        say: 'A portfolio entry is the report and the spreadsheet in one folder, or posted on a personal page. Link it from your résumé, under your name.',
      },
      {
        say: 'An interview gives you about a minute. Use four beats: the situation, what you did, the result, what you would change. Include what went wrong.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: the bedroom signal kept dropping',
            'Action: mapped ten spots, fitted n, changed one thing',
            'Result: +9 dB at the weakest room',
            'Next time: more spots, a second day, a real throughput test',
          ],
        },
      },
      {
        say: 'What next: antennas and radio. Build a simple dipole and look at its pattern. A free simulator or cheap vector analyzer checks lesson eight.',
      },
      {
        say: 'There are real ways in. In the U.S., the amateur radio Technician license is an entry exam on this material. Next classes: power, signals, control.',
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for this project. Start with a strong verb, include numbers, and mention dB or dBm. One or two sentences.',
          starter: 'Responsible for testing Wi-Fi.',
          tests: [
            { name: '18 to 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Measured|Mapped|Analyzed|Tested|Built|Compared|Surveyed)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions dB or dBm', uses: 'dBm?\\b' },
            { name: 'Avoids “responsible for” and “helped with”', lacks: 'responsible for|helped with|assisted', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Measured or Mapped, then say how many spots and which bands.',
            'End with the result in numbers, for example the dB gained after the change.',
          ],
          solution: 'Measured and mapped Wi-Fi signal at 10 points in a home on 2.4 and 5 GHz, fitted a path-loss exponent of 3.0 and about 6 dB per wall, and raised the weakest room by 9 dB by moving the router.',
          review: 'Does it open with a strong verb, say what and how many, and end with a measured result? Is every claim something the student did?',
          after: 'Put a line like that on your résumé and every number in it can be backed by your table.',
        },
      },
      {
        note: {
          prompt: 'Write your own 60-second story: situation, action, result, and what you would do differently.',
          example: 'The bedroom kept dropping; I mapped ten spots and fitted n = 3; moving the router gave 9 dB; next time, more spots and a second day.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a complete project: question, plan, careful data, explanation, a tested change and a report. You can do it with any signal around you.' },
    ],
    recap: [
      'A one-page report has the question, the method, a colored floor plan and one table, the explanation, the change, and the limits.',
      'State findings with numbers and units, and state the limits: one laptop, one day, a few dB of scatter.',
      'A résumé line is a strong verb, what you did, how much, and the result; claim only what you did.',
      'Tell the project in 60 seconds: situation, action, result, and what you would do differently.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work, such as a report and its data, that you can show others' },
      { term: 'résumé line', means: 'one strong sentence: a verb, what you did, how much, and the result' },
      { term: 'limitation', means: 'an honest statement of how far a study can be trusted' },
      { term: 'amateur radio', means: 'the licensed hobby of radio, whose entry exam covers the basics of this course' },
    ],
    homework: {
      deed: 'Finish the study: one-page report, résumé line and a 60-second talk',
      how: '1. Write the one-page report: question, method, a colored floor plan and one table, the explanation, the before and after, and the limits. 2. Write your résumé line and check every number against your data. 3. Put the report and the spreadsheet in one folder. 4. Tell your 60-second story aloud to a friend or family member, and ask which part was unclear. 5. Keep the folder; it is yours.',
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
  {
    ask: 'A +4 nC and a +9 nC charge sit 5 m apart. On the line between them, how far from the 4 nC charge is the electric field zero?',
    replies: ['1.5 m', '2 m', '2.5 m', '3 m'],
    right: 1,
    why: 'Set 4 ÷ x² = 9 ÷ (5 − x)². Then (5 − x) ÷ x = 3 ÷ 2, so 10 − 2x = 3x and x = 2 m. The zero sits nearer the weaker charge.',
  },
  {
    ask: 'A 6 µF and a 3 µF capacitor are in series across 18 V. What is the voltage across the 3 µF capacitor?',
    replies: ['6 V', '9 V', '12 V', '18 V'],
    right: 2,
    why: 'The series capacitance is 6 × 3 ÷ 9 = 2 µF, so Q = 2 µF × 18 V = 36 µC on each. V across 3 µF is 36 ÷ 3 = 12 V; the 6 µF takes the other 6 V.',
  },
  {
    ask: 'A relay coil of 50 mH carries 0.1 A. The switch opens it in 10 µs. About what voltage appears across the coil?',
    replies: ['500 V', '5 V', '50 V', '5,000 V'],
    right: 0,
    why: 'v = L di/dt = 0.05 H × 0.1 A ÷ 10⁻⁵ s = 500 V. A diode across the coil gives the current a path and prevents the spike.',
  },
  {
    ask: 'A radio gives 50 mW, a cable loses 2 dB and the antenna has 9 dBi gain. What is the effective radiated power, in dBm?',
    replies: ['17 dBm', '26 dBm', '59 dBm', '24 dBm'],
    right: 3,
    why: '50 mW is 10 log₁₀(50) = 17 dBm. Then 17 − 2 + 9 = 24 dBm. Gains and losses add in dB; dBm levels are never added to each other.',
  },
  {
    ask: 'A link has 15 dBm transmit power, 10 dBi antennas at both ends, 100 dB path loss, negligible cable loss and a receiver needing −80 dBm. What is the margin?',
    replies: ['−15 dB', '15 dB', '35 dB', '65 dB'],
    right: 1,
    why: 'Received = 15 + 10 + 10 − 100 = −65 dBm. Margin = −65 − (−80) = 15 dB. That is a fair cushion for fading.',
  },
  {
    ask: 'A board is just over its emission limit. The designer halves the area of the clock’s current loop and changes nothing else. About how does the radiated field change?',
    replies: ['About 3 dB lower', 'About 12 dB lower', 'About 6 dB lower', 'No change; only frequency matters'],
    right: 2,
    why: 'The field is proportional to loop area, so half the area is half the field: 20 log₁₀(2) = 6 dB. Frequency matters too, but it was not changed.',
  },
  {
    ask: 'A buck converter’s inductor sees a peak current of 3 A. Using a 25% margin on saturation current, which part is a sound choice?',
    replies: ['I_sat 3.0 A, the cheapest', 'I_sat 3.2 A', 'I_sat 2.0 A, I_rms 5 A', 'I_sat 4.5 A'],
    right: 3,
    why: 'The margin rule asks for I_sat of at least 1.25 × 3 = 3.75 A, and only the 4.5 A part meets it. A high I_rms does not help if the core saturates.',
  },
  {
    ask: 'A 2.4 GHz antenna has an EIRP of 400 W. At 10 m, the power density is about what share of the 1.0 mW/cm² (10 W/m²) general-public limit?',
    replies: ['About 3%', 'About 30%', 'About 0.3%', 'About 300%'],
    right: 0,
    why: 'S = 400 ÷ (4π × 100) = 0.318 W/m², and 0.318 ÷ 10 is about 3%. Doubling the distance would cut it to a quarter.',
  },
  {
    ask: 'In your Wi-Fi study the signal is −50 dBm at 4 m and −68 dBm at 16 m. What path-loss exponent n fits these two readings?',
    replies: ['About 1.5', 'About 3', 'About 2', 'About 4'],
    right: 1,
    why: 'The drop is 18 dB over a distance ratio of 4. 18 = 10 n log₁₀(4) = 6.02 n, so n is about 3, typical for a home with walls.',
  },
  {
    ask: 'You move the router and change its channel at the same time, and the weakest room gains 6 dB. What can you honestly report?',
    replies: [
      'The move gave 6 dB and the channel gave nothing',
      'The channel gave 6 dB and the move gave nothing',
      'Each change gave 3 dB',
      'Something helped by 6 dB, but you cannot tell which change did it',
    ],
    right: 3,
    why: 'Changing two things at once mixes their effects. Repeat the test one change at a time, then you can credit each correctly.',
  },
];
