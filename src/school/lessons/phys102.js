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
];
