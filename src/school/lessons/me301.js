// ME 301 — Machine Design. Professor Aylin Demirtas, the Machine Shop (the
// Foundry, Coppercrown). Sizing a part with a factor of safety, fatigue,
// shafts and bearings, gears and bolted joints. Its stations: 0 the
// demonstration table (and the gear wall), 1 the lathe (Hollis), 2 the test
// bench (Priyanka). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'me301-1',
    title: 'Stress, Strength and the Factor of Safety',
    minutes: 13,
    goals: [
      'Size a rod or a pin from a load, a yield strength and a factor of safety',
      'Choose a sensible factor of safety for the job',
      'Explain what a stress concentration does and when it matters',
    ],
    steps: [
      {
        say: 'Welcome to the Machine Shop. This is my father’s micrometer. In this class every number gets measured, and every part gets sized on purpose.',
        board: {
          title: 'ME 301 · Lesson 1: Sizing a part',
          lines: [
            'Given the load, how big must the part be?',
            'Stress, strength and allowable stress',
            'The factor of safety, and why 1.0 is never enough',
            'Stress concentrations: holes, notches and corners',
          ],
        },
      },
      { say: 'In Mechanics of Materials you were handed a part and asked for its stress. A designer faces the reverse: given the load, how big must the part be?' },
      {
        say: 'Stress is force over area. A tension rod sees normal stress. A pin sees shear stress. Failure begins when stress reaches the material’s strength.',
        board: {
          title: 'Stress and strength',
          lines: [
            'Normal stress   σ = F / A',
            'Shear stress    τ = F / A (area cut through)',
            'Yield strength  Sy: where permanent bending starts',
            'Ductile steel: design so σ stays below Sy',
          ],
        },
      },
      { say: 'Yield is the practical limit. A bracket that bends and stays bent has failed, even if it never snaps. So we compare stress with the yield strength.' },
      {
        say: 'But never right up to the limit. The factor of safety, n, is the strength divided by the stress you expect. Design for n well above 1.',
        board: {
          title: 'Factor of safety',
          lines: [
            'n = strength / actual stress',
            'Allowable stress = Sy / n',
            'Size the part so stress = allowable stress',
            'Required area:   A = F · n / Sy',
          ],
        },
      },
      { say: 'Why not n = 1? Because loads are guesses, no two bars of steel are quite alike, machining leaves dimensions off, and parts rust and wear.' },
      {
        check: {
          ask: 'A strap breaks at 10 kN and carries a 2.5 kN load. What is its factor of safety?',
          replies: ['0.25', '4.0', '7.5', '12.5'],
          right: 1,
          why: 'n = strength ÷ load = 10 ÷ 2.5 = 4.0. Dividing the other way gives 0.25, which would mean the strap fails.',
        },
      },
      { say: 'How big should n be? Roughly 1.25 to 1.5 where loads and material are very well known, 2 to 3 for ordinary work, and more for the untested.' },
      { say: 'It also depends on the cost of failure. Airliner structure is designed to a factor of 1.5 on the worst load it should see, because margin is weight.' },
      {
        check: {
          ask: 'Which part deserves the largest factor of safety?',
          replies: ['A shelf bracket holding books you weighed', 'A passenger elevator cable', 'A test-bench clamp used once', 'A prototype bike basket'],
          right: 1,
          why: 'Large factors go where loads are uncertain and failure could kill. An elevator cable carries people, takes shock loads, and wears.',
        },
      },
      {
        say: 'Here is a full design. A tie rod carries 30 kN. The steel has Sy = 350 MPa, and we choose n = 2. Watch the units: N over mm² gives MPa.',
        board: {
          title: 'Size a tie rod',
          lines: [
            'Allowable = 350 / 2 = 175 MPa',
            'A = 30,000 N / 175 = 171.4 mm²',
            'd = √(4A/π) = √218.2 = 14.8 mm',
            'Round UP to a stock size: 15 mm',
          ],
        },
      },
      { say: 'Notice the last line. You round up to the next standard size, never down. And a real shop stocks 15 mm bar, so that is a part you can actually buy.' },
      {
        say: 'Pins are loaded in shear, and a pin through a clevis is cut in two places at once: double shear. Twice the area carries the load.',
        board: {
          title: 'A pin in double shear',
          lines: [
            'τ = F / (2A)',
            '10 mm pin, F = 8 kN: A = 78.5 mm²',
            'τ = 8000 / 157.1 = 50.9 MPa',
            'Shear yield ≈ 0.58 Sy = 0.58 (350) = 203 MPa',
            'n = 203 / 50.9 ≈ 4.0',
          ],
        },
      },
      {
        check: {
          ask: 'A 12 mm pin (area 113 mm²) in double shear carries 10 kN. What is the shear stress?',
          replies: ['88.5 MPa', '44.2 MPa', '22.1 MPa', '8.8 MPa'],
          right: 1,
          why: 'Two cut areas carry the load: 10,000 ÷ (2 × 113) = 44.2 MPa. 88.5 MPa is single shear, which forgets the second cut.',
        },
      },
      {
        say: 'One more idea. A hole, a notch or a sharp corner crowds the force lines together, and stress peaks there. Peak stress = Kt × the average stress.',
        board: {
          title: 'Stress concentration',
          lines: [
            'σmax = Kt · σnominal',
            'Small hole in a wide plate in tension: Kt ≈ 3',
            'Sharp corners are worse; generous radii are better',
            'Ductile metal, one steady load: usually ignored',
            'Brittle metal or repeated loads: always counted',
          ],
        },
      },
      {
        lab: {
          title: 'Pulling bars at the test bench',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has two steel flat bars, and this machine pulls until something gives.',
          steps: [
            {
              do: 'Pull the plain bar',
              see: 'The dial climbs steadily. The needle stalls at the yield point and creeps up as the steel work-hardens. Then the bar necks like taffy, the load falls, and it breaks in a cup-and-cone.',
            },
            {
              do: 'Read the yield load',
              ask: 'The bar is 10 mm wide and 5 mm thick, with Sy = 250 MPa. About what load does it yield at?',
              replies: ['12.5 kN', '1.25 kN', '2.5 kN', '50 kN'],
              right: 0,
              why: 'Area = 10 × 5 = 50 mm². Load = 250 MPa × 50 mm² = 12,500 N = 12.5 kN. Always convert units first and check that the answer is sensible.',
            },
            {
              do: 'Pull the bar with a 4 mm hole',
              ask: 'The hole leaves 6 mm × 5 mm = 30 mm² of steel. About what load yields the whole section?',
              replies: ['12.5 kN', '7.5 kN', '4.2 kN'],
              right: 1,
              why: 'Steel at the hole’s edge yields first, but ductile steel flows and passes the load on. The whole section gives way near Sy × net area = 250 × 30 = 7.5 kN.',
            },
            {
              do: 'Snap the notched chalk stick',
              see: 'Priyanka pulls a notched piece of brittle chalk. With no yielding to relieve it, it snaps cleanly at the notch at a load far below what its plain area suggests.',
            },
            {
              do: 'Compare the two failures',
              ask: 'Where do you apply the stress concentration factor in a static design?',
              replies: ['Always, on every metal part', 'Mainly to brittle parts and repeated loads', 'Never, since holes do not matter'],
              right: 1,
              why: 'Ductile metal under a steady load forgives a notch by yielding a little. Brittle material cannot, and repeated loads grow cracks from notches. That is next lesson.',
            },
          ],
          record: 'In your own words: why did the hole in the steel bar matter less than the notch in the chalk?',
          after: 'Priyanka’s rule: when the math says 900 pounds and the part lets go early, the math missed something. Hunt for the notch.',
        },
      },
      { say: 'Now you try one. The numbers are different from mine, but the method is the same: allowable stress, then area, then diameter.' },
      {
        solve: {
          title: 'Size a hanging rod',
          prompt: 'A round steel rod hangs a 20 kN load. Its yield strength is 250 MPa and you choose n = 2.5. What is the smallest diameter that works, in mm? Use `A = πd²/4`.',
          answer: 15.96,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Allowable stress = 250 / 2.5 = 100 MPa. Then A = F / allowable, using newtons and mm².',
            'A = 20,000 N / 100 MPa = 200 mm². Now solve πd²/4 = 200 for d.',
          ],
          solution: 'Allowable = 250 / 2.5 = 100 MPa. A = 20,000 / 100 = 200 mm². d = √(4 × 200 / π) = √254.6 = 15.96 mm. In practice you would buy 16 mm rod.',
          after: 'About 16 mm. A 20 mm rod would have a factor near 3.9. Bigger is safer, but also heavier and dearer. Design is that trade.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how do you size a rod from a load, and what is the factor of safety for?',
          example: 'Allowable stress is yield over n. Area is load over allowable stress. Then round up to a stock size. n covers unknown loads, material scatter and wear.',
        },
      },
      { say: 'Every part on every machine in this room was sized that way, first. Next time: what happens when the load does not stay still.' },
    ],
    recap: [
      'Size a part by allowable stress = Sy / n, then A = F / allowable. Round up to a stock size.',
      'The factor of safety covers unknown loads, material scatter and wear. It grows with the cost of failure.',
      'A pin in double shear has twice the area: τ = F / 2A.',
      'Holes and sharp corners raise stress by Kt. It is critical for brittle parts and repeated loads.',
    ],
    words: [
      { term: 'factor of safety', means: 'strength divided by the stress a part actually sees; always above 1' },
      { term: 'allowable stress', means: 'the strength divided by the factor of safety; the most stress you design for' },
      { term: 'yield strength', means: 'the stress at which a metal begins to bend permanently' },
      { term: 'double shear', means: 'a pin cut in two places at once, so two areas carry the load' },
      { term: 'stress concentration', means: 'a local peak of stress at a hole, notch or corner' },
      { term: 'net area', means: 'the cross-section left after a hole is taken out' },
    ],
    homework: {
      deed: 'Find the rated load on something and compute its safety factor',
      how: 'Find a ratchet strap or cargo strap tag (it lists break strength and working load limit), a carabiner (rated in kN), or a hoist. Divide the breaking strength by the working load. Straps are usually rated with a factor near 3. Write down what you found and why a designer might choose it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'me301-2',
    title: 'Fatigue: Why Parts Break After a Million Cycles',
    minutes: 14,
    goals: [
      'Describe a stress cycle with its mean and alternating stress',
      'Estimate a corrected endurance limit for a real part',
      'Use the Goodman line to find a safety factor or a safe stress swing',
    ],
    steps: [
      {
        say: 'Last time we sized a part to survive one load. Today it is a million loads. Look at the broken axle on the wall. It did not snap in one go.',
        board: {
          title: 'ME 301 · Lesson 2: Fatigue',
          lines: [
            'Failure from repeated stress below yield',
            'The stress cycle: mean and alternating',
            'The endurance limit, and what weakens it',
            'The Goodman line: safe combinations',
          ],
        },
      },
      { say: 'Fatigue is damage that builds with every cycle. A tiny crack starts at a flaw and grows a little each time. Then the part left over breaks suddenly.' },
      { say: 'The ripples on that axle’s break are the crack’s growth rings, called beach marks. Most parts that fail in service fail this way, not by one overload.' },
      { say: 'It gives little warning. In the 1950s the first jet airliner, the Comet, cracked from fatigue at the corners of its cabin cutouts. Several crashed.' },
      { say: 'Later airliners got rounded windows. And cycles add up fast: a shaft at 1800 rpm sees a million turns in under ten hours.' },
      {
        say: 'To describe a cycle, use its two pieces: the steady part, the mean stress, and the swing around it, the alternating stress.',
        board: {
          title: 'The stress cycle',
          lines: [
            'σm = (σmax + σmin) / 2     mean',
            'σa = (σmax − σmin) / 2     alternating',
            'Example: 150 and 50 MPa → σm = 100, σa = 50',
            'Fully reversed (+ then −): σm = 0',
          ],
        },
      },
      {
        check: {
          ask: 'A part’s stress cycles between +120 MPa and −40 MPa. What are σm and σa?',
          replies: ['σm = 80, σa = 40', 'σm = 40, σa = 80', 'σm = 0, σa = 120', 'σm = 80, σa = 120'],
          right: 1,
          why: 'Mean = (120 − 40) / 2 = 40. Alternating = (120 + 40) / 2 = 80. The swing from −40 to +120 is 160 wide, so half of it is 80.',
        },
      },
      {
        say: 'Test samples are cycled at one stress until they break, and the results plot as an S–N curve. For steel the curve flattens near a million cycles.',
        board: {
          title: 'The S–N curve',
          lines: [
            'Stress amplitude S against cycles to fail N (log scale)',
            'Steel: flattens near 10⁶ cycles, the endurance limit Se',
            'Below Se: effectively infinite life',
            'Aluminum has no flat part: quote its strength at ~5×10⁸',
          ],
        },
      },
      {
        say: 'A polished lab bar of steel has an endurance limit near half its tensile strength. A real part is weaker, so we multiply by correction factors.',
        board: {
          title: 'The real endurance limit',
          lines: [
            'Lab bar:  Se′ ≈ 0.5 Sut  (steel, Sut up to ~1400 MPa)',
            'Part:     Se = ka · kb · kc · … · Se′',
            'ka surface finish: ground > machined > forged',
            'kb size: bigger parts are weaker',
            'Also load type, temperature, reliability',
          ],
        },
      },
      { say: 'Surface finish matters because cracks start at scratches. Shot peening, which leaves the surface in compression, helps. The factors are 1 or less.' },
      { say: 'Notches count too. In fatigue use Kf = 1 + q(Kt − 1), where q, from 0 to 1, is notch sensitivity. Sharp fillets and keyways are the usual culprits.' },
      {
        lab: {
          title: 'Fatigue with a paper clip',
          at: 0,
          intro: 'Come over to the demonstration table. Everyone has seen fatigue already. Take a steel paper clip from the tray.',
          steps: [
            {
              do: 'Bend a clip a few degrees, many times',
              see: 'It springs back each time. You can do it for a very long time, and the clip stays in one piece. The stress stays below yield.',
            },
            {
              do: 'Bend another clip 90° back and forth',
              see: 'It stays bent each time. Within a couple of dozen bends the bend point grows warm and the clip snaps in two, with no stretching at the break.',
            },
            {
              do: 'Compare the two clips',
              ask: 'Why did the big bends break the clip so much sooner?',
              replies: ['Bigger swing in stress means fewer cycles to failure', 'The metal was a different alloy', 'Clips break only after exactly 20 bends'],
              right: 0,
              why: 'This is the S–N curve in your hand. A bigger stress or strain swing means fewer cycles to fail. The small bends stayed in the long-life, low-stress region.',
            },
            {
              do: 'Look at the break',
              see: 'The two ends are flat and clean, with no thinning, like the broken axle on the wall. Metal that stretches before it breaks is the overload sign. This is the other one.',
            },
            {
              do: 'Plan a longer-lived clip',
              ask: 'Which change would most lengthen the clip’s life if you had to keep bending it?',
              replies: ['Bend it through a smaller angle', 'Bend it faster', 'Make the bend point sharper'],
              right: 0,
              why: 'Cut the swing in stress. A smaller angle or a rounder bend lowers the alternating stress and moves the part down the S–N curve toward infinite life.',
            },
          ],
          record: 'In your own words: what is the same between the paper clip and the broken axle, and what is different?',
          after: 'The clip is low-cycle fatigue, past yield. Machine parts live below yield, in high-cycle fatigue. Same crack, longer wait.',
        },
      },
      {
        say: 'Steady stress hurts too. The Goodman line puts the mean and the alternating stress together in one safety factor.',
        board: {
          title: 'The Goodman criterion',
          lines: [
            'σa / Se  +  σm / Sut  =  1 / n',
            'Sut 600, Se 210, σm 100, n 1.5:',
            'σa / 210 = 0.667 − 0.167 = 0.500',
            'σa = 105 MPa swing allowed',
            'Also check yield: σmax ≤ Sy / n',
          ],
        },
      },
      {
        check: {
          ask: 'Se = 210 MPa, Sut = 600 MPa. The part sees σa = 70 MPa and σm = 100 MPa. What is n by Goodman?',
          replies: ['1.5', '2.0', '3.0', '0.5'],
          right: 1,
          why: '1/n = 70/210 + 100/600 = 0.333 + 0.167 = 0.500, so n = 2.0. Add the two fractions first, then flip the sum.',
        },
      },
      { say: 'Now two problems in a row, on one shaft. First its real endurance limit, then the swing it can take.' },
      {
        solve: {
          title: 'A corrected endurance limit',
          prompt: 'A machined steel shaft has Sut = 800 MPa. Use `Se′ = 0.5 Sut`. The surface factor is 0.8 and the size factor is 0.9. All other factors are 1. What is Se?',
          answer: 288,
          tolerance: 2,
          unit: 'MPa',
          hints: [
            'Start with the lab-bar value: Se′ = 0.5 × 800 = 400 MPa.',
            'Multiply by the two factors: 0.8 × 0.9 = 0.72, then 0.72 × 400.',
          ],
          solution: 'Se′ = 0.5 × 800 = 400 MPa. Se = ka × kb × Se′ = 0.8 × 0.9 × 400 = 288 MPa. The real part can take about 72% of the lab bar’s fatigue strength.',
          after: '288 MPa. That is the number to carry into the Goodman line.',
        },
      },
      {
        solve: {
          title: 'The safe swing',
          prompt: 'Same shaft: Se = 288 MPa, Sut = 800 MPa. It carries a steady stress σm = 150 MPa. For n = 1.5, what alternating stress σa can it take? Use `σa/Se + σm/Sut = 1/n`.',
          answer: 138,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Solve for the swing: σa = Se (1/n − σm/Sut).',
            '1/1.5 = 0.6667 and 150/800 = 0.1875. The difference is 0.4792. Multiply by 288.',
          ],
          solution: 'σa = Se (1/n − σm/Sut) = 288 (0.6667 − 0.1875) = 288 × 0.4792 = 138 MPa.',
          after: 'The steady stress ate some of the margin. Reduce the mean stress and the same part can swing farther.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words why a part can break at a stress far below its yield strength, and name two ways a designer makes it last.',
          look: ['crack', 'cycle', 'stress concentration', 'radius', 'surface', 'mean stress'],
          model: 'Repeated stress starts a tiny crack at a flaw or notch. It grows a little each cycle until the rest of the part breaks. Rounded fillets, a smooth surface or shot peening, and a lower stress swing all help.',
        },
      },
      { say: 'Take that home: design the corner, not just the cross-section. Next, we use all of this to design a shaft.' },
    ],
    recap: [
      'Fatigue is a crack grown by repeated stress, often far below yield. It gives little warning.',
      'A cycle has a mean stress (max + min)/2 and an alternating stress (max − min)/2.',
      'A real part’s endurance limit is Se = ka kb … × 0.5 Sut, and the factors are 1 or less.',
      'Goodman: σa/Se + σm/Sut = 1/n. Round fillets, smooth surfaces and low mean stress all help.',
    ],
    words: [
      { term: 'fatigue', means: 'failure from a crack that grows a little with every loading cycle' },
      { term: 'endurance limit', means: 'the stress swing below which steel can last effectively forever' },
      { term: 'alternating stress', means: 'half the swing between the highest and lowest stress in a cycle' },
      { term: 'mean stress', means: 'the average of the highest and lowest stress in a cycle' },
      { term: 'S–N curve', means: 'a plot of stress amplitude against the cycles needed to break the part' },
      { term: 'beach marks', means: 'the ripples on a fatigue fracture that mark where the crack paused' },
      { term: 'Goodman line', means: 'a design line combining mean and alternating stress into a safety factor' },
    ],
    homework: {
      deed: 'Break paper clips by fatigue, then look at the ends',
      how: 'Bend a steel paper clip 90° back and forth and count the bends to break. Do it with a second clip using a smaller bend and count again, up to 200. Write down both counts, and describe how each break looks. Be careful with the sharp ends.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'me301-3',
    title: 'Shafts and Bearings',
    minutes: 14,
    goals: [
      'Find the torque a shaft carries from power and speed',
      'Size a shaft for torsion, and know what bending adds',
      'Estimate the life of a ball bearing from its load rating',
    ],
    steps: [
      {
        say: 'A shaft is the spine of a machine. It carries gears and pulleys, passes power along, and rides on bearings. Hollis is turning one at the lathe.',
        board: {
          title: 'ME 301 · Lesson 3: Shafts and bearings',
          lines: [
            'Power, speed and torque',
            'Sizing a shaft for torque and for bending',
            'Shoulders, fillets and fits',
            'Ball bearings and their rated life',
          ],
        },
      },
      {
        say: 'First, the torque. Power equals torque times angular speed. In practice you will use this form, with power in kilowatts and speed in rpm.',
        board: {
          title: 'Power and torque',
          lines: [
            'P = T ω,   ω = 2πN / 60 rad/s',
            'T (N·m) = 9549 × P (kW) / N (rpm)',
            '5.5 kW motor at 1450 rpm:',
            'T = 9549 × 5.5 / 1450 = 36.2 N·m',
          ],
        },
      },
      { say: 'Notice that slower means more torque for the same power. That is why a gearbox that lowers speed raises torque. We will meet that next lesson.' },
      { say: 'A shaft is stepped to hold its parts: a seat for a bearing, a shoulder to stop a gear. Every step changes the stress, so we will look closely at one.' },
      {
        say: 'Torque twists the shaft and puts shear stress at its surface. For a solid round shaft, the diameter we need follows from the allowed shear stress.',
        board: {
          title: 'Sizing for torsion',
          lines: [
            'τ = 16 T / (π d³)',
            'd = (16 T / (π τallow))^(1/3)',
            'T = 36.2 N·m, τallow = 30 MPa:',
            'd³ = 6.15 × 10⁻⁶ m³, so d ≈ 18.3 mm',
            'Next stock size up: 20 mm',
          ],
        },
      },
      { say: 'Real shafts rarely carry torque alone. A gear pushes sideways and the shaft bends between its bearings. Rotation turns that bending into fatigue.' },
      { say: 'Picture one spot on the shaft’s surface. As it turns, that spot is on top in tension, then on the bottom in compression, once every turn.' },
      {
        check: {
          ask: 'A shaft turns steadily while a gear force pushes down on it from a fixed direction. The bending stress at one spot on its surface is…',
          replies: ['Steady, never changing', 'Fully reversed once per revolution', 'Zero, because torque is steady', 'Only compression'],
          right: 1,
          why: 'The load direction is fixed, but the surface spot rotates through the tension side and the compression side, so the stress is fully reversed each turn.',
        },
      },
      {
        say: 'Combine steady torque with bending using the von Mises stress. This quick static check gives a first diameter. Then you check fatigue as in Lesson 2.',
        board: {
          title: 'Bending plus torque (static check)',
          lines: [
            'σ′ = √(σ² + 3τ²)',
            'd³ = (16 n / (π Sy)) √(4M² + 3T²)',
            'M = 100, T = 95.5 N·m, Sy = 300 MPa, n = 2:',
            '√(4·100² + 3·95.5²) = 259.5 N·m',
            'd³ = 8.81 × 10⁻⁶ m³, d ≈ 20.7 mm',
          ],
        },
      },
      {
        lab: {
          title: 'The shoulder at the lathe',
          at: 1,
          intro: 'Come over to the lathe. Hollis has a shaft chucked up with a shoulder cut in it. Where a bearing sits, the details count.',
          steps: [
            {
              do: 'Look at the sharp-cornered shoulder',
              see: 'The tool’s sharp nose leaves a near-square inside corner where the thin part meets the thick part. Hollis runs a fingernail across it and it catches.',
            },
            {
              do: 'Watch him change tools',
              see: 'Hollis fits an insert with a 1.2 mm nose radius and cuts the next shoulder. The inside corner becomes a smooth curve, a fillet.',
            },
            {
              do: 'Compare under rotating bending',
              ask: 'Which shoulder lasts longer in a shaft in rotating bending?',
              replies: ['The sharp corner, since it is stiffer', 'The filleted one, with a lower Kt', 'They are the same'],
              right: 1,
              why: 'A larger fillet radius lowers the stress concentration. The sharp corner peaks the stress where the fatigue crack starts. For a 1.5-to-1 step, Kt is about 2.5 or more sharp, 1.7 filleted.',
            },
            {
              do: 'Measure the bearing seat',
              see: 'Hollis’s micrometer reads 25.002 mm on the seat. The bearing’s inner ring bore is 25.000 mm. The shaft is slightly bigger than the hole.',
            },
            {
              do: 'Judge the fit',
              ask: 'The inner ring turns with the shaft. What fit does it want on the seat?',
              replies: ['Loose, so it slides on easily', 'A light press fit, snug on the shaft', 'A heavy press that closes up the bearing'],
              right: 1,
              why: 'A ring that turns with the shaft is held on with a light interference fit so it cannot creep. Too tight squeezes out the bearing’s internal clearance, and it binds.',
            },
          ],
          record: 'In your own words: why does Hollis want a fillet on the shoulder, and why is the bearing seat measured so closely?',
          after: 'One catch: where a bearing sits on a shoulder, the fillet must be smaller than its corner radius, or it rides up. Then use a spacer ring.',
        },
      },
      {
        say: 'Now bearings. A ball bearing puts hard balls between two rings, so the shaft rolls, not slides. Rollers carry more; tapered rollers take thrust.',
        board: {
          title: 'Bearing life (L10)',
          lines: [
            'C = dynamic rating: load for 10⁶ revolutions',
            'P = equivalent load actually applied',
            'Ball bearing:  L10 = (C / P)³  million revolutions',
            'Roller bearing: exponent 10/3',
            'L10: 90% of bearings last at least this long',
          ],
        },
      },
      {
        say: 'Hours follow from revolutions. At N rpm there are 60N revolutions an hour. Here is a worked case: C = 15 kN and a load of 3 kN at 1500 rpm.',
        board: {
          title: 'Worked case',
          lines: [
            'L10 = (15 / 3)³ = 125 million revolutions',
            'Hours = 125 × 10⁶ / (60 × 1500)',
            '= 1,389 hours',
          ],
        },
      },
      {
        check: {
          ask: 'The load on a ball bearing doubles. What happens to its L10 life?',
          replies: ['It halves', 'It drops to a quarter', 'It drops to an eighth', 'It stays about the same'],
          right: 2,
          why: 'Life goes as (C/P)³, so doubling P divides life by 2³ = 8. Bearings are very sensitive to overload.',
        },
      },
      { say: 'Two problems now. First the shaft’s diameter, then its bearing’s life.' },
      {
        solve: {
          title: 'Size a motor shaft',
          prompt: 'A 15 kW motor turns at 1500 rpm. For torsion alone the allowed shear stress is 40 MPa. What solid shaft diameter is needed, in mm? Use `T = 9549 P/N` and `d = (16T/(πτ))^(1/3)`.',
          answer: 23,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'First the torque: T = 9549 × 15 / 1500 = 95.5 N·m.',
            'd³ = 16 × 95.5 / (π × 40 × 10⁶) = 1.216 × 10⁻⁵ m³. Take the cube root.',
          ],
          solution: 'T = 9549 × 15 / 1500 = 95.5 N·m. d³ = 16(95.5) / (π × 40×10⁶) = 1.216 × 10⁻⁵ m³. d = 0.0230 m = 23.0 mm. A 25 mm stock shaft would be the natural choice.',
          after: '23 mm for torque alone. Bending and fatigue would push it up.',
        },
      },
      {
        solve: {
          title: 'How long will the bearing last?',
          prompt: 'A ball bearing has a dynamic rating C = 20 kN and carries an equivalent load P = 5 kN at 1500 rpm. What is its L10 life in hours?',
          answer: 711,
          tolerance: 3,
          unit: 'hours',
          hints: [
            'L10 = (C/P)³ million revolutions: (20/5)³.',
            'L10 = 64 million revolutions. Divide by 60 × 1500 revolutions per hour.',
          ],
          solution: 'L10 = (20/5)³ = 64 million revolutions. Hours = 64×10⁶ / (60 × 1500) = 64×10⁶ / 90,000 = 711 hours.',
          after: '711 hours is only a month of steady running. A bigger bearing, or a lighter load, buys a lot. That cube is why.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: the steps to size a shaft, and what you do to make its bearings last.',
          example: 'Torque from power and speed. Size for torsion and bending, then check fatigue. Use a fillet at every shoulder. Pick a bearing whose C is much bigger than the load.',
        },
      },
      { say: 'The shaft is only half the story. Next time, the gears that sit on it, and the bolts that hold it together.' },
    ],
    recap: [
      'Torque is T = 9549 P/N in N·m, with P in kW and N in rpm. Slower means more torque.',
      'Size a shaft for torsion with d = (16T/πτ)^(1/3). A rotating shaft’s bending is fully reversed, so it is a fatigue problem.',
      'Use generous fillets at shoulders, and a light press fit for a bearing ring that turns with the shaft.',
      'Ball bearing life is L10 = (C/P)³ million revolutions: double the load and life falls to one eighth.',
    ],
    words: [
      { term: 'shaft', means: 'a rotating bar that carries gears and pulleys and passes power along' },
      { term: 'torque', means: 'a twisting effort; power divided by angular speed' },
      { term: 'fillet', means: 'the rounded inside corner where a shaft steps from one diameter to another' },
      { term: 'interference fit', means: 'a fit where the shaft is slightly larger than the hole' },
      { term: 'dynamic load rating (C)', means: 'the load a bearing can carry for one million revolutions' },
      { term: 'L10 life', means: 'the life that 90 percent of a group of bearings reach or beat' },
    ],
    homework: {
      deed: 'Find the torque and bearing facts of a real machine',
      how: 'Choose a motor, a bike or a fan. Find its power and speed (a motor label lists kW or hp and rpm; 1 hp is 0.746 kW). Compute T = 9549 × P / N. Then look up a common ball bearing (for example a 6205) and find its dynamic rating C in a manufacturer’s catalog. Write both numbers down.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'me301-4',
    title: 'Gears and Bolted Joints',
    minutes: 14,
    goals: [
      'Work out the speed, torque and tooth forces of a spur gear pair',
      'Compute a bolt’s preload from its grade and size',
      'Explain why a preloaded bolt survives repeated loads',
    ],
    steps: [
      {
        say: 'Two things hold a machine together and make it move: gears that pass motion, and bolts that clamp. Both fail if you only look at the average load.',
        board: {
          title: 'ME 301 · Lesson 4: Gears and bolts',
          lines: [
            'Gear types and the gear ratio',
            'Pitch diameter, module and center distance',
            'Tooth forces',
            'Bolt preload, joint stiffness and tightening torque',
          ],
        },
      },
      { say: 'Gears are toothed wheels that transmit rotation without slipping. They change speed, torque, direction, and sometimes the axis. Look at the gear wall.' },
      { say: 'Spur gears are simple and noisy. Helical teeth run quiet but push sideways. Bevel gears turn a corner. A worm gear trades a lot of speed for force.' },
      {
        say: 'The ratio comes from the tooth counts. The small gear is the pinion. Speed divides by the ratio and torque multiplies by it, less a few percent lost.',
        board: {
          title: 'Spur gear pair',
          lines: [
            'Ratio = Ngear / Npinion = ωin / ωout',
            'Module m = d / N (mm), so d = m · N',
            'Center distance C = (d1 + d2) / 2',
            'Meshing gears share the same m and 20° pressure angle',
            '20 and 60 teeth, m = 3: d = 60 and 180, C = 120 mm',
          ],
        },
      },
      { say: 'In that example the ratio is 3. A 1500 rpm pinion turns the gear at 500 rpm, with about three times the torque, less friction losses.' },
      {
        say: 'Now the forces on the teeth. The tangential force does the useful work. The radial force just pushes the two gears apart, and it loads the bearings.',
        board: {
          title: 'Tooth forces',
          lines: [
            'Wt = 2T / d        tangential',
            'Wr = Wt · tan 20°  radial (tan 20° = 0.364)',
            'T = 95.5 N·m on a 60 mm pinion:',
            'Wt = 2 × 95.5 / 0.060 = 3,183 N',
            'Wr = 3,183 × 0.364 = 1,159 N',
          ],
        },
      },
      {
        lab: {
          title: 'Meshing gears on the table',
          at: 0,
          intro: 'Come to the demonstration table. A 20-tooth gear meshes with a 60-tooth gear, each with a painted mark on one tooth.',
          steps: [
            {
              do: 'Turn the small gear one full turn',
              see: 'Twenty teeth pass the mesh, so the big gear moves 20 of its 60 teeth. It has turned a third of a turn.',
            },
            {
              do: 'Keep turning the small gear',
              ask: 'How many turns of the small gear bring the big gear’s mark around once?',
              replies: ['2', '3', '6', '20'],
              right: 1,
              why: 'The ratio is 60 / 20 = 3. The pinion turns three times for every turn of the gear, so the gear runs at a third of the speed.',
            },
            {
              do: 'Feel the effort at each shaft',
              ask: 'The small gear drives the big one. Which shaft can carry more torque?',
              replies: ['The big gear’s', 'The small gear’s', 'Both the same'],
              right: 0,
              why: 'Speed drops by 3, so torque rises by about 3, less losses. The same power moves slower with more twist.',
            },
            {
              do: 'Drive a worm gear by its wheel',
              see: 'Turn the worm and the wheel turns easily. Turn the wheel and the worm will not move. The gear wall’s note says most worm gears cannot be driven backward.',
            },
          ],
          record: 'In your own words: what do a gear pair’s tooth counts tell you about speed and torque?',
          after: 'That is the whole job of a gearbox: swap speed for torque. Next, the force on the teeth.',
        },
      },
      {
        check: {
          ask: 'An 18-tooth pinion turns at 900 rpm and drives a 54-tooth gear. How fast does the gear turn?',
          replies: ['2,700 rpm', '300 rpm', '50 rpm', '900 rpm'],
          right: 1,
          why: 'Ratio = 54 / 18 = 3, so the gear turns at 900 / 3 = 300 rpm. 2,700 multiplies instead of divides.',
        },
      },
      {
        solve: {
          title: 'The push between the gears',
          prompt: 'A spur pinion with a 50 mm pitch diameter carries 60 N·m of torque. Its pressure angle is 20°. What is the radial force `Wr` between the teeth, in newtons?',
          answer: 873.5,
          tolerance: 3,
          unit: 'N',
          hints: [
            'First the tangential force: Wt = 2T / d, using d in meters (0.050).',
            'Wt = 2 × 60 / 0.05 = 2,400 N. Then Wr = Wt × tan 20°.',
          ],
          solution: 'Wt = 2T/d = 2 × 60 / 0.050 = 2,400 N. Wr = 2,400 × tan 20° = 2,400 × 0.364 = 873.5 N.',
          after: 'About 874 N pushing the gears apart. The bearings have to hold that, as well as the 2,400 N tangential load.',
        },
      },
      { say: 'Now bolts. A bolt is not just a pin. Tightened, it stretches like a stiff spring and squeezes the parts together. That stretch is called the preload.' },
      {
        say: 'Proof load is what a bolt carries without permanent stretch; preload is a fraction of it. Textbooks use 600 MPa for 8.8; ISO lists 580.',
        board: {
          title: 'Bolt preload',
          lines: [
            'Proof load Fp = At × Sp',
            'M10×1.5, class 8.8: At = 58 mm², Sp = 600 MPa',
            'Fp = 58 × 600 = 34,800 N',
            'Preload Fi ≈ 0.75 Fp (reused), 0.90 Fp (permanent)',
            '0.75 × 34.8 = 26.1 kN',
          ],
        },
      },
      {
        say: 'Why preload so hard? The clamped parts are far stiffer than the bolt, so most of an outside load just eases the clamping. The bolt sees a small share.',
        board: {
          title: 'Joint under load P',
          lines: [
            'Joint constant C = kbolt / (kbolt + kmembers)',
            'Bolt load:     Fb = Fi + C·P',
            'Clamp force:   Fm = Fi − (1 − C)·P',
            'C = 0.25, Fi = 26.1, P = 20 kN:',
            'Fb = 31.1 kN, Fm = 11.1 kN, still clamped',
          ],
        },
      },
      {
        check: {
          ask: 'A joint has C = 0.25 and an external load P = 20 kN pulls it. By how much does the bolt’s load rise?',
          replies: ['20 kN', '5 kN', '15 kN', '0 kN'],
          right: 1,
          why: 'The bolt takes C × P = 0.25 × 20 = 5 kN. The other 15 kN comes out of the clamping force on the parts. That small swing is why preloaded bolts last.',
        },
      },
      { say: 'Last, tightening. You cannot measure preload directly, so you use torque: T = K × Fi × d, and K, the nut factor, is about 0.2 for plain, dry steel.' },
      { say: 'So the M10 above wants about 0.2 × 26,100 N × 0.010 m = 52 N·m. Lubricant changes K a lot. Torque gives preload only to about 25 percent.' },
      {
        solve: {
          title: 'Preload for an M8 bolt',
          prompt: 'An M8×1.25 bolt, class 8.8, has tensile-stress area At = 36.6 mm² and proof strength Sp = 600 MPa. It will be reused, so use a preload of 75% of the proof load. What is Fi, in newtons?',
          answer: 16470,
          tolerance: 30,
          unit: 'N',
          hints: [
            'Proof load Fp = At × Sp = 36.6 mm² × 600 MPa.',
            'Fp = 21,960 N. Take 75% of it.',
          ],
          solution: 'Fp = At Sp = 36.6 × 600 = 21,960 N. Fi = 0.75 × 21,960 = 16,470 N, about 16.5 kN.',
          after: 'About 16.5 kN of clamping, from one small bolt. Tighten it with a torque wrench and the right lubricant spec.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how a gear pair changes speed and torque, and why a bolt in a preloaded joint rarely fails in fatigue.',
          example: 'A big gear driven by a small one turns slower with more torque. A preloaded bolt feels only a small share of each load swing, because the clamped parts take the rest.',
        },
      },
      { say: 'That is the machine designer’s toolbox: size, fatigue, shafts, bearings, gears and bolts. Take the test when you are ready.' },
    ],
    recap: [
      'Gear ratio is Ngear/Npinion. Speed divides by it, and torque multiplies. d = m·N, and the tangential force is Wt = 2T/d.',
      'The radial force Wr = Wt tan 20° pushes the gears apart and loads the bearings.',
      'Preload Fi ≈ 0.75–0.9 of the proof load At·Sp. Tighten by torque T = K·Fi·d, accurate to about 25%.',
      'In a preloaded joint the bolt sees only C·P of the external load, which is why it survives repeated loading.',
    ],
    words: [
      { term: 'pinion', means: 'the smaller gear of a pair' },
      { term: 'module', means: 'a gear’s pitch diameter divided by its tooth count, in millimeters' },
      { term: 'pressure angle', means: 'the angle of the tooth force; 20° is standard' },
      { term: 'preload', means: 'the tension a bolt is tightened to before any outside load arrives' },
      { term: 'proof load', means: 'the load a bolt can carry without any permanent stretch' },
      { term: 'joint constant', means: 'the share of an external load that the bolt, rather than the clamped parts, carries' },
    ],
    homework: {
      deed: 'Count the gear teeth on a real mechanism and compute its ratio',
      how: 'Open a bike’s drivetrain, a hand drill or a wind-up toy and count the teeth on a pair of meshing gears or a chainring and a rear cog. Compute the ratio and the output speed for an input of 60 rpm. Also look at a bolt head: find its grade marking (8.8 or 10.9 on metric bolts).',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'me301-5',
    title: 'Practice: Sizing a Bracket in Bending',
    minutes: 13,
    goals: [
      'Find the bending stress and factor of safety of a cantilever bracket',
      'Add axial and bending stress for a load that is off center',
      'Catch the common slips: units, the weak axis and the wrong lever arm',
    ],
    steps: [
      {
        say: 'Unit one taught the method. Now we make it automatic. Today: brackets, the commonest part you will size, and how they really load: in bending.',
        board: {
          title: 'ME 301 · Lesson 5: A bracket in bending',
          lines: [
            'Bending stress σ = M / S',
            'The strong way and the weak way',
            'A load that is off center',
            'The slips that sink a calculation',
          ],
        },
      },
      { say: 'A shelf bracket, a motor mount, a handle: each is a beam fixed at one end. The load pulls at a distance, and that makes a moment at the wall.' },
      {
        say: 'You met bending stress in Mechanics of Materials. Here is the designer’s form: moment M over section modulus S. A rectangle’s S is b·h²/6.',
        board: {
          title: 'Bending stress, designer’s form',
          lines: [
            'M = load × distance to the wall',
            'S = b h² / 6   (h is the depth, in the load’s direction)',
            'σ = M / S',
            'Keep one unit set: N and mm give N·mm and MPa',
          ],
        },
      },
      { say: 'Notice that h is squared. Doubling the depth of a bar makes it four times as strong in bending, but only twice as heavy. That is why beams are deep.' },
      {
        say: 'A worked case. A flat steel bracket sticks out 150 mm and carries 400 N at its tip. The bar is 30 mm wide, with a yield strength of 250 MPa.',
        board: {
          title: 'Worked case: 8 mm thick',
          lines: [
            'M = 400 N × 150 mm = 60,000 N·mm',
            'S = 30 × 8² / 6 = 320 mm³',
            'σ = 60,000 / 320 = 187.5 MPa',
            'n = 250 / 187.5 = 1.33   Too low for a bracket',
            '10 mm thick: S = 500, σ = 120, n = 2.08',
          ],
        },
      },
      {
        check: {
          ask: 'Same bracket, same load, but the bar is turned on edge: 8 mm wide and 30 mm deep. What happens to the stress?',
          replies: ['It stays 187.5 MPa', 'It falls to 50 MPa', 'It rises to 750 MPa', 'It falls to 93.8 MPa'],
          right: 1,
          why: 'S = 8 × 30² / 6 = 1,200 mm³, so σ = 60,000 / 1,200 = 50 MPa. Depth in the direction of the load is what counts. Same steel, a quarter of the stress.',
        },
      },
      { say: 'Now a trickier one. A load that does not pass through the middle of the bar adds a bending moment to the pull. Stresses add: axial plus bending.' },
      {
        say: 'A tie bar, 20 mm wide and 10 mm thick, pulls 5 kN. The line of pull sits 10 mm off the center, across the thickness. Look what that does.',
        board: {
          title: 'An off-center pull',
          lines: [
            'Axial: σ = F / A = 5,000 / 200 = 25 MPa',
            'Moment: M = F × offset = 5,000 × 10 = 50,000 N·mm',
            'S = 20 × 10² / 6 = 333 mm³, bending σ = 150 MPa',
            'Total at the worst edge = 25 + 150 = 175 MPa',
            'Centered, it was only 25 MPa. The offset cost 7 times',
          ],
        },
      },
      {
        check: {
          ask: 'A tie bar is pulled 5 kN, but you bring the line of pull exactly to the bar’s center. The bending part of the stress becomes…',
          replies: ['Half as big', 'Unchanged', 'Zero', 'Equal to the axial part'],
          right: 2,
          why: 'With no offset there is no moment, so only the axial stress is left. Offset loads are the quiet killers of tie bars, hooks and clamps. Line up the load path.',
        },
      },
      { say: 'Now the slips, always the same. Mixed units: N·m with mm³. The weak axis. A lever arm measured to the bolt, not to the load.' },
      { say: 'Two more. Forgetting the part’s own weight on a long arm, and checking only the middle of the bar. The peak moment is at the wall, where the hole is.' },
      { say: 'Before we test it, one rule: if an answer surprises you, check units first. Newtons with millimeters gives MPa. A slip into meters is off by 1,000.' },
      {
        lab: {
          title: 'Strong way and weak way at the bench',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has a steel flat bar, 30 mm wide and 6 mm thick, clamped as a cantilever with a dial gauge at the tip.',
          steps: [
            {
              do: 'Hang the weight with the bar flat',
              see: 'The tip drops visibly, a few millimeters, and the dial keeps creeping. The bar feels springy, and it is working hard.',
            },
            {
              do: 'Turn the bar on edge and hang the same weight',
              see: 'The needle barely moves. The same bar, the same weight, and it feels like a different part.',
            },
            {
              do: 'Compare the stiffness of the two',
              ask: 'The bar is 30 wide and 6 thick. How much stronger in bending is it on edge than flat?',
              replies: ['About 5 times', 'About 2 times', 'About 25 times'],
              right: 0,
              why: 'S flat = 30 × 6² / 6 = 180 mm³. S on edge = 6 × 30² / 6 = 900 mm³. That is 5 times, which is just the ratio of depth to thickness: 30 / 6.',
            },
            {
              do: 'Drill a hole near the clamped end, on the tension side',
              see: 'Priyanka marks a 6 mm hole and drills it. The needle moves only a little more, but the hole is now where the stress peaks.',
            },
            {
              do: 'Decide where the check belongs',
              ask: 'Which spot do you check first on a cantilever bracket?',
              replies: ['The tip, where the load hangs', 'The wall end, where the moment is largest', 'The middle of the arm'],
              right: 1,
              why: 'The moment grows toward the wall, so the stress peaks there, at the hole or the corner too. The tip carries the load but sees almost no bending.',
            },
          ],
          record: 'In your own words: why is a deep thin bar stronger than a wide flat one, and where would you look for a crack?',
          after: 'Priyanka’s test: look where the moment peaks, then look for the notch. That is the first place a bracket fails.',
        },
      },
      { say: 'Your turn. First, an off-center pull, then the number that decides if the bar lives. Take it slowly and write down every unit.' },
      {
        solve: {
          title: 'Stress in an off-center tie bar',
          prompt: 'A bar 25 mm wide and 8 mm thick carries a 4 kN pull. The line of pull is 6 mm off center, in the thickness direction. What is the largest stress, axial plus bending, in MPa?',
          answer: 110,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Axial: F / A = 4,000 / (25 × 8) = 20 MPa. Then find M = F × 6 mm.',
            'S = 25 × 8² / 6 = 266.7 mm³, and M = 24,000 N·mm, so bending is M / S = 90 MPa. Add the two.',
          ],
          solution: 'Axial = 4,000 / 200 = 20 MPa. M = 4,000 × 6 = 24,000 N·mm. S = 25 × 8² / 6 = 266.7 mm³. Bending = 24,000 / 266.7 = 90 MPa. Total = 20 + 90 = 110 MPa.',
          after: '110 MPa. With Sy = 250 MPa that is n = 2.3. Most of it, 90 of the 110 MPa, comes from the offset, and the offset is free to remove.',
        },
      },
      {
        solve: {
          title: 'How thick must the arm be?',
          prompt: 'A cantilever arm 25 mm wide, with the load 200 mm from the wall, carries 300 N. Sy = 250 MPa and you want n = 2.5. What thickness is needed, in mm? Use `S = b t² / 6`.',
          answer: 12,
          tolerance: 0.2,
          unit: 'mm',
          hints: [
            'Allowable = 250 / 2.5 = 100 MPa. M = 300 × 200 = 60,000 N·mm. The S you need is M / allowable.',
            'S = 600 mm³ = 25 t² / 6. Solve for t² and take the square root.',
          ],
          solution: 'Allowable = 100 MPa. M = 60,000 N·mm. S = 60,000 / 100 = 600 mm³. 25 t² / 6 = 600, so t² = 144 and t = 12 mm, which is also a stock thickness.',
          after: '12 mm exactly, and you can buy it. Not every answer is so kind, so always round up.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: list the checks you run on a bracket, and the three slips you will watch for.',
          example: 'Find M at the wall, compute S in the load’s direction, σ = M/S, add axial stress, compare with Sy/n. Watch units, the weak axis and the lever arm.',
        },
      },
      { say: 'Good. Next time we do the same for fatigue, step by step, until it feels like a routine. A routine is what keeps people safe.' },
    ],
    recap: [
      'Bending stress is σ = M / S, and for a rectangle S = b h² / 6, with h in the load’s direction.',
      'An off-center pull adds a moment: add the axial stress F / A to the bending stress M / S.',
      'Turning a bar on edge raises S by the ratio of depth to thickness. The strong way is deep.',
      'Check the wall end, where M peaks, and watch the units, the weak axis and the lever arm.',
    ],
    words: [
      { term: 'cantilever', means: 'a beam fixed at one end and loaded at the other' },
      { term: 'section modulus', means: 'a shape’s resistance to bending; the moment divided by it gives the stress' },
      { term: 'moment', means: 'a load multiplied by its distance to the point you are checking' },
      { term: 'eccentric load', means: 'a load whose line of action misses the center of the part' },
      { term: 'weak axis', means: 'the direction in which a bar is thin, and bends most easily' },
    ],
    homework: {
      deed: 'Test a ruler flat and on edge with a few coins',
      how: '1. Lay a steel or plastic ruler over a table edge so about 20 cm hangs out, and pin the other end under a heavy book.\n2. Put a small stack of coins on the tip with the ruler flat. Measure how far the tip drops.\n3. Repeat with the ruler on edge, holding it upright against a block so it cannot tip over.\n4. Write both drops. Stress on edge falls by the ratio width ÷ thickness, but stiffness rises by that ratio squared, so the drop on edge should shrink by roughly the square. If it is too small to see, that is your answer. Nothing here is under real load.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'me301-6',
    title: 'Practice: A Fatigue Check, Step by Step',
    minutes: 14,
    goals: [
      'Run a full fatigue check on a rotating shaft at its worst fillet',
      'Apply the right factors in the right places',
      'Judge a pulsating tension case with the Goodman line',
    ],
    steps: [
      {
        say: 'Fatigue is where beginners lose the most points and real parts lose lives. So we do the check in the same order every time, like a pilot’s list.',
        board: {
          title: 'ME 301 · Lesson 6: A fatigue check, the list',
          lines: [
            '1. Find the stress at the critical spot',
            '2. Multiply by Kf for the notch',
            '3. Work out the real endurance limit Se',
            '4. Combine mean and alternating: Goodman',
            '5. Ask: does the answer feel right?',
          ],
        },
      },
      { say: 'Step one is the critical spot. On a stepped shaft it is not the middle. It is the fillet or keyway where moment is high and stress is concentrated.' },
      {
        say: 'A worked case. A machined 25 mm steel shaft, Sut = 600 MPa, takes 80 N·m of bending at a fillet. It turns, so the stress is fully reversed.',
        board: {
          title: 'Worked case: steps 1 and 2',
          lines: [
            'σ = 32 M / (π d³)   (round shaft)',
            '= 32 × 80,000 / (π × 25³) = 52.2 MPa',
            'Fillet notch: Kf = 1.6',
            'σa = 1.6 × 52.2 = 83.4 MPa; σm = 0',
          ],
        },
      },
      { say: 'Kf multiplies the alternating stress. Cracks grow from notches, so the notch counts here, even in ductile steel. It never goes on Se.' },
      {
        say: 'Step three, the part’s real endurance limit. Start from half the tensile strength and multiply the factors. Here ka is 0.83 and kb is 0.88.',
        board: {
          title: 'Worked case: step 3',
          lines: [
            'Se′ = 0.5 × 600 = 300 MPa',
            'ka (machined surface, Sut 600) ≈ 0.83',
            'kb (size, 25 mm) ≈ 0.88',
            'Se = 0.83 × 0.88 × 300 = 219 MPa',
          ],
        },
      },
      { say: 'Where do ka and kb come from? A chart in your design handbook. Say so in your report, because a number without a source cannot be checked.' },
      {
        check: {
          ask: 'Where does the notch factor Kf belong in a fatigue check?',
          replies: ['On the endurance limit Se', 'On the tensile strength Sut', 'On the alternating stress at the notch', 'On the factor of safety'],
          right: 2,
          why: 'Kf raises the stress at the notch. Se already stands for the part’s strength, and the correction factors handle its finish and size. Never count the notch twice.',
        },
      },
      { say: 'One more habit: check yield as well. The peak stress must stay under Sy / n, or a part can pass fatigue and still bend on the first overload.' },
      {
        say: 'Step four. Fully reversed means no mean stress, so Goodman shrinks to a plain ratio: n is the endurance limit divided by the alternating stress.',
        board: {
          title: 'Worked case: step 4 and 5',
          lines: [
            'σm = 0, so σa / Se = 1 / n',
            'n = 219 / 83.4 = 2.6',
            'Feels right? A rotating shaft wants about 2 to 3',
            'Without Kf it would read 4.2, falsely comfortable',
          ],
        },
      },
      {
        check: {
          ask: 'A shaft’s alternating stress, after Kf, is 100 MPa. Its real endurance limit is 250 MPa and the mean stress is zero. What is n?',
          replies: ['0.4', '2.5', '1.5', '25'],
          right: 1,
          why: 'With no mean stress, n = Se / σa = 250 / 100 = 2.5. A result of 0.4 is the ratio upside down, and that would mean the shaft fails.',
        },
      },
      { say: 'The usual mistakes. Sut where Se belongs. Leaving out Kf. Using σmax where Goodman wants σa. Mixing MPa and Pa.' },
      { say: 'Real loads are messy. Use the worst case you can honestly expect, not the average, and write down the load you assumed. A reviewer will ask.' },
      {
        lab: {
          title: 'The rotating-beam test',
          at: 2,
          intro: 'Come over to the test bench. Priyanka’s fatigue machine spins a small steel bar while a weight bends it. A counter ticks off every turn.',
          steps: [
            {
              do: 'Run a bar at a high stress',
              see: 'The counter climbs past ten thousand turns, then the motor stops by itself. The bar has snapped, after a few minutes. The ends show beach marks.',
            },
            {
              do: 'Run a second bar at a lower stress',
              see: 'This one runs for hours and breaks near a million turns. Lower stress, many more cycles, just as the S–N curve says.',
            },
            {
              do: 'Run a third bar below the endurance limit',
              see: 'After days it has spun past ten million turns, and Priyanka stops it by hand. The bar is intact. This is a run-out: effectively infinite life.',
            },
            {
              do: 'Compare a polished bar with a rough-turned bar',
              ask: 'Both bars are loaded to the same stress. Which should last longer?',
              replies: ['The polished one, with fewer surface flaws', 'The rough one, since it is thicker', 'Neither, since the stress is the same'],
              right: 0,
              why: 'Cracks start at surface flaws, so a rough finish lowers the endurance limit, which is what ka measures. Same stress, shorter life for the rough bar.',
            },
          ],
          record: 'In your own words: what do the three bars tell you about the link between stress and life?',
          after: 'Three bars, three lives. The design job is to keep your part below the line, with margin.',
        },
      },
      { say: 'Next, tension that pulses from zero to a peak, like a rod in a press. Now there is a mean and an alternating stress, and Goodman does real work.' },
      {
        solve: {
          title: 'Stress at the notch of a shaft',
          prompt: 'A round shaft, 20 mm in diameter, carries a rotating bending moment of 60 N·m at a fillet with Kf = 1.5. What is the alternating stress σa there, in MPa? Use `σ = 32M/(πd³)`.',
          answer: 114.6,
          tolerance: 1,
          unit: 'MPa',
          hints: [
            'Use newtons and millimeters: M = 60 N·m = 60,000 N·mm and d³ = 8,000 mm³.',
            'σ = 32 × 60,000 / (π × 8,000) = 76.4 MPa. Now multiply by Kf.',
          ],
          solution: 'σ = 32 M / (π d³) = 32 × 60,000 / (π × 8,000) = 76.4 MPa. With the notch, σa = 1.5 × 76.4 = 114.6 MPa.',
          after: '114.6 MPa. Of that, 38 MPa is the notch. A bigger radius would shrink it.',
        },
      },
      {
        solve: {
          title: 'A pulsating tension link',
          prompt: 'A link’s load pulses from 0 to 6 kN on a 100 mm² section; Kf = 1.5 (apply it to both stresses). Se = 180 MPa and Sut = 500 MPa. What is n by Goodman?',
          answer: 2.94,
          tolerance: 0.05,
          hints: [
            'σmax = 60 MPa and σmin = 0, so σm = σa = 30 MPa. Multiply each by Kf = 1.5.',
            'σa = σm = 45 MPa. 1/n = 45/180 + 45/500 = 0.25 + 0.09 = 0.34.',
          ],
          solution: 'σm = σa = 30 MPa before the notch, 45 MPa after Kf = 1.5. 1/n = 45/180 + 45/500 = 0.25 + 0.09 = 0.34, so n = 2.94.',
          after: 'About 2.9. A pulsating load has a mean and a swing that are each half of the peak. Forget that and you get the wrong answer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain how you would check a shaft for fatigue, in order, and say where the notch factor goes and where it does not.',
          look: ['stress', 'Kf', 'endurance limit', 'Goodman', 'critical', 'fillet'],
          model: 'Find the critical spot, usually a fillet. Compute the stress there and multiply by Kf. Work out Se from half Sut times the correction factors. Then use Goodman for n. Kf goes on the stress, not on Se.',
        },
      },
      { say: 'Keep that list taped inside your notebook. Next, we put a whole shaft, two bearings and a gear pair together.' },
    ],
    recap: [
      'Check order: critical spot, stress, Kf, Se, Goodman, then ask if the answer feels right.',
      'Kf multiplies the stress at the notch. The correction factors reduce the endurance limit. Do not mix them up.',
      'Fully reversed bending has zero mean stress, so n = Se / σa.',
      'For a pulsating load find σm and σa from the max and min, then use Goodman. Cite the source of every factor.',
    ],
    words: [
      { term: 'critical spot', means: 'the place on a part where the stress is worst and a crack will start' },
      { term: 'notch factor (Kf)', means: 'the fatigue stress concentration factor, set by the notch shape and the material' },
      { term: 'run-out', means: 'a fatigue test stopped without a break, usually after ten million cycles' },
      { term: 'pulsating load', means: 'a load that rises and falls without reversing, like 0 to 6 kN' },
      { term: 'reversed stress', means: 'a stress that swings equally into tension and compression' },
    ],
    homework: {
      deed: 'Do a fatigue check of a shaft on paper, with sources',
      how: '1. Pick a shaft you can measure, such as a bike axle, a fan shaft or a hand-drill bit. Measure its diameter with a ruler or calipers.\n2. Assume a bending moment of 30 N·m and Kf = 1.6, then compute σa using 32M/(πd³).\n3. Assume Sut = 500 MPa, find Se = 0.5 × Sut × 0.8 × 0.9, and compute n.\n4. Write one page showing the five steps from the lesson. Do not load or test the shaft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'me301-7',
    title: 'Practice: A Shaft, Gears and Bearings Together',
    minutes: 14,
    goals: [
      'Follow a load from the gear teeth to the shaft to the bearings',
      'Find bearing reactions and the peak bending moment',
      'Work out the dynamic rating a bearing must have for a target life',
    ],
    steps: [
      {
        say: 'A real machine hands you its problems all at once. Today one load runs through a gearbox shaft: the teeth, then the shaft, then the bearings.',
        board: {
          title: 'ME 301 · Lesson 7: A gearbox shaft',
          lines: [
            'Gear forces from torque',
            'Shaft reactions and the bending moment',
            'Size the shaft',
            'Required bearing rating C for a target life',
          ],
        },
      },
      {
        say: 'The case: a 3 kW motor at 1000 rpm turns a 20-tooth pinion, module 3, so 60 mm across. It sits midway between two bearings 120 mm apart.',
        board: {
          title: 'The case: forces on the pinion',
          lines: [
            'T = 9549 × 3 / 1000 = 28.6 N·m',
            'Wt = 2T / d = 2 × 28.6 / 0.060 = 955 N',
            'Wr = 955 × tan 20° = 348 N',
            'Resultant W = √(955² + 348²) = 1,016 N',
          ],
        },
      },
      { say: 'Why combine the two forces? The shaft and the bearings feel the push of the teeth, not our two components. The vector sum is one force at an angle.' },
      {
        check: {
          ask: 'Which force on a spur pinion loads its shaft and bearings?',
          replies: ['The resultant of Wt and Wr together', 'Only the tangential force Wt', 'Only the radial force Wr', 'Neither; only the torque'],
          right: 0,
          why: 'Both components push on the teeth, so the bearings feel their vector sum. Counting only Wt leaves out the radial push and makes every reaction too small.',
        },
      },
      {
        say: 'With the pinion at the midspan, each bearing takes half, 508 N. The peak moment under the pinion is the load times the span over four.',
        board: {
          title: 'Reactions and moment',
          lines: [
            'Each bearing: R = 1,016 / 2 = 508 N',
            'Mmax = W L / 4 = 1,016 × 0.120 / 4 = 30.5 N·m',
            'Torque in the shaft is T = 28.6 N·m',
            'Both are largest at the pinion',
          ],
        },
      },
      {
        check: {
          ask: 'A pinion load of 1,000 N sits one quarter of the way along a 400 mm span. How big is the reaction at the nearer bearing?',
          replies: ['500 N', '250 N', '750 N', '1,000 N'],
          right: 2,
          why: 'The nearer support takes the larger share: 1,000 × (300 / 400) = 750 N. The far one takes 250 N. The reactions always add up to the load.',
        },
      },
      {
        say: 'Now the shaft diameter. Use the static check from lesson 3 with bending and torque together. Say Sy = 300 MPa and n = 2.5.',
        board: {
          title: 'Size the shaft',
          lines: [
            '√(4M² + 3T²) = √(4 × 30.5² + 3 × 28.6²) = 78.6 N·m',
            'd³ = 16 n × 78.6 / (π Sy) = 3.34 × 10⁻⁶ m³',
            'd = 14.9 mm',
            'Fatigue is next: it will push this up',
          ],
        },
      },
      { say: 'That passes the static check, but the shaft turns, so bending is fully reversed. A fatigue check would ask for more, and the fillets would matter.' },
      {
        say: 'Last, the bearings. Say you want 20,000 hours. At 1000 rpm that is 1,200 million revolutions. Rearranging L10 = (C/P)³ gives the rating you need.',
        board: {
          title: 'Required rating',
          lines: [
            'L = 20,000 h × 60 × 1000 rpm = 1,200 million rev',
            'C = P × L^(1/3)',
            'C = 508 × 1,200^(1/3) = 508 × 10.6',
            'C ≈ 5,400 N, so pick a bearing rated above 5.4 kN',
          ],
        },
      },
      { say: 'Pick a catalog bearing well above 5.4 kN. One that just passes has no margin, and your load is only an estimate. Bearings are cheap. Failure is not.' },
      { say: 'Check the torque against your body. 28.6 N·m is about a 10 kilogram push on a 30 cm wrench. If a calculation gave you 2,860, suspect the units.' },
      { say: 'Bearing type matters too. A deep-groove ball bearing takes radial loads well. Spur gears push no sideways thrust, so plain balls suit this shaft.' },
      { say: 'Torque lives in the shaft only between the motor and the pinion. Past it, the shaft carries bending alone. Size each stretch for its load.' },
      {
        lab: {
          title: 'Reactions at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. A model shaft lies on two supports with a scale under each. A single brass weight stands in for the gear.',
          steps: [
            {
              do: 'Put the weight exactly at the middle',
              see: 'Both scales read the same, each exactly half of the weight. The bending moment is largest here.',
            },
            {
              do: 'Slide the weight to one quarter of the span',
              ask: 'The weight is 1,000 N and sits one quarter of the way along. What do the scales read?',
              replies: ['500 N and 500 N', '750 N and 250 N', '900 N and 100 N'],
              right: 1,
              why: 'The closer support carries more, in proportion to the weight’s distance from the other: 750 N near, 250 N far. Together they equal the weight.',
            },
            {
              do: 'Slide it almost to one support',
              see: 'The near scale reads nearly the full weight, and the far one nearly nothing. The shaft hardly bends, but that bearing carries almost all.',
            },
            {
              do: 'Choose where to put a gear on a shaft',
              ask: 'Both bearings are the same size. Where should a heavy gear sit?',
              replies: ['Near the middle, to share the load evenly', 'Near one bearing, to cut the bending', 'It makes no difference'],
              right: 1,
              why: 'Near one support the bending moment is small, so the shaft can be thinner, but that bearing takes more load. The designer weighs both: shaft size against bearing life.',
            },
          ],
          record: 'In your own words: how does the gear’s position change the shaft and the bearings?',
          after: 'Every gearbox is this trade. Moving a gear changes the reactions, the moment and the shaft size.',
        },
      },
      {
        solve: {
          title: 'The load on the shaft',
          prompt: 'A 24-tooth, module 2.5 pinion (60 mm across) carries 40 N·m. What is the resultant force of the teeth, `√(Wt² + Wr²)`, in newtons? Use a 20° pressure angle.',
          answer: 1419,
          tolerance: 8,
          unit: 'N',
          hints: [
            'Wt = 2T / d = 2 × 40 / 0.060 = 1,333 N. Then Wr = Wt × tan 20°.',
            'Wr = 1,333 × 0.364 = 485 N. Now combine them as the hypotenuse.',
          ],
          solution: 'Wt = 2 × 40 / 0.060 = 1,333 N. Wr = 1,333 × 0.364 = 485 N. Resultant = √(1,333² + 485²) = 1,419 N.',
          after: 'About 1,419 N, 6 percent more than the tangential force alone. Leaving out the radial part is a real, common error.',
        },
      },
      {
        solve: {
          title: 'The bearing rating you need',
          prompt: 'That pinion is midway between two bearings, so each carries half of 1,419 N. You want 10,000 hours at 1500 rpm. What dynamic rating C is the least you need, in newtons?',
          answer: 6850,
          tolerance: 50,
          unit: 'N',
          hints: [
            'P = 1,419 / 2 = 709.5 N. Revolutions = 10,000 × 60 × 1500 = 900 million.',
            'C = P × L^(1/3) with L = 900 (million). The cube root of 900 is about 9.65.',
          ],
          solution: 'P = 709.5 N. L = 10,000 × 60 × 1,500 / 10⁶ = 900 million rev. C = 709.5 × 900^(1/3) = 709.5 × 9.65 = 6,850 N.',
          after: 'At least 6.85 kN. Choose the next catalog size up, then check that the bore fits your shaft.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: trace one load from the gear teeth to the bearings, naming each step.',
          example: 'Torque gives the tangential force. Add the radial part. Split the resultant into reactions. Find the peak moment. Size the shaft. Pick a bearing with C above the need.',
        },
      },
      { say: 'Notice that you never needed anything new. Every step was a tool from unit one. That is what practice is for. Next, the bolts.' },
    ],
    recap: [
      'Follow the load: torque gives Wt, then Wr = Wt tan 20°, then the resultant that the shaft and bearings feel.',
      'A midspan load gives reactions of W/2 and a peak moment of WL/4. Off center, the nearer bearing takes more.',
      'Size the shaft from M and T, then check fatigue; the gear’s position trades shaft size against bearing load.',
      'Required rating: C = P × L^(1/3), with L in million revolutions. Choose a catalog bearing with margin.',
    ],
    words: [
      { term: 'resultant force', means: 'the single force that combines two or more forces acting together' },
      { term: 'reaction', means: 'the force a support, such as a bearing, pushes back with' },
      { term: 'midspan', means: 'the middle point between two supports' },
      { term: 'dynamic rating', means: 'the bearing load that gives a life of a million revolutions' },
      { term: 'span', means: 'the distance between a shaft’s two bearings' },
    ],
    homework: {
      deed: 'Size the bearing for a gearbox shaft of your own choice',
      how: '1. Invent a small gearbox: pick a motor power (say 1 kW), a speed, a pinion tooth count and a module.\n2. Compute T, Wt, Wr and the resultant, then the reactions with the pinion at midspan.\n3. Choose a target life in hours and compute the C you need.\n4. Look up three catalog bearings on a manufacturer’s site and write down which meet it. Do not build anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'me301-8',
    title: 'Practice: Bolted Joints, Checked Twice',
    minutes: 13,
    goals: [
      'Find the bolt load and the clamp force under an outside load',
      'Check a bolted joint three ways: bolt strength, separation and fatigue',
      'Convert a preload into a tightening torque and know how loose that is',
    ],
    steps: [
      {
        say: 'Bolts are cheap, and when they fail things come apart. So we check them three ways: strength, separation and fatigue, each its own question.',
        board: {
          title: 'ME 301 · Lesson 8: Bolted joints',
          lines: [
            'Bolt load and clamp force under load P',
            'Check 1: is the bolt strong enough?',
            'Check 2: does the joint stay clamped?',
            'Check 3: will the bolt survive repeated loads?',
          ],
        },
      },
      {
        say: 'The case: four M10 bolts, class 8.8, hold a bearing housing. Each sees 6 kN outside load. The joint constant is 0.2; preload is 75 percent of proof.',
        board: {
          title: 'Check 1: the bolt itself',
          lines: [
            'Fi = 0.75 × 58 × 600 = 26.1 kN',
            'Fb = Fi + C P = 26.1 + 0.2 × 6 = 27.3 kN',
            'σ = 27,300 / 58 = 471 MPa, under proof 600 MPa',
            'Passes. Proof load is 34.8 kN, we are at 27.3',
          ],
        },
      },
      { say: 'Notice how little the outside load added. The bolt went from 26.1 to 27.3 kN. A preloaded bolt barely feels the load, which is the whole point.' },
      { say: 'Where does Fi come from? You choose it: about 75 percent of proof for a bolt you may remove, and up to 90 percent for a permanent joint.' },
      {
        say: 'Check two is separation. If the outside load grows enough, the parts open up and the bolt takes the whole load. We want to stay far from that.',
        board: {
          title: 'Check 2: does it stay clamped?',
          lines: [
            'Clamp force Fm = Fi − (1 − C) P',
            '= 26.1 − 0.8 × 6 = 21.3 kN, still clamped',
            'Joint opens when Fm = 0: P = Fi / (1 − C)',
            '= 26.1 / 0.8 = 32.6 kN, 5.4 times our load',
          ],
        },
      },
      {
        check: {
          ask: 'A joint has Fi = 20 kN and C = 0.25. At what outside load does it open?',
          replies: ['5 kN', '15 kN', '26.7 kN', '80 kN'],
          right: 2,
          why: 'Opens when Fi = (1 − C) P, so P = 20 / 0.75 = 26.7 kN. Once it opens, the bolt carries the whole load and fatigue life collapses.',
        },
      },
      {
        say: 'Check three, fatigue. A load that comes and goes between 0 and P swings the bolt by only C·P. Half of that is the alternating stress.',
        board: {
          title: 'Check 3: fatigue of the bolt',
          lines: [
            'σa = C P / (2 At) = 0.2 × 6,000 / (2 × 58) = 10.3 MPa',
            'Preload stress σi = 26,100 / 58 = 450 MPa',
            'Class 8.8, rolled threads (textbook): Sut 830, Se 129 MPa',
            'n = Se (Sut − σi) / (σa (Sut + Se))',
            '= 129 × 380 / (10.3 × 959) = 4.9',
          ],
        },
      },
      { say: 'That is the Goodman line with the preload built in. A big steady stress, a tiny swing. It is a good deal, and it is why preload is not optional.' },
      { say: 'Bolts also work as a group. They share a load only if the plate is stiff and they are tightened evenly, in a cross pattern and in steps.' },
      { say: 'And threads are poor in shear. If a joint must resist sliding, add a dowel pin or a shoulder bolt, and keep the thread out of the shear plane.' },
      { say: 'The usual slips. The nominal diameter used for stress, not At. Too little preload. Oil changing the torque. One bolt left to carry it all.' },
      {
        lab: {
          title: 'Loading a bolted joint at the bench',
          at: 2,
          intro: 'Come to the test bench. A bolt with a load washer under its head clamps two steel blocks, and a hydraulic puller applies an outside load.',
          steps: [
            {
              do: 'Tighten the bolt to 20 kN and read the washer',
              see: 'The load washer reads 20 kN. The blocks are pressed together as hard as the bolt can pull. This is the preload.',
            },
            {
              do: 'Apply a 10 kN outside pull, joint constant 0.25',
              ask: 'About what does the washer read now?',
              replies: ['30 kN', '22.5 kN', '10 kN'],
              right: 1,
              why: 'Fb = Fi + C P = 20 + 0.25 × 10 = 22.5 kN. The bolt takes a quarter of the load. The rest eases the clamping.',
            },
            {
              do: 'Check the clamp force between the blocks',
              ask: 'What is left of the clamping force?',
              replies: ['12.5 kN', '30 kN', '20 kN'],
              right: 0,
              why: 'Fm = Fi − (1 − C) P = 20 − 0.75 × 10 = 12.5 kN. The three quarters of the load that the bolt did not take came out of the clamping.',
            },
            {
              do: 'Raise the outside pull until the blocks open',
              see: 'The gap shows at about 27 kN. The washer jumps toward the full load. Beyond this point the bolt takes the whole load.',
            },
          ],
          record: 'In your own words: how does a preloaded bolt protect itself from a repeated load?',
          after: 'The bolt barely moves while the clamp does the work. That is why you tighten bolts properly.',
        },
      },
      { say: 'Two problems to finish. First separation, then the swing the bolt feels. The method is the one on the board.' },
      {
        solve: {
          title: 'When does the joint open?',
          prompt: 'An M8 joint has a preload Fi = 16 kN and a joint constant C = 0.25. What outside load P in kN just opens the joint? Use `P = Fi / (1 − C)`.',
          answer: 21.3,
          tolerance: 0.2,
          unit: 'kN',
          hints: [
            'The joint opens when the clamp force falls to zero: Fi = (1 − C) P.',
            'P = 16 / 0.75.',
          ],
          solution: 'Fm = Fi − (1 − C) P = 0 gives P = Fi / (1 − C) = 16 / 0.75 = 21.3 kN.',
          after: '21.3 kN. If the real load is 8 kN, the joint has a separation factor of 2.7.',
        },
      },
      {
        solve: {
          title: 'The swing the bolt feels',
          prompt: 'An M8 bolt (At = 36.6 mm²) in a joint with C = 0.25 sees an outside load that cycles 0 to 8 kN. What is the alternating stress, `σa = C P / (2 At)`, in MPa?',
          answer: 27.3,
          tolerance: 0.3,
          unit: 'MPa',
          hints: [
            'C P = 0.25 × 8,000 = 2,000 N is the swing in the bolt.',
            'Divide by 2 × 36.6 mm².',
          ],
          solution: 'Swing in bolt load = C P = 0.25 × 8,000 = 2,000 N. σa = 2,000 / (2 × 36.6) = 27.3 MPa.',
          after: '27.3 MPa. That is small beside the 8.8 bolt’s endurance limit of 129 MPa. The bolt is fine, if it stays clamped.',
        },
      },
      {
        check: {
          ask: 'An M8 bolt needs Fi = 16 kN. With K = 0.2 the torque is T = K Fi d. What is the torque, and what if the threads are oiled?',
          replies: ['25.6 N·m; oiled it gives more preload', '25.6 N·m; oiled it gives less preload', '2.56 N·m; no change', '128 N·m; oiled it gives more'],
          right: 0,
          why: 'T = 0.2 × 16,000 × 0.008 = 25.6 N·m. Oil lowers K, so the same torque drives the preload up, even past proof. Use the torque spec for the lubricant used.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain the three checks on a bolted joint, and which failure each one protects against.',
          look: ['strength', 'separation', 'fatigue', 'preload', 'clamp'],
          model: 'First, the bolt’s stress under load stays below its proof strength. Second, the clamp force stays above zero so the joint does not open. Third, the small swing in bolt load stays below the fatigue limit, which preload makes possible.',
        },
      },
      { say: 'That finishes the practice unit. Next, we step into the working world and see how engineers do this for pay.' },
    ],
    recap: [
      'Under an outside load P the bolt carries Fb = Fi + C P and the clamp force is Fm = Fi − (1 − C) P.',
      'Three checks: bolt stress under proof, separation (P below Fi / (1 − C)) and fatigue (σa = C P / 2At).',
      'Preload makes a large steady stress and a tiny swing. That is why a tight bolt lasts and a loose one fails.',
      'Torque gives preload only roughly. Use the right K, and the torque spec for the lubricant in use.',
    ],
    words: [
      { term: 'separation', means: 'the joint opening up when the outside load exceeds the preload’s grip' },
      { term: 'clamp force', means: 'the force still pressing the joined parts together' },
      { term: 'tensile-stress area', means: 'the effective area of a threaded bolt, used for its stress' },
      { term: 'nut factor (K)', means: 'a number linking tightening torque to preload; it depends on the lubricant' },
      { term: 'load washer', means: 'a washer that measures the bolt’s tension directly' },
    ],
    homework: {
      deed: 'Check a bolted joint on paper, three ways',
      how: '1. Pick a joint of your own invention, such as four M8 bolts holding a motor plate, and choose an outside load per bolt.\n2. Look up At and the proof strength for your bolt size and class (a table on a fastener supplier’s site).\n3. Compute Fb, Fm and the separation load, then σa.\n4. Write one page with the three checks and a conclusion. Do not tighten or load a real joint to test it.',
      link: 'https://www.engineeringtoolbox.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'me301-9',
    title: 'On the Job: A Calculation Someone Else Can Check',
    minutes: 14,
    goals: [
      'Lay out a design calculation so a stranger can follow and check it',
      'State the requirement, the result and what was not checked',
      'Report the answer to a manager in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome to unit three. From here we work like people who are paid to do this. First lesson: nobody takes your word for a number. They check it.',
        board: {
          title: 'ME 301 · Lesson 9: A checkable calculation',
          lines: [
            'The calculation page, and what goes on it',
            'Inputs with sources, assumptions, results',
            'Saying what you did not check',
            'The email that reports it',
          ],
        },
      },
      { say: 'In industry a second engineer re-does your work before a part is made. And in six months, you will be that stranger, trying to read your own page.' },
      {
        say: 'So a calculation page has a fixed shape. Anyone can start at the top and follow it to the bottom without asking you a single question.',
        board: {
          title: 'The calculation page',
          lines: [
            'Header: what, who, date, revision letter',
            'Inputs, each with units and a source',
            'Assumptions, stated plainly',
            'Method: the formula, then the numbers, with units',
            'Result against the requirement; conclusion and limits',
          ],
        },
      },
      { say: 'Most people use Excel or Google Sheets. Put inputs in labeled cells with units, and have formulas point at them. Never retype a number.' },
      { say: 'Then hand-check one row with a calculator. If sheet and hand disagree, one has a mistake, and you find it before anyone else does.' },
      {
        say: 'An email arrives from Dana, the project manager. A customer wants to hang a 200 kg tank from a ceiling on two threaded steel rods. Will M8 do?',
        board: {
          title: 'The case: a hanging tank',
          lines: [
            '200 kg full: W = 200 × 9.81 = 1,962 N',
            'Shock factor 1.5 (starts and bumps): 2,943 N',
            'Two rods share it: 1,472 N each',
            'M8 rod: At = 36.6 mm², σ = 40.2 MPa',
            'Class 4.6, Sy = 240 MPa: n = 240 / 40.2 = 6.0',
          ],
        },
      },
      {
        check: {
          ask: 'A reviewer asks where the 200 kg came from. What should your page show for that input?',
          replies: [
            'The source: nameplate, tank full of water, customer’s data sheet',
            'Nothing; the number speaks for itself',
            'Only your initials',
            'The final factor of safety',
          ],
          right: 0,
          why: 'Every input carries its source or is marked “assumed.” Then a reviewer can trace it, and a wrong input can be found and fixed without redoing everything.',
        },
      },
      { say: 'The requirement comes from the customer, a code or your company. Here the customer wants a factor of at least 3. Write the target beside the result.' },
      { say: 'Lifting devices are different. Standards like ASME B30 and BTH-1 set their own factors for them. Ask your lead before you touch one.' },
      {
        say: 'The end of the page matters most. State the result, pass or fail, and above all what you did not check. That line protects the customer and you.',
        board: {
          title: 'The ending of the page',
          lines: [
            'Result: n = 6.0 against 3.0 required. PASS',
            'Checked: the two rods in tension only',
            'Not checked: ceiling anchors, nuts, the tank’s lugs',
            'Condition: rods hang straight, no side load',
          ],
        },
      },
      {
        check: {
          ask: 'The rods pass, but you never looked at the ceiling anchors. What should the conclusion say?',
          replies: [
            'The hanger is safe',
            'The rods pass. The anchors were not checked and need their own review.',
            'The rods pass, so everything passes',
            'Nothing about the anchors, to keep it short',
          ],
          right: 1,
          why: 'A conclusion covers what you checked and names what you did not. “Safe” claims the whole hanger, and you now own an anchor failure you never looked at.',
        },
      },
      { say: 'Ethics shows up here, quietly. If the margin is thin, say so, even on a Friday afternoon. Never nudge a factor to get a pass. Offer a fix.' },
      {
        solve: {
          title: 'Check a pump hanger',
          prompt: 'A 120 kg pump hangs from one M10 rod (At = 58 mm², Sy = 240 MPa). Use a shock factor of 2 on the weight, g = 9.81. What is the factor of safety?',
          answer: 5.9,
          tolerance: 0.1,
          hints: [
            'Design load = 120 × 9.81 × 2 = 2,354 N. Stress = load / At.',
            'σ = 2,354 / 58 = 40.6 MPa. Then n = Sy / σ.',
          ],
          solution: 'Design load = 120 × 9.81 × 2 = 2,354 N. σ = 2,354 / 58 = 40.6 MPa. n = 240 / 40.6 = 5.9.',
          after: 'About 5.9. Now write it up, with the source for each input and the limits. A number alone is not a result.',
        },
      },
      { say: 'Now tell Dana. Lead with the answer, give the two key numbers, say what you did not check, and ask for what you need next. Short, plain, no hedging.' },
      {
        code: {
          title: 'Reply to the project manager',
          kind: 'write',
          prompt: 'Write your reply to Dana about the two M8 rods. Lead with the answer, give the factor of safety and the requirement, name your assumptions, say what you did not check, and ask one question.',
          starter: 'Hi Dana,\n\nThe rods should be fine. Let me know.\n\nSam',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Gives the factor of safety', uses: 'factor of safety|safety factor' },
            { name: 'Uses at least four numbers', count: '\\d+(\\.\\d+)?', min: 4 },
            { name: 'Names an assumption', uses: 'assum' },
            { name: 'Says what was not checked', uses: 'did not check|have not checked|not checked|not included' },
            { name: 'No vague “should be fine”', lacks: 'should be fine|probably fine|looks fine|no problem' },
            { name: 'Has between 2 and 6 paragraphs', paragraphs: [2, 6] },
          ],
          hints: [
            'Open with the answer: the rods can carry the tank, with n = 6.0 against the 3.0 asked for.',
            'Name one assumption (full tank, shock factor 1.5, load shared evenly), then say what you did not check: the anchors, nuts and lugs.',
          ],
          solution: 'Hi Dana,\n\nThe two M8 rods can carry the 200 kg tank. Each rod sees about 40 MPa against a yield strength of 240 MPa, so the factor of safety is 6.0, well above the 3.0 the customer asked for. I assumed a full tank, a shock factor of 1.5 and the load shared evenly between the rods.\n\nI did not check the ceiling anchors, the nuts or the tank’s lifting lugs. Those need their own review before anything is hung. My calculation sheet is attached.\n\nCan you ask the customer what the ceiling is made of?\n\nSam',
          review: 'The professor looks for the answer first, the numbers, a stated assumption, an honest limit and one clear request.',
          after: 'That is an email a manager can act on in thirty seconds. The limits paragraph is the one that keeps you out of trouble.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: list the parts of a calculation page and say why “not checked” matters.',
          example: 'Header, inputs with sources, assumptions, method, result against the requirement, then conclusion and limits. Naming what I did not check keeps a pass from being read as a promise about everything.',
        },
      },
      { say: 'Next time: you will not design every part from scratch. Real engineers choose bearings and bolts from catalogs. Let’s learn to read one.' },
    ],
    recap: [
      'A calculation page has a header, inputs with sources, assumptions, method, result against the requirement, then the conclusion.',
      'Use a spreadsheet with labeled input cells and units, and hand-check one row.',
      'Always write what you did not check. A pass covers only what you looked at.',
      'Report by email: the answer first, the key numbers, the limits, one clear request.',
    ],
    words: [
      { term: 'calculation package', means: 'the written pages that show how a design was checked, so others can follow it' },
      { term: 'assumption', means: 'a stated guess or choice that the calculation depends on' },
      { term: 'requirement', means: 'the target the design must meet, such as a minimum factor of safety' },
      { term: 'shock factor', means: 'a multiplier on the weight for starts, stops and bumps' },
      { term: 'revision', means: 'a lettered version of a page, so everyone knows which one is current' },
    ],
    homework: {
      deed: 'Write a checkable one-page calculation for a hanging load',
      how: '1. Pick something light you could hang, such as a 5 kg planter on a chain or rod. Do not hang anything in real life.\n2. Open Google Sheets or Excel. Put the inputs in cells with units and a source column, then compute the stress and the factor of safety from cell references.\n3. Add an assumptions line and a conclusion that says what you did not check.\n4. Ask a friend or relative to find one weak spot. Save the file with a revision letter.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'me301-10',
    title: 'On the Job: Choosing Parts from a Catalog',
    minutes: 14,
    goals: [
      'Read a bearing’s designation and a bolt’s specification',
      'Select a bearing from a catalog against a required rating',
      'Write a parts list a supplier and a buyer can act on',
    ],
    steps: [
      {
        say: 'Here is a surprise. Working engineers almost never design a bearing or a bolt. They choose one from a catalog. Today you learn to do that well.',
        board: {
          title: 'ME 301 · Lesson 10: Choosing from a catalog',
          lines: [
            'Reading a bearing’s name',
            'Comparing candidates against the rating you need',
            'Specifying a bolt in words a supplier understands',
            'The parts list that goes to the buyer',
          ],
        },
      },
      { say: 'Makers like SKF, NSK and Timken publish catalogs and online calculators. Fastener suppliers list every standard bolt. Turn your need into their words.' },
      {
        say: 'A bearing’s name is a code. Learn to read it, because a drawing will say “6205-2RS” and a buyer will order exactly that.',
        board: {
          title: 'Reading 6205-2RS',
          lines: [
            '6   deep-groove ball bearing',
            '2   light series (3 would be medium)',
            '05  bore code: ×5 mm, so 25 mm',
            '2RS rubber seals on both sides',
            'Check: 04 is 20 mm, so a 6204 has a 20 mm bore',
          ],
        },
      },
      {
        check: {
          ask: 'A drawing calls for a 6304 bearing. About how big is the bore?',
          replies: ['4 mm', '20 mm', '63 mm', '40 mm'],
          right: 1,
          why: 'Bore codes from 04 up are multiplied by 5: 04 means 20 mm. The 3 means a medium series, a bigger bearing on the same bore than the 6204.',
        },
      },
      { say: 'Selecting follows an order: the C your life needs, a bore that fits your shaft, then compare candidates and check the limits the catalog lists.' },
      {
        say: 'Three bearings fit a 20 mm shaft, and lesson 7 needs C of at least 5.4 kN. These figures are made up for practice. Real ones come from the catalog.',
        board: {
          title: 'Comparing candidates',
          lines: [
            'Need: bore 20 mm, C ≥ 5.4 kN',
            'A: C = 4.0 kN   fails: short of the need',
            'B: C = 9.5 kN   passes with margin 1.8',
            'C: C = 12.7 kN  passes, bigger, costs more',
            'Pick B unless space or load growth argues otherwise',
          ],
        },
      },
      {
        check: {
          ask: 'You need a 20 mm bore and C of at least 5.4 kN. Which do you order?',
          replies: [
            'A: C = 4.0 kN, the cheapest',
            'B: C = 9.5 kN, 20 mm bore, in stock',
            'C: C = 5.4 kN exactly, no stock listed',
            'D: C = 12.7 kN, 25 mm bore',
          ],
          right: 1,
          why: 'B fits the shaft, beats the need with margin and is in stock. A is too weak, C has no margin, and D has the wrong bore for a 20 mm shaft.',
        },
      },
      { say: 'Slow shafts are different. A bearing at 10 rpm will not wear out. It can dent under load instead, so look at its static rating C0 in the catalog.' },
      { say: 'Also read the speed limit, the seals and the grease. And confirm C is the standard rating for a million revolutions, so makers compare fairly.' },
      {
        say: 'Now bolts. A supplier cannot read your mind, so the spec lists size, length, type, strength class and finish. Here is the M10 from lesson 8.',
        board: {
          title: 'A bolt, specified',
          lines: [
            'M10 × 1.5 × 40 mm long',
            'Hex head screw, ISO 4017 (threaded to the head)',
            'Property class 8.8',
            'Zinc plated',
            'Tighten to 39 N·m, lightly oiled (K = 0.15)',
          ],
        },
      },
      { say: 'Look at a real bolt head. The class is stamped there: 8.8, 10.9. A bolt with no mark has no known strength, and it must not go into a critical joint.' },
      {
        check: {
          ask: 'A bolt in the bin has a plain head with no marking. Your joint is critical. What do you do?',
          replies: [
            'Use it, since it fits',
            'Use two to make up for it',
            'Do not use it; order a marked bolt of the stated class',
            'Paint a mark on its head',
          ],
          right: 2,
          why: 'An unmarked bolt could be weak steel. Strength is proved by the supplier’s marking and papers, not by fit. Critical joints take marked parts of the class on your drawing.',
        },
      },
      { say: 'Buy from authorized distributors and keep the certificates for critical parts. Counterfeit bearings and bolts are real, and they fail badly.' },
      {
        say: 'Last, the parts list, the BOM. It is the document the buyer works from: one line a part, with the number, quantity, supplier and lead time.',
        board: {
          title: 'A parts list (BOM)',
          lines: [
            '1  Bearing 6204-2RS   qty 2   distributor A   3 days',
            '2  Screw M10×40 8.8   qty 4   distributor B   2 days',
            '3  Washer M10 plated  qty 4   distributor B   2 days',
            '4  Shaft, 20 mm, 1045 steel   qty 1   stock bar, cut',
          ],
        },
      },
      {
        solve: {
          title: 'The rating a catalog bearing must beat',
          prompt: 'A bearing carries 1.2 kN at 1750 rpm and must last 15,000 hours. What is the least dynamic rating C, in kN? Use `C = P × L^(1/3)`, with L in million revolutions.',
          answer: 13.96,
          tolerance: 0.15,
          unit: 'kN',
          hints: [
            'L = 15,000 h × 60 × 1,750 rpm = 1,575 million revolutions.',
            'The cube root of 1,575 is about 11.63. Multiply by 1.2 kN.',
          ],
          solution: 'L = 15,000 × 60 × 1,750 / 10⁶ = 1,575 million rev. C = 1.2 × 1,575^(1/3) = 1.2 × 11.63 = 13.96 kN.',
          after: 'About 14 kN. Now search the catalog for a bearing above that, with the right bore.',
        },
      },
      {
        solve: {
          title: 'The torque to write on the drawing',
          prompt: 'An M10 class 8.8 bolt (At = 58 mm², Sp = 600 MPa) is tightened to 75% of proof with lightly oiled threads, K = 0.15. What torque `T = K Fi d` in N·m?',
          answer: 39.2,
          tolerance: 0.4,
          unit: 'N·m',
          hints: [
            'Fi = 0.75 × 58 × 600 = 26,100 N.',
            'T = 0.15 × 26,100 N × 0.010 m.',
          ],
          solution: 'Fi = 0.75 × 58 × 600 = 26,100 N. T = K Fi d = 0.15 × 26,100 × 0.010 = 39.2 N·m.',
          after: 'About 39 N·m, written on the drawing with the lubricant. Dry threads would need a different number.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: how do you go from a required rating to an order for a bearing, and what do you write for a bolt?',
          example: 'Compute the required C, find the bore, compare catalog bearings with margin, and check C0 and speed. For a bolt, give size, length, type, class, finish and torque.',
        },
      },
      { say: 'Now you can buy what you design. Next, what happens when something you or someone else designed breaks anyway.' },
    ],
    recap: [
      'A bearing code tells you its type, series, bore (code × 5 mm from 04) and seals.',
      'Select with required C, bore, margin, then check C0, speed limit and availability.',
      'Specify a bolt completely: size, length, type, property class, finish and torque with lubricant.',
      'A parts list gives the buyer part number, quantity, supplier and lead time. Buy marked parts from authorized sources.',
    ],
    words: [
      { term: 'designation', means: 'the code on a bearing that tells its type, series and bore' },
      { term: 'static rating (C0)', means: 'the load a slow or still bearing can carry without denting its races' },
      { term: 'property class', means: 'the strength rating stamped on a bolt head, such as 8.8' },
      { term: 'bill of materials', means: 'the parts list, one line for each part, that a buyer works from' },
      { term: 'lead time', means: 'how long a supplier takes to deliver a part' },
    ],
    homework: {
      deed: 'Look up a real bearing and bolt, and write a five-line parts list',
      how: '1. On a bearing maker’s website, find the 6205-2RS. Write its bore, outside diameter, width, dynamic rating C and static rating C0.\n2. On a fastener supplier’s site, find an M10 × 40 mm hex head screw, class 8.8, and note its price and stock.\n3. Write a five-line parts list with part, quantity, supplier and lead time.\n4. Save it as a spreadsheet. Do not buy anything.',
      link: 'https://www.skf.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'me301-11',
    title: 'On the Job: Failure Analysis of a Broken Shaft',
    minutes: 14,
    goals: [
      'Preserve and read a fracture for its origin and its cause',
      'Compare a broken part with its drawing and your own fatigue check',
      'Report the findings in plain, factual language',
    ],
    steps: [
      {
        say: 'Sooner or later a part you know breaks, and someone wants to know why. Failure analysis is detective work, and your calculations are the tools.',
        board: {
          title: 'ME 301 · Lesson 11: Reading a broken part',
          lines: [
            '1. Preserve the evidence',
            '2. Read the fracture surface',
            '3. Compare with the drawing and the numbers',
            '4. Find the cause, and report it',
          ],
        },
      },
      { say: 'The case: a customer returns a 30 mm conveyor roller shaft that snapped after five months. You get the two halves in a box, and a short note.' },
      {
        check: {
          ask: 'A coworker wants to wash the break with solvent and press the halves together to see how they fit. What do you say?',
          replies: [
            'Fine; the fit shows how the crack ran',
            'Only clean it, never press the halves',
            'Do not: cleaning and rubbing wipe out the evidence',
            'Brush it first, then photograph it',
          ],
          right: 2,
          why: 'The fracture surface is the evidence. Cleaning, brushing or rubbing the halves together smears the beach marks you need. Photograph, then bag them apart.',
        },
      },
      { say: 'So step one is preserve. Photograph with a ruler in view. Bag the halves apart. Record hours run and the load. Wear gloves and eye protection.' },
      { say: 'Interview people too. How many hours had it run? Was there a jam, a shock, a new belt? A part’s history often explains what the metal cannot.' },
      {
        say: 'Step two is reading the surface. A fatigue break writes its own history, from the first crack to the final snap.',
        board: {
          title: 'Reading the fracture',
          lines: [
            'Beach marks: slow crack growth over many cycles',
            'Origin: where the marks fan out from, often a corner',
            'Final zone: the last bit that snapped in one go',
            'Small final zone: the stress was low, the crack ran far',
            'Big final zone, or a necked cup-and-cone: one overload',
          ],
        },
      },
      {
        check: {
          ask: 'A shaft shows beach marks across most of the section and a tiny final zone. What does that say about the stress?',
          replies: [
            'It was far above yield',
            'It was low: the crack ran a long way before the snap',
            'It was a single big overload',
            'It was fully compressive',
          ],
          right: 1,
          why: 'A small final zone means little steel was left when it snapped, so even a modest load finished it. Many beach marks mean many cycles. Low stress, long life, then a crack.',
        },
      },
      { say: 'Step three, compare. Measure the real part against its drawing: diameter, fillet radius, hardness. Ask what the machine really did, like a jam.' },
      { say: 'Hardness matters as well. A shop tester gives a number you can compare with the material certificate, and a soft or brittle batch can show up there.' },
      {
        say: 'Back to our shaft. The origin sits at the shoulder, on the surface. You measure the fillet, and the radius is far smaller than the drawing says.',
        board: {
          title: 'The case: the broken roller shaft',
          lines: [
            'Beach marks fan from the shoulder fillet',
            'Drawing: fillet radius 1.5 mm',
            'Measured: about 0.2 mm, nearly a sharp corner',
            'Final zone small, so the stress was modest',
            'Likely cause: sharp fillet, high Kf, fatigue',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the broken axle',
          at: 0,
          intro: 'Come over to the demonstration table. The broken axle from the wall is here, with a magnifier. Read it the way an analyst would.',
          steps: [
            {
              do: 'Look at the break through the magnifier',
              see: 'Fine curved ripples spread across the face like rings on a tree, centered on a point at the edge. That is the crack’s growth history.',
            },
            {
              do: 'Find where the ripples begin',
              ask: 'Where did this crack start?',
              replies: ['At the center of the face', 'At the corner on the edge, where the ripples fan from', 'At the far side from the ripples'],
              right: 1,
              why: 'Beach marks are rings around the origin, so the crack began at the point they spread from, here a corner at the surface. Cracks begin at stress concentrations.',
            },
            {
              do: 'Find the final zone',
              see: 'Across from the origin is a rough, grainy patch, the part that snapped at the end. It is small, about a tenth of the face.',
            },
            {
              do: 'Judge the load',
              ask: 'The final zone is small and the ripples are many. How was this axle loaded when it failed?',
              replies: ['Far above its strength, in one overload', 'Lightly, for a very long time', 'Not at all'],
              right: 1,
              why: 'Many cycles and a small final zone say the stress was light but repeated. This is a classic high-cycle fatigue failure from a stress concentration.',
            },
          ],
          record: 'In your own words: what three things did the break tell you, and in what order did you read them?',
          after: 'Origin, history, final zone. That is the story. Then you go and find out why the origin was weak.',
        },
      },
      { say: 'Find the cause, not just the crack. Keep asking why. Why a crack? A sharp fillet. Why sharp? Wrong tool. Why that tool? The drawing was unclear.' },
      { say: 'Fix the cause, then look wider. If one shaft had a sharp fillet, the rest of that batch probably did too. Check them before the next one breaks.' },
      {
        solve: {
          title: 'How much did the sharp fillet cost?',
          prompt: 'The shaft’s nominal alternating stress is 60 MPa and its endurance limit Se is 200 MPa. The drawn fillet gives Kf = 1.6, but the sharp one as made gives Kf = 2.4. With zero mean stress, what factor of safety does the part as made have?',
          answer: 1.39,
          tolerance: 0.03,
          hints: [
            'σa as made = 2.4 × 60 = 144 MPa.',
            'n = Se / σa = 200 / 144.',
          ],
          solution: 'σa as made = 2.4 × 60 = 144 MPa. n = 200 / 144 = 1.39. As drawn, with Kf = 1.6, it would have been 200 / 96 = 2.1.',
          after: '1.39 instead of 2.1. That one wrong corner explains the failure and tells you the fix: hold the fillet radius on the drawing.',
        },
      },
      {
        say: 'Then you report. Facts first, then evidence, then cause, then what to change. Use plain, careful words, and never blame a person.',
        board: {
          title: 'The failure report, in five parts',
          lines: [
            'What came in, and its history',
            'What we saw: photos with a ruler',
            'What we measured: fillet, hardness, diameter',
            'The cause, as “consistent with”, and why',
            'What to change, and which parts to check',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in the report?',
          replies: [
            'The break is consistent with fatigue from the shoulder fillet, 0.2 mm in radius.',
            'The machinist cut it wrong and is at fault.',
            'This shaft was obviously defective.',
            'Everyone should have seen it coming.',
          ],
          right: 0,
          why: 'Good reports state what was seen and measured and say what it is consistent with. They do not blame people or overstate. If someone was hurt, hand the matter to your lead.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: the steps of a failure analysis, and what the final zone tells you.',
          example: 'Preserve the part, read the beach marks to the origin, measure the part against the drawing, find the cause, and report. A small final zone means the stress was low when it broke.',
        },
      },
      { say: 'That is a skill with real weight. Next, the standards, the safety rules and the review that try to stop failures before they happen.' },
    ],
    recap: [
      'Preserve the fracture first: do not clean it or rub the halves, photograph it with a ruler, and record the history.',
      'Beach marks fan out from the origin. A small final zone means a low stress, and a necked break means a single overload.',
      'Compare the part with its drawing: a sharp fillet raises Kf and can cut the factor from 2.1 to 1.4.',
      'Report facts, evidence, a cause worded as “consistent with”, and a fix. Never blame a person.',
    ],
    words: [
      { term: 'failure analysis', means: 'the study of a broken part to find out how and why it failed' },
      { term: 'origin', means: 'the spot where a fatigue crack began, found where the beach marks fan from' },
      { term: 'final zone', means: 'the last area to break, which snaps in one go' },
      { term: 'root cause', means: 'the first reason in the chain, which, if fixed, prevents the failure' },
      { term: 'consistent with', means: 'careful wording meaning the evidence fits a cause without proving it' },
    ],
    homework: {
      deed: 'Write a mini failure report on a broken everyday object',
      how: '1. Find something that has already broken: a snapped plastic hanger, a cracked tool handle, a broken zipper pull. Do not break anything new, and handle broken edges with care, since they can be sharp.\n2. Photograph the break with a ruler beside it. Look for a smooth growth region and a rough final zone.\n3. Write a one-page report with the five parts from the lesson: what came in, what you saw, what you measured, the likely cause and what to change.\n4. Use the phrase “consistent with” at least once.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'me301-12',
    title: 'On the Job: Standards, Safety and the Design Review',
    minutes: 14,
    goals: [
      'Name the standards a machine designer meets and what each covers',
      'Apply the order for dealing with a hazard: design out, guard, warn',
      'Handle a design review, and hand a design over in writing',
    ],
    steps: [
      {
        say: 'Before a machine ships, someone senior reads the design. Reviews are not a trial. They are how mistakes get caught before a customer finds them.',
        board: {
          title: 'ME 301 · Lesson 12: Review and handoff',
          lines: [
            'The reviewer’s checklist',
            'Standards you will meet',
            'Safety: design out, guard, warn',
            'Ethics, and the handoff memo',
          ],
        },
      },
      {
        say: 'A reviewer asks the same questions of every design. If you have asked them first, the review is short and friendly.',
        board: {
          title: 'The reviewer’s checklist',
          lines: [
            'Loads: where from, and what is the worst case?',
            'Factors: chosen, sourced and large enough?',
            'Failure modes: yield, fatigue, wear, loosening',
            'Parts: from the catalog, with margin, in stock?',
            'Safety: pinch points, stored energy, who can reach it?',
          ],
        },
      },
      { say: 'Standards are written by committees of engineers, and they record what has worked. You do not memorize them. You know they exist and ask which apply.' },
      { say: 'The reviewer reads your drawing as well. Material, finish, tolerances and bolt torque belong on the drawing, not in your head or in an email.' },
      {
        say: 'These come up again and again in machine design. When a requirement says “per the standard,” you cite the clause in your calculation page.',
        board: {
          title: 'Standards you will meet',
          lines: [
            'ISO 898-1: strength classes of bolts (8.8, 10.9)',
            'ISO 281: bearing load ratings and rated life',
            'AGMA: how gear ratings are worked out',
            'ASME Y14.5: the language of drawing tolerances',
            'ISO 12100: risk assessment for machinery',
          ],
        },
      },
      {
        check: {
          ask: 'Which standard sets the strength classes, like 8.8 and 10.9, that are stamped on bolt heads?',
          replies: ['ISO 281', 'ISO 898-1', 'ASME Y14.5', 'ISO 12100'],
          right: 1,
          why: 'ISO 898-1 defines bolt property classes. ISO 281 is for bearing life, ASME Y14.5 is for tolerancing on drawings, and ISO 12100 is for machine safety.',
        },
      },
      { say: 'Now safety, the first duty. Machines can hurt people. In the U.S., OSHA rules call for guards where an operator can reach a hazard, like a gear mesh.' },
      { say: 'Stored energy is a hazard too. A spring, flywheel or raised load can move after the switch is off, so design a way to make it safe to service.' },
      {
        say: 'There is an order for dealing with a hazard. The best fix removes it. The weakest asks people to be careful. Always start at the top.',
        board: {
          title: 'Design it out, guard it, warn about it',
          lines: [
            '1. Design out: no exposed gears or pinch point at all',
            '2. Guard: a fixed cover, or an interlocked door',
            '3. Warn: labels and manuals, the weakest of the three',
            'A label does not stop a hand. A cover does',
          ],
        },
      },
      {
        check: {
          ask: 'Two gears mesh where a hand could reach. What is the strongest response?',
          replies: [
            'A warning label',
            'Enclose the mesh, or design it so no one can reach it',
            'A line in the manual',
            'Tell operators to be careful',
          ],
          right: 1,
          why: 'Remove or cover the hazard first. Labels, manuals and training are the last resort, because they rely on people doing the right thing every time.',
        },
      },
      { say: 'Ethics ties in. Engineering codes, like the NSPE’s in the U.S., put public safety first. A licensed engineer signs the drawings and answers for them.' },
      {
        check: {
          ask: 'Your plate has n = 1.8 and the requirement is 2.5. It ships Friday. What do you do?',
          replies: [
            'Change the requirement to 1.8',
            'Report the shortfall and propose a thicker plate',
            'Ship it and hope',
            'Wait for the customer to complain',
          ],
          right: 1,
          why: 'Never nudge a factor to fit the schedule. Say what you found and offer a fix. A thicker plate is cheap, and a recall or an injury is not.',
        },
      },
      { say: 'Review comments come back as a list. Sort them: must fix, should fix, note. Answer each in writing and re-issue the page as revision B.' },
      {
        solve: {
          title: 'Fix the plate the reviewer flagged',
          prompt: 'A plate in bending has n = 1.8 at 10 mm thick, and the requirement is n = 2.5. Stress in bending goes as 1/t². What thickness t, in mm, just meets the requirement?',
          answer: 11.8,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Since σ ∝ 1/t², n ∝ t². The needed t = 10 × √(2.5 / 1.8).',
            '2.5 / 1.8 = 1.389, and its square root is 1.179.',
          ],
          solution: 'n scales as t², so t = 10 × √(2.5 / 1.8) = 10 × 1.179 = 11.8 mm. Round up to the 12 mm stock plate.',
          after: '11.8 mm, so you order 12 mm. The review found it, the fix is one line on the drawing, and nobody was hurt.',
        },
      },
      { say: 'Last, the handoff. Someone else will pick up your design, a coworker, a shop or a future you. A short memo tells them what is done and what is not.' },
      {
        code: {
          title: 'Hand the design over',
          kind: 'write',
          prompt: 'Write a handoff memo for the engineer taking over a bearing bracket. Say what the design is, its factor of safety against the requirement, your assumptions, and what is still open.',
          starter: 'Memo: the bracket is done. Ask me if you have questions.',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Names the assumptions', uses: 'assum' },
            { name: 'Gives a factor of safety or margin', uses: 'factor of safety|margin' },
            { name: 'Lists what is still open', uses: 'still open|open item|remains|still needs|not yet', flags: 'i' },
            { name: 'Uses at least three numbers', count: '\\d+(\\.\\d+)?', min: 3 },
            { name: 'No “trust me”', lacks: 'trust me|obviously|no problem' },
            { name: 'Has between 2 and 5 paragraphs', paragraphs: [2, 5] },
          ],
          hints: [
            'Begin with one sentence about what the bracket is and what it carries.',
            'Then give the factor of safety against the requirement, your assumptions, and a short list of open items.',
          ],
          solution: 'Memo: bearing bracket, revision B.\n\nThe bracket is a 12 mm steel plate that carries a 740 N bearing reaction. The factor of safety is 2.6 against a requirement of 2.5, so the margin is thin. I assumed mild steel with a yield strength of 250 MPa, a shock factor of 1.5 and a load that does not reverse.\n\nStill open: the fatigue check at the bolt holes has not been done, and the mounting base has not been reviewed. The calculation sheet and the drawing are in the project folder. Please do not release the drawing until both items are closed.',
          review: 'The professor looks for what the design is, a factor against a requirement, stated assumptions and a list of what is still open.',
          after: 'A memo like that lets someone else carry on without a phone call, and it keeps your name clean if the open items are ignored.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain how you would handle a hazard on a machine, and what you would do if your calculation fell short of the requirement.',
          look: ['design out', 'guard', 'warn', 'report', 'requirement', 'fix'],
          model: 'First design the hazard out, then guard it, and only then warn about it. If the calculation falls short, I report it honestly and propose a fix, such as a thicker part, rather than lowering the requirement.',
        },
      },
      { say: 'That finishes the work unit. In the last unit you build something of your own with all of it. Think about what you would like to design.' },
    ],
    recap: [
      'A reviewer checks loads, factors, failure modes, parts and safety. Check them first yourself.',
      'Know the main standards: ISO 898-1 for bolts, ISO 281 for bearings, AGMA for gears, ASME Y14.5 for tolerances and ISO 12100 for machine safety.',
      'Deal with a hazard in order: design it out, guard it, then warn. A label is the weakest.',
      'Report a shortfall honestly and propose a fix. Hand a design over with its assumptions and open items in writing.',
    ],
    words: [
      { term: 'design review', means: 'a meeting or reading where others check a design before it is released' },
      { term: 'standard', means: 'a written agreement on how something is rated, made or tested' },
      { term: 'guard', means: 'a cover or barrier that keeps a person away from a moving part' },
      { term: 'interlock', means: 'a switch that stops the machine when a guard is opened' },
      { term: 'handoff', means: 'passing a design to the next person, with what is done and what is open' },
    ],
    homework: {
      deed: 'Review the hazards of one everyday machine, with a checklist',
      how: '1. Choose a machine at home, such as a blender, a desk fan or a food mixer. Unplug it first, do not remove any guard, and look without touching blades or moving parts.\n2. List five hazards you can see: pinch points, moving parts, hot surfaces or stored energy.\n3. For each one, write whether it is designed out, guarded or only warned about.\n4. Write one sentence on how you would improve the weakest one.',
      link: 'https://www.osha.gov/machine-guarding',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'me301-13',
    title: 'Project: Plan a Hand-Cranked Winch on Paper',
    minutes: 14,
    goals: [
      'Write requirements as numbers you can test, before any design',
      'Sketch a concept and list the parts you will size',
      'Check early whether a person can turn the crank',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will design a hand winch on paper, with every skill from this class. At the end you keep the report.',
        board: {
          title: 'ME 301 · Lesson 13: Plan the winch',
          lines: [
            'The project: a paper design of a hand winch',
            'Step 1: requirements, written as numbers',
            'Step 2: a concept and a sketch',
            'Step 3: the first check, and a list of calculations',
          ],
        },
      },
      { say: 'Why a winch? It uses it all: a shaft, bearings, a gear pair and bolts. It is small enough for four sittings, and you can explain it to anyone.' },
      { say: 'Pick your own numbers, within reason: a load of 30 to 60 kg, a drum of 60 to 100 mm and a crank of 150 to 250 mm. Keep the load light.' },
      { say: 'Safety first. This is a paper design only. Do not build one to lift real loads, and never lift a person. Real winches need brakes and expert testing.' },
      { say: 'Lifting gear also follows its own standards, such as ASME B30, as lesson 9 said. Ours is a learning exercise, not a design for use.' },
      {
        say: 'Write the requirements first. They tell you when you are done. “Strong enough” never ends, but a number does. Here is my set. Choose yours honestly.',
        board: {
          title: 'Requirements: my sample',
          lines: [
            'Working load: 50 kg, so 490 N',
            'Design factor on the load: 1.5, so 735 N',
            'Hand force at the handle: 40 N or less',
            'Shaft: n ≥ 3 static, n ≥ 2 for fatigue',
            'Drum 80 mm across, crank 200 mm long',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a usable requirement?',
          replies: [
            'The winch must be strong',
            'Factor of safety of at least 3 on yield, at a rope load of 735 N',
            'It must feel solid',
            'It should look professional',
          ],
          right: 1,
          why: 'A requirement has a number and a test. “Factor of 3 at 735 N” can be checked on paper. The others are opinions, and you can never prove you have met them.',
        },
      },
      { say: 'Next, the concept. A rope winds onto a drum. A crank turns a small gear, which turns a big gear on the drum shaft. Real winches also have a ratchet.' },
      {
        say: 'We will not size the ratchet and pawl. We will list it as a part that needs its own design. Naming what you left out is a habit from lesson 9.',
        board: {
          title: 'The concept',
          lines: [
            'Rope on an 80 mm drum, on a drum shaft',
            'Crank on a 15-tooth pinion, module 2 (30 mm)',
            '60-tooth gear on the drum shaft (120 mm): 4 to 1',
            'Two bearings, 150 mm apart; frame on four M8 bolts',
            'Ratchet and pawl: needed, not sized here',
          ],
        },
      },
      { say: 'Sketch it by hand: the shaft, two bearings, where the rope and gear forces act, and the main distances. A sketch makes the reactions easy.' },
      { say: 'Now the check that decides the concept: can a person turn it? The gear ratio lowers the torque you supply, and the crank arm lowers the force.' },
      {
        say: 'Start from the rope. Its load times the drum radius is the drum torque. The ratio divides it, and friction costs about five percent.',
        board: {
          title: 'The first check: can a person turn it?',
          lines: [
            'Drum torque = 735 N × 0.040 m = 29.4 N·m',
            'Crank torque = 29.4 / (4 × 0.95) = 7.7 N·m',
            'Hand force = 7.7 / 0.20 m = 38.7 N',
            'Under 40 N, so PASS. Without the gears: 147 N',
          ],
        },
      },
      {
        check: {
          ask: 'The gear ratio is only 2 to 1, other numbers as before (29.4 N·m at the drum, 95% efficient, 0.20 m crank). What is the hand force?',
          replies: ['19 N', '39 N', '77 N', '155 N'],
          right: 2,
          why: 'Crank torque = 29.4 / (2 × 0.95) = 15.5 N·m, and 15.5 / 0.20 = 77 N. Too hard for a person to turn for long, so you keep the 4 to 1.',
        },
      },
      {
        solve: {
          title: 'Hand force for a lighter winch',
          prompt: 'A winch lifts a 30 kg working load, with a design factor of 1.5 on the weight (g = 9.81). The drum is 60 mm across, the gear ratio is 5 to 1 at 95% efficiency, and the crank is 0.18 m long. What hand force is needed, in newtons?',
          answer: 15.5,
          tolerance: 0.3,
          unit: 'N',
          hints: [
            'Rope load = 30 × 9.81 × 1.5 = 441 N. Drum torque = 441 × 0.030 m.',
            'Drum torque = 13.2 N·m. Crank torque = 13.2 / (5 × 0.95). Then divide by 0.18 m.',
          ],
          solution: 'Rope load = 30 × 9.81 × 1.5 = 441.5 N. Drum torque = 441.5 × 0.030 = 13.24 N·m. Crank torque = 13.24 / (5 × 0.95) = 2.79 N·m. Hand force = 2.79 / 0.18 = 15.5 N.',
          after: 'About 15.5 N, a light turn. You can trade ratio, drum size and crank length until the number is right for your winch.',
        },
      },
      { say: 'Last, plan the calculations: loads and gears, the drum shaft, bearings, frame bolts and a fatigue check. A spreadsheet tab each. We do them next.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: write down the requirements you will use for your winch, with numbers.',
          example: 'Working load 50 kg, design factor 1.5, hand force under 40 N, shaft n of 3 static and 2 in fatigue, drum 80 mm and crank 200 mm.',
        },
      },
      { say: 'Good. Your homework is this step of the project, done in real life. Choose your own numbers. They do not have to match mine.' },
    ],
    recap: [
      'Write requirements as numbers you can test, before you design anything.',
      'Sketch the concept: the drum shaft, the bearings, the gear pair, and where the loads act.',
      'Hand force = drum torque / (ratio × efficiency × crank length). The gears make a heavy load turnable.',
      'List what you will not size, such as the ratchet, so the report is honest.',
    ],
    words: [
      { term: 'requirement', means: 'a target written as a number or test that the design must meet' },
      { term: 'concept', means: 'the basic arrangement of a design, before the sizes are worked out' },
      { term: 'winch', means: 'a drum wound with rope, turned to lift or pull a load' },
      { term: 'efficiency', means: 'the share of input effort that comes out; a gear pair is about 95%' },
      { term: 'ratchet and pawl', means: 'a toothed wheel and catch that lets a drum turn one way and hold the load' },
    ],
    homework: {
      deed: 'Write your winch requirements, a sketch and the hand-force check',
      how: '1. Choose your own working load (30 to 60 kg is sensible), a design factor, a drum size and a crank length.\n2. Write your requirements as numbers, on one page.\n3. Sketch the concept by hand with the shaft, the bearings, the gear pair and the loads. Photograph it.\n4. Do the hand-force check with your numbers. If it is over 40 N, change the ratio or the crank until it passes.\n5. List the calculations you will do next. This is a paper design only. Build nothing to lift a real load.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'me301-14',
    title: 'Project: Do the Calculations',
    minutes: 14,
    goals: [
      'Work through a winch’s loads, gears, shaft, bearings and bolts in order',
      'Choose conservative assumptions and say so on the page',
      'Keep every number in a spreadsheet with its unit and source',
    ],
    steps: [
      {
        say: 'Today the plan becomes numbers. We work in order, because each answer feeds the next. Loads first, then gears, shaft, bearings and bolts.',
        board: {
          title: 'ME 301 · Lesson 14: Do the calculations',
          lines: [
            'Step 1: the loads and the gear forces',
            'Step 2: the drum shaft',
            'Step 3: the bearings',
            'Step 4: the frame bolts',
          ],
        },
      },
      { say: 'Use the habits from lesson 9: a tab per step, labeled input cells with units, formulas that point at cells, and a source or “assumed” on each input.' },
      { say: 'Keep a running list of assumptions as you go. Each time you choose a value, write one line: what you chose and why you chose it.' },
      {
        say: 'Step one. The torque on the drum goes through the big gear. Its pitch diameter is 120 mm, so the tooth forces come straight from lesson 4.',
        board: {
          title: 'Step 1: loads and gear forces',
          lines: [
            'Rope load 735 N, drum torque 29.4 N·m',
            'Wt = 2T / d = 2 × 29.4 / 0.120 = 490 N',
            'Wr = 490 × tan 20° = 178 N',
            'Resultant on the shaft = 522 N',
            'Center distance (30 + 120) / 2 = 75 mm',
          ],
        },
      },
      { say: 'The same tooth force acts on the pinion, so the crank shaft is sized the same way, with its own smaller moment. Do it as an extra row if you wish.' },
      { say: 'Step two, the drum shaft. The rope load and the gear force both push on it. We do not know which way they point, so we add them. That is conservative.' },
      {
        say: 'Say so on the page: “assumed the rope and gear forces act the same way.” The bearings are 150 mm apart, and the loads sit near the middle.',
        board: {
          title: 'Step 2: the drum shaft',
          lines: [
            'Load at midspan = 735 + 522 = 1,257 N',
            'M = 1,257 × 0.150 / 4 = 47.1 N·m;  T = 29.4 N·m',
            '√(4M² + 3T²) = 107 N·m',
            'Mild steel Sy = 250 MPa, n = 3: d = 18.7 mm',
            'Round up to 20 mm bar',
          ],
        },
      },
      {
        check: {
          ask: 'The calculation gives a shaft diameter of 18.7 mm. What do you put on the drawing?',
          replies: [
            '20 mm, the next stock size up',
            '19 mm, the nearest whole number',
            '18 mm, to save weight',
            '18.7 mm, exactly as calculated',
          ],
          right: 0,
          why: 'Round up to a stock size, never down. 20 mm bar is on the shelf. Rounding down lowers the factor of safety below the target you set.',
        },
      },
      { say: 'Step three, the bearings. The drum turns at about ten rpm. At that speed bearings do not wear out, but they can dent, so look at the static rating.' },
      {
        say: 'Each bearing takes half of the shaft load. A bearing is chosen with C far above what life alone needs, and the static rating C0 well above the load.',
        board: {
          title: 'Step 3: the bearings',
          lines: [
            'Each bearing: R = 1,257 / 2 = 629 N',
            '2,000 hours at 10 rpm = 1.2 million revolutions',
            'C = 629 × 1.2^(1/3) = 670 N, a very small number',
            'Any 20 mm bore ball bearing, such as a 6004, has more',
            'Check its C0 in the catalog, well above 629 N',
          ],
        },
      },
      {
        check: {
          ask: 'The life calculation asks for only 670 N of dynamic rating. Why still check the static rating C0?',
          replies: [
            'It is never needed',
            'The bearing turns very slowly, so dents, not wear, are the risk',
            'C0 is always smaller than the load',
            'To make the bearing cheaper',
          ],
          right: 1,
          why: 'At 10 rpm the life formula says almost any bearing lasts. A load that is large for the size can still dent the races, which static capacity C0 measures.',
        },
      },
      {
        say: 'Step four, the frame bolts. Four M8 class 8.8 bolts share the 735 N, about 184 N each. Their preload is huge beside that, so they barely feel it.',
        board: {
          title: 'Step 4: the frame bolts',
          lines: [
            'Load per bolt = 735 / 4 = 184 N (assumes an even share)',
            'Fi = 0.75 × 36.6 × 600 = 16.5 kN',
            'Bolt load rises only C × P = 0.25 × 184 = 46 N',
            'Tighten to 26 N·m, dry threads, K = 0.2',
          ],
        },
      },
      { say: 'The bolts are fine. The weak link is what they bolt to. A thin wood bench or plasterboard wall fails first, so write down what the frame is fixed to.' },
      {
        solve: {
          title: 'Tooth force on your gear',
          prompt: 'A winch’s drum torque is 40 N·m. The drum gear has 60 teeth at module 2.5, so its pitch diameter is 150 mm. What is the tangential tooth force `Wt = 2T/d`, in newtons?',
          answer: 533.3,
          tolerance: 3,
          unit: 'N',
          hints: [
            'Use the pitch diameter in meters: d = 0.150 m.',
            'Wt = 2 × 40 / 0.150.',
          ],
          solution: 'Wt = 2T / d = 2 × 40 / 0.150 = 533.3 N.',
          after: 'About 533 N on the teeth. Next the radial part and the resultant, as you did for the sample.',
        },
      },
      {
        solve: {
          title: 'Size a drum shaft',
          prompt: 'A drum shaft carries a peak moment M = 60 N·m and a torque T = 36 N·m. Mild steel, Sy = 250 MPa, n = 3. What is the smallest diameter, in mm? Use `d³ = (16 n / (π Sy)) √(4M² + 3T²)`.',
          answer: 20.2,
          tolerance: 0.2,
          unit: 'mm',
          hints: [
            '√(4 × 60² + 3 × 36²) = √18,288 = 135.2 N·m.',
            'd³ = 16 × 3 × 135.2 / (π × 250 × 10⁶), in meters cubed. Then take the cube root.',
          ],
          solution: '√(4M² + 3T²) = √(4 × 3,600 + 3 × 1,296) = 135.2 N·m. d³ = 48 × 135.2 / (π × 250 × 10⁶) = 8.26 × 10⁻⁶ m³. d = 20.2 mm. Use a 22 mm stock bar, or 25 mm if 22 mm is not sold.',
          after: '20.2 mm, so the next stock size up. Now do the same with your own numbers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: the order of your winch calculations, and one assumption you made on purpose to stay safe.',
          example: 'Loads and gear forces, then the shaft, bearings and bolts. I added the rope and gear forces as if they pointed the same way, which is conservative.',
        },
      },
      { say: 'Your homework is the real thing: your numbers, in your spreadsheet. Next time we check it, break it and make it better.' },
    ],
    recap: [
      'Work in order: loads and gear forces, then the drum shaft, bearings and frame bolts. Each step feeds the next.',
      'Add forces whose directions you do not know, and write that assumption on the page.',
      'A slow bearing is checked by its static rating C0. A preloaded bolt barely feels a small load.',
      'Round a shaft up to a stock size, and say what the frame is fixed to.',
    ],
    words: [
      { term: 'conservative', means: 'chosen on the safe side, so the real stress is probably lower' },
      { term: 'midspan', means: 'the middle of the distance between two bearings' },
      { term: 'stock size', means: 'a standard bar or plate size a supplier actually carries' },
      { term: 'static rating', means: 'the load a slow or still bearing carries without denting its races' },
      { term: 'pitch diameter', means: 'the diameter of the circle on which two gears mesh' },
    ],
    homework: {
      deed: 'Do the winch calculations in a spreadsheet, with your own numbers',
      how: '1. Open a spreadsheet with one tab per step: loads and gears, drum shaft, bearings, frame bolts.\n2. Put every input in a labeled cell with its unit and a source or “assumed”.\n3. Compute the tooth forces, the shaft moment and torque, the shaft diameter (round up to a stock size), the bearing reaction and required C, and the bolt preload and torque.\n4. Write one sentence for each assumption. Save the file as revision A.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'me301-15',
    title: 'Project: Check and Improve Your Design',
    minutes: 14,
    goals: [
      'Test your results by sanity, a second method and a weakest-link table',
      'Improve the weakest part with the cheapest change, then recheck',
      'Ask another person to find the flaw, and keep revisions',
    ],
    steps: [
      {
        say: 'Your first answer is never final. Checking is half of engineering. My father’s rule: measure twice, cut once. We will check your winch four ways.',
        board: {
          title: 'ME 301 · Lesson 15: Check and improve',
          lines: [
            '1. Does the number feel right?',
            '2. Does a second method agree?',
            '3. Which part is the weakest link?',
            '4. What if the load is twice as big?',
          ],
        },
      },
      { say: 'First, sanity. Our hand force came out at 38.7 N, a push of about four kilograms, which a person can manage. If it said 3,870 N, you would stop.' },
      {
        check: {
          ask: 'Your sheet says the hand force is 3,870 N, but you expected about 39 N. What do you check first?',
          replies: [
            'The units: probably N·m against N·mm',
            'Nothing, since the sheet is right',
            'Add another gear stage',
            'The color of the cells',
          ],
          right: 0,
          why: 'A factor of 100 or 1,000 is almost always a units slip, like mixing millimeters and meters. Find it before you trust any number built on it.',
        },
      },
      { say: 'Second, a different method. Redo one result by hand, or work backward: take the chosen diameter and compute its factor of safety. They must agree.' },
      {
        say: 'Third, the weakest link. Put every part’s factor of safety in one table beside its target. The smallest margin sets the strength of the winch.',
        board: {
          title: 'The weakest-link table',
          lines: [
            'Hand force: 38.7 N against 40 N   passes',
            'Shaft, static (20 mm): n = 3.7 against 3   passes',
            'Shaft, fatigue (20 mm): n = 1.6 against 2   FAILS',
            'Bearings: 629 N load against a rating in the thousands',
            'Frame bolts: bolt load nearly unchanged   passes',
          ],
        },
      },
      { say: 'The shaft’s fatigue is the weak link. I used Kf = 1.7 at the fillet and an endurance limit near 166 MPa. It lands under our target of 2.' },
      { say: 'I left out the shaft’s steady torque. A full check adds it as a mean stress, which trims these factors a little, so keep margin.' },
      { say: 'Now improve it with the cheapest change. A bigger fillet radius costs one machining pass. A bigger shaft costs steel, and changes what is around it.' },
      {
        say: 'Here I take both a cheap and a modest step. A 3 mm fillet lowers Kf to 1.5, and I go up to a 22 mm stock bar. Then I redo the whole check.',
        board: {
          title: 'Improve and recheck',
          lines: [
            'Mild steel Sut = 400, so Se′ = 0.5 × 400 = 200 MPa',
            'σ = 32 × 47,100 / (π × 22³) = 45.1 MPa',
            'With Kf = 1.5: σa = 67.7 MPa',
            'Se = 0.92 × 0.89 × 200 = 164 MPa',
            'n = 164 / 67.7 = 2.4, above the target of 2',
          ],
        },
      },
      {
        check: {
          ask: 'Which change most cheaply lifts the fatigue factor of a shaft with a sharp shoulder?',
          replies: [
            'A bigger fillet radius at the shoulder',
            'A sharper corner, to save material',
            'A thinner shaft',
            'A rougher surface finish',
          ],
          right: 0,
          why: 'A larger radius lowers Kf for almost no cost. Sharper corners, thinner shafts and rougher finishes all lower the fatigue strength or raise the stress.',
        },
      },
      {
        lab: {
          title: 'Predict, then pull: checking the model',
          at: 2,
          intro: 'Come over to the test bench. Priyanka has a test bracket. The math said it yields at 4.0 kN, and today we find out if the math was right.',
          steps: [
            {
              do: 'Pull the bracket until it yields',
              see: 'The needle stalls and the bracket bends at 3.2 kN, not 4.0. The model was too hopeful.',
            },
            {
              do: 'Ask what the model missed',
              ask: 'The test is 20 percent below the prediction. What is the most likely reason?',
              replies: ['The calculation missed an offset load or a notch', 'The test machine is lying', 'The steel weakened overnight'],
              right: 0,
              why: 'When test and math disagree, look for what the math left out: a notch, an offset load or a weaker material than assumed. Machines and steel rarely fool you.',
            },
            {
              do: 'Measure the bracket’s hole position',
              see: 'The hole is 3 mm off the bar’s center. Your model had the load straight through the middle.',
            },
            {
              do: 'Add the offset to the model',
              ask: 'What does a load that is 3 mm off center do to the stress in the bar?',
              replies: ['Adds a bending stress to the pull', 'Nothing at all', 'Lowers the stress'],
              right: 0,
              why: 'An off-center pull makes a moment, so bending stress adds to the axial stress. Lesson 5 showed that cost: a 10 mm offset on a 10 mm bar raised the stress sevenfold.',
            },
            {
              do: 'Run the updated model',
              see: 'With the offset included, the prediction falls to 3.3 kN, close to the test. On a thinner bar the same 3 mm would cost far more. Now you can trust the model, and you know the bracket needs its hole centered.',
            },
          ],
          record: 'In your own words: what should you do when a test and your calculation disagree?',
          after: 'Priyanka says a test that disagrees with the math is a gift: it shows you what the math missed. Update the model and go on.',
        },
      },
      {
        say: 'Fourth, what-if. Double the load, or put in a worse notch, and see which result fails first. That tells you which input to be careful about.',
        board: {
          title: 'What if?',
          lines: [
            'Rope load twice as big: static n 3.7 falls to 1.8',
            'Kf is really 2.4, not 1.7: fatigue n falls to about 1.1',
            'So: the fillet and the load estimate matter most',
            'Be careful where a small error costs the most',
          ],
        },
      },
      {
        solve: {
          title: 'The load doubles',
          prompt: 'The 20 mm shaft has a static factor of safety of 3.66 at the design load. If a jolt doubles the load, what is the new static factor of safety?',
          answer: 1.83,
          tolerance: 0.03,
          hints: [
            'Stress is proportional to load, so doubling the load doubles the stress.',
            'The factor of safety is strength over stress, so it halves: 3.66 / 2.',
          ],
          solution: 'Stress doubles, so n = 3.66 / 2 = 1.83. It is still above 1, but well below the target of 3.',
          after: '1.83. The shaft would survive the jolt, but with little margin. That is why shock factors belong in the loads.',
        },
      },
      {
        solve: {
          title: 'Recheck the improved shaft',
          prompt: 'The improved 22 mm shaft has σa = 67.7 MPa after Kf, and its endurance limit is Se = 164 MPa. The mean stress is zero. What is the fatigue factor of safety?',
          answer: 2.42,
          tolerance: 0.05,
          hints: [
            'With zero mean stress, Goodman reduces to σa / Se = 1 / n.',
            'n = 164 / 67.7.',
          ],
          solution: 'n = Se / σa = 164 / 67.7 = 2.42. That is above the target of 2, so the improvement works.',
          after: '2.42. Weakest link fixed, so write it in as revision B, and note what changed.',
        },
      },
      { say: 'One more check is a person. Ask a friend to read your pages. Can they follow it? Where did each number come from? What was not checked?' },
      { say: 'Keep revisions. Save the improved sheet as revision B, never overwrite A, and add one change-log line: what changed, and why.' },
      { say: 'Notice what happened. You found a weakness yourself, before anyone else could. That is the whole purpose of checking your own work.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain how you would find and fix the weakest part of your winch, and why you recheck afterward.',
          look: ['weakest', 'factor of safety', 'table', 'cheapest', 'recheck', 'revision'],
          model: 'I put every part’s factor of safety in a table next to its target and find the smallest margin. I fix it with the cheapest change, such as a bigger fillet radius, then recheck, because a change can move other numbers. I save it as a new revision.',
        },
      },
      { say: 'Next time, the last step: finish the project, show it, and decide what to learn next.' },
    ],
    recap: [
      'Check four ways: does the number feel right, does a second method agree, which part is weakest, and what if the load doubles.',
      'Put every part’s factor of safety beside its target. The smallest margin sets the whole machine.',
      'Improve with the cheapest change, such as a bigger fillet radius, then recheck everything.',
      'If a test disagrees with the math, look for what the math left out. Keep revision letters and a change log.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that a result is the right size' },
      { term: 'weakest link', means: 'the part with the smallest margin, which sets the strength of the whole' },
      { term: 'sensitivity', means: 'how much a result changes when an input changes' },
      { term: 'peer review', means: 'having another person check your work' },
      { term: 'change log', means: 'a list of what changed from one revision to the next, and why' },
    ],
    homework: {
      deed: 'Check your winch four ways, improve it and save revision B',
      how: '1. Do the sanity check: is your hand force near 15 to 40 N? Check the units in your sheet.\n2. Redo one result by a second method, by hand.\n3. Make a weakest-link table with every part’s factor of safety and its target. Find the smallest margin.\n4. Make the cheapest change that fixes it, and recheck. Save the new sheet as revision B with a change log.\n5. Ask one person to read it for fifteen minutes and write down what they found.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'me301-16',
    title: 'Project: Finish It and Show It',
    minutes: 14,
    goals: [
      'Package the project as a short report with a one-page summary table',
      'Turn it into résumé bullets and a short interview story',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. A project is done when someone else can read it, check it and use it. So today you package yours, and decide how to show it.',
        board: {
          title: 'ME 301 · Lesson 16: Finish and show it',
          lines: [
            'The report, in three pages',
            'Résumé bullets and a portfolio link',
            'The interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Three pages is plenty. Put the answer up front. A reader should know the design and its margins within one minute.',
        board: {
          title: 'The report, in three pages',
          lines: [
            'Page 1: purpose, requirements and your sketch',
            'Page 2: a summary table, part by part, n against target',
            'Page 3: assumptions, what was not checked, next steps',
            'Appendix: the spreadsheet and the revision log',
          ],
        },
      },
      { say: 'The summary table has a line per part: load, result, target, pass or fail. Readers jump straight to it, so make it the page you are proudest of.' },
      { say: 'Your sketch can be a photo of a neat hand drawing with dimensions. FreeCAD is a free program if you want a computer model. Add the date and revision.' },
      { say: 'Decide what you will share. Put your name, the date and the revision on every page, and keep a copy that is stored offline too.' },
      { say: 'Be honest about status. This is a paper design, never built or tested, and you say so. Employers trust people who say what their work is and is not.' },
      {
        say: 'Now the résumé. Each bullet is an action, what you did, a number and the tool. Short, true and specific. Here are three from this project.',
        board: {
          title: 'Résumé bullets',
          lines: [
            'Designed a paper hand winch for a 50 kg load',
            'Raised its shaft’s fatigue factor from 1.6 to 2.4',
            'Kept calculations in a sourced, revised spreadsheet',
          ],
        },
      },
      {
        check: {
          ask: 'Which bullet is best for a résumé?',
          replies: [
            'Responsible for winch design',
            'Designed a hand winch for a 50 kg load and raised its shaft fatigue factor from 1.6 to 2.4',
            'Worked on a really cool winch',
            'Good at machine design and calculations',
          ],
          right: 1,
          why: 'It starts with an action, names the object and shows a result in numbers. The others are vague claims that any applicant could write.',
        },
      },
      { say: 'Put the PDF and the spreadsheet where you can share a link, such as a folder in your cloud storage. Share the link, not your whole drive.' },
      {
        say: 'An interviewer may ask about it. Tell it as a story in four sentences: the problem, what you did, what you found, and what you would do next.',
        board: {
          title: 'The interview story',
          lines: [
            'Problem: a hand winch for 50 kg that a person can turn',
            'I did: sized the gears, shaft, bearings and bolts',
            'Found: the shaft’s fatigue was the weakest link, n = 1.6',
            'Changed: a bigger fillet and a 22 mm shaft, n = 2.4',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What was the weakest part of your design?” What is the best answer?',
          replies: [
            'Nothing; I designed it well',
            'The shaft’s fatigue at the fillet, at 1.6 until I enlarged the radius and the shaft',
            'I do not remember',
            'The color of the spreadsheet',
          ],
          right: 1,
          why: 'A specific answer with numbers shows you checked your own work and fixed what you found. “Nothing” sounds untrue, and engineers always know their weak spot.',
        },
      },
      {
        solve: {
          title: 'What the whole winch is worth',
          prompt: 'Your final drum shaft has a static factor of safety of 3.7 and a fatigue factor of 2.4. What single factor of safety do you report for the shaft?',
          answer: 2.4,
          tolerance: 0.05,
          hints: [
            'A part is only as strong as its weakest mode of failure.',
            'Of 3.7 and 2.4, choose the smaller.',
          ],
          solution: 'The shaft fails by whichever mode comes first. Static is 3.7 and fatigue is 2.4, so the shaft’s factor of safety is the smaller, 2.4.',
          after: '2.4. State the governing mode in the report: fatigue at the fillet. A reader learns where the design is tight.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write three résumé bullets for your winch project, one per line. Each should start with an action verb and include a number.',
          starter: 'Responsible for winch design.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Three separate lines', count: '\\n', min: 2 },
            { name: 'Uses at least three numbers', count: '\\d+(\\.\\d+)?', min: 3 },
            { name: 'Uses a strong verb', uses: 'designed|sized|calculated|checked|raised|documented|improved|analyzed', flags: 'i' },
            { name: 'No “responsible for”', lacks: 'responsible for', flags: 'i' },
            { name: 'No “really”, “very” or “cool”', lacks: '\\b(really|very|cool)\\b', flags: 'i' },
          ],
          hints: [
            'Begin each line with a verb: Designed, Sized, Checked, Raised or Documented.',
            'Add one number to each line: the load, the factor of safety, or the count of parts.',
          ],
          solution: 'Designed a hand-cranked winch on paper for a 50 kg load, sizing its shaft, gears, bearings and bolts.\nRaised the drum shaft’s fatigue factor of safety from 1.6 to 2.4 by enlarging the fillet and the shaft.\nDocumented 4 calculations in a spreadsheet with sources, assumptions and 2 revisions.',
          review: 'The professor looks for action verbs, real numbers from the project, and no vague words.',
          after: 'Those lines are specific and true. If you change a number, change it in the report too, so they always match.',
        },
      },
      { say: 'What next? ME 302, 303, 304 and the capstone all build on this. Shigley’s Mechanical Engineering Design is the standard reference for the subject.' },
      { say: 'Also learn a CAD program, and find a makerspace. With training there you can cut and measure real metal, which is where my father started me.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words: how will you describe this project to someone who has never heard of it, in two sentences?',
          example: 'I designed a hand winch on paper and checked its shaft, gears, bearings and bolts. I found the shaft’s fatigue was weakest, and fixed it with a bigger fillet.',
        },
      },
      { say: 'You started this class sizing a rod, and you finish having designed a machine. That is real. Keep the report, and keep measuring.' },
    ],
    recap: [
      'A three-page report: purpose, requirements and sketch; a summary table with n against target; assumptions, limits and next steps.',
      'Be honest that it is a paper design. A shaft’s factor of safety is the smaller of its failure modes.',
      'A résumé bullet is an action, the object and a number. Keep numbers matched to the report.',
      'Tell the project as a four-sentence story: problem, what I did, what I found, what I changed.',
    ],
    words: [
      { term: 'summary table', means: 'one line per part giving its load, result, target and pass or fail' },
      { term: 'governing mode', means: 'the failure mode with the smallest margin, which sets the part’s strength' },
      { term: 'portfolio', means: 'a collection of your work you can show to others' },
      { term: 'résumé bullet', means: 'a short line that states an action, an object and a result' },
      { term: 'makerspace', means: 'a shared workshop where members can use machine tools after training' },
    ],
    homework: {
      deed: 'Finish the winch report and write three résumé bullets and a story',
      how: '1. Assemble a three-page report: requirements and sketch, a summary table of every part’s n against its target, and assumptions, limits and next steps.\n2. Export it as a PDF and keep the spreadsheet with it.\n3. Write three résumé bullets with action verbs and numbers, matching the report.\n4. Record yourself on your phone telling the four-sentence project story in about a minute.\n5. Share the PDF with one person. State on page 1 that it is a paper design.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A steel link has a yield strength of 300 MPa and carries a stress of 120 MPa. What is its factor of safety?',
    replies: ['0.4', '1.8', '2.5', '3.6'],
    right: 2,
    why: 'n = strength ÷ stress = 300 ÷ 120 = 2.5. Dividing the other way gives 0.4, which would mean the part has already yielded.',
  },
  {
    ask: 'A round rod carries 10 kN. Its Sy is 200 MPa and n = 2. What is the smallest diameter?',
    replies: ['10.0 mm', '11.3 mm', '5.6 mm', '22.6 mm'],
    right: 1,
    why: 'Allowable = 100 MPa. A = 10,000 / 100 = 100 mm². d = √(4 × 100/π) = 11.3 mm. 10.0 mm treats the area as d², which is wrong.',
  },
  {
    ask: 'Which part most needs its stress concentration factor in the design?',
    replies: [
      'A ductile steel hook under a steady load',
      'A tent stake hammered in once',
      'A weight on a thick steel cable',
      'A rotating axle with a sharp shoulder',
    ],
    right: 3,
    why: 'Repeated loads grow cracks from notches, so a rotating axle’s shoulder fillet governs its life. A ductile part under one steady load forgives a notch by yielding a little.',
  },
  {
    ask: 'A part’s stress cycles between +120 MPa and −40 MPa. What are its mean and alternating stresses?',
    replies: ['σm = 40, σa = 80', 'σm = 80, σa = 40', 'σm = 0, σa = 120', 'σm = 80, σa = 120'],
    right: 0,
    why: 'σm = (120 − 40)/2 = 40 and σa = (120 + 40)/2 = 80. The swing is 160 wide, so the alternating part is half that.',
  },
  {
    ask: 'A steel has Sut = 700 MPa. A part has a surface factor 0.9 and a size factor 0.8. What is its endurance limit?',
    replies: ['350 MPa', '280 MPa', '252 MPa', '504 MPa'],
    right: 2,
    why: 'Se′ = 0.5 × 700 = 350. Se = 0.9 × 0.8 × 350 = 252 MPa. Using only one factor, or none, overestimates the part’s strength.',
  },
  {
    ask: 'Se = 200 MPa, Sut = 500 MPa, σa = 50 MPa and σm = 100 MPa. What is n by Goodman?',
    replies: ['0.45', '2.2', '4.0', '1.5'],
    right: 1,
    why: '1/n = 50/200 + 100/500 = 0.25 + 0.20 = 0.45, so n = 1/0.45 = 2.2. 0.45 is 1/n, not n.',
  },
  {
    ask: 'A 7.5 kW motor runs at 3000 rpm. What torque does the shaft carry?',
    replies: ['23.9 N·m', '2,387 N·m', '239 N·m', '2.4 N·m'],
    right: 0,
    why: 'T = 9549 × 7.5 / 3000 = 23.9 N·m. The other choices are off by powers of ten, a classic units slip. Check that the size feels right.',
  },
  {
    ask: 'A ball bearing’s load is cut to half of what it was. By what factor does its L10 life change?',
    replies: ['Doubles', 'Quadruples', 'Rises by 6 times', 'Rises by 8 times'],
    right: 3,
    why: 'Life goes as (C/P)³. Halving P makes the ratio twice as big, and 2³ = 8 times the life.',
  },
  {
    ask: 'A 24-tooth pinion at 1800 rpm drives a 72-tooth gear. What is the gear’s speed and what happens to the torque?',
    replies: [
      '5,400 rpm, torque cut to a third',
      '600 rpm, torque about tripled',
      '600 rpm, torque cut to a third',
      '1,800 rpm, torque unchanged',
    ],
    right: 1,
    why: 'The ratio is 72/24 = 3. Speed divides by 3 to 600 rpm, and torque multiplies by about 3, less a little loss.',
  },
  {
    ask: 'A joint has C = 0.2 and a preload of 20 kN. An outside load of 10 kN pulls it. What is the bolt’s load?',
    replies: ['30 kN', '12 kN', '22 kN', '10 kN'],
    right: 2,
    why: 'Fb = Fi + C·P = 20 + 0.2 × 10 = 22 kN. The bolt takes only a fifth of the outside load, and the clamped parts give up the rest.',
  },
  {
    ask: 'A steel cantilever 25 mm wide and 10 mm thick carries 200 N at a point 100 mm from the wall. What is the bending stress at the wall?',
    replies: ['24 MPa', '48 MPa', '96 MPa', '4.8 MPa'],
    right: 1,
    why: 'M = 200 × 100 = 20,000 N·mm. S = 25 × 10² / 6 = 417 mm³. σ = 20,000 / 417 = 48 MPa. Forget the 1/6 in S, or use the wrong depth, and the answer is far off.',
  },
  {
    ask: 'A bar 20 mm wide and 10 mm thick is pulled with 2 kN, with the line of pull 5 mm off center in the thickness direction. What is the largest stress?',
    replies: ['10 MPa', '30 MPa', '40 MPa', '300 MPa'],
    right: 2,
    why: 'Axial = 2,000 / 200 = 10 MPa. Moment = 2,000 × 5 = 10,000 N·mm, S = 333 mm³, so bending = 30 MPa. Add them: 40 MPa, four times the centered pull.',
  },
  {
    ask: 'A shaft fillet sees a nominal alternating stress of 50 MPa with Kf = 1.8. The endurance limit is 180 MPa and the mean stress is zero. What is n?',
    replies: ['2.0', '3.6', '0.5', '1.1'],
    right: 0,
    why: 'σa = 1.8 × 50 = 90 MPa after the notch, so n = 180 / 90 = 2.0. Leaving out Kf gives 3.6, which flatters the part. 0.5 is the ratio upside down.',
  },
  {
    ask: 'A load pulses from 0 to 4 kN on a 50 mm² section with no notch. Se = 150 MPa and Sut = 450 MPa. What is n by Goodman?',
    replies: ['0.36', '1.4', '3.8', '2.8'],
    right: 3,
    why: 'σm = σa = 40 MPa. 1/n = 40/150 + 40/450 = 0.267 + 0.089 = 0.356, so n = 2.8. Ignoring the mean gives 3.8. And 0.36 is 1/n, not n.',
  },
  {
    ask: 'A pinion 40 mm across carries 20 N·m. What is the resultant tooth force on the shaft, using a 20° pressure angle?',
    replies: ['1,000 N', '1,064 N', '364 N', '1,364 N'],
    right: 1,
    why: 'Wt = 2 × 20 / 0.040 = 1,000 N and Wr = 1,000 × 0.364 = 364 N. The resultant is √(1,000² + 364²) = 1,064 N. Adding them straight gives 1,364 N, which is too big.',
  },
  {
    ask: 'A bearing carries 500 N and you want a life of 1,000 million revolutions. What dynamic rating C is the least needed?',
    replies: ['500 N', '1,000 N', '5,000 N', '50,000 N'],
    right: 2,
    why: 'C = P × L^(1/3) = 500 × 1,000^(1/3) = 500 × 10 = 5,000 N. Skipping the cube root would give 500,000 N, and ignoring life entirely gives 500 N.',
  },
  {
    ask: 'A bolted joint has a preload of 12 kN and a joint constant of 0.2. At what outside load P does it just open?',
    replies: ['15 kN', '2.4 kN', '9.6 kN', '12 kN'],
    right: 0,
    why: 'It opens when Fi = (1 − C) P, so P = 12 / 0.8 = 15 kN. 12 kN forgets that the clamped parts take the larger share, and 9.6 multiplies where it should divide.',
  },
  {
    ask: 'A fracture shows a large rough final zone over most of the section and almost no beach marks. What does it suggest?',
    replies: [
      'A heavy overload: the part snapped in one go with little crack growth',
      'A light load for many years',
      'A slow crack from a sharp corner',
      'A compressive load',
    ],
    right: 0,
    why: 'Beach marks record slow crack growth. Few marks and a big final zone mean the crack had no time to grow before the load finished the part. That points to overload, not fatigue.',
  },
  {
    ask: 'Your winch needs a 60 N hand force, but the requirement was 40 N or less. What belongs in the report?',
    replies: [
      'Change the requirement to 60 N',
      'State the shortfall and propose a fix, such as a longer crank or a higher gear ratio',
      'Leave it out',
      'Round 60 N down to 40 N',
    ],
    right: 1,
    why: 'A report states results honestly, including a shortfall, and proposes a fix. Moving the target or rounding the answer to fit would hide a problem a customer would find.',
  },
  {
    ask: 'A winch drum is 100 mm across and carries a 600 N rope load. The gear ratio is 5 to 1 at 90% efficiency and the crank is 250 mm long. What hand force is needed?',
    replies: ['133 N', '120 N', '6.7 N', '26.7 N'],
    right: 3,
    why: 'Drum torque = 600 × 0.050 = 30 N·m. Crank torque = 30 / (5 × 0.9) = 6.67 N·m. Force = 6.67 / 0.25 = 26.7 N. Forgetting the crank length leaves 6.7, and the gears give the rest of the saving.',
  },
];
