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
];
