// PHYS 102 — Physics II: Electricity & Magnetism. Professor Caleb Osterhaus, the Tide Room
// (the Hall of Mathematics & Physics). Charge, force and field; voltage, current and
// simple circuits; magnetic fields and the force on moving charge; induction and
// electromagnetic waves — the second term of introductory physics as it is taught
// today, algebra and a little trig, no calculus. SI units. Its stations: 0 the
// demonstration table (the charged rods, the circuit board, the compass and wire,
// the coil and magnet; the horseshoe magnets stand beside it). The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phys102-1',
    title: 'Electric charge, force and field',
    minutes: 13,
    goals: [
      'Say how charge behaves: two kinds, like repels, unlike attracts',
      "Use Coulomb's law to find the force between two small charges",
      'Find the electric field of a point charge and the force it puts on another',
    ],
    steps: [
      {
        say: "Welcome back to the Tide Room. Last term was motion. This term is the other great force you meet every day: the one that holds atoms together.",
        board: {
          title: 'PHYS 102 · Lesson 1: Charge, force, field',
          lines: [
            'Two kinds of charge, and a rule for how they act',
            "Coulomb's law: the force between two charges",
            'The electric field: a force map, per unit charge',
            'Today: from a sock on a carpet to a number in newtons',
          ],
        },
      },
      { say: 'The Greeks noticed that amber rubbed with fur picks up feathers. Their word for amber was elektron, and that is where electricity gets its name.' },
      {
        say: 'Matter carries a property called electric charge. There are two kinds. Positive and negative are just labels, picked by Benjamin Franklin.',
        board: {
          title: 'The rules of charge',
          lines: [
            'Like charges repel; unlike charges attract',
            'Unit: the coulomb (C). Electron: −1.602 × 10⁻¹⁹ C',
            'Charge comes in whole units of e; it is quantized',
            'Charge is conserved: the total never changes',
          ],
        },
      },
      { say: 'Atoms are neutral: protons carry positive charge, electrons the same amount of negative. Electrons are what move, so charging moves them.' },
      { say: 'Conductors, like copper, let electrons move freely. Insulators, like plastic, hold them in place. So wires are copper, and their coatings are plastic.' },
      {
        check: {
          ask: 'You rub a comb on your hair, and it picks up scraps of neutral paper. How can a charged comb attract paper that has no net charge?',
          replies: [
            'The paper has no charge, so it is not truly attracted',
            'The comb’s charge shifts the paper’s charge a little, so opposite charge is nearer',
            'The paper takes on the same charge as the comb',
          ],
          right: 1,
          why: 'Charge in the paper shifts slightly, putting the opposite sign on the near side and the same sign far away. Near is stronger than far, so the net pull is toward the comb.',
        },
      },
      {
        lab: {
          title: 'Charged rods',
          at: 0,
          intro: 'Come over to the demonstration table. Ingrid has a plastic rod, a glass rod, a wool cloth, a silk cloth and a hanging cradle that turns freely.',
          steps: [
            {
              do: 'Rub the plastic rod with wool and hang it in the cradle',
              see: 'The rod picks up extra electrons from the wool, so it is negative. It hangs and turns freely, ready to be tested.',
            },
            {
              do: 'Bring a second plastic rod, rubbed the same way, near it',
              see: 'The hanging rod swings away. Two rods charged the same way push each other apart without touching.',
            },
            {
              do: 'Rub the glass rod with silk; bring it near the hanging rod',
              ask: 'The glass loses electrons to the silk, so it is positive. What does the hanging rod do?',
              replies: ['It swings toward the glass rod', 'It swings away from the glass rod', 'Nothing happens'],
              right: 0,
              why: 'The glass is positive and the plastic is negative. Unlike charges attract, so the hanging rod turns toward the glass.',
            },
            {
              do: 'Touch the charged plastic rod to a metal-leaf electroscope',
              see: 'The two thin metal leaves spring apart in a V. Each now carries the same sign of charge, so they repel each other.',
            },
            {
              do: 'Touch the knob to discharge it, then bring the rod near',
              ask: 'The rod hovers close without touching, then is pulled away. Do the leaves stay apart afterward?',
              replies: ['Yes, they keep the charge', 'No, they fall back together'],
              right: 1,
              why: 'While the rod was near, the leaves spread as charge shifted inside the metal. None was added, so when the rod leaves, the charge returns and the leaves relax.',
            },
          ],
          record: 'In your own words: how did the electroscope show the same charge on both leaves?',
          after: 'This is how people found out about charge, long before they knew about electrons. The force is real, and it can be measured.',
        },
      },
      {
        say: 'Now a number. In 1785 Charles-Augustin de Coulomb measured the force between small charges with a twisting fiber. His law looks like gravity\'s.',
        board: {
          title: "Coulomb's law",
          lines: [
            'F = k q₁ q₂ ÷ r²',
            'k = 8.99 × 10⁹ N·m²/C²',
            'Force acts along the line joining the charges',
            'Double the distance and the force falls to ¼',
          ],
        },
      },
      { say: 'A coulomb is a huge amount of charge. A rubbed balloon carries well under a microcoulomb, a millionth of one. So we write μC, and 1 μC is 10⁻⁶ C.' },
      { say: 'Two charges of 1.0 μC, 0.10 m apart: F = 8.99 × 10⁹ × 10⁻¹² ÷ 0.010 = 0.90 N. That is roughly the weight of a small apple, from two specks of charge.' },
      {
        check: {
          ask: 'Two charged balls are 0.20 m apart. You move them to 0.40 m apart. What happens to the force between them?',
          replies: ['It halves', 'It stays the same', 'It falls to one quarter', 'It doubles'],
          right: 2,
          why: 'The force goes as 1/r². Doubling the distance makes r² four times larger, so the force is a quarter. That is an inverse-square law.',
        },
      },
      {
        say: 'Between a proton and an electron, the electric force beats gravity by about 10 to the 39. Gravity wins in the big world only because charges cancel.',
      },
      {
        say: 'Now the field. Instead of the force two charges feel, ask what one charge does to the space around it. The electric field is force per unit charge.',
        board: {
          title: 'The electric field',
          lines: [
            'E = F ÷ q   (newtons per coulomb, N/C)',
            'Point charge Q: E = k Q ÷ r²',
            'Points away from +, toward − (the way a + would be pushed)',
            'A charge q in a field feels F = q E',
          ],
        },
      },
      { say: 'The field is a map. Put a positive test charge anywhere, and the arrow there shows which way it is pushed and how hard, per coulomb.' },
      {
        check: {
          ask: 'A negative charge sits in a field that points east. Which way is the force on it?',
          replies: ['East', 'West', 'It feels no force', 'North'],
          right: 1,
          why: 'The field direction is the force on a POSITIVE charge. A negative charge feels F = qE with q negative, so the force points opposite: west.',
        },
      },
      {
        solve: {
          title: 'Force between two charges',
          prompt: 'Two small spheres carry 2.0 μC and 5.0 μC (1 μC = 10⁻⁶ C) and are 0.30 m apart. Use k = 8.99 × 10⁹ N·m²/C². What is the size of the force between them, in newtons?',
          answer: 1,
          tolerance: 0.02,
          unit: 'N',
          hints: [
            'F = k q₁ q₂ ÷ r². Multiply the charges: 2.0 × 5.0 = 10, so q₁q₂ = 10 × 10⁻¹² = 10⁻¹¹ C². Square the distance: 0.30² = 0.090.',
            'F = 8.99 × 10⁹ × 10⁻¹¹ ÷ 0.090.',
          ],
          solution: 'F = k q₁ q₂ ÷ r² = 8.99 × 10⁹ × (2.0 × 10⁻⁶)(5.0 × 10⁻⁶) ÷ (0.30)² = 0.0899 ÷ 0.090 = 0.999 N, about 1.0 N. Both charges are positive, so it is a push apart.',
          after: 'Move them twice as far apart, to 0.60 m, and the force drops to a quarter: 0.25 N. Distance matters a lot.',
        },
      },
      {
        solve: {
          title: 'A field you can measure',
          prompt: 'A point charge of 2.0 μC sits alone. What is the size of its electric field 0.30 m away, in N/C? Use E = kQ ÷ r² and k = 8.99 × 10⁹. Type the number in full, as 200000.',
          answer: 200000,
          tolerance: 2000,
          unit: 'N/C',
          hints: [
            'E = k Q ÷ r², with Q = 2.0 × 10⁻⁶ C and r = 0.30 m, so r² = 0.090.',
            'k Q = 8.99 × 10⁹ × 2.0 × 10⁻⁶ = 17,980. Now divide by 0.090.',
          ],
          solution: 'E = kQ ÷ r² = 8.99 × 10⁹ × 2.0 × 10⁻⁶ ÷ (0.30)² = 17,980 ÷ 0.090 ≈ 2.0 × 10⁵ N/C, pointing away from the charge. A 1.0 μC charge there would feel 0.20 N.',
          after: 'The field depends on the source and the place, not on the test charge. That is the whole point of the idea.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is an electric field, and why is it useful to talk about it instead of the force between charges?',
          look: ['field', 'force', 'charge', 'per'],
          model: 'The field at a point is the force per unit charge a test charge would feel there. It describes what the source does to the space around it, so I can find it once and then get the force on any charge with F = qE.',
        },
      },
      { pause: PAUSE },
      { say: 'Charge, force, field. Next lesson the charges start to flow, and we see what a battery really does.' },
    ],
    recap: [
      'There are two kinds of charge. Like repels, unlike attracts, and charge is conserved.',
      "Coulomb's law: F = kq₁q₂ ÷ r², with k = 8.99 × 10⁹ N·m²/C². Double the distance and the force falls to a quarter.",
      'The electric field is force per unit charge, E = F ÷ q. For a point charge, E = kQ ÷ r², and F = qE.',
      'A field points the way a positive charge would be pushed, so a negative charge is pushed the other way.',
    ],
    words: [
      { term: 'charge', means: 'a property of matter that causes electric force; positive or negative, in coulombs' },
      { term: 'conductor', means: 'a material through which charge moves freely, such as copper' },
      { term: 'insulator', means: 'a material that holds its charge in place, such as plastic' },
      { term: 'coulomb', means: 'the unit of charge; an electron carries 1.602 × 10⁻¹⁹ of one' },
      { term: "Coulomb's law", means: 'F = kq₁q₂/r²: the force between two point charges' },
      { term: 'electric field', means: 'the force per unit charge at a point, E = F/q, in N/C' },
    ],
    homework: {
      deed: 'Test static charge with a balloon, paper and a thin stream of water',
      how: 'Blow up a balloon and rub it on your hair or a wool sweater for ten seconds. See what it does near small paper scraps, near a wall, and near a thin stream of tap water (the stream bends). Then rub a plastic comb and compare. Write down which attracted what, and use the idea of shifted charge to explain one of them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phys102-2',
    title: 'Voltage, current and simple circuits',
    minutes: 14,
    goals: [
      'Say what voltage, current and resistance are and their units',
      "Use Ohm's law and P = IV to find a current or a power",
      'Find the total resistance and the current in series and parallel circuits',
    ],
    steps: [
      {
        say: "Charge sitting still gives sparks. Charge moving in a loop gives everything else: lights, phones, motors. Today we learn to read a circuit like a map.",
        board: {
          title: 'PHYS 102 · Lesson 2: Circuits',
          lines: [
            'Voltage: energy per charge, in volts',
            'Current: charge per second, in amperes',
            "Resistance and Ohm's law: V = I R",
            'Series and parallel',
          ],
        },
      },
      { say: 'Think of a circuit as a loop of water pipe with a pump. The pump is the battery, the flow is the current, and a narrow pipe is resistance.' },
      {
        say: 'Voltage is the energy given to each coulomb of charge. A 9-volt battery gives every coulomb 9 joules. It is an energy difference between two points.',
        board: {
          title: 'The three quantities',
          lines: [
            'voltage V: 1 volt = 1 joule per coulomb',
            'current I = Q ÷ t: 1 ampere = 1 coulomb per second',
            'resistance R: opposition to current, in ohms (Ω)',
            "Ohm's law: V = I R",
          ],
        },
      },
      { say: 'Current is the charge passing a point each second. By old convention it is drawn as positive charge flowing, though electrons move the other way.' },
      { say: 'Ohm\'s law ties them together: V = I R. Put 6 volts across 12 ohms and 0.50 amperes flows. Double the resistance and you get half the current.' },
      {
        check: {
          ask: 'A 5.0 V supply is connected across a 100 Ω resistor. How much current flows?',
          replies: ['500 A', '20 A', '0.050 A'],
          right: 2,
          why: 'I = V ÷ R = 5.0 ÷ 100 = 0.050 A, or 50 milliamperes. Multiplying V by R would give 500, with the wrong units.',
        },
      },
      {
        say: 'Power in a circuit comes from the energy per charge times the charges per second. That is volts times amperes, and the unit is the watt.',
        board: {
          title: 'Electrical power',
          lines: [
            'P = I V   (watts)',
            'also P = I² R and P = V² ÷ R',
            'In the U.S. a wall outlet is about 120 V',
            'Hair dryer 1200 W ÷ 120 V = 10 A',
          ],
        },
      },
      { say: 'That is why plugs, wires and breakers are rated in amperes. Too much current heats a wire. Many U.S. household circuits have a 15 amp breaker.' },
      { say: 'Resistance depends on the material and the wire. A longer or thinner wire resists more, and copper resists very little, so it carries power well.' },
      {
        say: 'Now two ways to connect things. In series, parts are in one chain, so the same current passes through each. In parallel, each has its own path.',
        board: {
          title: 'Series and parallel',
          lines: [
            'Series: same current; R_total = R₁ + R₂ + …',
            'Parallel: same voltage; 1/R_total = 1/R₁ + 1/R₂ + …',
            'Series: break one, the whole circuit stops',
            'Parallel: adding paths lowers the total resistance',
          ],
        },
      },
      { say: 'Two 6-ohm resistors in parallel make 3 ohms, not 12. More paths for the current, so less resistance overall. That is why a house is wired in parallel.' },
      {
        lab: {
          title: 'Bulbs on the circuit board',
          at: 0,
          intro: 'Come over to the demonstration table. Ingrid has a 6 V battery, an ammeter, a voltmeter and identical bulbs. We treat each bulb as 12 Ω.',
          steps: [
            {
              do: 'Connect one bulb across the battery and read the ammeter',
              see: 'The bulb lights fully. The ammeter reads 0.50 A, which is 6.0 V ÷ 12 Ω. Real bulbs change resistance as they heat; we ignore that.',
            },
            {
              do: 'Add a second identical bulb in series',
              ask: 'The two bulbs are in series on the 6 V battery. What does the ammeter read?',
              replies: ['0.25 A', '0.50 A', '1.0 A'],
              right: 0,
              why: 'Resistances in series add: 12 + 12 = 24 Ω. I = 6.0 ÷ 24 = 0.25 A. Each bulb gets half the voltage and glows dimmer.',
            },
            {
              do: 'Put the voltmeter across just one of the series bulbs',
              see: 'It reads 3.0 V. The 6.0 V is shared between two equal bulbs; across both it reads 6.0 V. A voltmeter goes across a part, an ammeter in line.',
            },
            {
              do: 'Unscrew one bulb of the series pair',
              see: 'Both bulbs go dark, the ammeter drops to zero. A gap anywhere in a series chain breaks the whole circuit.',
            },
            {
              do: 'Rewire the two bulbs in parallel',
              ask: 'In parallel on 6 V, each bulb has its own path. What does the ammeter at the battery read?',
              replies: ['0.25 A', '0.50 A', '1.0 A'],
              right: 2,
              why: 'Each branch gets the full 6.0 V, so each draws 0.50 A. The battery supplies both: 1.0 A. Total resistance is 6 Ω.',
            },
            {
              do: 'Unscrew one bulb of the parallel pair',
              see: 'The other bulb stays just as bright. The ammeter falls to 0.50 A. Each branch works on its own, as the lights in your house do.',
            },
          ],
          record: 'In your own words: why do your home’s lights stay on when one bulb burns out?',
          after: 'Same parts, two wirings, two completely different circuits. Ohm’s law told you each reading before you took it.',
        },
      },
      {
        check: {
          ask: 'You plug a heater into a power strip already running a lamp. The outlets are in parallel. What happens to the total current from the wall?',
          replies: ['It stays the same', 'It increases, since there is another path', 'It decreases, since resistance is added'],
          right: 1,
          why: 'Each appliance is another path at the same 120 V, so the currents add. Plug in too many and the total can pass what the breaker allows.',
        },
      },
      {
        solve: {
          title: 'Two resistors in series',
          prompt: 'A 12 V battery is connected across a 4.0 Ω resistor and a 2.0 Ω resistor in series. What current flows through the circuit, in amperes?',
          answer: 2,
          tolerance: 0.05,
          unit: 'A',
          hints: [
            'In series, resistances add. What is the total?',
            'R_total = 6.0 Ω. Now I = V ÷ R.',
          ],
          solution: 'R_total = 4.0 + 2.0 = 6.0 Ω. I = V ÷ R = 12 ÷ 6.0 = 2.0 A, the same through both resistors. Voltage across the 4.0 Ω is 8.0 V and across the 2.0 Ω is 4.0 V, adding to 12 V.',
          after: 'The bigger resistor takes the bigger share of the voltage. Remember that for a voltage divider later.',
        },
      },
      {
        solve: {
          title: 'Two resistors in parallel',
          prompt: 'A 6.0 Ω resistor and a 3.0 Ω resistor are connected in parallel across a 12 V battery. What total current does the battery supply, in amperes?',
          answer: 6,
          tolerance: 0.05,
          unit: 'A',
          hints: [
            'Each resistor sees all 12 V. Find the current in each branch with I = V ÷ R.',
            '12 ÷ 6.0 = 2.0 A and 12 ÷ 3.0 = 4.0 A. In parallel the currents add.',
          ],
          solution: 'Branch currents: 12 ÷ 6.0 = 2.0 A and 12 ÷ 3.0 = 4.0 A. They add: 6.0 A. Or find R_total: 1/R = 1/6 + 1/3 = 1/2, so R = 2.0 Ω, and I = 12 ÷ 2.0 = 6.0 A.',
          after: 'The total resistance, 2.0 Ω, is less than either branch alone. Parallel paths always lower it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is adding a resistor in parallel different from adding one in series? Say what happens to the total resistance.',
          look: ['series', 'parallel', 'resistance', 'current'],
          model: 'In series the current must pass through every resistor in turn, so the resistances add and the total rises. In parallel, each resistor gives the current an extra path, so the total resistance falls and more current flows in total.',
        },
      },
      { pause: PAUSE },
      { say: 'A safety note: it is current through the body that hurts, and wall power can kill. Never open a plugged-in device or probe an outlet.' },
      { say: 'Next, the other half of the story: how electricity and magnetism turn out to be the same thing.' },
    ],
    recap: [
      'Voltage is energy per charge (volts), current is charge per second (amperes), resistance is opposition (ohms).',
      "Ohm's law: V = IR. Power: P = IV, so a 1200 W dryer on 120 V draws 10 A.",
      'In series the current is the same and resistances add. In parallel the voltage is the same and the currents add.',
      'Parallel paths lower the total resistance. That is why homes are wired in parallel.',
    ],
    words: [
      { term: 'voltage', means: 'energy per unit charge, or electric potential difference, in volts' },
      { term: 'current', means: 'the rate of flow of charge, in amperes (coulombs per second)' },
      { term: 'resistance', means: 'how much a part opposes current, in ohms' },
      { term: "Ohm's law", means: 'V = IR for a resistor' },
      { term: 'series', means: 'connected in one chain, so the same current passes through each' },
      { term: 'parallel', means: 'connected on separate branches, each with the full voltage' },
    ],
    homework: {
      deed: 'Read three appliance labels and find the current each draws',
      how: 'Find three plug-in appliances (a kettle, a hair dryer, a lamp, a phone charger). Read the wattage or the amps on each label. If the label lists watts, divide by 120 V (U.S. outlets) to get amperes. Add up what two of them would draw together on one 15 A circuit, and say whether it is close to the limit. Do not open or take apart anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phys102-3',
    title: 'Magnetic fields and forces on moving charge',
    minutes: 13,
    goals: [
      'Describe a magnetic field, its direction and its unit, the tesla',
      'Use F = qvB sin θ for a moving charge and F = ILB sin θ for a wire',
      'Explain why a charge in a magnetic field moves on a circle',
    ],
    steps: [
      {
        say: "Up to now, nothing here moved. Today charges move, and a new force appears. You have known it since you were small: the magnets on a refrigerator.",
        board: {
          title: 'PHYS 102 · Lesson 3: Magnetism',
          lines: [
            'Magnets, poles and the magnetic field B',
            'Currents make magnetic fields',
            'Force on a moving charge and on a wire',
            'Why charges move on circles',
          ],
        },
      },
      {
        say: 'Every magnet has two poles, north and south. Like poles repel, unlike attract. Cut a magnet in half and you get two magnets, never a lone pole.',
        board: {
          title: 'The magnetic field',
          lines: [
            'Field B in teslas (T); field lines leave N and enter S',
            'A compass needle lines up along the field',
            'Earth’s field is about 5 × 10⁻⁵ T (50 microtesla)',
            'A small fridge magnet: about 0.005 T at its face',
          ],
        },
      },
      { say: 'The Earth is a giant magnet. A compass needle\'s north end points to geographic north, where the field lines dive in. There sits a magnetic south pole.' },
      { say: 'Why does a magnet pick up a nail but not a copper coin? Iron, nickel and cobalt atoms act as tiny magnets and line up in a field. Copper\'s do not.' },
      {
        say: 'In 1820 Hans Christian Oersted found a compass needle twitch when a battery was connected to a wire nearby. A current makes a magnetic field.',
        board: {
          title: 'A current makes a field',
          lines: [
            'Straight wire: field circles around the wire',
            'Right-hand rule: thumb along current, fingers curl with B',
            'A coil (solenoid): field like a bar magnet',
            'An electromagnet is a coil, often around an iron core',
          ],
        },
      },
      {
        lab: {
          title: 'Fields you can see',
          at: 0,
          intro: 'Come over to the demonstration table, next to the horseshoe magnets. Ingrid has iron filings, a compass, a bar magnet, a battery and a loose wire.',
          steps: [
            {
              do: 'Sprinkle iron filings on glass over the bar magnet and tap',
              see: 'The filings form curving lines from one pole to the other, thickest at the poles. Each speck becomes a tiny compass needle.',
            },
            {
              do: 'Move the compass around the magnet',
              see: 'The needle always lines up with the filing pattern, turning as you go from one side to the other. The field has direction at every point.',
            },
            {
              do: 'Lay a wire along the needle; touch the battery briefly',
              see: 'The needle swings sideways, away from north, across the wire. This is Oersted’s discovery: a current makes a field of its own.',
            },
            {
              do: 'Reverse the battery connections',
              ask: 'The current now flows the other way in the wire. What does the needle do?',
              replies: ['Swings the same way', 'Swings the opposite way', 'No change at all'],
              right: 1,
              why: 'Reversing the current reverses the magnetic field it makes, so the needle is deflected the opposite way.',
            },
            {
              do: 'Hang the wire between the horseshoe magnet\'s poles',
              see: 'The wire jumps out of the magnet. The force is sideways, at a right angle to both the field and the current.',
            },
            {
              do: 'Double the current',
              ask: 'The force on the wire from the same magnet, with twice the current, is...',
              replies: ['Half as big', 'The same', 'Twice as big'],
              right: 2,
              why: 'F = ILB sin θ, so the force is proportional to the current. Double I and F doubles.',
            },
          ],
          record: 'In your own words: how did the wire and the compass show that a current makes a magnetic field?',
          after: 'That jumping wire is the heart of every electric motor, from a toothbrush to a train.',
        },
      },
      { say: 'Fields come in very different sizes. An MRI scanner in a hospital uses 1.5 to 3 T, tens of thousands of times Earth\'s field.' },
      {
        say: 'Now the rule for a single moving charge. The force depends on its charge, its speed, the field and the angle between velocity and field.',
        board: {
          title: 'Force on a moving charge',
          lines: [
            'F = q v B sin θ',
            'Force is perpendicular to both v and B',
            'Zero if the charge is still, or moves along B',
            'Wire: F = I L B sin θ (L = length in the field)',
          ],
        },
      },
      { say: 'For direction, use the right hand: fingers along the velocity, curl them toward B, and your thumb points along the force on a positive charge.' },
      {
        check: {
          ask: 'A proton moves at 1.0 × 10⁶ m/s exactly parallel to a magnetic field. What force does the field put on it?',
          replies: ['The largest force possible', 'A force along its path, speeding it up', 'Zero'],
          right: 2,
          why: 'F = qvB sin θ, and θ is 0°, so sin θ is 0. A charge moving along a field line feels no magnetic force at all.',
        },
      },
      { say: 'Here is the strange part. The force is always at a right angle to the velocity, so it never speeds the charge up or slows it down. It only turns it.' },
      { say: 'This bends the sun\'s charged particles around Earth. They spiral along our field toward the poles, and glow as the aurora.' },
      {
        say: 'A force that always pushes sideways bends the path into a circle, as a string does to a swung stone. The magnetic force is the center-seeking force.',
        board: {
          title: 'A charge on a circle',
          lines: [
            'q v B = m v² ÷ r  →  r = m v ÷ (q B)',
            'Faster or heavier: a wider circle',
            'Stronger field or bigger charge: a tighter circle',
            'Used in mass spectrometers and particle accelerators',
          ],
        },
      },
      {
        check: {
          ask: 'An electron enters a magnetic field and moves on a circle. If its speed doubles, with everything else the same, what happens to the radius?',
          replies: ['It doubles', 'It halves', 'It stays the same'],
          right: 0,
          why: 'r = mv ÷ (qB), so the radius is proportional to the speed. A faster particle makes a wider circle but takes the same time per lap.',
        },
      },
      {
        solve: {
          title: 'Force on a wire',
          prompt: 'A 0.40 m length of wire carries 5.0 A at a right angle to a 0.20 T magnetic field. What is the force on the wire, in newtons?',
          answer: 0.4,
          tolerance: 0.01,
          unit: 'N',
          hints: [
            'F = I L B sin θ, and sin 90° = 1.',
            'F = 5.0 × 0.40 × 0.20.',
          ],
          solution: 'F = I L B sin θ = 5.0 A × 0.40 m × 0.20 T × sin 90° = 5.0 × 0.40 × 0.20 × 1 = 0.40 N, at a right angle to both the wire and the field.',
          after: 'That is a bit less than the weight of an egg, from a wire, a battery and a magnet. A motor stacks up many turns of such wire.',
        },
      },
      {
        solve: {
          title: 'A wire at an angle',
          prompt: 'A 0.50 m wire carrying 10 A sits in a 0.40 T field, with the wire at 30° to the field. What is the force on it, in newtons? (sin 30° = 0.50)',
          answer: 1,
          tolerance: 0.02,
          unit: 'N',
          hints: [
            'Only the part of the field at a right angle to the wire counts: use sin θ with θ = 30°.',
            'F = 10 × 0.50 × 0.40 × 0.50.',
          ],
          solution: 'F = I L B sin θ = 10 × 0.50 × 0.40 × sin 30° = 2.0 × 0.50 = 1.0 N. At 90° it would be 2.0 N, and parallel to the field it would be 0.',
          after: 'The angle is the whole story: parallel gives zero and a right angle gives the most.',
        },
      },
      {
        note: {
          prompt: 'Write down how an electric motor could use the force on a wire in a magnetic field to turn a shaft.',
          example: 'A loop of wire carries current in a field. The two sides feel opposite forces, which twist the loop around its axis.',
        },
      },
      { pause: PAUSE },
      { say: 'A current makes a field, and a field pushes a current. Next lesson we find out what happens when the field changes.' },
    ],
    recap: [
      'Magnetic fields are measured in teslas. Field lines leave a north pole and enter a south pole, and poles never come alone.',
      'Moving charge, a current, makes a magnetic field. A reversed current makes a reversed field.',
      'F = qvB sin θ on a moving charge and F = ILB sin θ on a wire. The force is perpendicular to both, and zero along the field.',
      'A magnetic force never changes the speed, only the direction, so a charge moves on a circle of radius mv ÷ qB.',
    ],
    words: [
      { term: 'magnetic field', means: 'the region around a magnet or current where it exerts magnetic force; B, in teslas' },
      { term: 'tesla', means: 'the unit of magnetic field; 1 T = 1 N per ampere-meter' },
      { term: 'pole', means: 'one of the two ends of a magnet, north or south; they never come apart' },
      { term: 'electromagnet', means: 'a coil of wire that makes a magnetic field when current flows' },
      { term: 'right-hand rule', means: 'a way to find a field or force direction by curling the fingers of the right hand' },
    ],
    homework: {
      deed: 'Make a floating-needle compass and check it against a phone compass',
      how: 'Take a steel sewing needle and stroke it 30 times in one direction only along one end of a magnet. Push it through a small piece of cork or tape it to a leaf, and float it in a bowl of water, away from metal. It turns to point north and south. Check it against a phone compass and write down which end of your needle points north, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phys102-4',
    title: 'Induction and the idea of electromagnetic waves',
    minutes: 14,
    goals: [
      "Use Faraday's law to find the voltage a changing flux induces",
      'Explain how generators and transformers work, and why the grid uses high voltage',
      'Use c = fλ for a wave in the electromagnetic spectrum',
    ],
    steps: [
      {
        say: "A current makes a magnetic field. In 1831 Michael Faraday asked the opposite: can a magnet make a current? The answer runs the whole electric grid.",
        board: {
          title: 'PHYS 102 · Lesson 4: Induction and waves',
          lines: [
            "Faraday's law: a changing field makes a voltage",
            "Lenz's law: it opposes the change",
            'Generators and transformers',
            'Light is an electromagnetic wave',
          ],
        },
      },
      {
        say: 'Faraday wound a coil, connected a meter and moved a magnet. The needle moved only while the magnet moved. Held still, nothing flowed.',
        board: {
          title: "Faraday's law",
          lines: [
            'Magnetic flux Φ = B A cos θ  (weber, Wb = T·m²)',
            'emf = −N ΔΦ ÷ Δt   (N = turns of the coil)',
            'It takes a CHANGE in flux to make a voltage',
            'Faster change, more turns, more voltage',
          ],
        },
      },
      { say: 'Flux counts how much field passes through a loop: strength times area times cos θ. Change any of the three and you induce a voltage.' },
      {
        lab: {
          title: 'A magnet through a coil',
          at: 0,
          intro: 'Come over to the demonstration table. Ingrid has a coil of wire joined to a sensitive meter with a zero in the middle, and a bar magnet.',
          steps: [
            {
              do: 'Hold the magnet still inside the coil',
              see: 'The needle sits at zero. The flux through the coil is large, but it is not changing, and so there is no voltage.',
            },
            {
              do: 'Push the magnet into the coil',
              see: 'The needle kicks to one side, then drops back to zero when the magnet stops moving. Current flowed only while the flux was changing.',
            },
            {
              do: 'Pull the magnet back out',
              ask: 'What does the needle do as the magnet is pulled out of the coil?',
              replies: ['Kicks the same way as before', 'Kicks the opposite way', 'Stays at zero'],
              right: 1,
              why: 'Flux is now decreasing, not increasing, so the induced current reverses. Lenz\'s law: the coil always opposes the change.',
            },
            {
              do: 'Push the magnet in twice as fast',
              ask: 'The same magnet goes in twice as fast. How does the kick compare?',
              replies: ['Half as big', 'The same size', 'Twice as big'],
              right: 2,
              why: 'The flux changes twice as fast, so ΔΦ ÷ Δt doubles, and so does the voltage. Faster motion means a bigger induced voltage.',
            },
            {
              do: 'Hold the magnet still and move the coil over it',
              see: 'The needle kicks just the same. Only the motion of one relative to the other matters, not which one you move.',
            },
          ],
          record: 'In your own words: why did the needle kick only while the magnet was moving?',
          after: 'Nearly every plant that spins a turbine does this: something turns a coil in a field. Only the thing that turns it differs: steam, water or wind.',
        },
      },
      {
        say: "Lenz's law gives the sign: the induced current's field fights the change. Push a north pole at a coil and it makes a north face to push back.",
      },
      {
        check: {
          ask: 'A bar magnet\'s north pole is pushed toward a coil. Which is true of the coil\'s induced current?',
          replies: [
            'It makes the near face a north pole, repelling the magnet',
            'It makes the near face a south pole, pulling the magnet in',
            'There is no induced current while the magnet moves',
          ],
          right: 0,
          why: 'The coil opposes the growing flux, so it pushes back on the incoming pole. If it pulled the magnet in, energy would appear from nothing.',
        },
      },
      { say: 'You use induction daily: an induction cooktop heats a pan with a changing field, and a wireless phone charger passes power between two coils.' },
      {
        say: 'A generator turns a coil in a field. Its flux rises and falls, so the output alternates: AC. In the U.S. the grid alternates 60 times a second.',
        board: {
          title: 'Transformers and the grid',
          lines: [
            'Two coils on one iron core: V_s ÷ V_p = N_s ÷ N_p',
            '120 V with 500 turns → 50 turns gives 12 V',
            'Works only with changing current (AC)',
            'Loss in a line: P = I² R, so lower I is better',
          ],
        },
      },
      { say: 'The same power is P = I V. Send it at 10 times the voltage and the current is a tenth, so the heat in the line is a hundred times smaller.' },
      { say: 'A power line sends 100 kW. At 1,000 V that is 100 A, and a 1 Ω line wastes 10,000 W. At 10,000 V it is 10 A, and the loss is only 100 W.' },
      {
        check: {
          ask: 'A phone charger has a transformer with 1,000 turns on the plug side. To turn 120 V into 6.0 V, how many turns should the other coil have?',
          replies: ['20', '50', '2,000', '500'],
          right: 1,
          why: 'N_s ÷ N_p = V_s ÷ V_p = 6 ÷ 120 = 1/20, so N_s = 1,000 ÷ 20 = 50 turns. The fewer turns, the lower the voltage.',
        },
      },
      {
        say: 'Around 1865 James Clerk Maxwell took the next step. A changing B makes an E, that was Faraday. He added the reverse: a changing E makes a B.',
        board: {
          title: 'Electromagnetic waves',
          lines: [
            'Changing E makes B; changing B makes E',
            'Together they travel by themselves as a wave',
            'Speed c = 3.00 × 10⁸ m/s, same as light',
            'c = f λ  (frequency times wavelength)',
          ],
        },
      },
      { say: 'Maxwell worked out the wave\'s speed. It matched the measured speed of light. Light is an electromagnetic wave, and so are radio and X-rays.' },
      {
        say: 'They differ only in wavelength. The same relation holds as for the ripples Dev counts in the tank: speed equals frequency times wavelength.',
        board: {
          title: 'The spectrum, long wave to short',
          lines: [
            'radio · microwave · infrared · visible · ultraviolet',
            'X-rays · gamma rays',
            'Visible light: about 400 to 700 nm',
            'FM radio at 100 MHz: λ = 3.0 × 10⁸ ÷ 10⁸ = 3.0 m',
          ],
        },
      },
      {
        solve: {
          title: 'A voltage from a changing field',
          prompt: 'A coil of 100 turns has the magnetic flux through it change by 0.0020 Wb in 0.050 s. What is the size of the induced voltage, in volts?',
          answer: 4,
          tolerance: 0.05,
          unit: 'V',
          hints: [
            'emf = N × ΔΦ ÷ Δt. Find ΔΦ ÷ Δt first.',
            '0.0020 ÷ 0.050 = 0.040 V per turn. Now multiply by the number of turns.',
          ],
          solution: 'emf = N ΔΦ ÷ Δt = 100 × 0.0020 ÷ 0.050 = 100 × 0.040 = 4.0 V. Double the turns and you double the voltage.',
          after: 'The minus sign in Faraday\'s law says the voltage opposes the change. Its size is what you just found.',
        },
      },
      {
        solve: {
          title: 'The wavelength of a radio station',
          prompt: 'An AM station broadcasts at 600 kHz (6.00 × 10⁵ Hz). Radio waves travel at 3.00 × 10⁸ m/s. What is the wavelength, in meters?',
          answer: 500,
          tolerance: 5,
          unit: 'm',
          hints: [
            'Use c = f λ, so λ = c ÷ f. Convert first: 600 kHz = 600,000 Hz.',
            'λ = 3.00 × 10⁸ ÷ 6.00 × 10⁵.',
          ],
          solution: 'λ = c ÷ f = 3.00 × 10⁸ m/s ÷ 6.00 × 10⁵ Hz = 500 m. Compare the 3 m of an FM station: a lower frequency means a longer wave.',
          after: 'A Wi-Fi signal at 2.4 GHz is much shorter: about 12 cm. Higher frequency means shorter wavelength.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a power plant use the idea of induction to make electricity?',
          look: ['coil', 'magnet', 'change', 'flux'],
          model: 'Something such as steam, water or wind turns a coil in a magnetic field, or a magnet inside a coil. The flux through the coil keeps changing, and Faraday’s law says a changing flux makes a voltage and so drives a current.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the term: charge, circuits, magnets, induction and light. Maxwell\'s equations tie them together. You will meet them in later classes.' },
    ],
    recap: [
      "Faraday's law: emf = −NΔΦ ÷ Δt. A voltage appears only while the flux changes, and Lenz's law says it opposes the change.",
      'A generator turns a coil in a field. A transformer changes AC voltage in the ratio of its turns: V_s ÷ V_p = N_s ÷ N_p.',
      'The grid uses high voltage so the current, and so the loss I²R in the lines, is small.',
      'Changing fields make each other, so waves travel at c = 3.00 × 10⁸ m/s. Light is one of them, and c = fλ holds for all.',
    ],
    words: [
      { term: 'magnetic flux', means: 'field times area times cos θ, Φ = BA cos θ, in webers' },
      { term: 'induction', means: 'making a voltage in a circuit by changing the magnetic flux through it' },
      { term: "Lenz's law", means: 'the induced current opposes the change that makes it' },
      { term: 'transformer', means: 'two coils on one core that raise or lower an AC voltage' },
      { term: 'electromagnetic wave', means: 'a wave of changing electric and magnetic fields; light is one' },
      { term: 'wavelength', means: 'the distance between one crest of a wave and the next, in meters' },
    ],
    homework: {
      deed: 'Read a charger label and write the spectrum with one use each',
      how: 'Find a phone charger and read the tiny print: INPUT is something like 100–240 V ~ 50/60 Hz, OUTPUT is something like 5 V. Work out the turns ratio the transformer must have, from 120 V down to its output voltage. Then write the electromagnetic spectrum, from radio to gamma rays, with one real use for each band.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phys102-5',
    title: 'Several charges at once: adding forces and fields',
    minutes: 13,
    goals: [
      'Add the forces from two or more charges by giving each a sign for direction',
      'Find the net electric field at a point from two source charges',
      'Catch the usual slips: dropped direction, the wrong distance, a lost power of ten',
    ],
    steps: [
      {
        say: 'Last unit you handled one pair of charges. Real problems have three or four, so today you practice adding them up without losing a sign.',
        board: {
          title: 'PHYS 102 · Lesson 5: Many charges',
          lines: [
            'Forces and fields are vectors: direction matters',
            'Find each push or pull alone, then add',
            'On a line: pick a direction as positive',
            'Then check the answer three ways',
          ],
        },
      },
      { say: 'The key idea is superposition. Each charge pushes as if the others were not there. The total is just the sum of the separate pushes.' },
      {
        say: 'On a straight line it is easy. Call right positive. A push to the right is a plus number, a push to the left is a minus number.',
        board: {
          title: 'The method, in four steps',
          lines: [
            '1. Draw the charges on a line with distances',
            '2. Pick a positive direction (say, right)',
            '3. For each charge: size from kqq/r², sign from push or pull',
            '4. Add the signed numbers; the sign is the answer’s direction',
          ],
        },
      },
      { say: 'Here is a worked case. A +1.0 μC charge sits at 0.10 m, between a +2.0 μC charge at 0 and a +3.0 μC charge at 0.20 m. Which way does it go?' },
      { say: 'From the +2.0 μC charge, 0.10 m away: F = 8.99 × 10⁹ × 2.0 × 10⁻⁶ × 1.0 × 10⁻⁶ ÷ 0.010 = 1.8 N. Like charges repel, so it pushes right: +1.8 N.' },
      { say: 'From the +3.0 μC charge, also 0.10 m away: 2.7 N. It pushes the middle charge left, so that is −2.7 N. The sum is −0.90 N: 0.90 N to the left.' },
      { say: 'Each push is big, yet they nearly cancel. Two big forces giving a small net force is common when charges sit on opposite sides.' },
      {
        check: {
          ask: 'A −1.0 μC charge sits where the +1.0 μC charge was, between the same two positive charges. Which way does the net force point now?',
          replies: [
            'To the right, toward the +3.0 μC charge, because the pull is stronger there',
            'To the left, toward the +2.0 μC charge',
            'There is no net force',
          ],
          right: 0,
          why: 'Now both forces are pulls. The +3.0 μC charge pulls harder, 2.7 N against 1.8 N, so the net is 0.90 N toward it, to the right. Flipping one sign flips that force.',
        },
      },
      {
        lab: {
          title: 'Two pushes on one ball',
          at: 0,
          intro: 'Come to the demonstration table. A light, charged ball hangs on a thread between two stands, and Ingrid will charge a rod on each one.',
          steps: [
            {
              do: 'Charge the left rod positive; the ball is positive too',
              see: 'The ball swings to the right, away from the left rod. A single push gives a single direction.',
            },
            {
              do: 'Remove the left rod; charge the right rod the same way',
              see: 'Now the ball swings left, away from the right rod. Same size of charge, opposite side, opposite push.',
            },
            {
              do: 'Put both rods in place, equally far from the ball',
              ask: 'Both rods push equally hard from opposite sides. Where does the ball hang?',
              replies: ['Swung to the left', 'Swung to the right', 'Straight down, in the middle'],
              right: 2,
              why: 'The two pushes are equal and opposite, so they add to zero. The ball hangs where gravity alone puts it.',
            },
            {
              do: 'Slide the right rod twice as close to the ball',
              ask: 'The right push is now much stronger than the left. Which way does the ball swing?',
              replies: ['To the right', 'To the left'],
              right: 1,
              why: 'Half the distance means four times the force. The right rod’s push, which points left, is now the stronger one, so the ball swings left, away from the closer rod.',
            },
          ],
          record: 'In your own words: what happened to the ball when the two pushes were equal?',
          after: 'That is superposition on a thread. Add the pushes, with their directions, and the sum tells you what happens.',
        },
      },
      {
        say: 'Now fields. The field of several charges is the sum of their separate fields, point by point. The same signed-number trick works.',
        board: {
          title: 'Field of two charges at a point',
          lines: [
            'E = kQ ÷ r² for each source, on its own',
            'Away from a + source, toward a − source',
            'Same direction: the sizes add',
            'Opposite directions: subtract the smaller',
          ],
        },
      },
      {
        solve: {
          title: 'Field between + and −',
          prompt: 'A +5.0 μC charge sits at x = 0 and a −5.0 μC charge at x = 0.20 m. Find the size of the net electric field at the midpoint, x = 0.10 m, in N/C. Use k = 8.99 × 10⁹. Type it in full, as 8990000.',
          answer: 8990000,
          tolerance: 90000,
          unit: 'N/C',
          hints: [
            'Each charge is 0.10 m from the midpoint, and each makes a field of kQ ÷ r² = 8.99 × 10⁹ × 5.0 × 10⁻⁶ ÷ 0.010.',
            'Each field is 4.5 × 10⁶ N/C. The + charge pushes a test charge away, to the right. The − charge pulls it toward itself, also to the right. They add.',
          ],
          solution: 'Each field: kQ ÷ r² = 8.99 × 10⁹ × 5.0 × 10⁻⁶ ÷ (0.10)² = 4.5 × 10⁶ N/C. At the midpoint both point right: away from the + charge, toward the − charge. Total ≈ 9.0 × 10⁶ N/C.',
          after: 'Between opposite charges the fields help each other. Between like charges they would cancel, and the midpoint would be zero.',
        },
      },
      { say: 'Fields work the same way in a plane, but then you add arrows, not just signs. Stay on a line until the habit is solid.' },
      {
        say: 'Here are the slips I see most. One: adding sizes without direction. Two: using the distance between the two sources, not to the charge you care about.',
      },
      {
        say: 'Three: a power of ten. A micro is 10⁻⁶, so a μC squared in your head is easy to lose. Write the charges in coulombs before you multiply.',
        board: {
          title: 'Check your answer three ways',
          lines: [
            'Direction: does it match the push or pull you drew?',
            'Size: is it near the bigger single force?',
            'Symmetry: equal and opposite should give zero',
            'Units: newtons for force, N/C for field',
          ],
        },
      },
      {
        solve: {
          title: 'Net force with a pull and a push',
          prompt: 'On a line, a −2.0 μC charge sits at x = 0 and a +3.0 μC charge at x = 0.20 m. A +1.0 μC charge sits between them at x = 0.10 m. What is the size of the net force on it, in newtons? Use k = 8.99 × 10⁹.',
          answer: 4.5,
          tolerance: 0.05,
          unit: 'N',
          hints: [
            'The distance from each charge to the middle one is 0.10 m. Find each force with kqq ÷ r², then think about direction.',
            'The −2.0 μC charge pulls left: 1.8 N. The +3.0 μC charge pushes left: 2.7 N. Both point left, so the sizes add.',
          ],
          solution: 'From −2.0 μC: 8.99 × 10⁹ × 2.0 × 10⁻⁶ × 1.0 × 10⁻⁶ ÷ 0.010 = 1.8 N, a pull toward it, to the left. From +3.0 μC: 2.7 N, a push away from it, also to the left. Net = 1.8 + 2.7 = 4.5 N to the left.',
          after: 'Compare it with the +1.0 μC case from earlier: 0.90 N. One flipped sign turned a near-cancel into a big sum.',
        },
      },
      {
        check: {
          ask: 'Your answer for a net force on a charge sitting between two positive charges came out larger than either single force. What should you do?',
          replies: [
            'Accept it, since more charges means more force',
            'Recheck the directions: from both sides, the pushes should oppose each other',
            'Round it down until it fits',
          ],
          right: 1,
          why: 'Between two like charges the pushes point opposite ways, so the net is a difference and cannot be larger than the bigger force. A bigger result means a sign was dropped.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you find the net force on one charge from two others, and how do you tell if your answer is wrong?',
          look: ['direction', 'sign', 'add', 'check'],
          model: 'Find each force alone with kqq ÷ r², give it a sign for its direction, and add the signed numbers. I check that the direction matches the pushes and pulls I drew, that the size is reasonable, and that the units are newtons.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Practice makes the signs automatic. Next lesson, the same habit on circuits that mix series and parallel.' },
    ],
    recap: [
      'Superposition: find each force or field alone, then add them as signed numbers, with a direction for each.',
      'Like charges push apart and unlike pull together, so one flipped sign can turn a small net force into a large one.',
      'The usual slips are dropped direction, the wrong distance and a lost power of ten. Write charges in coulombs first.',
      'Check every answer for direction, size, symmetry and units before you trust it.',
    ],
    words: [
      { term: 'superposition', means: 'the total force or field is the sum of the separate ones from each source' },
      { term: 'net force', means: 'the sum of all the forces on an object, with direction' },
      { term: 'vector', means: 'a quantity with both a size and a direction' },
      { term: 'test charge', means: 'a small charge used to probe the field at a point' },
    ],
    homework: {
      deed: 'Check a two-charge hand calculation against a free field simulator',
      how: '1. Open the free PhET "Charges and Fields" simulation in a browser. 2. Place a +1 nC charge and a −1 nC charge about 1 meter apart, and drag a field meter to the midpoint. 3. Before you read it, compute the field there by hand with E = kQ ÷ r² for each charge, adding the two. 4. Compare your number with the meter. 5. Write down both numbers and one sentence on why they match, or where your slip was.',
      link: 'https://phet.colorado.edu/en/simulations/charges-and-fields',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phys102-6',
    title: 'Combination circuits: reduce, solve, then check',
    minutes: 14,
    goals: [
      'Reduce a circuit that mixes series and parallel to one equivalent resistance',
      'Work back out to the current and voltage in each part',
      'Check an answer with the energy rule: power in equals power out',
    ],
    steps: [
      {
        say: 'You know series and you know parallel. Real circuits use both at once, so today you learn to shrink them one piece at a time.',
        board: {
          title: 'PHYS 102 · Lesson 6: Combination circuits',
          lines: [
            'Reduce: replace a parallel group with one resistor',
            'Solve: find the total current from V = I R',
            'Expand: work back to each part',
            'Check: power in = power out',
          ],
        },
      },
      { say: 'The method is a squeeze and then an expansion. First squeeze the parallel groups, then add the series pieces. Then work back out to see each part.' },
      {
        say: 'Our worked case: a 12 V battery, then a 4 Ω resistor in series, then a 6 Ω and a 12 Ω in parallel. First squeeze the parallel pair.',
        board: {
          title: 'Worked case: 12 V, 4 Ω, then 6 Ω ∥ 12 Ω',
          lines: [
            '6 Ω ∥ 12 Ω: 1/R = 1/6 + 1/12 = 3/12, so R = 4 Ω',
            'Total: 4 Ω + 4 Ω = 8 Ω',
            'Current from the battery: 12 V ÷ 8 Ω = 1.5 A',
            'Across the pair: 1.5 A × 4 Ω = 6 V',
          ],
        },
      },
      { say: 'Now expand. The same 6 V sits across both branches. The 6 Ω branch carries 1.0 A and the 12 Ω branch carries 0.50 A. They add to the 1.5 A.' },
      {
        say: 'Then check with energy. The battery delivers 12 V × 1.5 A = 18 W. The resistors use I²R: 9 W, 6 W and 3 W. That adds to 18 W, so the books balance.',
      },
      {
        check: {
          ask: 'In the worked circuit, a student says the 4 Ω resistor carries 1.0 A, because "the current splits". What is wrong?',
          replies: [
            'Nothing. The 4 Ω resistor gets a share of the current',
            'The 4 Ω resistor is in series with the battery, so it carries all 1.5 A',
            'The 4 Ω resistor carries 0.50 A',
          ],
          right: 1,
          why: 'Current splits only at the parallel junction. The 4 Ω resistor sits before the split, in the main line, so all 1.5 A flows through it.',
        },
      },
      { say: 'Keep that picture as you watch the meter: the main line carries everything, and the branches share it between them.' },
      {
        lab: {
          title: 'Predict, then measure',
          at: 0,
          intro: 'Come to the circuit board. The worked circuit is built: 12 V, a 4 Ω resistor, then a 6 Ω and a 12 Ω side by side. Predict, then read.',
          steps: [
            {
              do: 'Read the ammeter at the supply',
              ask: 'The meter is in the main line. What do you expect it to read?',
              replies: ['1.0 A', '1.5 A', '3.0 A'],
              right: 1,
              why: 'The total resistance is 8 Ω, so the current is 12 ÷ 8 = 1.5 A. The meter in the main line reads that.',
            },
            {
              do: 'Put the voltmeter across the 6 Ω resistor',
              see: 'It reads 6.0 V, exactly as predicted. The 12 Ω resistor next to it has the same 6.0 V across it.',
            },
            {
              do: 'Unscrew the 12 Ω resistor, so that branch is open',
              ask: 'Only the 6 Ω branch is left in parallel. What happens to the supply current?',
              replies: ['It rises above 1.5 A', 'It stays at 1.5 A', 'It falls to 1.2 A'],
              right: 2,
              why: 'The total is now 4 + 6 = 10 Ω, so the current is 12 ÷ 10 = 1.2 A. Taking away a parallel path raises the resistance, so the current falls.',
            },
            {
              do: 'Read the voltmeter across the 6 Ω resistor again',
              see: 'It now reads 7.2 V: 1.2 A × 6 Ω. The remaining branch gets more voltage, because the 4 Ω resistor drops less of the 12 V.',
            },
          ],
          record: 'In your own words: why did the current fall when you removed the 12 Ω resistor?',
          after: 'Each branch you add gives the current another path, and each one you take away leaves less. That is the rule behind a string of lights.',
        },
      },
      { say: 'Everything the meter showed came from three facts: resistance adds in series, shrinks in parallel, and the current follows V = I R.' },
      {
        say: 'Now you try. These problems always look hard until you draw them. Redraw the circuit, mark the two resistors that share a pair of nodes, and squeeze.',
      },
      {
        solve: {
          title: 'Current in one branch',
          prompt: 'A 9.0 V battery drives a 2.0 Ω resistor in series with a 3.0 Ω and a 6.0 Ω resistor in parallel. What current flows through the 3.0 Ω resistor, in amperes?',
          answer: 1.5,
          tolerance: 0.02,
          unit: 'A',
          hints: [
            'First squeeze the parallel pair: 1/R = 1/3 + 1/6 = 1/2, so it acts like 2.0 Ω. The total is 2.0 + 2.0 = 4.0 Ω.',
            'Main current: 9.0 ÷ 4.0 = 2.25 A. The pair then has 2.25 × 2.0 = 4.5 V across it. Divide by 3.0 Ω.',
          ],
          solution: 'Parallel pair: 2.0 Ω. Total: 4.0 Ω. Main current: 9.0 ÷ 4.0 = 2.25 A. Voltage across the pair: 2.25 × 2.0 = 4.5 V. Through the 3.0 Ω resistor: 4.5 ÷ 3.0 = 1.5 A. The 6.0 Ω branch carries 0.75 A, and 1.5 + 0.75 = 2.25 A.',
          after: 'Notice the check at the end: the branch currents add to the main current. Always do that last step.',
        },
      },
      { say: 'Keep one thing in mind: a parallel group sits at one voltage, and the current from the battery divides among its branches by their resistance.' },
      {
        say: 'Two common slips. One: adding parallel resistors like series ones. Two: treating the voltage across a parallel branch as the full battery voltage.',
        board: {
          title: 'Quick sanity checks',
          lines: [
            'Parallel total is less than the smallest branch',
            'Series total is more than the biggest piece',
            'Branch currents add to the current before the split',
            'Voltages around a loop add to the battery voltage',
          ],
        },
      },
      {
        say: 'Notice the habit: squeeze, find the main current, find the voltage across the pair, then the branch. The order never changes.',
        board: {
          title: 'The order that never changes',
          lines: [
            'Squeeze each parallel group',
            'Add the series pieces; find the main current',
            'Voltage across a group = main current × its resistance',
            'Branch current = that voltage ÷ the branch resistance',
          ],
        },
      },
      {
        solve: {
          title: 'A voltmeter across a branch',
          prompt: 'A 12 V battery is connected to a 2.0 Ω resistor in series with two parallel branches. One branch is a single 6.0 Ω resistor. The other is a 4.0 Ω and a 2.0 Ω resistor in series. A voltmeter is placed across the 6.0 Ω resistor. What does it read, in volts?',
          answer: 7.2,
          tolerance: 0.1,
          unit: 'V',
          hints: [
            'The second branch is 4.0 + 2.0 = 6.0 Ω. Two 6.0 Ω branches in parallel act like 3.0 Ω. The total is 2.0 + 3.0 = 5.0 Ω.',
            'Main current: 12 ÷ 5.0 = 2.4 A. The parallel pair has 2.4 A × 3.0 Ω across it. A voltmeter across one branch reads that voltage.',
          ],
          solution: 'Second branch: 4.0 + 2.0 = 6.0 Ω. Two 6.0 Ω in parallel: 3.0 Ω. Total: 5.0 Ω. Main current: 12 ÷ 5.0 = 2.4 A. Voltage across the pair: 2.4 × 3.0 = 7.2 V, which is what the voltmeter reads. Check: the 2.0 Ω resistor drops 4.8 V, and 4.8 + 7.2 = 12 V.',
          after: 'The loop check, 4.8 + 7.2 = 12, is your proof. If the drops do not add to the battery, something is off.',
        },
      },
      {
        check: {
          ask: 'A combination circuit has 24 W of power out of the battery. The resistors, added up with I²R, give 27 W. What does that tell you?',
          replies: [
            'The battery is weak, so it is normal',
            'A mistake somewhere: power in must equal power used',
            'The resistors made up the extra power from heat',
          ],
          right: 1,
          why: 'Energy is conserved, so the battery’s power must equal the sum of the power in the resistors. A mismatch means a wrong current or resistance somewhere in the work.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps for any combination circuit, in your own words, and one check you will always run at the end.',
          example: 'Squeeze the parallel groups, find the total and the current, work back out. Then check that the powers add up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You can take a hard circuit apart and put it back together. Next: the voltage divider and Kirchhoff’s rules, tools engineers use daily.' },
    ],
    recap: [
      'To solve a combination circuit: squeeze each parallel group, add the series pieces, find the main current, then work back out.',
      'Current splits only at a parallel junction; the part of the circuit before the split carries the full current.',
      'The battery’s power must equal the sum of I²R in the resistors, and the voltage drops around a loop must add to the battery voltage.',
      'Parallel totals fall below the smallest branch; series totals rise above the biggest piece. Use that to catch slips.',
    ],
    words: [
      { term: 'equivalent resistance', means: 'the single resistor that would draw the same current as a group of them' },
      { term: 'node', means: 'a point where two or more wires meet' },
      { term: 'branch', means: 'one of the separate paths between two nodes' },
      { term: 'voltage drop', means: 'the voltage used up across one part of a circuit, I × R' },
    ],
    homework: {
      deed: 'Build a series-parallel circuit in a free simulator and check it by hand',
      how: '1. Open the free PhET "Circuit Construction Kit: DC" simulation. 2. Build the worked circuit from this lesson: a 12 V battery, a 4 Ω resistor in series with a 6 Ω and a 12 Ω in parallel. 3. Use its ammeter and voltmeter to read the main current and the voltage across the pair. 4. Compare with 1.5 A and 6 V. 5. Save a screenshot and write down the power in each resistor to show that the total matches the battery.',
      link: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phys102-7',
    title: 'Voltage dividers and Kirchhoff’s two rules',
    minutes: 13,
    goals: [
      'Use the voltage divider formula to find an output voltage',
      'See how a load changes a divider’s output',
      'State Kirchhoff’s junction and loop rules and use them on a one-loop circuit',
    ],
    steps: [
      {
        say: 'Two tools make circuits routine. The voltage divider shares a voltage between resistors; Kirchhoff’s rules track where charge and energy go.',
        board: {
          title: 'PHYS 102 · Lesson 7: Dividers and Kirchhoff',
          lines: [
            'Divider: pick off part of a voltage',
            'Loading: what a connected device does to it',
            'Junction rule: current in = current out',
            'Loop rule: the voltage rises and drops sum to zero',
          ],
        },
      },
      { say: 'A voltage divider is two resistors in series with a voltage across both. The current is the same in each, so each one takes a share of the voltage.' },
      {
        say: 'The voltage across R₂ is a fraction of the whole: the fraction R₂ ÷ (R₁ + R₂). Put 9 V across 10 kΩ and 5.0 kΩ, and the 5.0 kΩ takes 3.0 V.',
        board: {
          title: 'The voltage divider',
          lines: [
            'V_out = V_in × R₂ ÷ (R₁ + R₂)',
            'Same current through both, so bigger R, bigger share',
            '9 V, 10 kΩ and 5 kΩ: V_out = 9 × 5 ÷ 15 = 3.0 V',
            '1 kΩ = 1,000 Ω; ratios do not need conversion',
          ],
        },
      },
      { say: 'Dividers are everywhere. A phone measures its battery with one, since the chip can only read a small voltage. A volume knob is a variable divider.' },
      {
        solve: {
          title: 'An unloaded divider',
          prompt: 'A 12 V supply is across an 8.0 kΩ resistor (R₁) in series with a 4.0 kΩ resistor (R₂). What is the voltage across R₂, in volts?',
          answer: 4,
          unit: 'V',
          hints: [
            'V_out = V_in × R₂ ÷ (R₁ + R₂). The total resistance is 8.0 + 4.0 = 12 kΩ.',
            'The fraction is 4 ÷ 12 = 1/3 of 12 V.',
          ],
          solution: 'V_out = 12 × 4.0 ÷ (8.0 + 4.0) = 12 × 1/3 = 4.0 V. The current is 12 V ÷ 12,000 Ω = 1.0 mA, and 1.0 mA × 4,000 Ω = 4.0 V.',
          after: 'Check: the other resistor holds 8.0 V, and 8.0 + 4.0 is the 12 V supply.',
        },
      },
      {
        say: 'Now the catch. Connect something to the output, and it draws current. That load sits in parallel with R₂, so it changes the answer.',
      },
      { say: 'Battery gauges often use a divider of big resistors. They take almost no current, so the gauge itself does not drain the battery.' },
      {
        lab: {
          title: 'A divider under load',
          at: 0,
          intro: 'Come to the circuit board. A 9 V supply feeds a potentiometer, a dial-a-resistor wired as a divider. A voltmeter reads the output.',
          steps: [
            {
              do: 'Turn the dial to the middle and read the voltmeter',
              ask: 'With nothing connected, a middle-position dial splits 9 V in half. What does the meter read?',
              replies: ['4.5 V', '9 V', '3 V'],
              right: 0,
              why: 'In the middle the two parts are equal, so each takes half of 9 V: 4.5 V.',
            },
            {
              do: 'Turn the dial toward the bottom end',
              see: 'The reading falls toward zero. The output share depends on where the dial sits.',
            },
            {
              do: 'Return to the middle and connect the small bulb as a load',
              ask: 'The bulb is in parallel with the bottom half. What happens to the reading?',
              replies: ['It rises above 4.5 V', 'It stays at 4.5 V', 'It falls below 4.5 V'],
              right: 2,
              why: 'The bulb in parallel lowers the resistance of the bottom half, so that half takes a smaller share. The output sags.',
            },
            {
              do: 'Swap in a much larger load resistor',
              see: 'The reading is close to 4.5 V again. A load that draws very little current barely disturbs the divider.',
            },
          ],
          record: 'In your own words: why did the output drop when the bulb was connected?',
          after: 'A divider only works as designed if what it feeds takes little current. Engineers check this before they trust it.',
        },
      },
      { say: 'Write the fraction first. If R₂ is a quarter of the total resistance, an unloaded output is a quarter of the input.' },
      {
        solve: {
          title: 'The same divider, loaded',
          prompt: 'The 12 V divider from earlier has R₁ = 8.0 kΩ and R₂ = 4.0 kΩ. Now a 4.0 kΩ device is connected across R₂. What is the output voltage now, in volts?',
          answer: 2.4,
          tolerance: 0.05,
          unit: 'V',
          hints: [
            'The device is in parallel with R₂. 4.0 kΩ ∥ 4.0 kΩ is 2.0 kΩ.',
            'Use the divider again with R₂ replaced by 2.0 kΩ: V_out = 12 × 2.0 ÷ (8.0 + 2.0).',
          ],
          solution: 'The load and R₂ in parallel: 4.0 ∥ 4.0 = 2.0 kΩ. V_out = 12 × 2.0 ÷ (8.0 + 2.0) = 24 ÷ 10 = 2.4 V. The unloaded value was 4.0 V, so the load pulled the output down by 40%.',
          after: 'The fix is a load much bigger than R₂, or a smaller R₂. Real designs use a load at least ten times bigger.',
        },
      },
      {
        check: {
          ask: 'You want a divider’s output to stay steady when a sensor is attached. Which choice helps most?',
          replies: [
            'Make R₂ much larger than the sensor’s resistance',
            'Make R₂ much smaller than the sensor’s resistance',
            'Make R₁ equal to R₂',
          ],
          right: 1,
          why: 'The sensor in parallel with R₂ barely changes the result if R₂ is much smaller than the sensor. A large R₂ would let the sensor drag it down.',
        },
      },
      {
        say: 'Now Kirchhoff. In 1845 he wrote two rules: conservation of charge and conservation of energy, put in circuit form.',
        board: {
          title: 'Kirchhoff’s two rules',
          lines: [
            'Junction: the currents into a point equal those out',
            'Loop: go around any loop; rises and drops sum to zero',
            'Rise: through a battery from − to +',
            'Drop: through a resistor with the current, by I R',
          ],
        },
      },
      {
        say: 'A one-loop example: a 14 V charger pushing against a 12 V car battery through 0.50 Ω of wire and internal resistance.',
      },
      { say: 'Loop rule: 14 V − 12 V − I × 0.50 Ω = 0. So I = 2.0 ÷ 0.50 = 4.0 A. The battery is being charged, since the current runs into its positive side.' },
      {
        say: 'Notice the sign work. Going round the loop, the charger is a rise, the car battery a drop and the wire a drop. They sum to zero.',
        board: {
          title: 'The loop rule on the charging loop',
          lines: [
            '+14 V  (the charger: a rise)',
            '−12 V  (the battery pushing back: a drop)',
            '−I × 0.50 Ω  (the wire: a drop)',
            'The sum is zero, so I = 4.0 A',
          ],
        },
      },
      {
        check: {
          ask: 'At a junction, 3.0 A flows in on one wire and 1.2 A flows out on a second wire. How much flows out on the third wire?',
          replies: ['4.2 A', '1.8 A', '1.2 A'],
          right: 1,
          why: 'Charge is not created or stored at a junction, so what goes in comes out: 3.0 = 1.2 + I, so I = 1.8 A.',
        },
      },
      {
        note: {
          prompt: 'Write the voltage divider formula and one situation where a load would spoil the answer.',
          example: 'V_out = V_in × R₂ ÷ (R₁ + R₂). A device connected across R₂ lowers it and drags the output down.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'With dividers and Kirchhoff’s rules you can crack most basic circuits. Next: magnetic fields and induction, with numbers.' },
    ],
    recap: [
      'A divider gives V_out = V_in × R₂ ÷ (R₁ + R₂). The bigger resistor takes the bigger share.',
      'A load connected to the output sits in parallel with R₂ and pulls the output down. Use a load much larger than R₂.',
      'Kirchhoff’s junction rule: current in equals current out. The loop rule: rises and drops around any loop sum to zero.',
    ],
    words: [
      { term: 'voltage divider', means: 'two resistors in series used to take a fraction of a voltage' },
      { term: 'load', means: 'whatever draws current from a circuit or a supply' },
      { term: 'junction rule', means: 'the currents into a junction equal the currents out' },
      { term: 'loop rule', means: 'the voltage rises and drops around any closed loop sum to zero' },
      { term: 'potentiometer', means: 'a resistor with a sliding contact, used as a variable divider' },
    ],
    homework: {
      deed: 'Design a 5 V to 3.3 V divider on paper and test the loading in a simulator',
      how: '1. On paper, choose two common resistors that make about 3.3 V from 5 V. For example, 1.8 kΩ on top and 3.3 kΩ on the bottom (about 3.2 V). 2. Compute V_out with the formula. 3. Build it in the free PhET "Circuit Construction Kit: DC" simulation and read the voltage. Its resistor slider may not reach kilohms; only the ratio matters, so 18 Ω and 33 Ω work the same. 4. Add a load across the bottom resistor (1 kΩ, or 10 Ω in the simulator) and read it again. 5. Write one sentence on why it dropped and one on how you would fix it.',
      link: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phys102-8',
    title: 'Magnetic force, orbits and induction: worked practice',
    minutes: 14,
    goals: [
      'Find the direction of a magnetic force with the right-hand rule, for either sign of charge',
      'Calculate a force or an orbit radius for a charge in a field',
      'Calculate an induced voltage and check it with sign and size rules',
    ],
    steps: [
      {
        say: 'Magnetic problems go wrong in two places: the direction, which needs a hand, and the units, which hide powers of ten. Today we fix both.',
        board: {
          title: 'PHYS 102 · Lesson 8: Magnetism practice',
          lines: [
            'Direction: the right-hand rule, then flip for −',
            'Force: F = q v B sin θ',
            'Orbit: r = m v ÷ (q B)',
            'Induction: emf = N ΔΦ ÷ Δt',
          ],
        },
      },
      {
        say: 'The right-hand rule. Point your fingers along the velocity v, curl them toward the field B. Your thumb points along the force on a positive charge.',
        board: {
          title: 'The right-hand rule',
          lines: [
            'Fingers: the velocity v',
            'Curl toward: the field B',
            'Thumb: the force on a positive charge',
            'Negative charge: the opposite direction',
          ],
        },
      },
      { say: 'A proton moves east in a field pointing north. Fingers east, curl north: thumb up. That is the force on the proton. On an electron it is down.' },
      {
        check: {
          ask: 'An electron moves north through a field pointing up. Using the right-hand rule and then flipping for the negative charge, which way is the force?',
          replies: ['East', 'West', 'Up', 'Down'],
          right: 1,
          why: 'For a positive charge, fingers north and curled up give a thumb pointing east. The electron is negative, so the force flips to west.',
        },
      },
      {
        say: 'Now numbers. A proton moves at 2.0 × 10⁶ m/s, at a right angle to a 0.10 T field. Force: 1.602 × 10⁻¹⁹ × 2.0 × 10⁶ × 0.10 = 3.2 × 10⁻¹⁴ N.',
      },
      {
        say: 'A proton has mass 1.67 × 10⁻²⁷ kg, so r = mv ÷ qB = (1.67 × 10⁻²⁷ × 2.0 × 10⁶) ÷ (1.602 × 10⁻¹⁹ × 0.10) ≈ 0.21 m.',
        board: {
          title: 'Worked case: a proton in 0.10 T',
          lines: [
            'v = 2.0 × 10⁶ m/s, B = 0.10 T, at 90°',
            'F = qvB = 3.2 × 10⁻¹⁴ N',
            'm = 1.67 × 10⁻²⁷ kg',
            'r = mv ÷ qB ≈ 0.21 m',
          ],
        },
      },
      {
        lab: {
          title: 'Predict the needle',
          at: 0,
          intro: 'Come to the demonstration table. A coil sits on a sensitive meter, with a bar magnet beside it. Predict each result before you try it.',
          steps: [
            {
              do: 'Push the magnet into the 50-turn coil at a steady pace',
              see: 'The needle kicks to one side and falls back to zero when you stop. Induction needs motion.',
            },
            {
              do: 'Push the magnet into the 100-turn coil, same pace',
              ask: 'The flux changes at the same rate, but there are twice as many turns. What does the kick do?',
              replies: ['It doubles', 'It stays the same', 'It halves'],
              right: 0,
              why: 'The emf is N ΔΦ ÷ Δt, so doubling the turns doubles the voltage when everything else is the same.',
            },
            {
              do: 'Tilt the coil face parallel to the field; push again',
              ask: 'No field lines now pass through the face of the coil. What happens to the kick?',
              replies: ['It is much bigger', 'It is about zero', 'It reverses'],
              right: 1,
              why: 'Flux depends on B A cos θ, where θ is measured from the coil’s normal. With the face parallel to the field, almost no flux passes through the coil, so the kick is near zero.',
            },
          ],
          record: 'In your own words: which of the three things changed the size of the kick, and by how much?',
          after: 'The turns, the speed and the tilt are the three dials. You will use all of them to check a number.',
        },
      },
      { say: 'Why a circle? The force is always at a right angle to the motion, so it turns the proton and never speeds it up. The speed stays 2.0 × 10⁶ m/s.' },
      { say: 'Double the speed and the force doubles, but the circle gets twice as wide. Radius grows with speed and shrinks with a stronger field.' },
      {
        solve: {
          title: 'The orbit of an electron',
          prompt: 'An electron (mass 9.11 × 10⁻³¹ kg, charge 1.602 × 10⁻¹⁹ C) moves at 3.0 × 10⁶ m/s at a right angle to a 1.0 mT field (1 mT = 10⁻³ T). What is the radius of its circular path, in centimeters?',
          answer: 1.7,
          tolerance: 0.05,
          unit: 'cm',
          hints: [
            'r = mv ÷ (qB). Put B in tesla first: 1.0 mT is 1.0 × 10⁻³ T.',
            'Top: 9.11 × 10⁻³¹ × 3.0 × 10⁶ = 2.73 × 10⁻²⁴. Bottom: 1.602 × 10⁻¹⁹ × 1.0 × 10⁻³ = 1.602 × 10⁻²². The answer comes out in meters.',
          ],
          solution: 'r = mv ÷ qB = (9.11 × 10⁻³¹ × 3.0 × 10⁶) ÷ (1.602 × 10⁻¹⁹ × 1.0 × 10⁻³) = 2.73 × 10⁻²⁴ ÷ 1.602 × 10⁻²² = 0.017 m, which is 1.7 cm. Light electron, weak field: still a small circle.',
          after: 'This is the idea behind old television tubes and the mass spectrometer, which sorts ions by the radius of their circles.',
        },
      },
      {
        say: 'Common slips: a field in millitesla left unconverted, an electron given the proton’s direction, or the angle taken from the wrong place.',
        board: {
          title: 'Checklist for a magnetic problem',
          lines: [
            'Convert mT, μT, cm and μC to SI first',
            'Right-hand rule, then flip for a negative charge',
            'θ is the angle between v and B (flux: the normal)',
            'Does the answer have sensible units and size?',
          ],
        },
      },
      { say: 'Faraday’s law has three dials: the turns N, how much the flux changes ΔΦ, and how fast Δt. Change any one and the voltage follows.' },
      { say: 'Lenz’s law gives the direction. The coil’s current makes a field that tries to keep the old flux going, so it fights the change.' },
      { say: 'A good answer has the right units, a size you can picture, and a direction that agrees with your hand. If one fails, go back to the setup.' },
      {
        solve: {
          title: 'A coil in a changing field',
          prompt: 'A coil of 200 turns and area 0.020 m² faces a field of 0.50 T straight through it. The field falls to zero in 0.10 s. What is the size of the induced voltage, in volts?',
          answer: 20,
          unit: 'V',
          hints: [
            'Flux at the start is B × A = 0.50 × 0.020 = 0.010 Wb. At the end it is zero, so ΔΦ is 0.010 Wb.',
            'emf = N ΔΦ ÷ Δt = 200 × 0.010 ÷ 0.10.',
          ],
          solution: 'Φ = BA = 0.50 × 0.020 = 0.010 Wb, falling to 0, so ΔΦ = 0.010 Wb. emf = N ΔΦ ÷ Δt = 200 × 0.010 ÷ 0.10 = 20 V. By Lenz’s law the current would try to keep the field up.',
          after: 'Double the turns or halve the time and you double it. Test your own answer that way: if a change goes the wrong way, something is off.',
        },
      },
      {
        check: {
          ask: 'You work out an induced voltage of 4,000 V from a hand-held coil and a fridge magnet. What should you do?',
          replies: [
            'Report it: a big result is exciting',
            'Recheck units and powers of ten: a hand-sized coil gives a small fraction of a volt',
            'Add more turns to confirm it',
          ],
          right: 1,
          why: 'A fridge magnet, a small coil and a hand give tiny voltages. An answer of thousands of volts says a unit slipped, such as cm² used as m² or mT as T.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you find the direction of a magnetic force, and what changes when the charge is negative?',
          look: ['right-hand', 'velocity', 'field', 'opposite'],
          model: 'Fingers along the velocity, curled toward the field, thumb gives the force on a positive charge. For a negative charge like an electron, the force points the opposite way.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That finishes practice. Next unit we leave the classroom: how people use this in paid work, starting with a circuit that keeps tripping.' },
    ],
    recap: [
      'Right-hand rule: fingers along v, curl toward B, thumb is the force on a positive charge. A negative charge feels the opposite force.',
      'Convert mT, μT and cm into SI units first, then use F = qvB sin θ and r = mv ÷ qB.',
      'Induced voltage is N ΔΦ ÷ Δt. Turns, speed and tilt all change it.',
      'If an answer is absurdly big or small, a unit or power of ten slipped. Check size before trusting it.',
    ],
    words: [
      { term: 'right-hand rule', means: 'a hand trick for the direction of a magnetic force on a positive charge' },
      { term: 'tesla', means: 'the unit of magnetic field; 1 mT is 0.001 T' },
      { term: 'weber', means: 'the unit of magnetic flux, one tesla times one square meter' },
      { term: 'Lenz’s law', means: 'an induced current opposes the change that made it' },
    ],
    homework: {
      deed: 'Measure how a magnet’s field falls with distance using a phone sensor',
      how: '1. Install a free phone sensor app such as phyphox and open its magnetometer, which reads the field in microtesla (μT). 2. Note the background reading with no magnet nearby. 3. Put a small fridge magnet at 2 cm, 4 cm and 8 cm from the phone’s sensor (its position varies, so sweep the magnet around to find where it reads strongest) and write down each reading minus the background. 4. Make a table and describe in two sentences how fast the field fell. Keep magnets away from cards, watches and anyone with a pacemaker.',
      link: 'https://phyphox.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phys102-9',
    title: 'On the job: can this circuit carry the load?',
    minutes: 13,
    goals: [
      'Turn the watts on appliance labels into amps on a circuit',
      'Compare a total load with a breaker rating and the continuous-load rule',
      'Write a short, plain message that tells a client what the numbers mean',
    ],
    steps: [
      {
        say: 'This unit is about work. Each lesson, one real case from a job that runs on electricity and magnetism. First case: a breaker that keeps tripping.',
        board: {
          title: 'PHYS 102 · Lesson 9: The tripping breaker',
          lines: [
            'The case: a kitchen circuit that keeps going dark',
            'The tool: a load list, in watts and in amps',
            'The standard: breaker and wire ratings',
            'The result: a short message to the client',
          ],
        },
      },
      { say: 'A tenant, Priya, writes to her landlord. When her space heater and microwave run together, the kitchen breaker trips. Is the wiring bad?' },
      { say: 'You are the handyman who gets the call. You do not open anything. You start where every technician starts: you list the loads and put numbers on them.' },
      {
        say: 'Every appliance has a label with its power in watts. Divide by the supply voltage to get amps. In the U.S. an outlet is about 120 V.',
        board: {
          title: 'The load list',
          lines: [
            'I = P ÷ V   (amps = watts ÷ volts; use 120 V)',
            'Space heater: 1,500 W ÷ 120 V = 12.5 A',
            'Microwave: 1,100 W ÷ 120 V = 9.2 A',
            'Together: 12.5 + 9.2 = 21.7 A',
          ],
        },
      },
      { say: 'Priya’s circuit has a 15 amp breaker, as some older homes do. It does not protect the appliance. It protects the wire in the wall from overheating.' },
      { say: 'A wire heats as I²R. Current is squared, so a bit more current means a lot more heat. Thicker wire has less resistance, so it can carry more safely.' },
      {
        say: 'In the U.S. these pairings are common, but codes vary, so check your local rules. One more rule matters for heaters that run for hours.',
        board: {
          title: 'Ratings to know (U.S. practice, check local code)',
          lines: [
            '15 A breaker: 14-gauge copper wire',
            '20 A breaker: 12-gauge copper wire',
            'Continuous load = running 3 hours or more',
            'Keep a continuous load at or under 80% of the breaker',
            '15 A → 12 A continuous.  20 A → 16 A continuous',
          ],
        },
      },
      {
        check: {
          ask: 'Priya’s heater (12.5 A) and microwave (9.2 A) run together on a 15 A breaker. What is the breaker doing when it trips?',
          replies: [
            'Failing, because it should hold 21.7 A',
            'Working as designed: the load is 21.7 A, more than the circuit’s wiring should carry',
            'Showing that the heater is broken',
          ],
          right: 1,
          why: '21.7 A is far over 15 A. The breaker opened to keep the wire from overheating, which is exactly its job. The wiring is not necessarily bad; the circuit is overloaded.',
        },
      },
      { say: 'Look at the heater alone: 12.5 A. A heater runs for hours, so that counts as continuous, and 12.5 A is already over the 12 A limit for a 15 A circuit.' },
      {
        solve: {
          title: 'Two loads on one circuit',
          prompt: 'A toaster (1,200 W) and an electric kettle (1,500 W) share a 20 A kitchen circuit at 120 V. What total current do they draw together, in amps?',
          answer: 22.5,
          tolerance: 0.1,
          unit: 'A',
          hints: [
            'Add the power first: 1,200 + 1,500 = 2,700 W.',
            'Then I = P ÷ V = 2,700 ÷ 120.',
          ],
          solution: 'Total power: 1,200 + 1,500 = 2,700 W. I = P ÷ V = 2,700 ÷ 120 = 22.5 A. That is above the 20 A breaker, so it would trip, and well above the 16 A continuous limit.',
          after: 'Short toaster use is not continuous, but the total still beats the breaker. Count the worst moment.',
        },
      },
      {
        say: 'Here is the technician’s kit. None of it needs the panel open, and a clamp meter measures the current in one wire without breaking the circuit.',
        board: {
          title: 'Tools and documents',
          lines: [
            'Appliance label (the nameplate): watts, volts, amps',
            'Panel directory: the card inside the door that names circuits',
            'Plug-in outlet tester: shows miswiring, no meter needed',
            'Clamp meter: reads amps around one wire only',
          ],
        },
      },
      {
        say: 'The safety rule is plain. Panel and wiring work belongs to a licensed electrician, often with a permit. You read, count and advise.',
      },
      {
        solve: {
          title: 'What a circuit can run for hours',
          prompt: 'A 20 A circuit should carry a continuous load of at most 80% of its rating. At 120 V, what is the most power, in watts, that a continuous load on that circuit may draw?',
          answer: 1920,
          tolerance: 20,
          unit: 'W',
          hints: [
            'Eighty percent of 20 A is 0.80 × 20 = 16 A.',
            'Power = V × I = 120 × 16.',
          ],
          solution: '80% of 20 A is 16 A. P = V × I = 120 × 16 = 1,920 W. So a 1,500 W space heater fits on its own 20 A circuit, but not alongside another big load.',
          after: 'This is why a heater belongs on a circuit by itself, with no extension cord.',
        },
      },
      {
        say: 'Now the result, told to the client. Lead with the answer, give the numbers in one line, say what to do, and say what not to do.',
        board: {
          title: 'The message to Priya',
          lines: [
            'The circuit is overloaded; the wiring is not necessarily bad',
            'Heater and microwave together draw about 22 A on a 15 A circuit',
            'For now: run only one at a time, and no extension cord',
            'For good: ask the landlord for an electrician’s opinion',
          ],
        },
      },
      {
        check: {
          ask: 'Priya suggests a thicker extension cord so the breaker stops tripping. What is the best answer?',
          replies: [
            'A thick cord makes the circuit safe at any load',
            'A cord does not change the wall wiring: cut the load or add a circuit',
            'Use two extension cords so the current splits',
          ],
          right: 1,
          why: 'The limit is the wiring in the wall, which the breaker protects. A thicker cord only protects the cord. The fix is less load on the circuit, or a new circuit from a licensed electrician.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a breaker trip when too many appliances share a circuit, and why is that a good thing?',
          look: ['current', 'wire', 'heat', 'protect'],
          model: 'The appliances add up their currents, and if the total is more than the wiring should carry, the wire would heat up. The breaker opens the circuit first, which protects the wire and prevents a fire.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next case: a bench technician, a tiny LED and the resistor that keeps it alive.' },
    ],
    recap: [
      'Amps = watts ÷ volts. Add up the currents of everything on a circuit and compare the total with the breaker.',
      'A breaker protects the wire in the wall. In the U.S., keep a load that runs for 3 hours or more at or under 80% of the breaker rating.',
      'Common pairings: 15 A with 14-gauge copper, 20 A with 12-gauge. Panel and wiring work belong to a licensed electrician.',
      'A good message gives the answer first, the numbers in one line, and what to do and not do.',
    ],
    words: [
      { term: 'breaker', means: 'a switch that opens a circuit when the current is too high' },
      { term: 'continuous load', means: 'a load that runs for three hours or more' },
      { term: 'nameplate', means: 'the label on an appliance giving its watts, volts or amps' },
      { term: 'clamp meter', means: 'a meter that reads current by clamping around one wire' },
      { term: 'load list', means: 'a table of every device on a circuit, with its watts and amps' },
    ],
    homework: {
      deed: 'Make a load list for your room or kitchen and flag the risky pairs',
      how: '1. Pick one room or your kitchen. Read the label on six appliances and write down each one’s watts (if a label shows amps, multiply by 120). 2. Make a table with watts and amps (watts ÷ 120). 3. Mark every pair that together draws more than 12 A, which is 80% of a common 15 A circuit. 4. Write a three-sentence message to a housemate saying which pairs not to run together, and why. Read labels only: do not open any panel, outlet or appliance.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phys102-10',
    title: 'On the job: the bench technician and the LED resistor',
    minutes: 14,
    goals: [
      'Choose a current-limiting resistor for an LED from its datasheet',
      'Check the choice by measuring and by calculating its power',
      'Keep a bench log that someone else could repeat',
    ],
    steps: [
      {
        say: 'Second case. You are a bench technician on a small team that is building a USB gadget. They want a red power light, and they want it to last.',
        board: {
          title: 'PHYS 102 · Lesson 10: The bench technician',
          lines: [
            'The case: a power-on LED on a 5 V board',
            'The document: the LED’s datasheet',
            'The tools: a multimeter, a supply and a breadboard',
            'The result: a bench log your team can trust',
          ],
        },
      },
      { say: 'An LED is not like a bulb. Past its turn-on voltage, the current climbs very steeply, so wired straight to 5 V it can burn out in an instant.' },
      { say: 'So an LED always gets a resistor in series. It takes the leftover voltage and fixes the current, using Ohm’s law, your first tool.' },
      {
        say: 'The datasheet is the part’s own manual. Read two numbers: the forward voltage, which the LED keeps for itself, and the current it should run at.',
        board: {
          title: 'From a red LED datasheet (typical)',
          lines: [
            'Forward voltage V_F: about 2.0 V',
            'Test current: 10 to 20 mA; use 10 mA for a long life',
            'Maximum continuous current: check the sheet (often 20–30 mA)',
            'Never trust a number from memory: read your part’s sheet',
          ],
        },
      },
      { say: 'With a 5.0 V supply and a 2.0 V LED, that leaves 3.0 V across the resistor. At 10 mA, Ohm’s law gives 3.0 ÷ 0.010 = 300 Ω.' },
      {
        say: 'You cannot buy 300 Ω in a shop. Resistors come in standard values, so you round to a near one and then check what that does to the current.',
        board: {
          title: 'Sizing the resistor',
          lines: [
            'R = (V_supply − V_F) ÷ I = 3.0 ÷ 0.010 = 300 Ω',
            'Nearest standard value: 330 Ω',
            'Real current: 3.0 ÷ 330 = 9.1 mA (a little dimmer)',
            'Power in it: I²R = 0.027 W, so a ¼ W resistor is plenty',
          ],
        },
      },
      { say: 'When in doubt round up. A larger resistor makes a slightly dimmer LED that runs cooler. A smaller one pushes it past its rating.' },
      {
        check: {
          ask: 'Your calculation gives 620 Ω, and the nearest standard values on the shelf are 560 Ω and 680 Ω. Which is the safer choice?',
          replies: ['560 Ω', '680 Ω', 'Neither: use no resistor'],
          right: 1,
          why: '680 Ω is larger, so the current is a bit lower than planned. The LED is slightly dimmer, but safe. 560 Ω would push slightly more current than you chose.',
        },
      },
      {
        lab: {
          title: 'Testing the LED circuit',
          at: 0,
          intro: 'Come to the circuit board. A 5 V supply, a 330 Ω resistor and a red LED are wired in series. You will measure what the datasheet predicted.',
          steps: [
            {
              do: 'Switch on and put the meter across the LED',
              see: 'The LED glows and the meter reads about 2.0 V, just what the datasheet said the LED keeps for itself.',
            },
            {
              do: 'Move the meter across the 330 Ω resistor',
              ask: 'The meter reads 3.0 V. What current is flowing through the resistor, and so through the LED?',
              replies: ['3.0 mA', '9.1 mA', '91 mA'],
              right: 1,
              why: 'I = V ÷ R = 3.0 ÷ 330 = 0.0091 A, which is 9.1 mA. The same current flows through every part of a series circuit.',
            },
            {
              do: 'Add the two readings together',
              see: '2.0 + 3.0 = 5.0 V, the supply. The loop adds up, which is the loop rule you used last unit.',
            },
            {
              do: 'Swap in a 33 Ω resistor, with the supply limited to 30 mA',
              see: 'The LED glares and the supply’s current limit takes over at 30 mA. Without that limit, about 90 mA would flow and the LED could fail. A bench supply’s limit saves parts.',
            },
          ],
          record: 'In your own words: how did the meter show you the LED’s current without opening the circuit?',
          after: 'That is a real bench method: measure the voltage across a resistor you trust, and divide by its value.',
        },
      },
      { say: 'Your resistor’s value is printed in colored bands. For 330 Ω: orange, orange, brown, which means 3, 3, and then times ten.' },
      { say: 'Your multimeter reads voltage more safely than current. So you measure across the resistor and divide by its value. No need to break the circuit.' },
      {
        solve: {
          title: 'Sizing for a 9 V battery',
          prompt: 'Another board runs from a 9.0 V battery. The red LED has V_F = 2.0 V and should run at 10 mA. What resistor value does the formula give, in ohms?',
          answer: 700,
          tolerance: 5,
          unit: 'Ω',
          hints: [
            'The resistor takes 9.0 − 2.0 = 7.0 V.',
            'R = 7.0 V ÷ 0.010 A.',
          ],
          solution: 'R = (V_supply − V_F) ÷ I = (9.0 − 2.0) ÷ 0.010 = 700 Ω. The nearest standard values are 680 Ω and 750 Ω, and 750 Ω is the slightly safer one. (680 Ω is in the common E12 series; 750 Ω is in the finer E24 series.)',
          after: 'Same LED, same current, but a different supply means a different resistor. Always rework it for the supply you have.',
        },
      },
      {
        check: {
          ask: 'A resistor has bands yellow, violet, brown. Yellow is 4 and violet is 7. What is its value?',
          replies: ['47 Ω', '470 Ω', '4,700 Ω'],
          right: 1,
          why: 'The first two bands are the digits 4 and 7. Brown is the multiplier, times 10. So 47 × 10 = 470 Ω.',
        },
      },
      {
        solve: {
          title: 'Power in the resistor',
          prompt: 'On the 9.0 V board you choose a 680 Ω resistor, and the LED drops 2.0 V. How much power does the resistor dissipate, in milliwatts? Use P = I²R with the real current.',
          answer: 72,
          tolerance: 1,
          unit: 'mW',
          hints: [
            'The resistor has 7.0 V across it, so I = 7.0 ÷ 680, about 0.0103 A.',
            'P = I²R = (0.0103)² × 680, then multiply by 1,000 for milliwatts.',
          ],
          solution: 'I = 7.0 ÷ 680 = 0.0103 A. P = I²R = (0.0103)² × 680 = 0.072 W = 72 mW. A ¼ W (250 mW) resistor runs far under its rating. Check: P = V × I = 7.0 × 0.0103 = 0.072 W.',
          after: 'Seventy milliwatts is a trickle. A quarter-watt resistor is the usual choice for indicator lights.',
        },
      },
      {
        say: 'Last piece: the log. Write it so a teammate could repeat your test next month without asking you anything.',
        board: {
          title: 'A bench log entry',
          lines: [
            'Date, your name, the part and its datasheet number',
            'Supply voltage and resistor value (measured, not just nominal)',
            'Measured V across the LED and across the resistor',
            'Computed current, and pass or fail against the datasheet',
          ],
        },
      },
      { say: 'Use only batteries or USB power, never wall power. The longer LED leg is positive. Backward it stays dark, but 9 V can damage it, so check first.' },
      {
        note: {
          prompt: 'Write the three steps for choosing an LED resistor, in your own words, and the one check you would do on the bench.',
          example: 'Find V_F and the current on the datasheet, subtract V_F from the supply, divide by the current, round up to a standard value. Then measure across the resistor and check the current.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a different kind of wave on a different job: finding out why Wi-Fi dies in the back bedroom.' },
    ],
    recap: [
      'An LED needs a series resistor. R = (supply − forward voltage) ÷ current, using values from the datasheet.',
      'Round to a standard value, preferring the larger one, and recompute the real current and the resistor’s power.',
      'Measure the voltage across a resistor you trust and divide by its value to get the current without opening the circuit.',
      'A bench log lists the part, supply, measured voltages, computed current and pass or fail.',
    ],
    words: [
      { term: 'datasheet', means: 'a part’s manual, with its ratings and typical values' },
      { term: 'forward voltage', means: 'the voltage an LED keeps for itself while it conducts' },
      { term: 'current limiting', means: 'using a resistor so a part cannot draw too much current' },
      { term: 'standard value', means: 'one of the resistor values actually sold, like 330 or 470 Ω' },
      { term: 'multimeter', means: 'a meter that reads voltage, current and resistance' },
    ],
    homework: {
      deed: 'Size an LED resistor for three supplies from a real datasheet',
      how: '1. Search for a datasheet for a common 5 mm red LED and write down its forward voltage and recommended test current. 2. For 3 V (two AA batteries), 5 V (USB) and 9 V supplies, compute the resistor with R = (supply − V_F) ÷ I. 3. For each, pick the nearest standard value (the E12 series has 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 and their tens) and recompute the real current. 4. Write the bench-log entry for each. If you own a kit, you may build the 3 V one with a battery pack; never connect these to wall power.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phys102-11',
    title: 'On the job: the wireless installer and the dead spot',
    minutes: 14,
    goals: [
      'Use c = fλ and the inverse-square idea to reason about Wi-Fi signals',
      'Plan a simple survey: measure first, change one thing at a time',
      'Write a recommendation that rests on measurements, not guesses',
    ],
    steps: [
      {
        say: 'Third case. A client says the Wi-Fi is slow in his back bedroom and wants a new router. Your job is to measure before anyone spends money.',
        board: {
          title: 'PHYS 102 · Lesson 11: The dead spot',
          lines: [
            'The case: Marcus’s back bedroom, slow Wi-Fi',
            'The physics: a radio wave, c = f λ, and distance',
            'The method: a survey at several spots',
            'The result: a plan that fits the measurements',
          ],
        },
      },
      { say: 'Wi-Fi is an electromagnetic wave, like the radio waves in lesson 4. Your router is a small radio transmitter, and the laptop a small receiver.' },
      { say: 'The wavelength follows from c = fλ. At 2.4 GHz, λ = 3.0 × 10⁸ ÷ 2.4 × 10⁹ = 0.125 m. The wave is about as long as your hand.' },
      {
        say: 'Wi-Fi uses two main bands. The longer waves carry farther and get through walls better. The shorter ones carry more data but fade faster.',
        board: {
          title: 'The two main Wi-Fi bands',
          lines: [
            '2.4 GHz: wavelength about 12.5 cm',
            '   longer reach, passes walls better, crowded',
            '5 GHz: wavelength about 6 cm',
            '   faster, shorter reach, more lost in walls',
          ],
        },
      },
      { say: 'In open air, power falls with distance the way the electric field’s push did: double the distance and the power drops to a quarter.' },
      { say: 'Engineers count that in decibels: a quarter of the power is about 6 dB less. Signal is quoted in dBm; closer to zero means stronger.' },
      {
        say: 'These are rules of thumb. Different makers set their own thresholds, but this scale is a good starting point for reading a survey.',
        board: {
          title: 'Reading signal strength (rule of thumb)',
          lines: [
            '−50 dBm or higher: excellent',
            '−60 dBm: good',
            '−67 dBm: enough for video calls',
            '−70 dBm: weak.   −80 dBm: unreliable',
          ],
        },
      },
      {
        check: {
          ask: 'Marcus’s laptop shows −55 dBm in the living room and −78 dBm in the back bedroom. What does that tell you?',
          replies: [
            'The bedroom signal is stronger, because 78 is bigger than 55',
            'The living room is much stronger; the bedroom is near the unreliable range',
            'Both are the same, since both are negative',
          ],
          right: 1,
          why: 'With dBm the number closer to zero is stronger. −55 is far stronger than −78, and −78 is close to the −80 where connections get unreliable.',
        },
      },
      {
        lab: {
          title: 'Waves in the ripple tank',
          at: 2,
          intro: 'Come to the ripple tank. These water waves are slow enough to watch, and they behave like the radio waves in Marcus’s house.',
          steps: [
            {
              do: 'Start one dipper and watch the circles spread',
              see: 'Circular crests spread outward. They get fainter as they widen, since the same energy covers a longer ring.',
            },
            {
              do: 'Lay a flat barrier in the water in front of the dipper',
              ask: 'Behind the barrier the water is much calmer. What does that match in Marcus’s house?',
              replies: ['A wall or metal object casting a weak-signal shadow', 'A louder router', 'A faster internet plan'],
              right: 0,
              why: 'The barrier leaves a shadow, though waves bend a little round its edge, as radio does. Walls, metal and appliances do the same to Wi-Fi, so a spot behind them is weak.',
            },
            {
              do: 'Start a second dipper beside the first',
              see: 'Lines of calm water appear where one wave’s crest meets the other’s trough. The two waves cancel there and add up elsewhere.',
            },
            {
              do: 'Think of one dead line as a dead spot in a room',
              ask: 'Radio waves bounce off walls and meet themselves. If one spot is dead, what might fix it?',
              replies: ['Moving the router or device a short distance', 'Nothing can fix it', 'Turning the walls off'],
              right: 0,
              why: 'The cancellation lines sit at particular places, and a small shift can take you out of one. That is why moving a device by half a meter sometimes works.',
            },
          ],
          record: 'In your own words: what are two reasons a spot in a house can have a weak signal?',
          after: 'Distance, shadows and cancellation: the three things a wireless installer looks for.',
        },
      },
      { say: 'Real houses add more. Concrete, metal doors, mirrors, an aquarium and a microwave oven near 2.45 GHz all weaken or disturb 2.4 GHz Wi-Fi.' },
      {
        say: 'The survey is how you turn these ideas into a decision. You take the same measurement at several places, change one thing, and measure again.',
        board: {
          title: 'A simple site survey',
          lines: [
            'Sketch the floor plan and mark the router',
            'Measure the same way at five or more spots',
            'Write down the number at each spot on the sketch',
            'Change one thing, then measure those spots again',
          ],
        },
      },
      {
        solve: {
          title: 'The 5 GHz wavelength',
          prompt: 'A router’s 5.0 GHz band has a frequency of 5.0 × 10⁹ Hz. Use c = 3.0 × 10⁸ m/s and c = fλ to find its wavelength, in centimeters.',
          answer: 6,
          unit: 'cm',
          hints: [
            'λ = c ÷ f = 3.0 × 10⁸ ÷ 5.0 × 10⁹.',
            'That is 0.060 m. Multiply by 100 to get centimeters.',
          ],
          solution: 'λ = c ÷ f = 3.0 × 10⁸ ÷ 5.0 × 10⁹ = 0.060 m = 6.0 cm. The 2.4 GHz band is about 12.5 cm, so 5 GHz waves are about half as long.',
          after: 'Shorter waves fit more data and fade faster. That is the whole trade-off between the two bands.',
        },
      },
      {
        say: 'One more fact. In the U.S. the 2.4 GHz band has channels 1 to 11, but only 1, 6 and 11 do not overlap. Neighbors on one channel share the air.',
      },
      {
        solve: {
          title: 'Distance in open air',
          prompt: 'In open air, a signal’s power falls as 1 ÷ r². A receiver at 3 m gets a certain power. By what factor is the power smaller at 12 m?',
          answer: 16,
          unit: 'times smaller',
          hints: [
            'The distance goes from 3 m to 12 m, which is 4 times as far.',
            'Power falls as the square of the distance ratio: 4 × 4.',
          ],
          solution: '12 ÷ 3 = 4 times as far. Power goes as 1 ÷ r², so it falls by 4² = 16 times. In decibels that is about 12 dB. Real homes lose more, because walls add to it.',
          after: 'Distance alone cuts power fast, and walls make it worse.',
        },
      },
      {
        say: 'Test only the client’s own network, with permission. In the U.S. the FCC sets power limits, so never add an amplifier that breaks them.',
      },
      {
        check: {
          ask: 'A speed test shows 300 Mbps next to the router and 5 Mbps in the bedroom. What is the best first step?',
          replies: [
            'Buy the most expensive router on the shelf',
            'Measure more spots, then change one thing at a time, such as the router’s place',
            'Tell Marcus the internet company is at fault',
          ],
          right: 1,
          why: 'One number does not say why the bedroom is weak. A survey of several spots, with one change at a time, shows whether distance, walls or position is the cause.',
        },
      },
      {
        say: 'Now the message. Marcus does not want a physics lecture. He wants to know what is wrong, what you tried and what to do.',
        board: {
          title: 'The note to Marcus',
          lines: [
            'The bedroom is weak, about −78 dBm; the living room is −55',
            'Cause: distance plus two walls between the router and the room',
            'Tried: moving the router to the hall raised it to −65 dBm',
            'Next: keep it in the hall; a second access point only if needed',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you survey several spots and change one thing at a time before recommending a fix?',
          look: ['measure', 'one', 'cause', 'compare'],
          model: 'One reading does not say what is wrong. If I measure several spots and change one thing at a time, I can see which change helped and tell the client the real cause, not a guess.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next case: a customer, a power bank, and the unit that airlines care about, the watt-hour.' },
    ],
    recap: [
      'Wi-Fi is a radio wave, and c = fλ gives its wavelength: about 12.5 cm at 2.4 GHz and 6 cm at 5 GHz.',
      'In open air power falls as 1 ÷ r², so doubling the distance leaves a quarter. Walls and metal add shadows and cancellation.',
      'A survey measures the same way at several spots, changes one thing at a time, and measures again.',
      'Recommend from the measurements, test only a network you have permission to test, and stay inside the FCC’s power limits.',
    ],
    words: [
      { term: 'wavelength', means: 'the distance between two crests of a wave, λ' },
      { term: 'dBm', means: 'signal power on a log scale; closer to zero is stronger' },
      { term: 'decibel', means: 'a log unit for ratios; a quarter of the power is about −6 dB' },
      { term: 'site survey', means: 'measuring signal at planned spots before choosing a fix' },
      { term: 'access point', means: 'a radio that connects devices to a wired network' },
    ],
    homework: {
      deed: 'Survey the Wi-Fi in your own home at five spots and suggest one fix',
      how: '1. Sketch your home’s floor plan and mark the router. 2. At five spots, run the same speed test on the same device (the free fast.com works in a browser) and write the result on the sketch. 3. Pick the weakest spot and name the likely cause: distance, walls, or something metal or electrical nearby. 4. Change one thing (for example, move the router a meter, or switch bands) and test those spots again. 5. Write a three-sentence note to a housemate about what changed. Use only your own network.',
      link: 'https://fast.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phys102-12',
    title: 'On the job: advising on batteries, chargers and watt-hours',
    minutes: 13,
    goals: [
      'Convert a battery’s mAh label into watt-hours',
      'Work out how many charges a power bank gives, with losses',
      'Read a charger label and know the airline rules in plain terms',
    ],
    steps: [
      {
        say: 'Last case. You work the counter at an electronics shop. A customer flies next week and wants a power bank. Turn its label into advice she can trust.',
        board: {
          title: 'PHYS 102 · Lesson 12: The power bank',
          lines: [
            'The case: Dana wants three phone charges on a trip',
            'The unit: watt-hours, energy you can compare',
            'The label: volts, amps, watts on chargers',
            'The result: honest advice in a short message',
          ],
        },
      },
      { say: 'Dana asks: "What should I look for on the box?" The box says 20,000 mAh in large type. But a milliamp-hour is a unit of charge, not of energy.' },
      {
        say: 'Energy is what you really want, and it equals voltage times charge. Divide mAh by 1,000 for amp-hours, then multiply by the voltage.',
        board: {
          title: 'From mAh to watt-hours',
          lines: [
            'Wh = volts × amp-hours  (Ah = mAh ÷ 1,000)',
            'Lithium cells: about 3.7 V nominal',
            '20,000 mAh at 3.7 V = 20 Ah × 3.7 V = 74 Wh',
            'A phone battery: about 15 Wh',
          ],
        },
      },
      { say: 'Nothing charges perfectly. Converting the cell’s 3.7 V to the cable’s 5 V loses some energy as heat. Plan on roughly 70 to 85 percent arriving.' },
      {
        say: 'So take 75 percent of the pack: 74 Wh gives about 55.5 Wh to devices. A 15 Wh phone then charges about 3.7 times. Dana’s three charges fit.',
        board: {
          title: 'How many charges?',
          lines: [
            'Usable energy ≈ pack Wh × 0.75',
            '74 × 0.75 = 55.5 Wh',
            'Charges = usable ÷ device battery Wh',
            '55.5 ÷ 15 ≈ 3.7 phone charges',
          ],
        },
      },
      {
        check: {
          ask: 'Dana’s tablet has a 30 Wh battery. About how many full tablet charges does the 74 Wh pack give at 75 percent delivery?',
          replies: ['About 2.5', 'About 1.8', 'About 0.4', 'About 4.9'],
          right: 1,
          why: 'Usable energy is 74 × 0.75 = 55.5 Wh. Divide by 30 Wh: about 1.85, so about 1.8 full charges. Dana cannot count on two.',
        },
      },
      { say: 'Speed is the second question. Power is volts times amps, and the label on a charger or cable tells you how many watts it can deliver.' },
      {
        say: 'USB-C Power Delivery can use several voltages: 5, 9, 15 and 20 volts. The device and charger agree, and the device takes what it needs, no more.',
        board: {
          title: 'Reading a charger label',
          lines: [
            '5 V × 3 A = 15 W  (a phone, fast)',
            '20 V × 3 A = 60 W  (a laptop, slowly or fully)',
            'A 5 A, 100 W charge needs a cable made for it',
            'More watts than needed is fine: the device sets the pace',
          ],
        },
      },
      {
        solve: {
          title: 'Energy in a smaller pack',
          prompt: 'A power bank is labeled 10,000 mAh. Its cells are about 3.7 V. How much energy does it hold, in watt-hours?',
          answer: 37,
          tolerance: 0.5,
          unit: 'Wh',
          hints: [
            'Convert first: 10,000 mAh ÷ 1,000 = 10 Ah.',
            'Wh = V × Ah = 3.7 × 10.',
          ],
          solution: '10,000 mAh = 10 Ah. Energy = 3.7 V × 10 Ah = 37 Wh. That is about two and a half phone batteries of 15 Wh, before the 25 percent lost to conversion.',
          after: 'Always convert to watt-hours before you compare. Two boxes with the same mAh can still differ when their voltages differ.',
        },
      },
      {
        say: 'Airlines care about watt-hours. In the U.S., power banks go in carry-on, never checked bags. Some airlines add their own limits, so check yours.',
        board: {
          title: 'Flying with a power bank (U.S., check your airline)',
          lines: [
            'Carry-on only: never in checked luggage',
            'Up to 100 Wh: allowed',
            '101 to 160 Wh: only with the airline’s approval',
            'Over 160 Wh: not allowed on passenger planes',
          ],
        },
      },
      {
        solve: {
          title: 'Charges from a pack',
          prompt: 'A 74 Wh power bank delivers 75 percent of its energy to a phone whose battery holds 15 Wh. How many full phone charges does it give?',
          answer: 3.7,
          tolerance: 0.1,
          unit: 'charges',
          hints: [
            'Usable energy: 74 × 0.75 = 55.5 Wh.',
            'Divide that by the phone’s 15 Wh.',
          ],
          solution: 'Usable energy = 74 × 0.75 = 55.5 Wh. Charges = 55.5 ÷ 15 = 3.7. So three full charges, with most of a fourth left.',
          after: 'Tell Dana "about three and a half" rather than "four". Honest rounding keeps customers trusting you.',
        },
      },
      {
        check: {
          ask: 'A 30,000 mAh power bank at 3.7 V holds 111 Wh. Dana asks if she can carry it on a U.S. flight. What do you tell her?',
          replies: [
            'Yes, no limit applies to power banks',
            'It is over 100 Wh, so she needs the airline’s approval first, and it must be in carry-on',
            'No, nothing over 20 Wh is ever allowed',
          ],
          right: 1,
          why: 'Between 101 and 160 Wh, a spare battery needs the airline’s approval, and spare lithium batteries belong in carry-on bags. A 20,000 mAh pack is simpler: 74 Wh.',
        },
      },
      { say: 'Safety belongs in your advice. Recommend known makers with a recognized safety mark, and never a no-name pack.' },
      { say: 'Tell her to stop using a pack that is swollen, hot or damaged, never to open it, and to recycle old ones at a battery drop-off.' },
      {
        say: 'Now the reply to Dana. A good one puts the recommendation first, shows the math in a line, and mentions the two things she would not think to ask.',
        board: {
          title: 'The reply to Dana',
          lines: [
            'A 20,000 mAh pack (74 Wh) charges your phone about 3 times',
            'It is under the 100 Wh airline limit, but carry it on board',
            'Bring a cable rated for the watts your tablet wants',
            'Tell me which phone and tablet, and I will check the numbers',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the formula from mAh to watt-hours and how you turn watt-hours into a number of phone charges.',
          example: 'Wh = V × Ah, where Ah is mAh ÷ 1,000. Multiply by about 0.75 for losses, then divide by the phone’s battery in Wh.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the unit on the job. Next unit you carry one project from start to finish, using all of it, on your own home.' },
    ],
    recap: [
      'Watt-hours are volts times amp-hours. A 20,000 mAh pack at 3.7 V holds 74 Wh. Convert before you compare.',
      'Expect about 70 to 85 percent of a pack’s energy to reach a device. Divide the usable energy by a device’s Wh to count charges.',
      'Charger and cable watts are volts times amps. The device takes what it needs, so extra watts are fine.',
      'In the U.S. power banks fly in carry-on only, up to 100 Wh, with airline approval to 160 Wh. Never open or keep a damaged pack.',
    ],
    words: [
      { term: 'watt-hour', means: 'a unit of energy: one watt used for one hour' },
      { term: 'milliamp-hour', means: 'a unit of charge, 1/1,000 of an amp-hour; not energy until you know the voltage' },
      { term: 'power bank', means: 'a portable battery that charges other devices' },
      { term: 'Power Delivery', means: 'a USB-C standard in which a charger and device agree on a voltage' },
      { term: 'conversion loss', means: 'energy lost as heat when voltage is changed' },
    ],
    homework: {
      deed: 'Convert three battery labels to watt-hours and write advice for a friend',
      how: '1. Find three battery-powered things you own, such as a phone, a power bank and a laptop or earbuds case. 2. Write down each battery’s label: mAh and volts, or Wh. Convert any mAh to Wh with Wh = V × Ah. 3. For the power bank, work out how many charges of your phone it gives at 75 percent delivery. 4. Look up your airline’s rule for power banks on its website. 5. Write a five-sentence message to a friend who is buying a power bank, using your numbers. Do not open or test any battery.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phys102-13',
    title: 'Project 1: plan your home energy brief',
    minutes: 13,
    goals: [
      'Say the difference between power in watts and energy in kilowatt-hours',
      'Turn a watt label and a number of hours into kWh and a cost',
      'Write a project question, a prediction and a plan you can actually carry out',
    ],
    steps: [
      {
        say: 'For four lessons you carry one project from start to finish, in your own home, and you keep it. Today is the plan.',
        board: {
          title: 'PHYS 102 · Lesson 13: Project, step 1 of 4',
          lines: [
            'The project: the Home Energy Brief',
            'Where does the electricity in my home go?',
            'What one change would cut the most?',
            'Today: the one new idea, a question, a prediction, a plan',
          ],
        },
      },
      { say: 'The goal is a short, honest report built from measurements, not guesses. Auditors and building managers start the same way, with a list of loads.' },
      { say: 'It all rests on one idea you have not used yet: energy is power times time. A watt is a rate of using energy. The utility bills you for the total.' },
      {
        say: 'The utility sells energy in kilowatt-hours: a thousand watts used for one hour. Think of watts as speed and kilowatt-hours as miles.',
        board: {
          title: 'Power versus energy',
          lines: [
            'Power P in watts (W) or kilowatts (kW = 1,000 W)',
            'Energy E (kWh) = P (kW) × time (hours)',
            'Cost = kWh × your rate (find it on your bill)',
            'Example: a 1,500 W heater for 4 h = 1.5 × 4 = 6 kWh',
          ],
        },
      },
      { say: 'Rates differ by state and company, often 10 to 30 cents per kWh in the U.S. Your bill gives the exact number, so use that one.' },
      { say: 'Watch the order: convert watts to kilowatts first, then multiply by hours. Skip the first step and you are off by a factor of a thousand.' },
      {
        solve: {
          title: 'What a heater costs a day',
          prompt: 'A 1,500 W space heater runs 4 hours a day. Your rate is 16 cents per kWh. What does it cost per day, in dollars?',
          answer: 0.96,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Convert watts to kilowatts: 1,500 W = 1.5 kW. Energy = 1.5 × 4 = 6 kWh.',
            'Cost = 6 kWh × $0.16.',
          ],
          solution: 'Energy = 1.5 kW × 4 h = 6 kWh. Cost = 6 × $0.16 = $0.96 a day, about $29 over a 30-day month if it ran every day.',
          after: 'Small numbers a day become real money over a month. That is why we measure.',
        },
      },
      {
        check: {
          ask: 'A 100 W bulb is left on for 10 hours. How much energy does it use?',
          replies: ['0.1 kWh', '1 kWh', '10 kWh'],
          right: 1,
          why: '100 W is 0.1 kW. Energy = 0.1 × 10 = 1 kWh. Mixing up watts and kilowatts is the most common slip, so convert first.',
        },
      },
      {
        say: 'A good project starts with a question you can answer with numbers: which three things use the most electricity here, and which change cuts the most?',
      },
      {
        say: 'Here is the plan. Write your prediction first. People learn more when they have to find out they were wrong, and you cannot be wrong without a guess.',
        board: {
          title: 'The plan, in five steps',
          lines: [
            '1. Inventory: list 10 or more devices with watts from labels',
            '2. Estimate: hours a day each one is on',
            '3. Predict: your top three, before measuring',
            '4. Measure: what you can, the way lesson 14 shows',
            '5. Test one change, then write it up on one page',
          ],
        },
      },
      {
        say: 'The project is safe by design. You use plug-in devices and labels only. Hardwired loads such as an oven, a water heater or a furnace are not touched.',
      },
      {
        check: {
          ask: 'Your water heater is wired straight into the wall. How should the project handle it?',
          replies: [
            'Open the panel and clamp a meter on its wire',
            'Read its label or your bill, mark it as an estimate, and leave it alone',
            'Leave it out and ignore the difference',
          ],
          right: 1,
          why: 'Opening a panel or touching hardwired circuits is licensed work. You can list the label’s watts as an estimate and note that it is not measured.',
        },
      },
      { say: 'Four sittings, four steps: plan today, measure next, then check and improve, then write it up and show it. Each homework is that step.' },
      {
        say: 'One more idea. The goal is not to save every watt. It is to find the biggest loads and change the ones that are easy to change.',
        board: {
          title: 'What makes a good project',
          lines: [
            'A question that has a number for an answer',
            'Measured, not guessed',
            'Safe: plug-in devices and labels only',
            'Small enough to finish in four sittings',
          ],
        },
      },
      {
        solve: {
          title: 'The bulb swap',
          prompt: 'An old 60 W bulb is on 5 hours a day. A 9 W LED gives similar light. How many kWh does the swap save over 30 days?',
          answer: 7.65,
          tolerance: 0.05,
          unit: 'kWh',
          hints: [
            'Watts saved: 60 − 9 = 51 W. Over 5 h × 30 days = 150 hours.',
            'Energy saved = 51 W × 150 h = 7,650 Wh. Divide by 1,000.',
          ],
          solution: 'Watts saved = 60 − 9 = 51 W. Hours = 5 × 30 = 150. Energy = 51 × 150 = 7,650 Wh = 7.65 kWh, about $1.22 at 16 cents. One bulb is small; ten of them are not.',
          after: 'This is the kind of line your brief ends on: a change, a number, and what it saves.',
        },
      },
      {
        note: {
          prompt: 'Write your project question and your prediction: which three devices in your home use the most electricity?',
          example: 'Which three things use the most electricity at home? I predict the refrigerator, the space heater and the TV with its console.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your plan is the homework. Next lesson you start measuring, and the numbers will tell you how good your prediction was.' },
    ],
    recap: [
      'Power is a rate in watts. Energy is power times time. A kilowatt-hour is 1,000 W used for one hour, and that is what the bill counts.',
      'Convert watts to kilowatts first. Energy in kWh = kW × hours, and cost = kWh × your rate from the bill.',
      'A good project question can be answered with numbers. Write a prediction before you measure.',
      'Stay safe: plug-in devices and labels only. Hardwired loads are estimated from labels or the bill, never opened.',
    ],
    words: [
      { term: 'kilowatt-hour', means: 'the energy of 1,000 watts used for one hour; what the bill counts' },
      { term: 'baseline', means: 'your starting measurement, before you change anything' },
      { term: 'inventory', means: 'a list of every device, with its watts' },
      { term: 'prediction', means: 'a guess written down before you measure' },
    ],
    homework: {
      deed: 'Write the plan for your Home Energy Brief: inventory and prediction',
      how: '1. Write your question at the top of a page or file. 2. Make a table of at least ten plug-in devices you own, with the watts from each label (if it shows amps, multiply by 120). 3. For each, estimate hours of use a day, and compute kWh a day (kW × hours). 4. Write your prediction of the top three devices, then see which the table puts on top. 5. Find your electricity rate in cents per kWh on a recent bill or your utility’s website. The Department of Energy’s guide to estimating appliance energy use is a good helper. Labels only: touch no hardwired device.',
      link: 'https://www.energy.gov/energysaver/estimating-appliance-and-home-electronic-energy-use',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phys102-14',
    title: 'Project 2: measure the loads and keep a log',
    minutes: 14,
    goals: [
      'Use a plug-in watt meter correctly and read watts and kWh from it',
      'Measure a cycling device over a long time and turn the total into an average',
      'Keep a log whose numbers someone else could check',
    ],
    steps: [
      {
        say: 'Plans are cheap and data is valuable. Today you gather real numbers the way a lab does: the same method each time, written down as you go.',
        board: {
          title: 'PHYS 102 · Lesson 14: Project, step 2 of 4',
          lines: [
            'Measure with a plug-in watt meter',
            'Cycling devices: read kWh over time, not watts at once',
            'Standby: the quiet drain',
            'Log it as you go',
          ],
        },
      },
      {
        say: 'A plug-in watt meter sits between a device and the outlet. Many libraries and some utilities lend them, and they are inexpensive to buy.',
        board: {
          title: 'Reading the meter',
          lines: [
            'Watts: what the device draws right now',
            'kWh: the total since you last reset it',
            'Reset the kWh before each test',
            'Check its rating (often 15 A) and stay under it',
          ],
        },
      },
      { say: 'Plug the device into the meter and the meter into the wall. Never exceed the meter’s rating, and never use a damaged cord.' },
      { say: 'Cheap meters can read a little off, especially at very low watts, so treat a reading under one watt as approximate.' },
      {
        lab: {
          title: 'Metering a lamp',
          at: 0,
          intro: 'Come to the demonstration table. A lamp is plugged through a watt meter, and the demo clock runs fast so you can see hours pass.',
          steps: [
            {
              do: 'Switch the lamp on and read the meter',
              see: 'It reads 9.0 W, matching the bulb’s label. For simple devices the label is a good guide.',
            },
            {
              do: 'Work out one hour of use',
              ask: 'Nine watts for one hour is how much energy, in kWh?',
              replies: ['0.009 kWh', '0.09 kWh', '9 kWh'],
              right: 0,
              why: '9 W is 0.009 kW. For one hour, 0.009 × 1 = 0.009 kWh. That is 9 watt-hours.',
            },
            {
              do: 'Let the demo clock run 100 hours and read the kWh',
              see: 'The meter reads 0.90 kWh. That is 9 W × 100 h = 900 Wh, so the meter and the arithmetic agree.',
            },
            {
              do: 'Switch the lamp off; leave the charger plugged in',
              ask: 'The meter on the charger alone reads 0.3 W while no phone is attached. What is that called?',
              replies: ['Standby or idle draw', 'A broken meter', 'Induced voltage'],
              right: 0,
              why: 'Devices that are plugged in but not working can still draw a little. That is standby draw, small for each device but constant all year.',
            },
          ],
          record: 'In your own words: how did you check that the meter’s kWh matched your arithmetic?',
          after: 'Always check your meter once against a number you know. If it agrees, trust it for the rest of the project.',
        },
      },
      {
        say: 'Some devices cycle on and off by themselves, like a refrigerator. One reading tells you nothing, so let the meter run for a day or more.',
        board: {
          title: 'Your log table',
          lines: [
            'Device, and where it is plugged in',
            'Watts running, and watts in standby',
            'Time measured, and the kWh shown',
            'Average watts = kWh × 1,000 ÷ hours',
            'Date, and anything unusual that day',
          ],
        },
      },
      { say: 'You have now seen the three numbers that matter: watts right now, kWh over time, and standby draw. Everything in your log is one of those.' },
      {
        solve: {
          title: 'Averaging a refrigerator',
          prompt: 'A refrigerator is on a meter for exactly 3 days (72 hours), and the meter shows 3.0 kWh. What is its average power, in watts?',
          answer: 41.7,
          tolerance: 0.2,
          unit: 'W',
          hints: [
            'Convert kWh to Wh: 3.0 kWh = 3,000 Wh.',
            'Average power = energy ÷ time = 3,000 Wh ÷ 72 h.',
          ],
          solution: 'Energy = 3.0 kWh = 3,000 Wh. Average power = 3,000 ÷ 72 = 41.7 W. The compressor draws far more while it runs, but it is off much of the time. Check: 41.7 W × 24 h × 30 days = 30 kWh a month.',
          after: 'Use the average, not the peak. The bill counts energy, and the average carries the on and off times with it.',
        },
      },
      {
        check: {
          ask: 'Which measurement best shows how much a refrigerator uses?',
          replies: [
            'One reading of watts while the compressor is running',
            'One reading of watts while it is quiet',
            'The kWh the meter shows after a full day or more',
          ],
          right: 2,
          why: 'A fridge cycles, so a single moment can be high or near zero. The total kWh over a day or more averages those cycles together.',
        },
      },
      { say: 'Standby is the quiet drain. A TV, console, cable box or speaker can draw a few watts when "off". Meter them on and off, and write both numbers.' },
      { say: 'Notice the meter did the adding for us. We never had to watch the compressor, which is why a long measurement beats a quick one.' },
      { say: 'You do not have to meter everything. A brief that measures the biggest few devices and marks the rest as estimates is a good one.' },
      {
        solve: {
          title: 'The standby bill',
          prompt: 'A TV and a console draw 12 W together in standby, 20 hours a day, every day. How much energy is that in a year, in kWh?',
          answer: 87.6,
          tolerance: 0.5,
          unit: 'kWh',
          hints: [
            'Energy a day = 12 W × 20 h = 240 Wh.',
            'Over 365 days: 240 × 365 = 87,600 Wh. Divide by 1,000.',
          ],
          solution: 'Daily: 12 W × 20 h = 240 Wh. Yearly: 240 × 365 = 87,600 Wh = 87.6 kWh, which is about $14 at 16 cents. Small, but it buys nothing.',
          after: 'Whether that is worth fixing is your call. The brief just tells you what the number is.',
        },
      },
      {
        say: 'Good data habits make a project believable. These are the same ones scientists and technicians use, and they cost nothing.',
        board: {
          title: 'Data habits',
          lines: [
            'Write the number the moment you read it',
            'Always write the unit',
            'Note the date, time and device settings',
            'Photograph the meter display',
            'Do not tidy up odd readings: note them',
          ],
        },
      },
      {
        check: {
          ask: 'One reading in your log is far higher than the rest for the same device. What should you do?',
          replies: [
            'Delete it, since it looks wrong',
            'Keep it, note when it happened, and check if something changed, such as a setting',
            'Average it in without saying anything',
          ],
          right: 1,
          why: 'An odd reading may be a real event, like a defrost cycle, or a mistake. Keeping it with a note lets you work out which. Deleting it hides the evidence.',
        },
      },
      { say: 'Hardwired loads, like an oven, furnace or water heater, are not yours to meter. Use their labels, mark them as estimates, and check against the bill.' },
      {
        explain: {
          ask: 'In your own words: why do you measure a refrigerator for a day or more instead of reading it once?',
          look: ['cycle', 'average', 'kWh', 'time'],
          model: 'A refrigerator turns on and off, so one reading could be high or near zero. If I read the kWh over a day or more and divide by the hours, I get a true average.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Gather your data this week. Next lesson, you test it against the bill, and then change one thing.' },
    ],
    recap: [
      'A plug-in watt meter shows watts now and total kWh since reset. Check its rating, reset it before each test, and check it once against a known number.',
      'For a device that cycles, run the meter a day or more and compute average power = kWh × 1,000 ÷ hours.',
      'Standby draw is small but constant. Meter a device both on and off and log both numbers.',
      'Log the number, unit, date and settings as you go. Keep odd readings and note them. Estimate hardwired loads from labels.',
    ],
    words: [
      { term: 'watt meter', means: 'a plug-in meter that shows a device’s watts and its energy in kWh' },
      { term: 'standby draw', means: 'power a device uses while plugged in but off or idle' },
      { term: 'average power', means: 'total energy divided by the time it took' },
      { term: 'duty cycle', means: 'the share of time a device is actually running' },
      { term: 'log', means: 'a written record of readings, taken as you go' },
    ],
    homework: {
      deed: 'Measure at least six devices and log them, including standby',
      how: '1. Borrow or buy a plug-in watt meter (many libraries lend them) or use labels where you cannot meter. 2. Check it against a lamp whose watts you know. 3. For at least six plug-in devices, record watts running and in standby. 4. For your refrigerator or another cycling device, leave the meter on for a day or more and compute the average watts. 5. Photograph at least two meter displays and keep the log table. Never meter a hardwired appliance or exceed the meter’s rating.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phys102-15',
    title: 'Project 3: check it against the bill and test one change',
    minutes: 13,
    goals: [
      'Check your device totals against the kWh on your bill and read the gap',
      'Run sanity checks on units and size before you trust a number',
      'Test one change with a fair before-and-after measurement',
    ],
    steps: [
      {
        say: 'A number you have not checked is a guess with decimals. Today you test your work three ways: the bill, common sense, and an experiment.',
        board: {
          title: 'PHYS 102 · Lesson 15: Project, step 3 of 4',
          lines: [
            'Check one: your total against the bill',
            'Check two: common sense on every number',
            'Check three: change one thing and measure again',
            'Then say how sure you are',
          ],
        },
      },
      { say: 'Check one: add up each device’s monthly kWh and compare it with the bill. They will not match, and that is fine, since the gap is information.' },
      {
        say: 'Take the bill’s total, subtract your list’s total, and divide by the bill. That fraction is the energy you have not yet explained.',
        board: {
          title: 'Reconcile with the bill',
          lines: [
            'List total = sum of every device’s kWh a month',
            'Bill = kWh shown on your last bill',
            'Gap = bill − list total',
            'Unexplained share = gap ÷ bill',
          ],
        },
      },
      { say: 'Gaps come from hardwired loads you did not list, devices you forgot, and hours you guessed. A gap of a quarter or third is common at first.' },
      {
        solve: {
          title: 'How much is unexplained?',
          prompt: 'Your devices add up to 14 kWh a day, which is 420 kWh over a 30-day month. Your bill for that month says 600 kWh. What percent of the bill is not explained by your list?',
          answer: 30,
          unit: 'percent',
          hints: [
            'The gap is 600 − 420 = 180 kWh.',
            'Divide the gap by the bill: 180 ÷ 600, then convert to a percent.',
          ],
          solution: 'Gap = 600 − 420 = 180 kWh. Share = 180 ÷ 600 = 0.30, which is 30 percent. Likely sources: the water heater, heating or cooling, and devices missing from the list.',
          after: 'Your brief should say this plainly: "my list explains 70 percent of the bill".',
        },
      },
      {
        say: 'Check two is common sense. Work out the largest value a number could possibly have, and see if yours is close. It must pass before you show anyone.',
        board: {
          title: 'The sanity checklist',
          lines: [
            'Units: watts or kilowatts? hours or days?',
            'Per day, or per month? Say which in the table',
            'Is the hours estimate possible? (There are 24 a day.)',
            'Is the size believable next to a similar device?',
          ],
        },
      },
      {
        check: {
          ask: 'Your table says a phone charger uses 40 kWh a month. A charger draws at most about 5 W. Is that number sensible?',
          replies: [
            'Yes, chargers use a lot',
            'No: 5 W for 720 hours is only about 3.6 kWh, so a unit slipped',
            'Yes, because it runs all month',
          ],
          right: 1,
          why: 'At 5 W for 720 hours the most it could use is 3,600 Wh, about 3.6 kWh. A 40 kWh result means a unit or a power of ten slipped, which is worth finding before the report goes out.',
        },
      },
      {
        say: 'Check three is the experiment. Pick the one change with the best chance, such as an LED bulb, a power-strip switch for standby, or a lower brightness.',
      },
      {
        say: 'Measure the before for at least a day, make the change, then measure the after for the same length, under similar conditions. One change at a time.',
      },
      {
        check: {
          ask: 'Your "before" day was a cool Monday and your "after" day a hot Saturday with guests. What is the problem with the comparison?',
          replies: [
            'Nothing: any two days will do',
            'The days differ in more than the change, so the result may show the weather and the guests',
            'The comparison is better with two different weeks',
          ],
          right: 1,
          why: 'A fair comparison changes only one thing. If the weather and usage differ too, you cannot tell which one caused the difference.',
        },
      },
      { say: 'Powers of ten are the usual culprit. If a number looks off by a thousand, check watts against kilowatts first.' },
      { say: 'A third unexplained is not a failure. It tells your reader where the rest of the energy goes, and that is a finding in itself.' },
      {
        solve: {
          title: 'Does it pay back?',
          prompt: 'A $15 power strip with a switch cuts standby use by an amount that saves about $30 a year. How many months will it take to pay for itself?',
          answer: 6,
          unit: 'months',
          hints: [
            '$30 a year is $30 ÷ 12 = $2.50 a month.',
            'Months to pay back = $15 ÷ $2.50 per month.',
          ],
          solution: 'Savings per month = $30 ÷ 12 = $2.50. Payback = $15 ÷ $2.50 = 6 months. After that, it saves $2.50 a month. A cost that pays back in under a year is easy to justify.',
          after: 'A payback time is one of the most useful numbers an energy report can give.',
        },
      },
      { say: 'Write down the one thing most likely to make your result wrong, such as a hot week or a guest. A reader trusts you more for saying it.' },
      {
        say: 'Last, say how sure you are. Real measurements have a spread, so give a range, not a false decimal. Fifteen kWh, give or take two, is honest.',
        board: {
          title: 'Saying how sure you are',
          lines: [
            'Give a range: about 15 kWh, give or take 2',
            'Say what you measured and what you only estimated',
            'Say what could make the answer wrong',
            'A modest claim that holds beats a bold one that fails',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why check your list against the bill, and what does a gap between them tell you?',
          look: ['bill', 'gap', 'missing', 'estimate'],
          model: 'The bill is the real total, so my list should come close to it. A gap shows what I missed, like hardwired loads, forgotten devices or wrong hours, and I can say how much of my use is still unexplained.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You now have a checked set of numbers and one tested change. Next lesson you finish the brief and learn to show it.' },
    ],
    recap: [
      'Compare your device total with the bill’s kWh. The unexplained share is gap ÷ bill, and it points to loads you missed.',
      'Sanity-check every number for units, per day versus per month, possible hours and believable size.',
      'Test one change with a fair before and after: same length, similar conditions, only one thing different.',
      'Give a range, say what you measured and what you only estimated, and make a claim that you can defend.',
    ],
    words: [
      { term: 'reconcile', means: 'to compare two sets of numbers and explain the difference' },
      { term: 'sanity check', means: 'a quick test that a number is the right size' },
      { term: 'payback time', means: 'how long a saving takes to cover what a change costs' },
      { term: 'fair test', means: 'a comparison where only one thing is different' },
    ],
    homework: {
      deed: 'Check your list against your bill and test one change before and after',
      how: '1. Find the kWh on your latest bill and compare it with your list’s total, scaled to the same number of days the bill covers (often 28 to 33).  Write the gap and the unexplained share. 2. Check three numbers in your table with the sanity checklist (units, hours, size). 3. Pick one safe change: an LED bulb, a switched power strip for standby, or lower brightness. 4. Measure the same device or group for a day before and a day after, under similar conditions. 5. Write the before, after, saving in kWh and dollars, and a payback time if the change costs money.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phys102-16',
    title: 'Project 4: finish the brief, show it, and what comes next',
    minutes: 14,
    goals: [
      'Turn your numbers into a one-page brief that leads with the finding',
      'Describe the project truthfully on a résumé and in an interview',
      'Name two next steps in physics and electricity worth taking',
    ],
    steps: [
      {
        say: 'A project is finished when someone else can read it in two minutes and trust it. Today you make the one-page brief and learn to show it.',
        board: {
          title: 'PHYS 102 · Lesson 16: Project, step 4 of 4',
          lines: [
            'The one-page brief',
            'The résumé line and the interview story',
            'Where to keep it and show it',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Here is the page. The first line is the finding. Everything below it exists to make the finding believable.',
        board: {
          title: 'The one-page Home Energy Brief',
          lines: [
            '1. Headline: the finding, with a number, in one sentence',
            '2. Chart: kWh a month by device, largest first',
            '3. The change: before, after, saving, payback',
            '4. Method: how measured, what was only estimated',
            '5. Next step: what you will do or check next',
          ],
        },
      },
      { say: 'Lead with the finding, since your reader may stop after one sentence. "My list explains 70 percent of my bill" beats "I did a study".' },
      { say: 'A bar chart sorted from largest to smallest shows the top three at a glance. Label the axis with its unit, kWh a month, and leave the decoration out.' },
      { say: 'Say what you did not do, too. A short line on the limits, such as hardwired loads being estimated, makes the rest of the page believable.' },
      {
        solve: {
          title: 'The saving, in percent',
          prompt: 'Your measured use of a group of devices falls from 18.0 kWh a month to 15.3 kWh a month after your change. By what percent did it fall?',
          answer: 15,
          unit: 'percent',
          hints: [
            'The saving is 18.0 − 15.3 = 2.7 kWh a month.',
            'Percent = saving ÷ the before value × 100 = 2.7 ÷ 18.0 × 100.',
          ],
          solution: 'Saving = 18.0 − 15.3 = 2.7 kWh. Percent = 2.7 ÷ 18.0 = 0.15, which is 15 percent. Always take the percent of the before value.',
          after: 'Quote it as "2.7 kWh a month, 15 percent", both the amount and the share.',
        },
      },
      {
        check: {
          ask: 'Which headline is best for the top of your brief?',
          replies: [
            'An energy study of my home',
            'Standby power was 9% of my use; a switched strip cut 2.7 kWh a month',
            'I learned a lot about electricity',
          ],
          right: 1,
          why: 'It gives the finding and the number in one sentence. The other two tell the reader nothing they can check.',
        },
      },
      {
        code: {
          title: 'Write the headline paragraph',
          kind: 'write',
          prompt: 'Write the opening of your brief in two to four sentences: what you measured, the biggest finding with a number, and the change with its saving. If you have none yet, use these: 14 devices, standby 9% of use, a power-strip switch cut use from 18.0 to 15.3 kWh a month (2.7 kWh).',
          starter: 'I think my electricity use is kind of high, and maybe I could save some.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Uses the unit kWh', uses: 'kWh' },
            { name: 'Names standby power', uses: 'standby', flags: 'i' },
            { name: 'States the 2.7 kWh saving', uses: '2\\.7' },
            { name: 'No hedging like "I think" or "maybe"', lacks: '\\b(I think|maybe|kind of|sort of)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: what you measured and how. Sentence two: the biggest finding, with its number.',
            'Sentence three: the change and the saving, in kWh, from before to after. Leave out words like "maybe".',
          ],
          solution: 'I measured 14 devices in my home with a plug-in watt meter over one week. Standby power was 9% of my use, and the TV and game console were the biggest part. Switching them off at a power strip cut my use by 2.7 kWh a month, from 18.0 kWh to 15.3 kWh.',
          review: 'Look for a finding with a number first, the unit kWh, the change and its saving, and no hedging. It should read as measured and plain.',
          after: 'That is a headline a manager would read twice. It states what you did, what you found and what changed.',
        },
      },
      {
        say: 'Now the résumé. One bullet, with a verb, the work, and a number. Use only numbers that are yours, because someone may ask you about every one.',
        board: {
          title: 'The résumé line',
          lines: [
            '"Measured the electricity use of 14 household devices',
            ' with a plug-in watt meter; found standby was 9% of use;',
            ' cut 2.7 kWh a month (15%) with one change."',
            'Only claim what you measured and can explain',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story in four parts: the question, what you did, what surprised you, and what you changed. Say the number first.' },
      { say: 'Keep it. Put the brief, the chart and your log in a folder, and share it where it fits: a portfolio page, an email to a landlord or a class post.' },
      { say: 'It does not need to be perfect. A real, small, honest project beats a grand plan nobody finished.' },
      { say: 'Show it to one person and ask for one question. Add the answer to the brief. A question you could not answer is exactly where to look next.' },
      {
        say: 'What next? Physics II leads two ways. One is more physics, the other is the trades and engineering that apply it.',
        board: {
          title: 'Where this leads',
          lines: [
            'PHYS 201: waves, light and heat',
            'Circuits and electronics courses (electrical engineering)',
            'Electrician apprenticeships: licensed state by state',
            'Energy-audit training; the Fundamentals of Engineering exam',
          ],
        },
      },
      {
        check: {
          ask: 'You are asked in an interview to explain the project. Which opening is best?',
          replies: [
            'I read a lot about energy and it was interesting',
            'I wanted to know where my home’s power goes, so I metered 14 devices',
            'I did a project, and it is on my laptop',
          ],
          right: 1,
          why: 'It names the question, the method and a number in one breath. The listener can ask a real follow-up, which is what a good story invites.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé bullet for the project, using only your own numbers, and one question you want to answer next.',
          example: 'Measured the electricity use of 12 devices with a plug-in watt meter; found the largest was the refrigerator at 38 kWh a month. Next: is the old one worth replacing?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is Physics II, from a charged rod to a measured home. You can now read a label, find a number and defend it. I am proud of this class.' },
    ],
    recap: [
      'A good brief leads with the finding and a number, then a sorted chart, the change with its saving, how you measured, and what is next.',
      'Percent saved is the saving divided by the before value. Quote both the amount and the share.',
      'On a résumé, use one bullet with a verb, the work and a number of your own. In an interview, tell the question, method, surprise and change.',
      'Keep the project and show it to a real person. Their question points to the next thing to learn.',
    ],
    words: [
      { term: 'headline finding', means: 'the main result, stated with a number, at the top' },
      { term: 'portfolio', means: 'a collection of your work that you can show' },
      { term: 'résumé bullet', means: 'one line saying what you did, with a result' },
      { term: 'caveat', means: 'a limit on how far a result can be trusted' },
    ],
    homework: {
      deed: 'Finish and show the one-page Home Energy Brief',
      how: '1. Write the page: headline with a number, a bar chart of kWh a month by device (largest first, units on the axis), the change and its saving, your method and what was only estimated, and one next step. 2. Save it as a PDF or a shared page. 3. Write one résumé bullet and a 30-second spoken version, and record the spoken one on your phone. 4. Show the brief to one person, ask for one question, and add the answer. 5. Keep the brief, your log and the chart together in one folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A glass rod rubbed with silk repels a hanging, charged ball. Which must be true of the ball?',
    replies: ['It is neutral', 'It carries the opposite charge to the rod', 'It carries the same sign of charge as the rod', 'It is a conductor'],
    right: 2,
    why: 'Only like charges repel. A neutral ball would be attracted and an opposite charge would attract. The ball’s sign matches the rod’s.',
  },
  {
    ask: 'Two charges exert a force F on each other. If the distance between them triples, what is the new force?',
    replies: ['F ÷ 9', 'F ÷ 3', '9F', '3F'],
    right: 0,
    why: 'The force goes as 1/r². Triple the distance and r² is nine times bigger, so the force is F ÷ 9.',
  },
  {
    ask: 'An electric field of 500 N/C acts on a charge of 2.0 × 10⁻⁶ C. What is the force on the charge?',
    replies: ['2.5 × 10⁸ N', '1.0 × 10⁻³ N', '4.0 × 10⁻⁹ N', '250 N'],
    right: 1,
    why: 'F = qE = 2.0 × 10⁻⁶ × 500 = 1.0 × 10⁻³ N. A field that big only gives a tiny push to a microcoulomb.',
  },
  {
    ask: 'A 12 V battery is connected across a 24 Ω resistor. What current flows?',
    replies: ['288 A', '2.0 A', '12 A', '0.50 A'],
    right: 3,
    why: 'I = V ÷ R = 12 ÷ 24 = 0.50 A. Multiplying 12 by 24 gives 288, which has the wrong units.',
  },
  {
    ask: 'A 1,500 W space heater runs on a 120 V outlet. About how much current does it draw?',
    replies: ['12.5 A', '0.08 A', '180,000 A', '1,380 A'],
    right: 0,
    why: 'I = P ÷ V = 1,500 ÷ 120 = 12.5 A. That is most of what a 15 A household breaker allows, so do not run much else on the same circuit.',
  },
  {
    ask: 'Two identical bulbs are wired in series to a battery. One bulb burns out and opens a gap in its filament. What happens to the other bulb?',
    replies: ['It glows brighter', 'It stays the same', 'It goes out too', 'It glows dimmer but stays on'],
    right: 2,
    why: 'In series there is only one path. A gap anywhere stops the current in every part of the chain, so both go dark.',
  },
  {
    ask: 'A 3.0 Ω and a 6.0 Ω resistor are connected in parallel. What is their total resistance?',
    replies: ['4.5 Ω', '2.0 Ω', '9.0 Ω', '18 Ω'],
    right: 1,
    why: '1/R = 1/3 + 1/6 = 1/2, so R = 2.0 Ω. In parallel the total is always smaller than the smallest branch.',
  },
  {
    ask: 'An electron moves through a magnetic field at a right angle to it. What does the magnetic force do to its speed?',
    replies: ['Speeds it up', 'Slows it down', 'It stops it', 'It changes only its direction, not its speed'],
    right: 3,
    why: 'The force is always perpendicular to the velocity, so it does no work. It turns the electron along a circle at constant speed.',
  },
  {
    ask: 'A bar magnet is held still inside a coil. What does the meter on the coil read?',
    replies: ['A large steady current', 'Zero', 'A current that grows', 'A current that alternates'],
    right: 1,
    why: 'Induced voltage needs a changing flux. A magnet held still gives a steady flux, however strong, so the meter reads zero.',
  },
  {
    ask: 'A radio wave has a frequency of 3.0 × 10⁷ Hz. What is its wavelength? (c = 3.0 × 10⁸ m/s)',
    replies: ['10 m', '0.10 m', '9.0 × 10¹⁵ m', '1.0 m'],
    right: 0,
    why: 'λ = c ÷ f = 3.0 × 10⁸ ÷ 3.0 × 10⁷ = 10 m. A lower frequency than FM radio means a longer wave.',
  },
  {
    ask: 'Two equal positive charges sit 0.40 m apart. What is the net electric field at the point exactly halfway between them?',
    replies: [
      'Twice the field of one charge',
      'Equal to the field of one charge',
      'Zero: the two fields point opposite ways and cancel',
      'It points toward one of the charges',
    ],
    right: 2,
    why: 'At the midpoint each charge pushes a test charge away from itself, in opposite directions and with equal strength. The two fields cancel exactly.',
  },
  {
    ask: 'A 16 V battery drives a 6.0 Ω resistor in series with a 6.0 Ω and a 3.0 Ω resistor in parallel. What current does the battery supply?',
    replies: ['2.0 A', '2.7 A', '1.1 A', '4.0 A'],
    right: 0,
    why: 'The parallel pair is 2.0 Ω, so the total is 6.0 + 2.0 = 8.0 Ω. Current = 16 ÷ 8.0 = 2.0 A. Ignoring the parallel part would give 2.7 A.',
  },
  {
    ask: 'A 10 W standby load runs all day, every day, for a year. About how much energy is that?',
    replies: ['0.24 kWh', '8.8 kWh', '876 kWh', '87.6 kWh'],
    right: 3,
    why: '10 W × 24 h × 365 days = 87,600 Wh, which is 87.6 kWh. Small devices add up because they never stop.',
  },
  {
    ask: 'A 10 V supply feeds two 10 kΩ resistors in series. A 10 kΩ device is then connected across the lower resistor. What is the voltage across it now?',
    replies: ['5.0 V', '3.3 V', '2.5 V', '6.7 V'],
    right: 1,
    why: 'The device in parallel makes the lower part 5.0 kΩ. The divider gives 10 × 5.0 ÷ (10 + 5.0) = 3.3 V, down from 5.0 V. A load pulls a divider’s output down.',
  },
  {
    ask: 'A coil of 50 turns sees its magnetic flux change by 0.0040 Wb in 0.10 s. What voltage is induced?',
    replies: ['0.020 V', '0.20 V', '2.0 V', '20 V'],
    right: 2,
    why: 'emf = N ΔΦ ÷ Δt = 50 × 0.0040 ÷ 0.10 = 2.0 V. The turns multiply the rate of change of flux.',
  },
  {
    ask: 'A 1,500 W space heater runs for hours on a U.S. 15 A circuit at 120 V. What is the problem?',
    replies: [
      'It draws 12.5 A, above the 12 A limit for a load running 3 hours or more',
      'It draws 1.25 A, so it is fine',
      'It draws 180 A and would melt the wires',
      'Nothing: breakers protect only the appliance',
    ],
    right: 0,
    why: 'I = P ÷ V = 1,500 ÷ 120 = 12.5 A. A load that runs 3 hours or more should stay under 80% of the 15 A breaker, which is 12 A. Heaters are best on their own circuit.',
  },
  {
    ask: 'A red LED with a forward voltage of 2.0 V should run at 20 mA from a 12 V supply. What series resistor does the formula give?',
    replies: ['100 Ω', '600 Ω', '700 Ω', '500 Ω'],
    right: 3,
    why: 'The resistor takes 12 − 2.0 = 10 V. R = 10 ÷ 0.020 = 500 Ω. Forgetting the LED’s voltage gives 600 Ω.',
  },
  {
    ask: 'In an open room you move a laptop from 2 m to 4 m from the router. Ignoring walls, what happens to the received power?',
    replies: ['It falls to half', 'It falls to one quarter', 'It stays the same', 'It falls to one eighth'],
    right: 1,
    why: 'Power falls as 1 ÷ r². Twice the distance means four times less power, a quarter of what it was, which is about 6 dB lower.',
  },
  {
    ask: 'A power bank is labeled 20,000 mAh, and its cells are 3.7 V. How much energy does it hold?',
    replies: ['5.4 Wh', '20 Wh', '74 Wh', '7,400 Wh'],
    right: 2,
    why: '20,000 mAh is 20 Ah. Energy = 3.7 V × 20 Ah = 74 Wh. mAh alone is not energy until you know the voltage.',
  },
  {
    ask: 'Your device list adds up to 300 kWh a month, but your bill says 450 kWh. What is the most likely explanation?',
    replies: [
      'The utility’s meter is off by a third',
      'Your list missed loads, such as hardwired ones and standby, or guessed hours too low',
      'Energy is conserved, so the two must match exactly',
      'The bill counts voltage, not energy',
    ],
    right: 1,
    why: 'The bill is the real total. A gap usually means loads you did not list or hours you under-guessed. Naming the unexplained share, here one third, is part of an honest report.',
  },
];
