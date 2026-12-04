// SEMI 303 — Chip Packaging & Test. Professor Maarten Verhoeven, the Clean Room
// (the Foundry, Coppercrown). Wafer test and yield, from wafer to package, advanced
// packaging (flip chip, chiplets, 3D), and reliability and failure analysis. Its
// stations: 0 the demonstration table (cutaway packages, a failed part), 1 the
// lithography bay (Mireille: a bonded die and a molded strip from the assembly line),
// 2 the probe station (Jun-ho: the prober and a wafer map). Builds on SEMI 202 (how
// the wafer is made); how a circuit is designed is SEMI 302’s. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'semi303-1',
    title: 'Wafer Test: Probing, Sorting and Yield',
    minutes: 14,
    goals: [
      'Explain what wafer probe does and how a die is binned',
      'Work out dies per wafer and a die’s yield from defect density',
      'Compute the cost of a good die',
    ],
    steps: [
      {
        say: 'Welcome back. In SEMI 202 you followed one wafer through the fab. Now it comes out the far end, finished. The first question is: which dies actually work?',
        board: {
          title: 'SEMI 303 · Lesson 1: Wafer test',
          lines: [
            'A finished wafer holds hundreds of dies, none proven',
            'Wafer probe tests each die in place',
            'Each die gets a bin; the wafer gets a map',
            'Yield = good dies ÷ all dies',
          ],
        },
      },
      { say: 'Jun-ho calls it sorting the wafer. The idea is to find the bad dies now, before anyone spends money cutting them out and packaging them.' },
      {
        say: 'The tool is a probe card: a circuit board with a ring of tiny needles, laid out to match the pads on one die. A machine called a prober steps the wafer under it.',
        board: {
          title: 'Wafer probe',
          lines: [
            'Probe card: needles matched to one die’s pads',
            'Prober: steps the wafer, die to die, to micron accuracy',
            'Tester (ATE): drives signals in and measures what comes out',
            'Result: pass or fail, with a reason, for every die',
          ],
        },
      },
      { say: 'The needles land on metal pads that can be only tens of microns across. They scrub lightly through the pad’s thin oxide so the contact is clean.' },
      { say: 'What does the tester check? First, shorts and opens at every pad. Then supply current, then logic patterns. Memories get tested cell by cell.' },
      {
        say: 'Each die ends in a bin. Bin 1 is good. Other bins record how a die failed, such as a short, too much leakage, a logic error or too slow.',
        board: {
          title: 'Bins and the wafer map',
          lines: [
            'Bin 1: passes every test',
            'Bin 2: open or short at a pad',
            'Bin 3: leakage current over the limit',
            'Bin 4: logic or memory failure',
            'The map is a picture of the wafer: one square per die, by bin',
          ],
        },
      },
      {
        check: {
          ask: 'A die passes every logic test, but its supply current is five times the limit. What happens to it?',
          replies: ['It ships, because the logic is correct', 'It is binned as a leakage fail and not packaged', 'It is retested until the current drops', 'It is packaged, and the customer is told'],
          right: 1,
          why: 'A part that works but leaks five times too much would drain a battery and run hot. The leakage limit is a spec like any other, so the die is binned out before packaging.',
        },
      },
      {
        lab: {
          title: 'Sorting a wafer on the prober',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a finished wafer on the chuck and the probe card above it. We are going to sort it.',
          steps: [
            {
              do: 'Lower the probe card onto the first die',
              see: 'The needles touch down on the pads. The tester runs through its tests and the screen shows PASS for that die, in about a second.',
            },
            {
              do: 'Start the full sort and watch the map fill in',
              see: 'The prober steps one die at a time, row by row. Squares turn green for bin 1 and a few turn red as it goes.',
            },
            {
              do: 'Look at where the red dies are',
              ask: 'The map shows one tight cluster of red dies in a single spot, and green everywhere else. What is the likeliest cause?',
              replies: ['A scratch or contamination event touched that spot of the wafer', 'The tester program is wrong', 'The wafer was too thin', 'The prober was set too fast'],
              right: 0,
              why: 'A wrong tester program or a bad probe card would hit dies everywhere. A tight cluster points to something that happened to one spot, such as a scratch, a particle or a handling mark.',
            },
            {
              do: 'Read the final count: 579 green, 61 red',
              ask: '579 dies pass and 61 fail, 640 dies in all. What is this wafer’s yield?',
              replies: ['90.5%', '9.5%', '61%'],
              right: 0,
              why: 'Yield = good ÷ total = 579 ÷ 640 = 0.905, or 90.5%. The 9.5% would be the share that failed.',
            },
          ],
          record: 'In your own words: what can the pattern of failed dies on a wafer map tell an engineer?',
          after: 'Good dies go on to packaging. The map file travels with the wafer, so the machine that picks dies knows which ones to leave behind.',
        },
      },
      { say: 'Yield is good dies over all dies. There is a yield for each stage: the fab’s, wafer sort’s, assembly’s and the final test’s, and they multiply.' },
      {
        say: 'How many dies fit on a wafer? The round wafer wastes its edge, so you subtract a ring of partial dies from the simple area ratio.',
        board: {
          title: 'Dies per wafer (approximate)',
          lines: [
            'DPW ≈ π(d/2)² ÷ A − π·d ÷ √(2A)',
            'd = wafer diameter, A = die area',
            '300 mm wafer, 100 mm² die:',
            '70,686 ÷ 100 − 942.5 ÷ 14.14 = 706.9 − 66.6 ≈ 640',
          ],
        },
      },
      { say: 'Now why dies fail. Random defects, such as particles, land on a wafer at some density. A die is good only if no defect lands on its area.' },
      {
        say: 'A simple model of that is Poisson’s. The chance that a die of area A has no defect is e to the minus A times the defect density.',
        board: {
          title: 'Yield from defect density',
          lines: [
            'Y = e^(−A · D0)',
            'A in cm², D0 in defects per cm²',
            'A = 1 cm², D0 = 0.1: Y = e^(−0.1) = 0.905',
            'A = 2 cm², D0 = 0.1: Y = e^(−0.2) = 0.819',
          ],
        },
      },
      {
        check: {
          ask: 'A die has an area of 2 cm² and the defect density is 0.5 per cm². About what is the yield, using Y = e^(−A·D0)?',
          replies: ['About 0%', 'About 50%', 'About 37%', 'About 90%'],
          right: 2,
          why: 'A·D0 = 2 × 0.5 = 1, and e^(−1) = 0.368, about 37%. Subtracting (1 − 1 = 0%) is the naive mistake: some dies still escape every defect.',
        },
      },
      { say: 'Notice the exponent. Doubling the die area squares the yield, so big dies are hard to make. Remember that when we get to chiplets.' },
      {
        say: 'Money is next. A wafer costs the same whether its dies work or not. So the cost of a good die is the wafer’s cost, spread over only the good dies.',
        board: {
          title: 'Cost of a good die',
          lines: [
            'good dies = DPW × yield',
            'cost per good die = wafer cost ÷ good dies',
            'Example: $9,000 wafer, 640 dies, 90% yield',
            '640 × 0.90 = 576 good → $9,000 ÷ 576 = $15.63',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of a good die',
          prompt: 'A 300 mm wafer costs $9,000 and holds 640 dies of 1 cm² each. The defect density is 0.1 per cm². Using `Y = e^(−A·D0)`, what is the cost per good die?',
          answer: 15.54,
          tolerance: 0.1,
          unit: 'dollars',
          hints: [
            'Yield first: A × D0 = 1 × 0.1 = 0.1, so Y = e^(−0.1) = 0.905.',
            'Good dies = 640 × 0.905 = 579. Then divide $9,000 by 579.',
          ],
          solution: 'Y = e^(−1×0.1) = 0.9048. Good dies = 640 × 0.9048 = 579.1. Cost = $9,000 ÷ 579.1 = $15.54 per good die.',
          after: 'A cost model. Real wafer prices are confidential and vary widely, but the arithmetic is the same.',
        },
      },
      { say: 'One more job for the tester. A die that passes but runs slowly is not thrown away. It is binned as a slower grade and sold for less. Memories can repair spare rows, too.' },
      {
        explain: {
          ask: 'In your own words: why is every die tested at the wafer, before it is packaged?',
          look: ['package', 'cost', 'bad', 'waste'],
          model: 'Packaging costs money for every die. A die that fails at the wafer would only be packaged and then fail anyway. Testing first means only known good dies are packaged, so no assembly cost is wasted on dead ones.',
        },
      },
      { pause: PAUSE },
      { say: 'Good dies, with their map, move on. Next, how one gets from a flat wafer to a part you can solder onto a board.' },
    ],
    recap: [
      'Wafer probe uses a probe card and a tester to check every die in place. Each die gets a bin, and the wafer gets a map.',
      'Yield = good dies ÷ all dies. Dies per wafer ≈ π(d/2)²/A − πd/√(2A), about 640 for a 100 mm² die on a 300 mm wafer.',
      'With random defects, Y = e^(−A·D0). Doubling the area squares the yield.',
      'Cost per good die = wafer cost ÷ (dies per wafer × yield).',
    ],
    words: [
      { term: 'wafer probe', means: 'testing each die while it is still on the wafer, using needles on its pads' },
      { term: 'probe card', means: 'a board of fine needles that match the pads of one die' },
      { term: 'ATE', means: 'automatic test equipment: the tester that applies patterns and measures results' },
      { term: 'bin', means: 'the category a tested die is sorted into: good, or a kind of failure' },
      { term: 'wafer map', means: 'a picture of the wafer showing which dies passed and which failed' },
      { term: 'yield', means: 'the fraction of dies that work: good dies divided by all dies' },
      { term: 'defect density', means: 'the average number of killer defects per cm² of wafer, written D0' },
      { term: 'dies per wafer', means: 'how many whole dies of a given size fit on a wafer' },
    ],
    homework: {
      deed: 'Compute yield and cost for three die sizes in a spreadsheet',
      how: 'Make a spreadsheet with die areas of 0.5, 1 and 2 cm², a defect density of 0.1 per cm² and a 300 mm wafer costing $9,000. For each size compute dies per wafer, Poisson yield, good dies and cost per good die. Write one sentence about how cost changes as the die doubles.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'semi303-2',
    title: 'From Wafer to Package: Dicing, Bonding and Molding',
    minutes: 13,
    goals: [
      'Put the assembly steps in order, from wafer thinning to molding',
      'Describe how a wire bond joins a die to a lead',
      'Compute the combined yield of several stages',
    ],
    steps: [
      {
        say: 'The good dies are still stuck together on one disc. Today we cut them apart, wire each one into a package and seal it. This is called assembly.',
        board: {
          title: 'SEMI 303 · Lesson 2: Assembly',
          lines: [
            '1. Thin the wafer (backgrind)',
            '2. Dice it into single dies',
            '3. Attach each die to a leadframe or substrate',
            '4. Wire bond   5. Mold   6. Mark and test',
          ],
        },
      },
      {
        say: 'A bare die is a fragile sliver. It cannot be soldered to a board and it cannot take heat or moisture. A package does four jobs for it.',
        board: {
          title: 'What a package does',
          lines: [
            'Protect: from knocks, moisture and light',
            'Connect: from tiny pads to pins a board can solder',
            'Power and signals: carry them in and out',
            'Cool: carry the heat away from the silicon',
          ],
        },
      },
      { say: 'Step one, backgrinding. The wafer is about 775 microns thick during the fab, to survive handling. Before packaging, it is ground down, often to a few hundred microns or less.' },
      { say: 'Step two, dicing. The wafer is stuck to tape on a frame, and a thin diamond blade saws along the streets between dies. Lasers can also be used.' },
      { say: 'Then pick and place. A machine lifts dies off the tape one at a time, and it reads the wafer map from last lesson, so it only picks the good ones.' },
      {
        check: {
          ask: 'How does the die-picking machine know which dies to leave on the tape?',
          replies: ['It tests each die again as it picks', 'It reads the wafer map from wafer probe', 'It picks every die and sorts them later', 'It picks by the die’s color'],
          right: 1,
          why: 'The wafer map from probe records every die’s bin, and it goes with the wafer. The picker uses it to lift good dies and leave the bad ones behind.',
        },
      },
      { say: 'Die attach. Each die is glued, with epoxy or solder, onto the center of a copper leadframe or a small substrate board. The glue is then cured.' },
      {
        say: 'Now the tiny wires. A wire bonder uses heat, ultrasound and force to weld a very thin wire to a pad on the die, loop it over and weld it to a lead.',
        board: {
          title: 'Wire bonding',
          lines: [
            'Wire: gold, copper or aluminum, thinner than a hair',
            'Ball bond on the die pad (heat + ultrasound + force)',
            'Loop the wire over to the lead finger',
            'Stitch bond on the lead; cut; repeat for every pad',
          ],
        },
      },
      {
        lab: {
          title: 'A bonded die and a molded strip',
          at: 1,
          intro: 'Come to the lithography bay. Mireille brought samples from the assembly line: an open die with its wires, and a finished BGA package.',
          steps: [
            {
              do: 'Look at the open die under the stereo microscope',
              see: 'A ring of metal pads sits around the die’s edge. Each has a small ball of bonded wire, and a thin loop runs from it to a copper finger on the leadframe.',
            },
            {
              do: 'Tilt the sample and follow the loops',
              see: 'Every wire arcs in its own smooth curve. They are close together but never touch. A short between two wires would kill the chip.',
            },
            {
              do: 'Think about the molding step',
              ask: 'During molding, hot liquid compound flows over the die. What could go wrong with those thin wires?',
              replies: ['The flow could sweep wires sideways until they touch', 'The compound could melt the silicon', 'The pads would oxidize at once'],
              right: 0,
              why: 'Flowing compound pushes on the wires, and that is called wire sweep. If two swept wires touch, the chip shorts. The loop shape and compound flow are designed to avoid it.',
            },
            {
              do: 'Turn the finished BGA package over',
              see: 'The top is plain black mold compound with a laser mark. The underside is covered by a neat grid of round solder balls instead of pins around the edge.',
            },
            {
              do: 'Compare it with a leadframe package',
              ask: 'Which one can bring more connections out in the same footprint?',
              replies: ['The leadframe package, with pins at the edge', 'The BGA, with balls across its whole underside'],
              right: 1,
              why: 'Pins can only sit around the edge, while a BGA uses the whole underside as a grid. Area grows faster than perimeter, so the BGA fits many more connections.',
            },
          ],
          record: 'In your own words: how does a signal get from a pad on the die to a pin on a leadframe package?',
          after: 'That is a real assembly line sample. Hundreds of wires, each welded in a fraction of a second.',
        },
      },
      {
        say: 'Next, molding. The assembly is placed in a mold, and hot epoxy molding compound is pushed in. It sets hard, sealing the die and wires in black plastic.',
        board: {
          title: 'Molding and finishing',
          lines: [
            'Epoxy molding compound flows in hot and cures hard',
            'Strip is cut apart (singulation); leads are formed',
            'BGA: solder balls are attached to the underside',
            'Laser marks the part number and date code',
          ],
        },
      },
      { say: 'Package families come from that. Leadframe types like QFN are cheap and simple. A BGA has a small circuit board inside and a grid of balls, for hundreds or thousands of connections.' },
      { say: 'The part is not done. Final test comes after packaging. Assembly can damage a die, so every unit is tested again, usually at full speed and sometimes hot and cold.' },
      {
        say: 'Every stage has its own yield, and the stages multiply. A 99% stage looks harmless until it sits behind two others.',
        board: {
          title: 'Combined yield',
          lines: [
            'Total yield = Y₁ × Y₂ × Y₃ …',
            'Example: sort 95%, assembly 99%, final test 98%',
            '0.95 × 0.99 × 0.98 = 0.9217',
            'Out of 1,000 dies, about 922 ship',
          ],
        },
      },
      {
        check: {
          ask: 'Assembly costs $1.50 per packaged part. A lot has 1,000 dies, and 10% of them would fail wafer sort. How much does skipping wafer sort waste?',
          replies: ['About $15', 'About $150', 'About $1,500', 'About $1.50'],
          right: 1,
          why: '10% of 1,000 is 100 bad dies. Each would be packaged for $1.50 and then fail, so 100 × $1.50 = $150 wasted. That is why you sort first.',
        },
      },
      {
        solve: {
          title: 'Total yield through the line',
          prompt: 'Wafer sort yield is 92%, assembly yield is 99% and final test yield is 98%. What is the combined yield, as a percent of the dies on the wafer?',
          answer: 89.3,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Turn the percents into decimals: 0.92, 0.99, 0.98.',
            'Multiply them: 0.92 × 0.99 = 0.9108. Then × 0.98.',
          ],
          solution: '0.92 × 0.99 = 0.9108. Then 0.9108 × 0.98 = 0.8926. As a percent, the combined yield is 89.3%.',
          after: 'Three stages that each look good, and one die in nine is lost. Stages multiply.',
        },
      },
      {
        note: {
          prompt: 'Write down a package’s four jobs, and one part of the package that does each.',
          example: 'Protect: the mold compound. Connect: …',
        },
      },
      { pause: PAUSE },
      { say: 'That is the classic route. But wire bonds have limits, and chips have outgrown them. Next time: flip chips, chiplets and stacks.' },
    ],
    recap: [
      'Assembly: thin the wafer, dice it, pick the good dies by the wafer map, attach, wire bond, mold, mark and test.',
      'A package protects the die, connects it to a board, carries power and signals, and removes heat.',
      'A wire bond welds a thin wire from a die pad to a lead: a ball bond on the die and a stitch on the lead.',
      'Stage yields multiply. 92% × 99% × 98% is about 89%.',
    ],
    words: [
      { term: 'backgrinding', means: 'thinning a wafer from its back side before it is cut' },
      { term: 'dicing', means: 'sawing a wafer apart along the streets between dies' },
      { term: 'leadframe', means: 'a stamped copper strip that holds a die and carries its leads' },
      { term: 'die attach', means: 'gluing or soldering a die onto a leadframe or substrate' },
      { term: 'wire bond', means: 'a thin wire welded from a pad on the die to a lead on the package' },
      { term: 'molding compound', means: 'hard epoxy that seals the die and wires in plastic' },
      { term: 'BGA', means: 'ball grid array: a package with a grid of solder balls on its underside' },
      { term: 'wire sweep', means: 'wires pushed sideways during molding, sometimes until they touch' },
    ],
    homework: {
      deed: 'Open an old gadget’s chip and sketch its package',
      how: 'Look at the chips on an old circuit board you are about to recycle, or at pictures of a decapped chip online. Identify one leadframe package and one BGA if you can. Sketch each from the side and label the die, the connections and the mold. Write one line on why the BGA fits more connections.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'semi303-3',
    title: 'Advanced Packaging: Flip Chip, Chiplets and 3D Stacks',
    minutes: 14,
    goals: [
      'Explain why flip chip beats wire bonding for connections and speed',
      'Use yield to explain the case for chiplets',
      'Describe 2.5D and 3D packages and their trade-offs',
    ],
    steps: [
      {
        say: 'Wire bonding is cheap and reliable, and it is still everywhere. But the hardest chips today have outgrown it. Today you see what replaced it, and why.',
        board: {
          title: 'SEMI 303 · Lesson 3: Advanced packaging',
          lines: [
            'Flip chip: bumps across the whole die face',
            'Chiplets: several small dies in one package',
            '2.5D: dies side by side on a silicon interposer',
            '3D: dies stacked on dies',
          ],
        },
      },
      { say: 'The limit of wire bonding is geometry. The wires leave from pads around the edge. A bigger die has much more area, but only a bit more edge.' },
      {
        say: 'Flip chip fixes that. Tiny solder bumps are put on pads all over the die’s top face. The die is flipped, aligned to the substrate and heated, and the bumps melt and join.',
        board: {
          title: 'Flip chip',
          lines: [
            'Bumps on pads across the whole face: an area array',
            'Flip the die, align it, and reflow the solder',
            'Bumps: about a hundred microns across; no long wires',
            'Number of bumps ≈ (die side ÷ bump pitch)²',
          ],
        },
      },
      { say: 'Bumps do two more things. They are short, so the electrical path is tiny, with less inductance. And the whole back of the die is free, so a heat sink can touch it.' },
      {
        check: {
          ask: 'A die doubles in side length. How do the wire-bond pad sites around its edge and the flip-chip bump sites across its face grow?',
          replies: ['Both double', 'Edge sites double, face sites quadruple', 'Both quadruple', 'Edge sites quadruple, face sites double'],
          right: 1,
          why: 'Edge length doubles when the side doubles, and area is the side squared, so it quadruples. That is why an area array pulls ahead as chips grow.',
        },
      },
      { say: 'One problem. Silicon expands about 3 parts per million per degree, but the organic substrate under it expands about five times as much. Heat the pair and the bumps are sheared.' },
      { say: 'The cure is underfill: a thin epoxy that flows by capillary action between die and substrate, fills the gaps between bumps and spreads that stress across the whole face.' },
      {
        say: 'Now a bigger idea. Why not just build one huge chip? Because yield falls exponentially with area. Remember Y = e to the minus A times D0?',
        board: {
          title: 'Chiplets and yield (D0 = 0.1 per cm²)',
          lines: [
            'One 800 mm² die: A = 8 cm², Y = e^(−0.8) = 44.9%',
            'Four 200 mm² dies: A = 2 cm², Y = e^(−0.2) = 81.9%',
            'Test each chiplet first (known good die)',
            'Silicon area per good product: 17.8 cm² vs 9.8 cm²',
          ],
        },
      },
      { say: 'Check the arithmetic. The big die wastes more than half its wafer area. The four small dies, each tested before assembly, waste less than a fifth. That is the chiplet argument.' },
      { say: 'Splitting also lets you mix technologies, like cutting-edge logic with older, cheaper parts. Standards such as UCIe aim to let chiplets from different makers talk to each other.' },
      {
        check: {
          ask: 'Why test each chiplet before it is assembled into the package, a step called known good die?',
          replies: ['It makes the dies run faster', 'It stops a bad chiplet from ruining a finished, expensive package', 'It makes the package thinner', 'It lets the dies be made smaller'],
          right: 1,
          why: 'Once chiplets are joined, a single dead one wastes all the good ones and the package. Testing first means only known good dies are assembled.',
        },
      },
      {
        say: 'The chiplets must talk fast. The fix is 2.5D: a thin slice of silicon, an interposer, with wiring far finer than a circuit board, joined to the package by through-silicon vias.',
        board: {
          title: '2.5D and 3D',
          lines: [
            '2.5D: dies side by side on a silicon interposer',
            'TSV: through-silicon via, a vertical wire through a die',
            '3D: dies stacked, joined by TSVs or direct bonding',
            'Hybrid bonding: copper pad to copper pad, ~10 µm or less',
          ],
        },
      },
      {
        lab: {
          title: 'Three packages, cut open',
          at: 0,
          intro: 'Come to the demonstration table. I have three cutaway samples side by side: a wire-bonded part, a flip chip, and a big interposer module.',
          steps: [
            {
              do: 'Look at the wire-bonded part with its lid off',
              see: 'A ring of fine loops runs from the die’s edge to the leads around it. The middle of the die’s face has no connections at all.',
            },
            {
              do: 'Look at the flip-chip cross-section under the microscope',
              see: 'Rows of round bumps sit between the die and the substrate. Around the die’s edge a dark fillet of material runs along the die and fills the gaps.',
            },
            {
              do: 'Identify the dark material',
              ask: 'What is that dark material between and around the bumps?',
              replies: ['Underfill epoxy, which shares the stress', 'More solder', 'A layer of silicon dioxide'],
              right: 0,
              why: 'Underfill is epoxy that flows into the gap and cures, which locks the die to the substrate so the bumps do not take all the thermal stress.',
            },
            {
              do: 'Pick up the interposer module',
              see: 'A large processor die sits in the middle with four small memory stacks right beside it, all on one thin silicon slice. Beneath the slice is a grid of bumps.',
            },
            {
              do: 'Think about the placement',
              ask: 'Why sit the memory stacks beside the processor on the interposer, not across the board?',
              replies: ['Short, fine wires give much more bandwidth for less energy', 'It looks neater', 'It makes the processor cooler'],
              right: 0,
              why: 'Signals over millimeters of fine interposer wiring need far less energy than across centimeters of board, and thousands of wires fit. That means bandwidth.',
            },
          ],
          record: 'In your own words: what does each of these three packages do better than the other two?',
          after: 'The same pattern, side by side memory on an interposer, is used by many data center accelerators.',
        },
      },
      { say: 'Then 3D, stacking dies. Memory is the best known: high-bandwidth memory stacks several DRAM dies, thinned and joined by vertical TSVs, on a base die.' },
      { say: 'The finest joins are hybrid bonds. Copper pads are polished flush with oxide and pressed together face to face, at a pitch of only a few microns to ten.' },
      { say: 'The costs: heat is trapped in the middle of a stack, and yields multiply. Stack eight dies of 99% each and only 0.99⁸, about 92%, survive. So each die must be tested first.' },
      {
        solve: {
          title: 'Bumps on a die',
          prompt: 'A die is 12 mm on a side. Bumps cover its whole face in a square grid at a 150 µm (0.15 mm) pitch. How many bumps can it hold?',
          answer: 6400,
          unit: 'bumps',
          hints: [
            'How many bumps fit along one side? 12 mm ÷ 0.15 mm.',
            'There are 80 along each side. A square grid has 80 × 80 of them.',
          ],
          solution: 'Along one side: 12 ÷ 0.15 = 80 bumps. A square grid holds 80 × 80 = 6,400 bumps. A single ring of 50 µm wire bond pads around the edge would hold about 48 mm ÷ 0.05 mm = 960.',
          after: 'Almost seven times the connections of a ring of wire bonds, in the same footprint.',
        },
      },
      {
        explain: {
          ask: 'In your own words: which package would you pick for a five-dollar sensor, and which for a data center accelerator? Why?',
          look: ['wire', 'cost', 'flip chip', 'bandwidth', 'interposer'],
          model: 'The sensor needs few connections and low cost, so a wire-bonded package is enough. The accelerator needs thousands of fast connections and memory close by, so it needs flip chip on an interposer, and the higher cost is worth it.',
        },
      },
      { pause: PAUSE },
      { say: 'These packages are intricate. And a chip in a car or a phone has to survive years. Next lesson: how we test for that, and what we do when it fails.' },
    ],
    recap: [
      'Flip chip puts bumps across the die’s face, so connections grow with area, and the paths are short. Underfill shares the thermal stress.',
      'Chiplets split a big die into smaller ones. Small dies yield better, and known good die testing keeps bad ones out.',
      '2.5D places chiplets side by side on a silicon interposer. 3D stacks dies with TSVs or hybrid bonds.',
      'Stacks trap heat and compound yield, so every die in them must be tested first.',
    ],
    words: [
      { term: 'flip chip', means: 'a die turned face down and joined to the package by solder bumps' },
      { term: 'underfill', means: 'epoxy between die and substrate that spreads thermal stress' },
      { term: 'chiplet', means: 'a small die meant to be combined with others in one package' },
      { term: 'known good die', means: 'a die proven good by test before it is assembled' },
      { term: 'interposer', means: 'a thin slice with fine wiring that joins dies side by side' },
      { term: 'TSV', means: 'through-silicon via: a vertical wire passing through a die' },
      { term: 'hybrid bonding', means: 'joining dies by bonding copper pads and oxide directly, with no solder' },
    ],
    homework: {
      deed: 'Find three chips that use chiplets or stacked memory',
      how: 'Search for a teardown or an official architecture page for a modern server processor, a graphics card and a phone chip. For each, find whether it uses chiplets, an interposer or stacked memory. Write down the name, how many dies are in the package and one reason the maker gave.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'semi303-4',
    title: 'Reliability Testing and Failure Analysis',
    minutes: 14,
    goals: [
      'Read the bathtub curve and say which test finds which failure',
      'Use temperature acceleration and FIT to plan a reliability test',
      'Follow a failure from symptom to root cause',
    ],
    steps: [
      {
        say: 'A chip that passes test today still has to last. A car part may run for fifteen years. We cannot wait fifteen years, so this lesson is about cheating time, honestly.',
        board: {
          title: 'SEMI 303 · Lesson 4: Reliability',
          lines: [
            'Reliability: still working after a stated time',
            'The bathtub curve: early, steady, wear-out',
            'Stress tests: heat, cycles, humidity, voltage',
            'Failure analysis: find out why a part died',
          ],
        },
      },
      { say: 'Reliability means a part keeps working for a stated time under stated conditions. Cars, phones and servers each state different ones.' },
      {
        say: 'Failures over a part’s life follow a famous shape, the bathtub curve. Three regions, three kinds of cause.',
        board: {
          title: 'The bathtub curve',
          lines: [
            'Early life: weak parts fail fast (infant mortality)',
            'Useful life: low, steady, random failures',
            'Wear-out: aging makes failures climb again',
            'Burn-in screens out the early failures',
          ],
        },
      },
      { say: 'Burn-in runs every part hot and powered, for hours, so the weak ones die in the factory and not in a customer’s hands.' },
      {
        check: {
          ask: 'A batch of parts shows many failures in the first week, then very few. Which part of the bathtub is that, and what helps?',
          replies: ['Wear-out; use a thicker package', 'Useful life; nothing is wrong', 'Early life; screen with burn-in', 'Wear-out; lower the price'],
          right: 2,
          why: 'Many failures right at the start, then few, is the early-life region. Burn-in runs parts hot at the factory to flush those weak ones out before they ship.',
        },
      },
      {
        say: 'Qualification tests apply stress on purpose. Each test is aimed at a different weakness. The exact numbers come from standards, such as JEDEC’s, and the automotive AEC-Q100.',
        board: {
          title: 'Typical qualification tests',
          lines: [
            'HTOL: powered at ~125 °C for about 1,000 hours',
            'Temperature cycling: swing between hot and cold, e.g. −55 to 125 °C',
            'Humidity (THB): 85 °C and 85% humidity, about 1,000 hours',
            'ESD: zaps to model handling and static discharge',
          ],
        },
      },
      { say: 'Each test finds a different thing. Hot running finds silicon wear-out. Temperature cycling finds cracked solder and lifted wires from unequal expansion. Humidity finds corrosion.' },
      {
        say: 'To cheat time, we use heat. Chemistry speeds up as it warms. The Arrhenius equation tells how much, from the activation energy of the failure.',
        board: {
          title: 'Temperature acceleration',
          lines: [
            'AF = exp[ (Ea ÷ k) × (1/T_use − 1/T_stress) ]',
            'Temperatures in kelvin (°C + 273.15)',
            'k = 8.617 × 10⁻⁵ eV/K; Ea about 0.7 eV is often assumed',
            'Ea 0.7, 55 °C use, 125 °C stress: AF ≈ 78',
          ],
        },
      },
      { say: 'So at that factor of 78, a thousand hours at 125 °C stands for about 78,000 hours at 55 °C, close to nine years. It is a model, and each failure mechanism has its own Ea.' },
      {
        say: 'Results are quoted as FIT, failures in time: failures per billion device-hours. It is a rate, and low is good.',
        board: {
          title: 'FIT',
          lines: [
            '1 FIT = 1 failure per 10⁹ device-hours',
            'FIT = failures ÷ (devices × hours) × 10⁹',
            '3 failures, 2,000 devices, 1,000 h:',
            '3 ÷ 2,000,000 × 10⁹ = 1,500 FIT',
          ],
        },
      },
      {
        check: {
          ask: 'A test runs 500 devices for 1,000 hours. One fails. What is the failure rate in FIT?',
          replies: ['20 FIT', '200 FIT', '2,000 FIT', '20,000 FIT'],
          right: 2,
          why: 'Device-hours = 500 × 1,000 = 500,000. FIT = 1 ÷ 500,000 × 10⁹ = 2,000. Real reports add a statistical confidence limit, which a single failure cannot give on its own.',
        },
      },
      {
        solve: {
          title: 'How long a test stands for',
          prompt: 'Using Ea = 0.7 eV, k = 8.617 × 10⁻⁵ eV/K, 40 °C use and 125 °C stress, 1,000 hours of stress stands for how many years of use?',
          answer: 29,
          tolerance: 0.5,
          unit: 'years',
          hints: [
            'Kelvin: 313.15 K and 398.15 K. 1/313.15 − 1/398.15 = 0.000682.',
            'Ea ÷ k = 8,123. Times 0.000682 is 5.54. AF = e^5.54 ≈ 254. Then 254 × 1,000 hours ÷ 8,760 hours per year.',
          ],
          solution: 'Ea ÷ k = 0.7 ÷ 8.617×10⁻⁵ = 8,123. 1/313.15 − 1/398.15 = 0.000682. Product = 5.54. AF = e^5.54 ≈ 254. 1,000 h × 254 = 254,000 h ÷ 8,760 h per year = 29 years.',
          after: 'Almost thirty years from forty-one days in an oven. That is why the whole industry uses it, with care.',
        },
      },
      {
        lab: {
          title: 'A part that came back from the field',
          at: 0,
          intro: 'Come to the demonstration table. This is a part that came back from a customer. It powers up, but it draws too much current. We find out why.',
          steps: [
            {
              do: 'Measure the supply current on a bench supply',
              ask: 'The part draws 410 mA. Healthy parts draw about 25 mA. What does the extra current suggest?',
              replies: ['A leakage path or short somewhere inside', 'The part is working harder', 'The supply is set wrong'],
              right: 0,
              why: 'Extra current with nothing doing extra work means current is going somewhere it should not, a leak or a short. That is the symptom, not the cause yet.',
            },
            {
              do: 'Take an X-ray of the package',
              see: 'All bond wires are intact and none touch. The solder balls look normal. The X-ray shows nothing wrong. It is non-destructive, so we have lost nothing.',
            },
            {
              do: 'Scan it with the acoustic microscope',
              see: 'The image shows a bright patch under one corner of the die: a delamination, a gap between the mold compound and the die where the layers have come apart.',
            },
            {
              do: 'Open the package and look at the die',
              see: 'Under the microscope, a white-green crust of corrosion covers two neighboring pads at that corner and runs between them.',
            },
            {
              do: 'Work out the cause',
              ask: 'Which chain of events fits what we saw?',
              replies: ['Moisture entered through the gap, and corrosion bridged two pads, leaking current', 'A wire broke and shorted to the leadframe', 'The die cracked from a fall'],
              right: 0,
              why: 'The gap let moisture reach the die. With voltage on neighboring pads, corrosion grew across them and made a leak. The X-ray ruled out broken wires, and the gap explains the way in.',
            },
          ],
          record: 'In your own words: write the chain from symptom to cause, naming each test that gave a clue.',
          after: 'Next the fix: why did the gap form? That is a question for the assembly team, and it is called root cause.',
        },
      },
      {
        say: 'That sequence is the pattern of failure analysis. Confirm the failure electrically. Then do the non-destructive checks first. Only then cut the part open.',
        board: {
          title: 'Failure analysis ladder',
          lines: [
            '1. Retest: confirm and characterize the failure',
            '2. X-ray and acoustic scan: look without cutting',
            '3. Open the package (decap); inspect and probe the die',
            '4. Cross-section, then electron microscope',
            '5. Root cause, then corrective action',
          ],
        },
      },
      { say: 'The reason for the order is simple. You can only cut a part open once. If you cut first and had not scanned, the clue about the gap would be gone.' },
      { say: 'And a cause is not found until you know where it came from. Lot, wafer and die position records trace the failed part back to a day, a tool and a place.' },
      {
        check: {
          ask: 'A part fails only sometimes in the field. You have one returned unit. What do you do first?',
          replies: ['Open the package and probe the die right away', 'Retest it electrically and take an X-ray, before any cutting', 'Throw it away, because it is intermittent', 'Heat it until it fails for good'],
          right: 1,
          why: 'Non-destructive steps come first, since cutting or overstressing the part destroys evidence. Retest and look inside the package, then decide on the next step.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do engineers test parts hot instead of waiting years to see if they last?',
          look: ['hot', 'faster', 'accelerate', 'years', 'Arrhenius'],
          model: 'Heat speeds up the chemical and physical processes that wear parts out. A test at high temperature compresses years into weeks, and the Arrhenius equation lets engineers convert hours at stress into years of normal use.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of the road a chip travels: designed, built, tested, packaged and proven. You can follow one from sand to a customer. Good work.' },
    ],
    recap: [
      'The bathtub curve has early failures, steady failures and wear-out. Burn-in removes early ones, and wear-out limits useful life.',
      'HTOL finds silicon wear-out, temperature cycling finds solder and wire fatigue, and humidity finds corrosion.',
      'Arrhenius gives the acceleration of a hot test: AF = exp[(Ea/k)(1/T_use − 1/T_stress)]. FIT is failures per 10⁹ device-hours.',
      'Failure analysis goes from retest to non-destructive looks to opening the part, then to root cause. Cut last.',
    ],
    words: [
      { term: 'bathtub curve', means: 'failure rate over a part’s life: high early, low and flat, then rising with wear-out' },
      { term: 'burn-in', means: 'running parts hot and powered at the factory to flush out early failures' },
      { term: 'HTOL', means: 'high temperature operating life: a long powered test at high temperature' },
      { term: 'activation energy', means: 'Ea: how strongly a failure mechanism speeds up with temperature' },
      { term: 'acceleration factor', means: 'how many hours of normal use one hour of stress stands for' },
      { term: 'FIT', means: 'failures in time: failures per billion device-hours' },
      { term: 'delamination', means: 'layers of a package coming apart, leaving a gap' },
      { term: 'root cause', means: 'the original reason a failure happened, found by failure analysis' },
    ],
    homework: {
      deed: 'Write the failure analysis plan for a dead gadget',
      how: 'Pick a gadget that failed, such as a phone that will not charge. Write a ladder of at least five steps to find the cause, ordered from the least destructive to the most. For each, name what you would learn. Never open mains-powered devices or batteries: plan only, on paper.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why is every die tested at the wafer, before it is cut out and packaged?',
    replies: ['So the wafer can be recycled', 'Because the package cannot be tested', 'To avoid paying to package dies that are already bad', 'To make dies run faster'],
    right: 2,
    why: 'Packaging costs money per die. Finding bad dies on the wafer means only good ones are packaged, and no assembly cost is wasted on dead dies.',
  },
  {
    ask: 'A die has an area of 0.5 cm² and the defect density is 0.2 per cm². What is its yield by Y = e^(−A·D0)?',
    replies: ['About 90%', 'About 80%', 'About 50%', 'About 10%'],
    right: 0,
    why: 'A·D0 = 0.5 × 0.2 = 0.1, and e^(−0.1) = 0.905, about 90%.',
  },
  {
    ask: 'A $6,000 wafer holds 500 dies, and 80% of them are good. What does one good die cost?',
    replies: ['$7.50', '$12', '$9.60', '$15'],
    right: 3,
    why: 'Good dies = 500 × 0.8 = 400. $6,000 ÷ 400 = $15 per good die. Dividing by all 500 dies would give $12, which ignores the bad ones.',
  },
  {
    ask: 'Which order is right for the early steps of assembly?',
    replies: ['Mold, wire bond, dice, attach', 'Wire bond, dice, attach, mold', 'Dice, mold, attach, wire bond', 'Dice, attach, wire bond, mold'],
    right: 3,
    why: 'Cut the wafer into dies, attach each to its leadframe, wire bond it to the leads, then seal it all in mold compound. Molding must come after the wires are bonded.',
  },
  {
    ask: 'In a flip-chip package, why is underfill added between the die and the substrate?',
    replies: ['To make the die thicker', 'To cool the die through its edge', 'To share the stress from unequal expansion across the whole face', 'To connect the bumps electrically'],
    right: 2,
    why: 'Silicon and the organic substrate expand by different amounts when heated. Underfill locks them together so the bumps do not take all the shear.',
  },
  {
    ask: 'Why can splitting a very large chip into chiplets lower the cost of good silicon?',
    replies: ['Smaller dies have much higher yield, and each can be tested first', 'Chiplets use less power in every case', 'The wafer holds fewer dies of a small size', 'Small dies need no testing'],
    right: 0,
    why: 'Yield falls exponentially with die area, so small dies waste far less wafer. Testing each one before assembly keeps bad ones out of the package.',
  },
  {
    ask: 'Four untested dies of 95% yield each are stacked into one 3D package. About what share of stacks are good, if the dies are the only source of failure?',
    replies: ['95%', '90%', '86%', '81%'],
    right: 3,
    why: 'Yields multiply: 0.95⁴ = 0.8145, about 81%. This is why dies are tested before they are stacked.',
  },
  {
    ask: 'Temperature cycling most directly finds which kind of fault?',
    replies: ['Mask misalignment in lithography', 'Cracked solder and lifted wires from unequal expansion', 'Wrong logic in the design', 'Dust on the wafer'],
    right: 1,
    why: 'Repeated swings between hot and cold flex joints between materials that expand differently, so solder cracks and bonds lift. That is mechanical fatigue.',
  },
  {
    ask: 'A test runs 2,000 devices for 1,000 hours and two fail. What is the failure rate in FIT?',
    replies: ['100 FIT', '1,000 FIT', '10 FIT', '10,000 FIT'],
    right: 1,
    why: 'Device-hours = 2,000 × 1,000 = 2,000,000. FIT = 2 ÷ 2,000,000 × 10⁹ = 1,000.',
  },
  {
    ask: 'A returned part is failing and you have only one. Which should you do first?',
    replies: ['Retest and X-ray it before any cutting', 'Open the package at once', 'Bake it until it fails', 'Cross-section the die'],
    right: 0,
    why: 'Cutting destroys evidence you can only collect once. Confirm the failure electrically and look inside non-destructively, and then decide what to open.',
  },
];
