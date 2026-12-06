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
        say: 'Welcome back. In SEMI 202 you followed one wafer through the fab. Now it comes out finished. First question: which dies actually work?',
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
        say: 'The tool is a probe card: a circuit board of tiny needles laid out to match one die’s pads. A machine called a prober steps the wafer under it.',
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
      { say: 'Yield is good dies over all dies. There is a yield for each stage: wafer sort’s, assembly’s and the final test’s, and they multiply.' },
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
      {
        check: {
          ask: 'Using the formula, about how many 200 mm² dies fit on a 300 mm wafer?',
          replies: ['About 353, the area ratio alone', 'About 306', 'About 47, the edge term alone', 'About 600'],
          right: 1,
          why: 'Area ratio: 70,686 ÷ 200 = 353. Edge loss: 942.5 ÷ √400 = 942.5 ÷ 20 = 47. Subtract: 353 − 47 ≈ 306 dies. A bigger die wastes more of the edge.',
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
      { say: 'One more job for the tester. A die that passes but runs slowly is not thrown away: it is binned as a slower grade and sold for less.' },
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
      { say: 'Step one, backgrinding. A 300 mm wafer is about 775 microns thick for handling in the fab. Before packaging it is ground thinner, often far thinner.' },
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
        say: 'Next, molding. The assembly goes in a mold and hot epoxy molding compound is pushed in. It sets hard, sealing the die and wires in black plastic.',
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
      { say: 'Leadframe packages like QFN are cheap and simple. A BGA has a small circuit board inside and a grid of balls, for hundreds of connections or more.' },
      { say: 'The part is not done. Final test comes after packaging. Assembly can damage a die, so each unit is tested again, at full speed, even hot and cold.' },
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
        say: 'Flip chip fixes that. Solder bumps go on pads all over the die’s face. The die is flipped, aligned to the substrate and heated, and the bumps join.',
        board: {
          title: 'Flip chip',
          lines: [
            'Bumps on pads across the whole face: an area array',
            'Flip the die, align it, and reflow the solder',
            'Bumps: tens of microns up to ~100 across; no long wires',
            'Number of bumps ≈ (die side ÷ bump pitch)²',
          ],
        },
      },
      { say: 'Bumps do two more things. They are short, so the path has little inductance. And the back of the die is free, so a heat sink can touch it.' },
      {
        check: {
          ask: 'A die doubles in side length. How do the wire-bond pad sites around its edge and the flip-chip bump sites across its face grow?',
          replies: ['Both double', 'Edge sites double, face sites quadruple', 'Both quadruple', 'Edge sites quadruple, face sites double'],
          right: 1,
          why: 'Edge length doubles when the side doubles, and area is the side squared, so it quadruples. That is why an area array pulls ahead as chips grow.',
        },
      },
      { say: 'One problem. Silicon expands about 3 parts per million per degree, an organic substrate about 15. Heating shears the bumps.' },
      { say: 'The cure is underfill: a thin epoxy that flows between die and substrate, fills the gaps between bumps and spreads the stress across the whole face.' },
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
      { say: 'The big die wastes over half its wafer area. The four small dies, each tested first, waste under a fifth. That is the chiplet argument.' },
      { say: 'Splitting also lets you mix technologies: new logic with older, cheaper parts. Standards such as UCIe aim to let chiplets from different makers talk.' },
      {
        check: {
          ask: 'Why test each chiplet before it is assembled into the package, a step called known good die?',
          replies: ['It makes the dies run faster', 'It stops a bad chiplet from ruining a finished, expensive package', 'It makes the package thinner', 'It lets the dies be made smaller'],
          right: 1,
          why: 'Once chiplets are joined, a single dead one wastes all the good ones and the package. Testing first means only known good dies are assembled.',
        },
      },
      {
        say: 'Chiplets must talk fast. The fix is 2.5D: an interposer, a thin silicon slice with wiring far finer than a circuit board, with TSVs through it.',
        board: {
          title: '2.5D and 3D',
          lines: [
            '2.5D: dies side by side on a silicon interposer',
            'TSV: through-silicon via, a vertical wire through a die',
            '3D: dies stacked, joined by TSVs or direct bonding',
            'Hybrid bonding: copper to copper, pitch ~10 µm or less',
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
              do: 'Look at the wire-bonded part, cut open',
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
      { say: 'The finest joins are hybrid bonds. Copper pads, polished almost flush with the oxide, are bonded face to face, at a pitch of a few microns to ten.' },
      { say: 'The costs: a stack traps heat, and yields multiply. Eight dies at 99% each leave only 0.99⁸, about 92%, good. So test each die first.' },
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
          solution: 'Along one side: 12 ÷ 0.15 = 80 bumps. A square grid holds 80 × 80 = 6,400 bumps. Wire bond pads at a 50 µm pitch around the edge would hold about 48 mm ÷ 0.05 mm = 960.',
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
        say: 'A chip that passes test today still has to last. A car part may run fifteen years, and we cannot wait that long. So today we speed up time, honestly.',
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
        say: 'Qualification tests apply stress on purpose, each aimed at a weakness. The numbers come from standards such as JEDEC’s and automotive AEC-Q100.',
        board: {
          title: 'Typical qualification tests',
          lines: [
            'HTOL: powered at ~125 °C for about 1,000 hours',
            'Temp cycling: swing hot and cold, e.g. −55 to 125 °C',
            'Humidity (THB): 85 °C and 85% humidity, about 1,000 hours',
            'ESD: zaps to model handling and static discharge',
          ],
        },
      },
      { say: 'Hot running finds silicon wear-out. Temperature cycling finds cracked solder and lifted wires from unequal expansion. Humidity finds corrosion.' },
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
      { say: 'At a factor of 78, a thousand hours at 125 °C stands for about 78,000 hours at 55 °C, nearly nine years. It is a model; each mechanism has its own Ea.' },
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
      { say: 'If that test ran at 125 °C, its hours count 78 times over at a 55 °C use. The rate there is 1,500 ÷ 78, about 19 FIT.' },
      {
        check: {
          ask: 'A test runs 500 devices for 1,000 hours. One fails. What is the failure rate in FIT?',
          replies: ['20 FIT', '200 FIT', '2,000 FIT', '20,000 FIT'],
          right: 2,
          why: 'Device-hours = 500 × 1,000 = 500,000. FIT = 1 ÷ 500,000 × 10⁹ = 2,000. Real reports add a statistical confidence limit, so one failure in a small test is only a rough guide.',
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
          after: 'Almost thirty years from about six weeks in an oven. That is why the whole industry uses it, with care.',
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
        say: 'That is the pattern of failure analysis. Confirm the failure electrically, do the non-destructive checks first, and only then cut the part open.',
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
      { say: 'A cause is not found until you know where it came from. Lot, wafer and die position records trace a failed part back to a day, a tool and a place.' },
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

  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'semi303-5',
    title: 'Practice: Dies per Wafer, Yield and Cost',
    minutes: 13,
    goals: [
      'Work out dies per wafer for a rectangular die without a units slip',
      'Chain the yields of sort, assembly and final test',
      'Find the cost of one good, shipped chip',
    ],
    steps: [
      {
        say: 'Welcome back to the Clean Room. Unit one gave you yield and cost. This unit gives you reps until the numbers come easily and come out right.',
        board: {
          title: 'SEMI 303 · Lesson 5: Practice with yield and cost',
          lines: [
            'One worked case, then one with me, then one alone',
            'Dies per wafer for a real, rectangular die',
            'Yields multiply through the line',
            'Cost per good shipped chip, not per die started',
          ],
        },
      },
      { say: 'Here is a real request. A product manager has a die of 10 by 15 mm on a 300 mm wafer and asks how many she gets. Let us do it together.' },
      {
        say: 'The die area is length times width: 150 mm². Keep millimeters all the way through, because the wafer diameter is in millimeters too.',
        board: {
          title: 'Worked case: a 10 × 15 mm die',
          lines: [
            'A = 10 × 15 = 150 mm², d = 300 mm',
            'Area term: 70,686 ÷ 150 = 471.2',
            'Edge term: 942.5 ÷ √300 = 942.5 ÷ 17.3 = 54.4',
            'DPW ≈ 471.2 − 54.4 ≈ 416',
          ],
        },
      },
      { say: 'Round down. You cannot sell 0.8 of a die. Real layouts lose a few more to scribe lines, test structures and the edge exclusion ring.' },
      {
        check: {
          ask: 'A student uses A = 1.5 for the same die and gets about 47,000 dies per wafer. What went wrong?',
          replies: ['He used cm² for the die but mm for the wafer', 'He forgot to round down', 'Nothing: big wafers hold that many'],
          right: 0,
          why: '1.5 cm² is 150 mm². Mixing cm² with a wafer in mm makes the area term 100 times too big. A quick check: 70,686 mm² of wafer cannot hold 47,000 dies of 150 mm².',
        },
      },
      {
        solve: {
          title: 'Dies per wafer for a 300 mm² die',
          prompt: 'A GPU die is 15 × 20 mm. Using `DPW ≈ π(d/2)² ÷ A − π·d ÷ √(2A)` with d = 300 mm, about how many whole dies fit on the wafer?',
          answer: 197,
          tolerance: 1,
          unit: 'dies',
          hints: [
            'A = 300 mm². The area term is 70,686 ÷ 300.',
            'Area term 235.6. Edge term 942.5 ÷ √600 = 942.5 ÷ 24.5 = 38.5. Subtract.',
          ],
          solution: 'A = 15 × 20 = 300 mm². 70,686 ÷ 300 = 235.6. √(2 × 300) = 24.49, and 942.5 ÷ 24.49 = 38.5. DPW ≈ 235.6 − 38.5 = 197 dies.',
          after: 'Doubling the die from 150 to 300 mm² cut the count from 416 to 197, a little worse than half. The edge costs big dies more.',
        },
      },
      { say: 'One more habit: say the answer back in words. About two hundred big dies on a wafer the size of a dinner plate. That sounds right.' },
      { say: 'Now the whole line. A die must pass wafer sort, survive assembly and pass final test. Each stage has its own yield, and they multiply.' },
      {
        say: 'Money flows the same way. You pay for every die you start, every package you build and every test you run, even on the ones that fail.',
        board: {
          title: 'Cost of a good shipped chip',
          lines: [
            'Spend per unit = good die + assembly + final test',
            'Good out = assembly yield × final test yield',
            'Cost per shipped chip = spend ÷ good out',
            'Example: ($12 + $3 + $1) ÷ (0.99 × 0.97)',
          ],
        },
      },
      { say: 'Why divide by the later yields? Because the parts that die in assembly or at final test were paid for, and the good ones must carry that cost.' },
      {
        solve: {
          title: 'Cost of one shipped chip',
          prompt: 'A good die costs $12. Assembly costs $3 a unit and final test $1 a unit, paid on every unit. Assembly yield is 99% and final test yield 97%. What does one good shipped chip cost?',
          answer: 16.66,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Spend per unit started: 12 + 3 + 1 = $16.',
            'Good out = 0.99 × 0.97 = 0.9603. Divide $16 by that.',
          ],
          solution: 'Spend = $12 + $3 + $1 = $16 per unit. Good out = 0.99 × 0.97 = 0.9603. Cost per shipped chip = $16 ÷ 0.9603 = $16.66.',
          after: 'Only 66 cents of loss here, because the die was tested first. Skip wafer sort and that number grows fast.',
        },
      },
      {
        check: {
          ask: 'Your sheet says a shipped chip costs less than the good die inside it. What is the likeliest mistake?',
          replies: ['You multiplied by a yield instead of dividing', 'The assembly cost was too high', 'Nothing: packaging lowers cost'],
          right: 0,
          why: 'Losses can only add cost. If the answer is below the parts that went into it, a yield was multiplied where it should divide.',
        },
      },
      {
        lab: {
          title: 'Reading an edge-heavy wafer map',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has the map from last night’s lot. The numbers look low, so we read the picture first.',
          steps: [
            {
              do: 'Bring up the wafer map on the screen',
              see: 'Green fills the middle. A ring of red dies runs all around the outer edge, one die deep.',
            },
            {
              do: 'Count the bins',
              ask: 'Of 416 dies, 352 pass. What is the sort yield?',
              replies: ['84.6%', '15.4%', '88.0%'],
              right: 0,
              why: 'Yield = 352 ÷ 416 = 0.846, or 84.6%. The 15.4% is the share that failed.',
            },
            {
              do: 'Look at where the failures sit',
              ask: 'Almost every failed die is in the outer ring. What does that point to?',
              replies: ['An edge effect in the fab, such as thin films or etch near the rim', 'A wrong test program', 'Random dust spread evenly'],
              right: 0,
              why: 'Random defects scatter everywhere. A ring points to something that changes near the rim, such as film thickness, etch rate or edge handling. That is a fab question.',
            },
            {
              do: 'Pull the center dies’ results only',
              see: 'Inside the ring sit 350 dies, and 340 of them pass: 97.1%. The center of the wafer is healthy. The edge is where the yield went.',
            },
          ],
          record: 'In your own words: why read the wafer map before you trust a single yield number?',
          after: 'One number hides where the loss is. The map shows it. Jun-ho will send the ring to the fab’s etch team today.',
        },
      },
      { say: 'Notice what the map did. The average said 84.6%. The map said the center is fine and the edge is sick. Those lead to very different fixes.' },
      { say: 'Here is the habit that catches most slips. Before you send a number, check it three ways. It takes a minute and saves an embarrassing email.' },
      {
        say: 'Look at the board. These four checks catch most mistakes in a yield and cost sheet.',
        board: {
          title: 'Check your own sheet',
          lines: [
            'Units: mm with mm², or cm with cm², never mixed',
            'Size: DPW × die area must be less than the wafer area',
            'Direction: every loss raises the cost per good part',
            'Yield is a share: between 0 and 100%, never above',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the four checks in your notebook, in your own words, with one example of a slip each one catches.',
          example: 'Units: if I use 1.5 for a 150 mm² die, my count comes out 100 times too big.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Dies per wafer and cost are now routine. Next lesson: what testing itself costs, and what it lets slip through.' },
    ],
    recap: [
      'Keep units together: a 10 × 15 mm die is 150 mm², with a wafer in mm. Round dies per wafer down.',
      'Yields multiply through the line: sort, assembly and final test.',
      'Cost per shipped chip = (good die + assembly + test) ÷ (assembly yield × test yield).',
      'Check every sheet: units, size, direction, and yields between 0 and 100%.',
    ],
    words: [
      { term: 'edge exclusion', means: 'the outer ring of a wafer where no good dies are expected' },
      { term: 'scribe line', means: 'the narrow street between dies, where the saw cuts and test structures sit' },
      { term: 'line yield', means: 'the share of parts that survive every stage, all the yields multiplied' },
      { term: 'edge ring', means: 'a wafer-map pattern of failures around the rim, pointing to a fab edge effect' },
    ],
    homework: {
      deed: 'Build a cost-per-shipped-chip sheet for three die sizes',
      how: '1) Open a spreadsheet. Make rows for dies of 50, 150 and 300 mm² on a 300 mm wafer costing $9,000, with D0 = 0.1 per cm². 2) Compute dies per wafer, Poisson yield (convert the area to cm² first), and cost per good die. 3) Add assembly $3, test $1, assembly yield 99% and test yield 97%, and compute the cost per shipped chip. 4) Add the four checks from the board as a row of notes, and mark each one done. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'semi303-6',
    title: 'Practice: Test Time, Test Cost and Escapes',
    minutes: 13,
    goals: [
      'Work out the test cost of one die from tester rate, time and sites',
      'Estimate how many bad parts escape a test from its coverage',
      'Choose between more test time and more escapes',
    ],
    steps: [
      {
        say: 'Testing is not free, and it is not perfect. Today you put numbers on both. A test engineer lives between those two facts.',
        board: {
          title: 'SEMI 303 · Lesson 6: Test cost and escapes',
          lines: [
            'Test cost = tester rate × time ÷ sites',
            'Coverage: the share of possible faults a test can catch',
            'Escapes: bad parts that pass anyway',
            'DPPM: defective parts per million shipped',
          ],
        },
      },
      { say: 'A big tester and its handler cost a lot to own and run. Companies spread that over the hours it runs, as a rate in dollars per hour.' },
      {
        say: 'Multi-site testing means the probe card or handler tests several dies at once. Four sites in the same time cuts the cost per die nearly by four.',
        board: {
          title: 'Worked case: test cost per die',
          lines: [
            'Tester rate: $300 per hour (a made-up but fair figure)',
            'Test time: 2 seconds per touchdown, 4 sites',
            '$300 ÷ 3,600 s = $0.0833 per second',
            '$0.0833 × 2 s ÷ 4 dies = about 4 cents a die',
          ],
        },
      },
      { say: 'Real rates are private and vary a lot by tester. What matters is the method: rate per second, times seconds, divided by the dies done together.' },
      {
        solve: {
          title: 'Test cost of one die',
          prompt: 'A tester costs $300 an hour to run. One die takes 3 seconds, and the probe card tests one die at a time. What does testing one die cost, in dollars?',
          answer: 0.25,
          tolerance: 0.005,
          unit: 'dollars',
          hints: [
            'Turn the rate into dollars per second: $300 ÷ 3,600.',
            '$0.0833 per second × 3 seconds, divided by 1 site.',
          ],
          solution: '$300 ÷ 3,600 s = $0.0833 per second. × 3 s = $0.25. One site, so $0.25 per die. With four sites it would be about 6 cents.',
          after: 'Six times the cost of the four-site case. That is why test engineers fight for every second and every extra site.',
        },
      },
      {
        check: {
          ask: 'Going from one site to eight, the test time per touchdown rises from 3 to 3.6 seconds. What happens to the cost per die?',
          replies: ['It falls to about 15% of before', 'It rises by 20%', 'It stays the same'],
          right: 0,
          why: 'Per die: 3.6 s ÷ 8 = 0.45 s, against 3 s before. 0.45 ÷ 3 = 0.15. The small slowdown is swamped by testing eight at once.',
        },
      },
      { say: 'Now the other side. A test checks a list of possible faults. Its coverage is the share of those it can catch. 99% sounds great. Is it?' },
      {
        say: 'There is a classic estimate for that, from Williams and Brown. It links the share of bad parts shipped to the yield and the coverage.',
        board: {
          title: 'Defect level (Williams and Brown)',
          lines: [
            'DL = 1 − Y^(1 − T)',
            'Y = true yield, T = fault coverage (as fractions)',
            'Y = 0.90, T = 0.99: DL = 1 − 0.9^0.01 = 0.00105',
            'That is about 1,050 DPPM',
          ],
        },
      },
      { say: '1,050 bad parts per million is fine for a cheap toy. A carmaker asks for single digits. So coverage must climb, or other screens are added.' },
      {
        solve: {
          title: 'Defect level of a weaker test',
          prompt: 'A chip has a true yield of 80% and the test’s fault coverage is 95%. Using `DL = 1 − Y^(1 − T)`, about how many defective parts per million (DPPM) ship?',
          answer: 11095,
          tolerance: 100,
          unit: 'DPPM',
          accept: ['11,100', '11100'],
          hints: [
            '1 − T = 0.05. So compute 0.8^0.05 first.',
            '0.8^0.05 = 0.98890. DL = 1 − 0.98890 = 0.01110. Times one million.',
          ],
          solution: '1 − T = 0.05. 0.8^0.05 = e^(0.05 × ln 0.8) = e^(−0.01116) = 0.98890. DL = 0.01110, or about 11,100 DPPM: roughly one bad part in ninety.',
          after: 'Lower yield and lower coverage together make ten times more escapes. Both levers matter.',
        },
      },
      {
        check: {
          ask: 'Yield stays at 90%. Coverage rises from 90% to 99%. About how does the defect level change?',
          replies: ['It falls about tenfold, from about 1% to 0.1%', 'It halves', 'It does not change, since yield is the same'],
          right: 0,
          why: '1 − 0.9^0.1 = 0.0105, about 1%. 1 − 0.9^0.01 = 0.00105, about 0.1%. Each tenfold cut in missed faults cuts the escapes about tenfold.',
        },
      },
      { say: 'The common mistake is to treat coverage as the share of bad parts caught. It is the share of modeled faults. Real defects can act in other ways.' },
      {
        say: 'So real test programs stack screens. Each catches what the others miss.',
        board: {
          title: 'Screens that catch escapes',
          lines: [
            'Scan tests with high stuck-at and delay coverage',
            'IDDQ: quiet supply current reveals hidden leaks',
            'Hot and cold test, not room temperature only',
            'Outlier screens: a die far from its neighbors is suspect',
          ],
        },
      },
      { say: 'Each screen adds seconds, and seconds are money. The test engineer’s job is to buy the most caught defects for the fewest seconds.' },
      { say: 'The outlier screen is clever. A die can pass every limit but look odd next to its neighbors on the map. Automotive flows often reject those too.' },
      {
        explain: {
          ask: 'In your own words: why can’t you just raise coverage until no bad part ever ships?',
          look: ['time', 'cost', 'coverage', 'escape'],
          model: 'More coverage takes more patterns and more test time, which costs money on every die. And coverage only counts the faults you modeled, so some real defects slip through anyway. You balance cost against the escapes the customer will accept.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. You can now price a test and estimate what it lets slip. Next lesson: the numbers of the package itself, heat and stress.' },
    ],
    recap: [
      'Test cost per die = tester rate per second × test time ÷ sites tested at once.',
      'Coverage is the share of modeled faults a test can detect, not the share of bad parts caught.',
      'DL = 1 − Y^(1 − T) estimates escapes. At 90% yield and 99% coverage it is about 1,050 DPPM.',
      'Real flows stack screens: scan, IDDQ, hot and cold test, and outlier rejection.',
    ],
    words: [
      { term: 'multi-site testing', means: 'testing several dies or packaged parts at the same time on one tester' },
      { term: 'fault coverage', means: 'the share of modeled faults a test set can detect' },
      { term: 'test escape', means: 'a defective part that passes every test and ships' },
      { term: 'DPPM', means: 'defective parts per million shipped' },
      { term: 'IDDQ', means: 'a test of the quiet supply current, where a hidden leak shows up as extra current' },
      { term: 'outlier screen', means: 'rejecting a part that passes limits but differs sharply from its neighbors' },
    ],
    homework: {
      deed: 'Make a test-cost and escape table and pick the best plan',
      how: '1) In a spreadsheet, set a tester rate of $300 an hour and a true yield of 90%. 2) Make three test plans: A) 1 site, 2 s, 95% coverage; B) 4 sites, 2.4 s, 98% coverage; C) 4 sites, 4 s, 99.5% coverage. 3) For each, compute cost per die and DPPM with DL = 1 − Y^(1 − T). 4) Write two sentences: which plan you would pick for a toy and which for a car part, and why. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'semi303-7',
    title: 'Practice: Package Heat, Stress and Bond Strength',
    minutes: 13,
    goals: [
      'Find a chip’s junction temperature from power and thermal resistance',
      'Estimate the shear a solder joint sees from unequal expansion',
      'Read a wire pull and ball shear result and judge it',
    ],
    steps: [
      {
        say: 'A package has two physical jobs you can put numbers on: get the heat out, and survive the stress of heating up. Today we drill both.',
        board: {
          title: 'SEMI 303 · Lesson 7: Heat, stress and bonds',
          lines: [
            'Junction temperature: Tj = Ta + P × θJA',
            'Unequal expansion strains the joints',
            'Bond strength is tested by pulling and shearing',
            'Every answer gets a sanity check',
          ],
        },
      },
      { say: 'The junction is the hot silicon itself. Most chips allow 125 °C there, some 150. Over that, they age fast or stop working.' },
      {
        say: 'Thermal resistance, θ, says how many degrees the chip rises for each watt. θJA runs from junction to the air around the board.',
        board: {
          title: 'Worked case: is it too hot?',
          lines: [
            'P = 2 W, θJA = 40 °C/W, Ta = 50 °C',
            'Rise = 2 × 40 = 80 °C',
            'Tj = 50 + 80 = 130 °C',
            'Over a 125 °C limit: needs a better package or a heat sink',
          ],
        },
      },
      { say: 'You can lower θ in three ways: a package with an exposed pad soldered to the board, more copper in the board, or a heat sink and airflow.' },
      { say: 'Watch one thing. θJA on a data sheet is measured on a standard JEDEC test board. Your board may be better or worse, so treat it as a guide.' },
      {
        solve: {
          title: 'How much power can the package take?',
          prompt: 'A QFN package has θJA = 35 °C/W. Inside a product the air is 70 °C, and the junction must stay at or below 125 °C. What is the most power the chip may use, in watts?',
          answer: 1.57,
          tolerance: 0.02,
          unit: 'W',
          hints: [
            'Turn the formula around: P = (Tj − Ta) ÷ θJA.',
            '(125 − 70) ÷ 35.',
          ],
          solution: 'Allowed rise = 125 − 70 = 55 °C. P = 55 ÷ 35 = 1.57 W. Over that, the junction runs above its limit.',
          after: 'Notice the hot room cost you. At 25 °C ambient the same package would take almost three watts.',
        },
      },
      {
        check: {
          ask: 'A student gets Tj = 2 × 40 = 80 °C for a 2 W chip at 50 °C ambient. What did he forget?',
          replies: ['To add the ambient temperature', 'To divide by θJA', 'To convert to kelvin'],
          right: 0,
          why: 'P × θJA is the rise above ambient, not the junction temperature. Add the 50 °C ambient: 130 °C. A junction can never be cooler than the air around it.',
        },
      },
      { say: 'Now stress. Silicon grows about 2.6 parts per million per degree. A circuit board or organic substrate grows about 14 to 17. And they are joined.' },
      {
        say: 'When the part warms, the board grows more than the die. The solder balls at the corners, farthest from the center, get sheared the most.',
        board: {
          title: 'Shear from unequal expansion',
          lines: [
            'Shift ≈ Δα × ΔT × DNP',
            'Δα: difference in expansion, per °C',
            'DNP: distance from the neutral point (the center)',
            '14 ppm/°C × 100 °C × 10 mm = 0.014 mm = 14 µm',
          ],
        },
      },
      { say: '14 µm sounds tiny. But the joint flexes every time the product warms and cools. After enough cycles the solder cracks. That is fatigue.' },
      {
        check: {
          ask: 'You make the die twice as wide, so the corner balls sit twice as far from the center. What happens to their shear shift?',
          replies: ['It doubles', 'It halves', 'It stays the same, since the materials did not change'],
          right: 0,
          why: 'The shift grows with the distance from the neutral point. Twice the distance, twice the shift. That is why big dies need underfill and careful corner design.',
        },
      },
      {
        lab: {
          title: 'Pull and shear tests on wire bonds',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has a bonded strip from the assembly line and the bond tester. We test whether the bonds are strong.',
          steps: [
            {
              do: 'Hook a wire at its middle and pull straight up',
              see: 'The force rises on the screen, then the wire snaps just above the ball, at the neck. The reading is well above the spec’s minimum.',
            },
            {
              do: 'Judge where it broke',
              ask: 'The wire broke at the neck, above a firm ball, at a force over the minimum. Is that a good bond?',
              replies: ['Yes: the wire, not the bond, was the weak link', 'No: any break is a failure', 'Only if it broke at the pad'],
              right: 0,
              why: 'A pull test hopes the wire itself breaks. A neck break above the spec’s force means the bond held better than the wire did.',
            },
            {
              do: 'Push a ball sideways with the shear tool',
              see: 'The tool pushes the ball off. On the pad below, a ring of metal stays stuck where the ball was welded: a good intermetallic bond.',
            },
            {
              do: 'Shear a ball from the last bonded strip',
              ask: 'This ball comes off clean, with no metal left on the pad, at a low force. What does that suggest?',
              replies: ['A weak weld: maybe a dirty pad or the wrong bonder settings', 'A perfect bond', 'The wire was too thick'],
              right: 0,
              why: 'A clean lift at low force means the ball barely welded. Common causes are contamination on the pad or bonder power, force or temperature set wrong.',
            },
          ],
          record: 'In your own words: what makes a pull or shear result good, and what makes it suspect?',
          after: 'Mireille will stop that bonder and check its settings. These tests run on a sample from every shift, by the method in the spec.',
        },
      },
      { say: 'A pull test tells you the wire and its welds are sound. A shear test tells you the ball itself welded to the pad. You want both.' },
      { say: 'The rule for both tests is in the standard the factory follows: a minimum force and the allowed places to break. Read them before you judge.' },
      {
        say: 'Check your own heat and stress answers this way.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Tj is always above ambient',
            'More power or a higher θ means a hotter chip',
            'Shift in µm: convert mm and ppm with care',
            'Bigger die, bigger ΔT: more strain at the corners',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do solder joints at the corners of a large die fail first?',
          look: ['expand', 'distance', 'center', 'shear', 'cycles'],
          model: 'The die and the board expand by different amounts when they heat. The difference grows with distance from the center, so the corner joints are sheared most. Every heating and cooling cycle flexes them, and they crack first.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Next lesson, the last drill of this unit: the numbers of reliability tests, done right.' },
    ],
    recap: [
      'Tj = Ta + P × θJA. Turned around, the most power is (Tj max − Ta) ÷ θJA.',
      'Unequal expansion shifts a joint by about Δα × ΔT × DNP, so corners of big dies suffer most.',
      'A good pull test breaks the wire, not the bond. A clean ball lift at low force means a weak weld.',
      'Check that Tj is above ambient and that the units of µm, mm and ppm agree.',
    ],
    words: [
      { term: 'junction temperature', means: 'the temperature of the active silicon, Tj, usually limited to 125 or 150 °C' },
      { term: 'thermal resistance', means: 'θ, the temperature rise per watt along a heat path, in °C/W' },
      { term: 'CTE', means: 'coefficient of thermal expansion: how much a material grows per degree, in ppm/°C' },
      { term: 'DNP', means: 'distance from the neutral point: how far a joint is from the center of the die' },
      { term: 'wire pull test', means: 'pulling a bond wire up until it breaks, to check bond strength' },
      { term: 'ball shear test', means: 'pushing a bonded ball sideways off its pad to check the weld' },
    ],
    homework: {
      deed: 'Find θJA in a real data sheet and work out the chip’s power limit',
      how: '1) Search for the data sheet of a common chip you like, such as a voltage regulator or a microcontroller, from a maker such as Texas Instruments, Analog Devices or Microchip. 2) Find its thermal information table and copy θJA (often written RθJA), the package name and the maximum junction temperature. 3) Compute the most power it may use at 25 °C and at 70 °C ambient. 4) Write one sentence on why the data sheet’s θJA is only a guide for your own board. Save the page with the link.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'semi303-8',
    title: 'Practice: Reliability Numbers Done Right',
    minutes: 14,
    goals: [
      'Compute an Arrhenius acceleration factor without a kelvin slip',
      'Estimate a failure rate from a test with zero failures',
      'Use Coffin-Manson to scale temperature cycling',
    ],
    steps: [
      {
        say: 'Lesson four gave you the reliability formulas. Today we use them as a reliability engineer does, on full test plans, and we catch the classic slips.',
        board: {
          title: 'SEMI 303 · Lesson 8: Reliability practice',
          lines: [
            'Arrhenius, done in kelvin every time',
            'Zero failures still gives a rate, with confidence',
            'Coffin-Manson: how temperature swings age solder',
            'Check the size and direction of every answer',
          ],
        },
      },
      { say: 'Start with the slip that ruins most first tries: using Celsius in Arrhenius. The formula works only in kelvin, from absolute zero.' },
      {
        check: {
          ask: 'A student puts 55 and 125 straight into 1/T_use − 1/T_stress. What happens?',
          replies: ['The acceleration factor comes out absurdly large', 'It comes out right, because only the difference matters', 'It comes out exactly 1'],
          right: 0,
          why: '1/55 − 1/125 is about 0.0102, against 0.00054 in kelvin: nineteen times too big inside an exponent. The factor explodes. Add 273.15 first.',
        },
      },
      {
        say: 'Here is a worked case. A part will run at 70 °C in a car’s cabin electronics. We stress it at 125 °C. Ea is 0.7 eV.',
        board: {
          title: 'Worked case: AF from 70 to 125 °C',
          lines: [
            'T_use = 343.15 K, T_stress = 398.15 K',
            '1/343.15 − 1/398.15 = 0.000403',
            'Ea ÷ k = 0.7 ÷ 8.617×10⁻⁵ = 8,123',
            'AF = e^(8,123 × 0.000403) = e^3.27 ≈ 26',
          ],
        },
      },
      { say: 'Notice: a hotter use condition means a smaller factor. At 55 °C we got 78. At 70 °C, only 26. The same test proves less for a hotter product.' },
      { say: 'Now the hard case. You test 231 parts, 77 from each of three lots, for 1,000 hours at 125 °C. None fail. What is the failure rate? Not zero.' },
      {
        say: 'Zero failures in a finite test only bounds the rate. With zero failures, the upper bound is a number over the equivalent device-hours.',
        board: {
          title: 'Zero failures: an upper bound',
          lines: [
            'λ ≤ −ln(1 − CL) ÷ equivalent device-hours',
            '60% confidence: 0.916   90% confidence: 2.303',
            'Equivalent hours = parts × hours × AF',
            'FIT = λ × 10⁹',
          ],
        },
      },
      { say: 'Those numbers come from the chi-square distribution with two degrees of freedom. With failures the value grows; your reliability team has the table.' },
      {
        solve: {
          title: 'A failure rate from zero failures',
          prompt: '231 parts run 1,000 hours at 125 °C with no failures. The acceleration factor to 55 °C use is 78. At 60% confidence (0.916), what is the upper bound on the failure rate at 55 °C, in FIT?',
          answer: 50.8,
          tolerance: 0.5,
          unit: 'FIT',
          hints: [
            'Equivalent device-hours = 231 × 1,000 × 78.',
            '231 × 1,000 × 78 = 18,018,000. λ = 0.916 ÷ 18,018,000. Times 10⁹.',
          ],
          solution: 'Equivalent hours = 231 × 1,000 × 78 = 18,018,000. λ ≤ 0.916 ÷ 18,018,000 = 5.08 × 10⁻⁸ per hour. × 10⁹ = 50.8 FIT at 60% confidence.',
          after: 'Under 51 FIT, with no failures seen. At 90% confidence it would be 2.303 instead of 0.916, about 128 FIT.',
        },
      },
      {
        check: {
          ask: 'Your manager wants the same test to prove 25 FIT at 60% confidence. What is the simplest change?',
          replies: ['About twice the parts, or twice the hours', 'Use Celsius instead of kelvin', 'Report it at 0% confidence'],
          right: 0,
          why: 'The bound is 0.916 over device-hours. To halve it you need twice the equivalent hours: more parts, longer test, or a hotter stress if the mechanism allows it.',
        },
      },
      { say: 'Notice the trade. Confidence costs device-hours. A customer who wants 90% instead of 60% is asking for two and a half times the test.' },
      { say: 'Heat alone does not age solder. Swings do. For temperature cycling the model is Coffin-Manson: life goes as the swing to a power.' },
      {
        say: 'For solder the exponent is often near 2. It changes with the alloy, so engineers fit it from data. Here is the shape.',
        board: {
          title: 'Coffin-Manson for cycling',
          lines: [
            'AF = (ΔT_test ÷ ΔT_use)^n',
            'n ≈ 2 for many solders (fit it from data)',
            'Test −40 to 125 °C: ΔT = 165',
            'Use swing 50 °C: AF = (165 ÷ 50)² ≈ 11',
          ],
        },
      },
      {
        solve: {
          title: 'How many years do the cycles stand for?',
          prompt: 'A board passes 1,000 cycles of −40 to 125 °C. In use it sees one 50 °C swing a day. With Coffin-Manson and n = 2, about how many years of daily use does the test stand for?',
          answer: 29.8,
          tolerance: 0.3,
          unit: 'years',
          hints: [
            'AF = (165 ÷ 50)² = 10.89.',
            '1,000 × 10.89 = 10,890 daily cycles. Divide by 365.',
          ],
          solution: 'ΔT_test = 165 °C. AF = (165 ÷ 50)² = 10.89. 1,000 test cycles × 10.89 = 10,890 use cycles = 10,890 days ÷ 365 = 29.8 years.',
          after: 'A strong result, but only for this failure mode, this n and this use swing. A car under the hood swings much more than 50 °C.',
        },
      },
      { say: 'Check the direction again. A bigger swing in the test, or a bigger exponent, means each test cycle stands for more use cycles.' },
      {
        note: {
          prompt: 'Write the three reliability slips from today in your notebook, each with how you would catch it.',
          example: 'Celsius in Arrhenius: I check that both temperatures are near 300 to 400, which means kelvin.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit you meet the people who do this for a living, and the cases that land on their desks.' },
    ],
    recap: [
      'Arrhenius works in kelvin only. A hotter use condition gives a smaller acceleration factor.',
      'Zero failures bounds the rate: λ ≤ 0.916 ÷ equivalent device-hours at 60% confidence, 2.303 at 90%.',
      'Equivalent device-hours = parts × hours × AF. To halve the bound, double them.',
      'Coffin-Manson scales cycling: AF = (ΔT_test ÷ ΔT_use)^n, with n near 2 for many solders.',
    ],
    words: [
      { term: 'confidence level', means: 'how sure you are that the true rate is below the bound you report' },
      { term: 'equivalent device-hours', means: 'parts × test hours × acceleration factor: the use hours a test stands for' },
      { term: 'Coffin-Manson', means: 'a model of fatigue life from temperature swings: life goes as ΔT to a power' },
      { term: 'lot', means: 'a batch of wafers processed together, tracked as one group' },
    ],
    homework: {
      deed: 'Build a reliability calculator sheet and check it on two known cases',
      how: '1) In a spreadsheet, make inputs for Ea, use and stress temperature in °C, parts, hours and confidence. 2) Add formulas: convert to kelvin, AF by Arrhenius, equivalent device-hours, and the zero-failure FIT bound with −LN(1 − CL). 3) Check it: 55 and 125 °C with 0.7 eV should give an AF near 78; 231 parts for 1,000 hours should give about 51 FIT at 60%. 4) Add a Coffin-Manson cell for n = 2. Save the file; you will use it again.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'semi303-9',
    title: 'On the Job: A Yield Drop at Wafer Sort',
    minutes: 14,
    goals: [
      'Work a yield drop the way a test or yield engineer does',
      'Use a bin Pareto, a wafer map and a control chart to find the cause',
      'Write a short, clear status email to a manager',
    ],
    steps: [
      {
        say: 'This unit is the job itself. Each lesson is a case that lands on a real engineer’s desk. Here is Monday morning’s.',
        board: {
          title: 'SEMI 303 · Lesson 9: A yield drop',
          lines: [
            'Email from the product manager, 7:40 a.m.:',
            '“Lot 4417 sorted at 81%. We run 92%. Can we ship?',
            'What happened? I need an answer by noon.”',
            'Your tools: the yield database, maps, the prober',
          ],
        },
      },
      { say: 'First rule of the job: do not guess, and do not panic. Is the drop real, or is it the test? A bad probe card can fake a yield problem.' },
      {
        say: 'Engineers work these in a fixed order. It keeps you from chasing the wrong team for half a day.',
        board: {
          title: 'Working a yield drop',
          lines: [
            '1. Is it real? Check against the control chart',
            '2. Which bins grew? Make a Pareto of fail bins',
            '3. Where on the wafer? Read the maps for a pattern',
            '4. Which tool or site? Split by tester, card, site',
            '5. Tell people: what you know, what is next, when',
          ],
        },
      },
      { say: 'A control chart plots each lot’s yield over time, with a center line and limits three standard deviations out. Normal noise stays inside them.' },
      {
        solve: {
          title: 'Is 81% outside the control limit?',
          prompt: 'Over the last six months this product’s sort yield averaged 92.0%, with a standard deviation of 1.5 points from lot to lot. What is the lower control limit, three standard deviations below the mean, in percent?',
          answer: 87.5,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Lower control limit = mean − 3 × standard deviation.',
            '92.0 − 3 × 1.5.',
          ],
          solution: 'LCL = 92.0 − 3 × 1.5 = 92.0 − 4.5 = 87.5%. Lot 4417 at 81% is far below it, so this is not normal noise. Something changed.',
          after: 'Now you know it is real, by the numbers. That sentence goes in your email.',
        },
      },
      {
        say: 'Here is what the yield database shows for lot 4417 against a normal lot. Look for the bin that moved.',
        board: {
          title: 'Fail bins: normal lot vs lot 4417',
          lines: [
            'Bin 2 opens/shorts: 3% → 13%',
            'Bin 3 leakage: 2% → 2%',
            'Bin 4 logic/memory: 2% → 3%',
            'Bin 5 speed: 1% → 1%',
          ],
        },
      },
      { say: 'Next, a Pareto chart: the fail bins sorted from biggest to smallest. Compare it with a normal lot. One bin almost always grew more than the rest.' },
      {
        check: {
          ask: 'Normal lots lose 3% to bin 2, opens and shorts. Lot 4417 loses 13% to bin 2, and other bins are normal. What does that point you toward first?',
          replies: ['The contact between probe and pad, or the pads themselves', 'The chip’s logic design', 'The price of the wafer'],
          right: 0,
          why: 'Bin 2 is opens and shorts at the pads. A jump there, with logic and leakage normal, points first at contact: the probe card, the prober, or the pad surface.',
        },
      },
      {
        lab: {
          title: 'Splitting the fails by probe site',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has lot 4417 loaded. This card tests four dies at a time, so we split the fails by site.',
          steps: [
            {
              do: 'Show the bin 2 fails by site',
              see: 'Sites 1, 2 and 4 show about 3% bin 2 each, as normal. Site 3 shows 43%. Nearly all the extra fails came from one of the four positions on the card.',
            },
            {
              do: 'Decide what that means',
              ask: 'One site fails far more than the other three, on every wafer. Where is the problem likeliest to be?',
              replies: ['In the probe card, at site 3', 'In the fab, spread over the wafer', 'In the chip design'],
              right: 0,
              why: 'Dies land under each site in a regular pattern, so a fab problem would hit all four sites alike. One bad site points at the card itself: a bent, worn or dirty needle.',
            },
            {
              do: 'Look at site 3’s needles under the microscope',
              see: 'One needle has a ball of aluminum oxide stuck to its tip. It is not making clean contact on its pad.',
            },
            {
              do: 'Clean the card and re-probe only the bin 2 dies',
              ask: 'Of the 13% that failed bin 2, most now pass. What should the lot’s new yield be near?',
              replies: ['About 91%', 'Still 81%', 'About 100%'],
              right: 0,
              why: 'If about 10 of the 13 points were false fails from site 3, they recover, and yield returns to about 91%. Real defects still fail, so it will not reach 100%.',
            },
          ],
          record: 'In your own words: how did splitting by site separate a test problem from a fab problem?',
          after: 'Good dies were nearly thrown away because of one dirty needle. The card goes on a shorter cleaning schedule now.',
        },
      },
      { say: 'The order paid off. The chart said it was real. The Pareto said contact. The site split found one needle. No one in the fab was blamed.' },
      { say: 'A fab problem looks different. It shows on every site, often as a ring, a cluster or a stripe on the map, and on more than one lot.' },
      { say: 'Before you write, check the retest is honest. Re-probing is a normal step, but only for contact fails, and only by a written rule. No cherry-picking.' },
      {
        say: 'Now the email. A manager reads the first two lines. Put the answer there, then the evidence, then what is next and when.',
        board: {
          title: 'A status email that works',
          lines: [
            'Line 1: the answer (yes, we can ship, after re-probe)',
            'Then the cause, in one plain sentence',
            'Then the evidence: two or three numbers',
            'Then next steps, with owners and dates',
          ],
        },
      },
      {
        code: {
          title: 'Write the status email',
          kind: 'write',
          prompt: 'Write the email to the product manager about lot 4417. Give the answer first, the cause, two numbers as evidence, and what happens next.',
          starter: 'Hi Dana, I looked into the yield thing and it is complicated, so I will explain later.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says the yield before and after (81%)', uses: '81\\s?%' },
            { name: 'Names the probe card as the cause', uses: 'probe card', flags: 'i' },
            { name: 'Says whether the lot can ship', uses: 'ship', flags: 'i' },
            { name: 'Gives a next step with a time', uses: '\\b(today|tomorrow|monday|tuesday|wednesday|thursday|friday|by \\d)', flags: 'i' },
          ],
          hints: [
            'Start with the answer: “Lot 4417 can ship after a re-probe.”',
            'Then: the cause was one dirty needle on site 3 of the probe card; bin 2 went from 3% to 13%; after cleaning and re-probing, yield is about 91%, up from 81%. Then the next step and when.',
          ],
          solution: 'Hi Dana,\n\nLot 4417 can ship once the re-probe finishes today. The drop was a test problem, not a fab problem: one needle on site 3 of the probe card was dirty and could not make contact. Bin 2 opens rose from 3% to 13%, nearly all at site 3. After cleaning the card and re-probing the bin 2 dies, yield is about 91%, up from 81%. Next, Jun-ho will move that card to a shorter cleaning schedule by Friday, and I will watch the next five lots.\n\nThanks,\nSam',
          review: 'Answer first, cause in plain words, two or three numbers, next steps with an owner and a time. No blame, no guessing.',
          after: 'That is an email a manager can act on in thirty seconds. That skill gets engineers trusted.',
        },
      },
      { say: 'One more point. If you are not sure yet, say so, and say when you will be. A clear “I don’t know yet, update at 3 p.m.” beats a confident guess.' },
      {
        check: {
          ask: 'You find the cause but the fix will take two days. What goes in the first line of your email?',
          replies: ['The answer and the timing: can it ship, and when', 'A full history of the probe card', 'An apology for the delay'],
          right: 0,
          why: 'The manager needs a decision. Put the answer and the timing first. History and detail come after, for those who want them.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write the five steps for working a yield drop, and one sentence on why the order matters.',
          example: 'Check it is real first, or I may spend a day chasing a problem that is just noise.',
        },
      },
      { pause: PAUSE },
      { say: 'That is a real day of a yield engineer. Next lesson, a customer calls, and you help pick the package for their chip.' },
    ],
    recap: [
      'Work a yield drop in order: is it real, which bins, where on the wafer, which tool or site, then tell people.',
      'A control chart’s limits are the mean ± 3 standard deviations. Outside them, something changed.',
      'One probe site failing far more than the rest points to the probe card, not the fab.',
      'A status email starts with the answer, then the cause, the numbers and the next steps with dates.',
    ],
    words: [
      { term: 'yield excursion', means: 'a sudden drop in yield outside the normal range' },
      { term: 'control chart', means: 'a plot of a measure over time with limits that show normal variation' },
      { term: 'Pareto chart', means: 'a bar chart of causes sorted from biggest to smallest' },
      { term: 're-probe', means: 'testing failed dies again by a written rule, often after cleaning the card' },
      { term: 'site', means: 'one of the positions on a multi-site probe card or handler' },
    ],
    homework: {
      deed: 'Make a control chart from 20 lots and write a status email',
      how: '1) In a spreadsheet, type these 20 lot yields: 92.1, 91.4, 93.0, 90.8, 92.6, 91.9, 93.4, 92.2, 90.5, 91.7, 92.8, 93.1, 91.2, 92.4, 90.9, 92.0, 93.3, 91.6, 92.7, 84.9. 2) Compute the mean and standard deviation of the first 19 lots, then the lines at mean ± 3 standard deviations. 3) Make a line chart with all 20 lots and the three lines. 4) Write a four-sentence status email about lot 20 as if to a manager. Save the chart and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'semi303-10',
    title: 'On the Job: Choosing a Package for a Customer',
    minutes: 14,
    goals: [
      'Compare common packages by size, pins, heat and cost',
      'Read a moisture sensitivity label and handle parts by it',
      'Recommend a package to a customer, with reasons',
    ],
    steps: [
      {
        say: 'Today a customer calls. A startup is making a fitness band, and their sensor chip needs a package. You are the packaging engineer on the call.',
        board: {
          title: 'SEMI 303 · Lesson 10: Picking a package',
          lines: [
            'The chip: a 2 × 2 mm sensor with 24 pads, 15 mW',
            'The band: thin, small, made in high volume',
            'Your job: recommend a package, with reasons',
            'Then: how the parts must be stored and handled',
          ],
        },
      },
      { say: 'Start by asking questions, not by naming a package. How much board space? How many pins? How hot? How many units a year? Who builds their boards?' },
      {
        say: 'Here are the common choices. Each is real, and each has a place. Learn their trade-offs by heart.',
        board: {
          title: 'Common packages',
          lines: [
            'SOIC: leaded, big, cheap, easy to solder by hand',
            'QFN: no leads, small, exposed pad pulls heat out',
            'WLCSP: solder balls on the die itself: chip-sized',
            'BGA: balls under a substrate: hundreds of pins',
          ],
        },
      },
      { say: 'Wafer-level chip-scale packages are built on the whole wafer before dicing. The package is no bigger than the die, so phones are full of them.' },
      { say: 'The cost of WLCSP shows up elsewhere. Its balls are tiny and close together, so the customer’s board needs fine lines and careful assembly.' },
      {
        check: {
          ask: 'For the fitness band, 24 pins, 15 mW, and every square millimeter counts. Which package fits best?',
          replies: ['WLCSP, or a small QFN if their board maker cannot do fine pitch', 'A large BGA', 'SOIC, since it is cheapest to hand-solder'],
          right: 0,
          why: 'At 15 mW heat is no issue, and 24 pins is few. Size rules, so WLCSP is the best fit. A small QFN is the safe fallback if their board assembler cannot handle WLCSP’s fine pitch.',
        },
      },
      { say: 'Now a quiet danger. Plastic packages soak up water from the air. In the reflow oven that water turns to steam and can crack the package from inside.' },
      {
        say: 'So every plastic part gets a moisture sensitivity level, from a JEDEC and IPC standard. It sets how long it may sit out of its sealed bag.',
        board: {
          title: 'Moisture sensitivity level (MSL)',
          lines: [
            'MSL 1: no limit at ≤ 30 °C and 85% humidity',
            'MSL 3: 168 hours out of the bag, at ≤ 30 °C / 60%',
            'Shipped dry: sealed bag, desiccant, humidity card',
            'Past its floor life: bake the parts before reflow',
          ],
        },
      },
      { say: 'Who tracks it? The customer’s board factory. So your data sheet and the bag label must state the MSL clearly, and you must ship parts dry.' },
      { say: 'The cracking is called popcorning, because of the sound it can make. You may not see it from outside. You find it later, as a failure.' },
      {
        solve: {
          title: 'How much floor life is left?',
          prompt: 'A reel of MSL 3 parts (168 hours of floor life) is opened on Monday. It sits out on the line for 9 hours a day, Monday to Friday, and goes back into a dry cabinet each night. Counting only the hours out, how many hours of floor life remain at the end of Friday?',
          answer: 123,
          unit: 'hours',
          hints: [
            'Hours out: 9 hours a day for 5 days.',
            '9 × 5 = 45 hours used. 168 − 45.',
          ],
          solution: '9 hours × 5 days = 45 hours out of the dry cabinet. 168 − 45 = 123 hours of floor life left. Real factories log this, because a dry cabinet only pauses the clock under the standard’s conditions.',
          after: 'In a factory this is tracked by the line’s software and on a label on the reel, not from memory.',
        },
      },
      {
        lab: {
          title: 'Opening a dry pack the right way',
          at: 0,
          intro: 'Come to the demonstration table. A sealed reel of QFN parts arrived from the assembly house. Let us open it as the standard says.',
          steps: [
            {
              do: 'Read the label on the bag',
              see: 'The label shows MSL 3, a floor life of 168 hours at ≤ 30 °C and 60% humidity, and a bag seal date six months ago.',
            },
            {
              do: 'Cut the bag open and pull out the humidity card',
              see: 'The card has spots marked 5%, 10% and 60%. The 5% spot is pink, and the 10% spot has turned pink too.',
            },
            {
              do: 'Decide what the card means',
              ask: 'The 10% spot is pink on a bag of MSL 3 parts. What should you do before reflow?',
              replies: ['Bake them, as the handling standard says', 'Solder them at once, before more water gets in', 'Throw them all away'],
              right: 0,
              why: 'A pink 10% spot means the bag let moisture in. The handling standard, J-STD-033, calls for a bake to dry them before reflow. Throwing them away wastes good parts.',
            },
            {
              do: 'Write the bake on the reel’s label',
              see: 'You log the date, the oven and the bake time. After the bake the floor-life clock starts again from zero.',
            },
          ],
          record: 'In your own words: why do plastic parts have a floor life at all?',
          after: 'Small habits like this prevent failures that would show up months later in a customer’s product.',
        },
      },
      {
        say: 'Now give the customer your answer. Keep it short, give reasons, and say what you need from them.',
        board: {
          title: 'The recommendation',
          lines: [
            'Package: 24-ball WLCSP, 0.4 mm pitch, about 2 × 2 mm',
            'Why: smallest size, low heat, cost fine at volume',
            'Fallback: 3 × 3 mm QFN if fine pitch is a problem',
            'Ask: confirm their board maker’s pitch limits',
          ],
        },
      },
      {
        check: {
          ask: 'A QFN’s label says MSL 1. How long may the parts sit out of the bag at 25 °C and 50% humidity before reflow?',
          replies: ['No limit', '168 hours', '24 hours'],
          right: 0,
          why: 'MSL 1 has no floor-life limit at or below 30 °C and 85% humidity. That makes MSL 1 parts the easiest for a customer’s factory to handle.',
        },
      },
      { say: 'Notice the fallback and the ask. A good recommendation names its risk and who must check it. It does not pretend to know the customer’s factory.' },
      {
        explain: {
          ask: 'In your own words: why is the smallest package not always the right choice?',
          look: ['pitch', 'board', 'cost', 'heat', 'pins'],
          model: 'The smallest package can need a board with very fine lines and careful assembly, which costs more or may not be possible for the customer. It also has little room to spread heat. The right package fits the size, pins, heat and the customer’s factory together.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, a carmaker wants a chip, and you write the plan that proves it will last.' },
    ],
    recap: [
      'SOIC is big and easy, QFN small with a heat pad, WLCSP is chip-sized, and BGA carries hundreds of pins.',
      'Ask about size, pins, heat, volume and the customer’s board assembly before naming a package.',
      'Plastic packages absorb water. MSL sets the floor life out of the dry bag; past it, bake before reflow.',
      'A good recommendation gives the choice, the reasons, a fallback, and what the customer must confirm.',
    ],
    words: [
      { term: 'QFN', means: 'quad flat no-lead: a small square package with pads on its edges and an exposed pad underneath' },
      { term: 'WLCSP', means: 'wafer-level chip-scale package: solder balls built right on the die, no larger than the die' },
      { term: 'pitch', means: 'the center-to-center spacing of a package’s pins or balls' },
      { term: 'MSL', means: 'moisture sensitivity level: how long a plastic part may be exposed before it must be baked' },
      { term: 'floor life', means: 'the time a part may sit out of its dry bag before soldering' },
      { term: 'popcorning', means: 'a package cracking in reflow as trapped water turns to steam' },
    ],
    homework: {
      deed: 'Compare three real package options for one chip and recommend one',
      how: '1) Pick a chip sold in more than one package, such as an op-amp or a small microcontroller, and open its data sheet from the maker’s website. 2) In a table, list each package’s name, size in mm, pin count, pitch, θJA and MSL (often in the ordering or packaging section). 3) Choose one for a small battery gadget and write three sentences: your choice, two reasons, and one risk. Save the table and the link.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'semi303-11',
    title: 'On the Job: A Qualification Plan for a Car Chip',
    minutes: 14,
    goals: [
      'Name the main stress tests in an automotive qualification',
      'Size a qualification: lots, parts and test hours',
      'Lay out a plan a customer and a manager can read',
    ],
    steps: [
      {
        say: 'A carmaker’s supplier wants your new chip for a braking module. Before they buy, you must prove it is reliable. You write the qualification plan.',
        board: {
          title: 'SEMI 303 · Lesson 11: Qualification plan',
          lines: [
            'The customer’s ask: qualify to AEC-Q100',
            'AEC-Q100: the car industry’s stress test standard',
            'The plan: tests, conditions, parts, pass rules',
            'Then: the report that proves you did it',
          ],
        },
      },
      { say: 'AEC-Q100 comes from the Automotive Electronics Council, a group of carmakers and their suppliers. Its documents are free to download.' },
      {
        say: 'First, the grade. It sets the ambient temperature range the part must work in, and so how hard the tests are.',
        board: {
          title: 'AEC-Q100 temperature grades',
          lines: [
            'Grade 0: −40 to +150 °C',
            'Grade 1: −40 to +125 °C',
            'Grade 2: −40 to +105 °C',
            'Grade 3: −40 to +85 °C',
          ],
        },
      },
      {
        check: {
          ask: 'A chip will sit in a car’s cabin, by the dashboard. It will never see more than 85 °C. Which is the lowest grade that covers it?',
          replies: ['Grade 3', 'Grade 0', 'No grade: cabins do not count'],
          right: 0,
          why: 'Grade 3 covers −40 to +85 °C. A higher grade would also work, but it costs more to qualify and may limit the design. Engine-bay parts need Grade 1 or 0.',
        },
      },
      { say: 'For our brake module, the customer asks for Grade 1. Now the tests. Each one hunts a different failure, as you learned in lesson four.' },
      {
        say: 'Here are the main ones. The full table in the standard is longer. These are the backbone of most plans.',
        board: {
          title: 'The backbone of the plan',
          lines: [
            'HTOL: powered at 125 °C for 1,000 hours',
            'Temp cycling: hot and cold extremes, many cycles',
            'HAST: 130 °C, 85% humidity, biased, 96 hours',
            'High-temp storage, ESD and latch-up tests',
            'Before cycling and HAST: precondition (soak + reflow)',
          ],
        },
      },
      { say: 'Preconditioning is easy to forget. Parts are soaked in humidity and run through reflow first, as if soldered to a real board. Then they are stressed.' },
      { say: 'Most of these tests use 77 parts from each of three different lots, with zero failures allowed. Three lots show the result is not luck of one batch.' },
      {
        solve: {
          title: 'How many parts does the plan need?',
          prompt: 'Your plan runs three stress tests: HTOL, temperature cycling and HAST. Each uses 77 parts from each of 3 lots, and no part is used twice. How many parts do you need for these three tests?',
          answer: 693,
          unit: 'parts',
          hints: [
            'One test uses 77 × 3 parts.',
            '77 × 3 = 231 per test. Times 3 tests.',
          ],
          solution: '77 × 3 = 231 parts per test. 231 × 3 = 693 parts. Storage, ESD and latch-up take their own smaller samples on top, and plan a few spares per lot for handling damage.',
          after: 'Seven hundred parts and more, all tested before and after. That is why qualification takes months and is planned early.',
        },
      },
      { say: 'Every part is tested before and after each stress, at cold, room and hot. A part that drifts past its limits is a failure even if it still runs.' },
      {
        check: {
          ask: 'After HTOL, one part still works, but its leakage current has moved past the data sheet limit. Does it count as a failure?',
          replies: ['Yes: a part outside its limits after stress has failed', 'No: it still works', 'Only if the customer notices'],
          right: 0,
          why: 'Qualification judges against the data sheet limits. A part that drifted out of spec has failed, and the cause must be found before the plan can pass.',
        },
      },
      {
        say: 'Now lay the plan out so anyone can read it. A table, one row per test.',
        board: {
          title: 'A plan table',
          lines: [
            'Test | Standard | Conditions | Lots × parts | Pass',
            'HTOL | JESD22-A108 | 125 °C, 1,000 h | 3 × 77 | 0 fails',
            'HAST | JESD22-A110 | 130 °C/85%, 96 h | 3 × 77 | 0 fails',
            'Readouts: electrical test before and after each',
          ],
        },
      },
      { say: 'Also give it a timeline. A thousand hours is six weeks of oven time alone, plus testing and shipping. Customers plan their own launches on your dates.' },
      { say: 'And be honest when a part fails. You do not rerun until it passes. You find the cause, fix it, and show the fix works. That is the ethics of the job.' },
      {
        explain: {
          ask: 'In your own words: why does a qualification use parts from three different lots?',
          look: ['lots', 'variation', 'batch', 'luck', 'process'],
          model: 'Each lot is made at a different time, so it carries its own small differences in the process. Passing with three lots shows the design and the process are robust, not that one lucky batch happened to pass.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, the hardest call of the job: a part has failed in a customer’s car, and you lead the answer.' },
    ],
    recap: [
      'AEC-Q100 is the car industry’s stress-test standard. Its grade sets the temperature range: Grade 1 is −40 to +125 °C.',
      'The backbone: HTOL, temperature cycling, HAST, high-temperature storage, ESD and latch-up, with preconditioning first.',
      'Many tests use 77 parts from each of three lots, zero failures. Three such tests need 693 parts.',
      'A part outside its limits after stress has failed. Find the cause; never rerun until it passes.',
    ],
    words: [
      { term: 'AEC-Q100', means: 'the Automotive Electronics Council’s stress test qualification for integrated circuits' },
      { term: 'qualification', means: 'the set of stress tests that proves a product is reliable enough to sell' },
      { term: 'temperature grade', means: 'the ambient range a car part is qualified for, Grade 0 to Grade 3' },
      { term: 'HAST', means: 'highly accelerated stress test: hot, humid and biased, to find corrosion fast' },
      { term: 'preconditioning', means: 'soaking parts in humidity and running them through reflow before stress tests' },
      { term: 'readout', means: 'an electrical test of every part before and after a stress' },
    ],
    homework: {
      deed: 'Write a one-page qualification plan table for a Grade 1 chip',
      how: '1) Download the free AEC-Q100 document from the Automotive Electronics Council’s website. 2) Find its table of tests. 3) In a document or spreadsheet, make a plan table with at least five tests: name, test method number, conditions for Grade 1, lots and parts, and pass rule, copied from the standard. 4) Add the total part count and a rough timeline in weeks. 5) Write two sentences on which test you expect to be hardest to pass and why. Save the file.',
      link: 'https://www.aecouncil.com/AECDocuments.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'semi303-12',
    title: 'On the Job: A Customer Return and the 8D Report',
    minutes: 14,
    goals: [
      'Run a returned part through failure analysis in the right order',
      'Tell electrical overstress from a built-in defect',
      'Write the problem statement of an 8D report',
    ],
    steps: [
      {
        say: 'An email from a carmaker’s supplier: three of your chips failed in their modules. They want an 8D report. You lead the team.',
        board: {
          title: 'SEMI 303 · Lesson 12: A customer return',
          lines: [
            'Three parts returned: pin 7 leaks to ground',
            'All from date code 2614, the same lot',
            'The customer wants an 8D report',
            'You lead: analysis, cause, fix, prevention',
          ],
        },
      },
      { say: 'An 8D report is the common way industry answers a quality problem. The name means eight disciplines, eight steps from team to closing.' },
      {
        say: 'Here they are. Carmakers and their suppliers use this form, or one very like it, every day.',
        board: {
          title: 'The eight disciplines (8D)',
          lines: [
            'D1 team · D2 describe the problem · D3 contain it',
            'D4 find the root cause',
            'D5 choose fixes · D6 put them in and verify',
            'D7 prevent it happening again',
            'D8 close and thank the team',
          ],
        },
      },
      { say: 'Containment comes early, before you know the cause. You protect the customer now: hold the suspect lot, screen stock, and tell them what you did.' },
      {
        check: {
          ask: 'You do not yet know why the parts failed. What should D3, containment, do today?',
          replies: ['Hold and screen the parts of that lot still in stock', 'Wait until the root cause is known', 'Change the chip design'],
          right: 0,
          why: 'Containment protects the customer while you investigate. Hold the suspect lot, screen what is in stock, and report it. The cause and the lasting fix come later.',
        },
      },
      { say: 'D1 is quick but matters: a test engineer, a failure analyst, a packaging engineer, a quality engineer who talks to the customer, and you.' },
      { say: 'First, how many parts did you ship from this lot, and how many came back? That tells you whether this is a few odd parts or a trend.' },
      {
        solve: {
          title: 'The return rate',
          prompt: 'You shipped 250,000 parts from date code 2614. Three have come back as field failures. What is the return rate, in defective parts per million (DPPM)?',
          answer: 12,
          unit: 'DPPM',
          hints: [
            'DPPM = failures ÷ parts shipped × 1,000,000.',
            '3 ÷ 250,000 = 0.000012. Times one million.',
          ],
          solution: '3 ÷ 250,000 = 0.000012. × 1,000,000 = 12 DPPM. Many carmakers expect single digits, so this needs a real answer, not a shrug.',
          after: 'Twelve per million sounds tiny. In a car, each one may be a brake light warning on a driver’s dashboard.',
        },
      },
      {
        lab: {
          title: 'Curve-tracing a returned part',
          at: 0,
          intro: 'Come to the demonstration table. One of the three returns is on the curve tracer, next to a good part from the same lot.',
          steps: [
            {
              do: 'Sweep pin 7 to ground on the good part',
              see: 'The trace is flat near zero current until about 6 V, then rises sharply: the protection diode turning on. That is a healthy pin.',
            },
            {
              do: 'Sweep pin 7 on the returned part',
              see: 'The trace is a straight sloped line through zero, like a resistor of about 2 kΩ. Current flows at any voltage. The failure is confirmed.',
            },
            {
              do: 'X-ray and scan the package first',
              see: 'Wires, balls and mold look normal, and the acoustic scan shows no gap. Nothing in the package explains the leak, so the damage is on the die.',
            },
            {
              do: 'Open the package and look at pin 7’s circuit',
              see: 'Near the pin 7 pad the metal is melted and the silicon is cratered and dark over a wide area: a burn mark.',
            },
            {
              do: 'Judge the cause',
              ask: 'A wide burn at one pin’s protection circuit, and no package defect. What is the likeliest cause?',
              replies: ['Electrical overstress: too much energy on pin 7 from outside', 'Moisture corrosion from a package gap', 'A wafer-fab particle'],
              right: 0,
              why: 'A large melted area at one pin means energy far beyond the rating came in through that pin. That is electrical overstress. A tiny ESD pinhole or corrosion would look very different.',
            },
          ],
          record: 'In your own words: what told you the damage came from outside the chip?',
          after: 'Now a careful step: EOS points to the customer’s circuit, but we prove it with data before we say so.',
        },
      },
      { say: 'A finding like this needs care. Overstress points at the customer’s board, perhaps a voltage spike on pin 7. But you must not blame without evidence.' },
      { say: 'So you ask for data: their schematic around pin 7, and any surge or hot-plug event in their tests. You share your photos. You solve it together.' },
      {
        say: 'The problem statement, D2, is the most copied part of the report. It must be factual and specific, with no guessing at causes.',
        board: {
          title: 'A good D2 problem statement',
          lines: [
            'What failed, and how: pin 7 leaks to ground',
            'How many, from where: 3 parts, date code 2614',
            'When and where found: in the customer’s module test',
            'What is confirmed: the leak, by curve trace',
            'No cause and no blame in D2',
          ],
        },
      },
      {
        code: {
          title: 'Write the D2 problem statement',
          kind: 'write',
          prompt: 'Write the D2 problem statement for this 8D. State the facts only: what failed, how many, the date code, where found and what you confirmed.',
          starter: 'The customer’s board probably zapped our chip, so it is their fault.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Names pin 7', uses: 'pin 7', flags: 'i' },
            { name: 'Gives the number of parts', uses: '\\b(three|3)\\b', flags: 'i' },
            { name: 'Gives the date code', uses: '2614' },
            { name: 'No blame or guessing', lacks: '(fault|blame|probably|zapped)', flags: 'i' },
          ],
          hints: [
            'Answer what, how many, which date code, where found and what you confirmed, in two to four sentences.',
            'For example: Three parts from date code 2614 were returned … Each shows a leak from pin 7 to ground … confirmed by curve trace against a good part …',
          ],
          solution: 'Three parts from date code 2614 were returned by the customer after failing their module test. Each shows a resistive leak of about 2 kΩ from pin 7 to ground, where a good part shows none below 6 V. The leak was confirmed on all three parts by curve trace against a good part from the same lot. 250,000 parts from this date code have shipped, a return rate of 12 DPPM.',
          review: 'Facts only: what, how many, which date code, where found, what was confirmed. No cause, no blame.',
          after: 'Plain and specific. Anyone at the customer can read that and agree it is true. That is the base the rest of the report stands on.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in D2, the problem statement?',
          replies: ['Three parts from date code 2614 leak from pin 7 to ground', 'The customer probably overloaded pin 7', 'We will add a new screen at final test'],
          right: 0,
          why: 'D2 is facts only. A guessed cause belongs in D4, once proven. A new screen is a fix, which belongs in D5 and D6.',
        },
      },
      {
        say: 'Here is how the rest of this 8D could go, if the customer’s data shows a spike on pin 7 when their module is plugged in live.',
        board: {
          title: 'D4 to D7, if the data agrees',
          lines: [
            'D4 cause: a hot-plug spike above pin 7’s rating',
            'D5 fix: a clamp diode on the customer’s board',
            'D6 verify: the spike test, repeated, no damage',
            'D7 prevent: add a hot-plug note to our data sheet',
          ],
        },
      },
      { say: 'Then D4 to D7 follow the evidence. If the customer finds a spike, the fix may be their protection circuit. If not, you look harder at your own pin.' },
      {
        note: {
          prompt: 'Write the eight disciplines in your notebook, each with one sentence on what it means for this case.',
          example: 'D3 contain: hold the rest of date code 2614 in our warehouse and screen it with a pin 7 leakage test.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends On the Job. Next unit is yours: one real project, carried from a plan to something you can show an employer.' },
    ],
    recap: [
      'An 8D report answers a quality problem in eight steps, from team and problem through containment, cause, fix and prevention.',
      'Containment comes first: hold and screen the suspect lot before the cause is known.',
      'Confirm the failure, look without cutting, then open. A wide burn at one pin points to electrical overstress.',
      'D2 states facts only: what, how many, which lot, where found and what was confirmed. No blame.',
    ],
    words: [
      { term: '8D report', means: 'an eight-step method and report for solving and closing a quality problem' },
      { term: 'containment', means: 'quick action to protect the customer while the cause is still unknown' },
      { term: 'date code', means: 'a code on the package showing when it was made, used to trace its lot' },
      { term: 'curve tracer', means: 'an instrument that sweeps a pin’s voltage and plots its current' },
      { term: 'EOS', means: 'electrical overstress: damage from voltage or current beyond a part’s ratings' },
      { term: 'RMA', means: 'return material authorization: the paperwork that lets a customer send parts back' },
    ],
    homework: {
      deed: 'Write a one-page 8D for a real problem from your own life',
      how: '1) Pick a real, small problem you have had, such as a phone charger that keeps failing or a bike tire that keeps going flat. 2) Write the eight disciplines as headings on one page. 3) Under each, write one to three lines for your case: a factual D2 with what, when and how often; a D3 you can do today; the root cause you found or suspect and how you could check it; a fix; and how you would prevent it next time. 4) Never open mains-powered devices or batteries; the plan is on paper. Save the page.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)
  // One project through four lessons: a cost and qualification brief that asks
  // whether a large chip should be one die or four chiplets.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'semi303-13',
    title: 'Project Plan: One Big Die or Four Chiplets?',
    minutes: 13,
    goals: [
      'Pose a real packaging question that a cost model can answer',
      'List every input with its value, its source and its doubts',
      'Plan the spreadsheet, the checks and the finished brief',
    ],
    steps: [
      {
        say: 'This unit is yours. One project, four lessons, and at the end a piece of work you can show an employer. Here is the question.',
        board: {
          title: 'SEMI 303 · Lesson 13: Your project plan',
          lines: [
            'Question: one 600 mm² die, or four 150 mm² chiplets?',
            'Answer it with a cost model in a spreadsheet',
            'Add a qualification plan for the winner',
            'Finish: a one-page brief, as a real engineer writes',
          ],
        },
      },
      { say: 'This is a live question in the industry. AI and server chips from AMD, Intel and others are built from chiplets now. You will see why, in numbers.' },
      { say: 'You can change the sizes. Pick a real chip whose die area was published, or keep 600 mm². What matters is that every number has a source.' },
      {
        say: 'A plan starts with the question in one sentence and a prediction. Write the prediction now, before the numbers can sway you.',
        board: {
          title: 'Plan, part 1: the question',
          lines: [
            'Question: which costs less per good, packaged part?',
            'Prediction: chiplets, because small dies yield more',
            'But: chiplets pay more for packaging and assembly',
            'Done when: one number per option, and a clear answer',
          ],
        },
      },
      { say: 'Notice the “but”. A good plan names the force against your prediction. Here it is the advanced package, and the risk of losing four good dies at once.' },
      {
        say: 'Next, the inputs. Write each with its value, where it came from, and how sure you are. Made-up numbers are fine if you say so.',
        board: {
          title: 'Plan, part 2: inputs',
          lines: [
            'Wafer: 300 mm, $17,000 (assumed: real prices are private)',
            'Defect density D0: 0.1 per cm² (assumed, mature node)',
            'Packages: $20 plain, $60 advanced (assumed)',
            'Assembly yield: 99% plain, 95% for four chiplets',
            'Die areas: 600 mm² or 4 × 150 mm²',
          ],
        },
      },
      {
        check: {
          ask: 'Real wafer prices are confidential. What is the honest way to put one in your model?',
          replies: ['Use a round, plausible figure and label it as an assumption', 'Leave it out', 'Quote a number as fact without a source'],
          right: 0,
          why: 'Engineers model with assumptions all the time. The honest move is to label them, and later to test how much the answer changes if they are wrong.',
        },
      },
      { say: 'Mark how sure you are of each: high, medium or low. Next week the low ones are the first you will test by changing them.' },
      { say: 'Let us try the first number now, so you feel the size of it. One big die, 6 cm², at 0.1 defects per cm².' },
      {
        solve: {
          title: 'Yield of the big die',
          prompt: 'The monolithic die is 600 mm² and D0 is 0.1 per cm². Using `Y = e^(−A·D0)`, what is its yield, in percent?',
          answer: 54.9,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Convert first: 600 mm² is 6 cm².',
            'A·D0 = 6 × 0.1 = 0.6. e^(−0.6) = 0.549.',
          ],
          solution: '600 mm² = 6 cm². A·D0 = 0.6. Y = e^(−0.6) = 0.5488, about 54.9%. Almost half the big dies are lost.',
          after: 'Now try the chiplet in your head: 1.5 cm² × 0.1 = 0.15, e^(−0.15) = 86%. That gap is the heart of your project.',
        },
      },
      {
        check: {
          ask: 'A chiplet yields 86%. If four untested chiplets go in one package, about what share of packages have four good chiplets?',
          replies: ['About 55%', 'About 86%', 'About 96%'],
          right: 0,
          why: '0.86⁴ = 0.55. Untested chiplets would throw away the whole advantage. That is why your model assumes every chiplet is tested first: known good die.',
        },
      },
      {
        say: 'Last, plan the sheet and the finish. Decide now what the reader will see.',
        board: {
          title: 'Plan, part 3: the sheet and the finish',
          lines: [
            'Tab 1 Inputs: every value, source, assumption',
            'Tab 2 Model: DPW, yield, cost per good die, package',
            'Tab 3 Checks: the four sanity checks from lesson 5',
            'Finish: a one-page brief with a chart and a plan',
          ],
        },
      },
      { say: 'Set a time box too. The plan here takes about forty minutes a lesson. A project that never ends never gets shown.' },
      { say: 'Keep inputs on their own tab and point every formula at them. Then a reader can change one number and see the whole answer move.' },
      {
        note: {
          prompt: 'Write your project question, your prediction and the one force against it, in three sentences.',
          example: 'Which is cheaper per good part? I predict chiplets. Against it: the advanced package and its lower assembly yield.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Your homework is the plan itself, on a page, with the inputs tab started. Next lesson we build the model.' },
    ],
    recap: [
      'The project asks: is one 600 mm² die or four 150 mm² chiplets cheaper per good, packaged part?',
      'Write the question, a prediction, and the force against it before you compute anything.',
      'List every input with a value, a source and a label where it is assumed.',
      'Plan three tabs, inputs, model and checks, and a one-page brief as the finish.',
    ],
    words: [
      { term: 'chiplet', means: 'a small die designed to be joined with others in one package to act as one chip' },
      { term: 'monolithic', means: 'built as one single die' },
      { term: 'known good die', means: 'a die fully tested before assembly, so bad ones never go in a package' },
      { term: 'assumption', means: 'a value you choose without hard data, labeled so a reader can question it' },
    ],
    homework: {
      deed: 'Write your one-page project plan and start the inputs tab',
      how: '1) On one page, write the question, your prediction and the force against it. 2) List every input with its value, source and how sure you are (mark assumptions). 3) Sketch the three tabs: inputs, model, checks. 4) Open a spreadsheet and fill the inputs tab. 5) If you choose a real chip, find its die area in the maker’s announcement or a reputable tech news report, and write the source. Save both files in a folder named for the project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'semi303-14',
    title: 'Project Build: The Cost Model',
    minutes: 14,
    goals: [
      'Build the model: dies per wafer, yield and cost per good die',
      'Add packaging cost and assembly yield to get cost per good part',
      'Keep the sheet readable, with every formula tied to its inputs',
    ],
    steps: [
      {
        say: 'Today you build. Open your inputs tab on your slate beside me. We go row by row, and I check each number with you.',
        board: {
          title: 'SEMI 303 · Lesson 14: Build the model',
          lines: [
            'Row 1: dies per wafer, each option',
            'Row 2: yield and good dies per wafer',
            'Row 3: cost per good die',
            'Row 4: package, assembly yield, cost per good part',
          ],
        },
      },
      { say: 'Dies per wafer first. You know the formula from lesson one. Round it down with the FLOOR or ROUNDDOWN function, so you never count part of a die.' },
      {
        say: 'Here are the values your sheet should show. If yours differ, find out why before you go on.',
        board: {
          title: 'Check your first rows',
          lines: [
            '600 mm² die: DPW = 117.8 − 27.2 → 90',
            '150 mm² chiplet: DPW = 471.2 − 54.4 → 416',
            'Yield: 54.9% big die, 86.1% chiplet',
            'Good dies: 49.4 and 358.1 per wafer',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet shows 90 big dies per wafer but 0.0 good ones. What is the likeliest slip?',
          replies: ['Area in mm² went into e^(−A·D0) with D0 per cm²', 'The wafer is too small', 'The FLOOR function is broken'],
          right: 0,
          why: 'e^(−600 × 0.1) = e^(−60), which is nearly zero. The yield formula needs the area in cm²: divide mm² by 100 first.',
        },
      },
      { say: 'Note what the rows already say. The big die loses about 45% of its dies. The chiplet loses about 14%. Hold on to that gap.' },
      { say: 'Next, cost per good die: wafer cost over good dies. The big die costs about $344. The chiplet costs about $47.48, and you need four.' },
      {
        say: 'Now the package. You pay for it on every unit you assemble, and the assembly yield takes its share. The same rule as lesson five.',
        board: {
          title: 'Cost per good, packaged part',
          lines: [
            'Big die: ($344.18 + $20) ÷ 0.99',
            'Chiplets: (4 × $47.48 + $60) ÷ 0.95',
            'Chiplets assume known good die: each tested first',
            'Next row: the difference, and which option wins',
          ],
        },
      },
      {
        solve: {
          title: 'Cost of the chiplet part',
          prompt: 'Each good chiplet costs $47.48. One package holds four, and the advanced package costs $60. Assembly yield is 95%. What does one good, packaged chiplet part cost?',
          answer: 263.07,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Spend per unit: 4 × $47.48 + $60.',
            '$189.92 + $60 = $249.92. Divide by 0.95.',
          ],
          solution: 'Four chiplets: 4 × $47.48 = $189.92. Plus the package: $249.92. Divide by the assembly yield: $249.92 ÷ 0.95 = $263.07 per good part.',
          after: 'Now do the big die the same way in your sheet. You should get about $367.86.',
        },
      },
      {
        solve: {
          title: 'Cost of the monolithic part',
          prompt: 'The big die costs $344.18 per good die. Its plain package costs $20, and assembly yield is 99%. What does one good, packaged monolithic part cost?',
          answer: 367.86,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Spend per unit: $344.18 + $20.',
            '$364.18 ÷ 0.99.',
          ],
          solution: '$344.18 + $20 = $364.18. ÷ 0.99 = $367.86 per good part. The chiplet design is about $105 cheaper per part with these inputs.',
          after: 'Your prediction holds for these inputs. Next lesson we see if it holds when the inputs change.',
        },
      },
      { say: 'Write the answer in a cell of its own, with a label: “Chiplets save $104.79 per part.” A reader should never have to subtract for you.' },
      { say: 'Now add a chart. A simple bar chart of the two costs, split into silicon and packaging, tells the whole story at a glance.' },
      {
        say: 'Make the chart honest. Small tricks make a big difference in what a reader believes.',
        board: {
          title: 'An honest chart',
          lines: [
            'Bars start at zero',
            'Units on the axis: dollars per good part',
            'A title that states the finding',
            'Note the assumptions under the chart',
          ],
        },
      },
      {
        check: {
          ask: 'A chart’s axis starts at $250, so the chiplet bar looks a tenth the height of the big-die bar. What is wrong?',
          replies: ['It exaggerates the gap: bars should start at zero', 'Nothing: it shows the difference clearly', 'The bars should be pie slices'],
          right: 0,
          why: 'Bar length is read as size. Starting at $250 turns a 28% difference into what looks like a tenfold one. Start bars at zero.',
        },
      },
      { say: 'Add the assumptions in small type under the chart. Anyone who sees the chart alone should still know the numbers are a model.' },
      { say: 'Last, save a version with today’s date. When you change inputs next lesson, you can always get back to the first result.' },
      {
        explain: {
          ask: 'In your own words: why do chiplets cost less here, even though their package costs three times as much?',
          look: ['yield', 'area', 'wafer', 'package', 'tested'],
          model: 'Yield falls fast with die area, so the big die wastes nearly half its wafer, while small chiplets waste about 14%. The silicon saving, about $154, outweighs the extra $40 of packaging and the lower assembly yield, as long as every chiplet is tested first.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is to finish the build. Next lesson we try to break it, which is how you learn to trust it.' },
    ],
    recap: [
      'Dies per wafer: 90 for 600 mm², 416 for 150 mm². Round down with FLOOR.',
      'Yield needs area in cm²: 54.9% for the big die, 86.1% for a chiplet at D0 = 0.1.',
      'Cost per good part = (silicon + package) ÷ assembly yield: about $367.86 for the big die and $263.07 for chiplets.',
      'Label the answer in its own cell, chart it honestly from zero, and save a dated version.',
    ],
    words: [
      { term: 'cost model', means: 'a spreadsheet that turns stated inputs into a cost, step by step' },
      { term: 'advanced package', means: 'a package that joins several dies closely, for example on a silicon interposer or bridge' },
      { term: 'interposer', means: 'a thin layer, often silicon, with fine wiring that connects dies side by side' },
      { term: 'version', means: 'a saved, dated copy of a file you can return to' },
    ],
    homework: {
      deed: 'Build the cost model and its bar chart, and save a dated version',
      how: '1) In your project spreadsheet, build the model tab: dies per wafer with FLOOR, yield with EXP (area in cm²), good dies, cost per good die, then cost per good packaged part for both options. 2) Point every formula at the inputs tab. 3) Put the saving per part in its own labeled cell. 4) Make a bar chart starting at zero, split into silicon and package cost, with a title that states the finding. 5) Save a copy with today’s date in its name.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'semi303-15',
    title: 'Project Check: Test the Model and Improve It',
    minutes: 14,
    goals: [
      'Run a sensitivity check on the inputs you are least sure of',
      'Improve the yield model for clustered defects',
      'Find and fix your own errors, and have someone else check',
    ],
    steps: [
      {
        say: 'A model you have not tried to break is a guess in a tidy sheet. Today you try to break yours. Then you make it better.',
        board: {
          title: 'SEMI 303 · Lesson 15: Check and improve',
          lines: [
            'Sensitivity: change one input, watch the answer',
            'A better yield model: defects cluster',
            'A second pair of eyes on the sheet',
            'A list of what you fixed',
          ],
        },
      },
      { say: 'Start with the input you are least sure of. For most people that is the defect density. Try half of it and double it.' },
      {
        say: 'Here is what a correct sheet shows. Watch the gap between the two options.',
        board: {
          title: 'Sensitivity to D0 (cost per good part)',
          lines: [
            'D0 0.05: big die $278, chiplets $249',
            'D0 0.10: big die $368, chiplets $263',
            'D0 0.20: big die $654, chiplets $295',
            'Chiplets win in all three, by very different amounts',
          ],
        },
      },
      {
        check: {
          ask: 'As the defect density falls, what happens to the chiplets’ advantage, and why?',
          replies: ['It shrinks, because the big die yields better and the package costs stay', 'It grows, because packages get cheaper', 'It stays the same at every D0'],
          right: 0,
          why: 'With fewer defects the big die loses less to yield, but chiplets still pay $40 more for packaging and lose 5% in assembly. On a mature process the gap can close.',
        },
      },
      { say: 'That is why companies weigh this choice product by product. On a new process with many defects, chiplets win big. On a mature one, it is closer.' },
      { say: 'Now a known weakness of your model. Poisson assumes defects land at random. Real defects cluster: a scratch, a bad spot, a ring at the edge.' },
      {
        lab: {
          title: 'A real map against the Poisson model',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has sorted a wafer of large 6 cm² dies from a line running near 0.1 defects per cm².',
          steps: [
            {
              do: 'Count the good dies on the map',
              see: 'Of 90 dies, 52 are good. That is 57.8%. Your Poisson model said 54.9%.',
            },
            {
              do: 'Look at where the bad dies are',
              see: 'They are not spread evenly. Several sit together in two clumps, and some bad dies hold more than one defect each.',
            },
            {
              do: 'Think about what clumping does',
              ask: 'When defects bunch up, several land on the same die. What does that do to the yield, compared with Poisson?',
              replies: ['Raises it: the same defects kill fewer dies', 'Lowers it: more dies are hit', 'Nothing: only the count of defects matters'],
              right: 0,
              why: 'If three defects land on one die, only one die is lost instead of three. Clustering wastes defects on dies that were already dead, so yield is higher than Poisson says.',
            },
            {
              do: 'Compare with the clustered model',
              see: 'Jun-ho types the clustered formula with α = 3. It gives 57.9%, almost exactly the map’s 57.8%.',
            },
          ],
          record: 'In your own words: why does the Poisson model come out pessimistic for large dies?',
          after: 'One wafer is not proof, but this is why yield engineers use a clustered model. Put it in your sheet as a second line.',
        },
      },
      {
        say: 'The clustered model is the negative binomial. α says how much defects cluster. Small α means strong clustering.',
        board: {
          title: 'Negative binomial yield',
          lines: [
            'Y = (1 + A·D0 ÷ α)^(−α)',
            'Large α: approaches Poisson, e^(−A·D0)',
            'α is fit from real data; 1 to 5 is common',
            'A = 6 cm², D0 = 0.1, α = 3: (1.2)^(−3) = 0.579',
          ],
        },
      },
      {
        solve: {
          title: 'Clustered yield of a chiplet',
          prompt: 'A chiplet is 1.5 cm², D0 is 0.1 per cm², and α = 3. Using `Y = (1 + A·D0 ÷ α)^(−α)`, what is its yield, in percent?',
          answer: 86.4,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'A·D0 ÷ α = 0.15 ÷ 3 = 0.05.',
            '(1.05)^(−3) = 1 ÷ 1.157625.',
          ],
          solution: 'A·D0 = 0.15. ÷ 3 = 0.05. Y = 1.05^(−3) = 1 ÷ 1.1576 = 0.8638, about 86.4%. Poisson gave 86.1%: small dies barely change.',
          after: 'Clustering helps big dies far more than small ones. So the clustered model narrows the chiplets’ lead. Put that in your brief.',
        },
      },
      { say: 'With α = 3 at D0 0.1, the big die’s part costs about $350, not $368. Chiplets stay near $262. Your answer holds, with a smaller margin.' },
      {
        check: {
          ask: 'Switching from Poisson to the clustered model, which option’s cost moves more?',
          replies: ['The big die’s, because clustering helps large dies most', 'The chiplets’, because there are four of them', 'Neither: the model does not change cost'],
          right: 0,
          why: 'Clustering matters most when a die is likely to catch several defects, which is the big die. The big die’s yield rose three points; a chiplet’s rose about 0.3.',
        },
      },
      { say: 'Now hunt your own errors. Use the four checks from lesson five, then recompute one row by hand on paper. If it matches, the formulas likely do too.' },
      { say: 'Common slips at this stage: a formula that points at a typed number instead of the inputs tab, and a chart that did not update. Check both.' },
      { say: 'Keep a change log: one line for each fix, with the date. It shows a reviewer, or an interviewer, how you work.' },
      {
        say: 'Then ask someone else. A fresh reader finds what you no longer see.',
        board: {
          title: 'A second pair of eyes',
          lines: [
            'Ask: can you find the answer in ten seconds?',
            'Ask: which number would you doubt first?',
            'Change one input together and watch the result',
            'Write what they found and what you changed',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what did the sensitivity check tell you that one answer could not?',
          look: ['defect', 'margin', 'assumption', 'depends', 'chiplets'],
          model: 'One answer said chiplets save about $105. The sensitivity check showed that the saving depends strongly on the defect density: large on a new process, small on a mature one. So my brief must state that the answer depends on that assumption.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson, the finish: the one-page brief, the résumé line, and what to learn next.' },
    ],
    recap: [
      'Change the least-sure input: chiplets save $29 at D0 0.05 and $358 at 0.2. The answer depends on defect density.',
      'Real defects cluster, so Poisson is pessimistic for big dies. Negative binomial: Y = (1 + A·D0 ÷ α)^(−α).',
      'Clustering helps big dies most, so it narrows the chiplets’ lead.',
      'Check by hand, use the four checks, then have someone else read the sheet and log what changed.',
    ],
    words: [
      { term: 'sensitivity check', means: 'changing one input at a time to see how much the answer moves' },
      { term: 'negative binomial yield', means: 'a yield model that allows for defects clustering together' },
      { term: 'clustering parameter', means: 'α in the negative binomial model: small means defects bunch strongly' },
      { term: 'peer review', means: 'having another person check your work before it is used' },
    ],
    homework: {
      deed: 'Run a sensitivity check, add the clustered model, and get one review',
      how: '1) Add a sensitivity table to your sheet: D0 at 0.05, 0.1 and 0.2, with both options’ cost per good part. 2) Add a second yield line with the negative binomial model and α = 3, and its costs. 3) Recompute one row by hand on paper and compare. 4) Ask one person, a friend, classmate or relative, to find the answer in your sheet and say which number they doubt. 5) Write a short change log: what you found and fixed. Save a new dated version.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'semi303-16',
    title: 'Project Finish: The Brief, Your Résumé and What Next',
    minutes: 14,
    goals: [
      'Write a one-page engineering brief that leads with the answer',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in packaging and test',
    ],
    steps: [
      {
        say: 'Last lesson of the class. You have a model, checked and improved. Today it becomes something you can hand to a manager or an interviewer.',
        board: {
          title: 'SEMI 303 · Lesson 16: Finish and show it',
          lines: [
            'A one-page brief: answer, evidence, limits, plan',
            'A résumé bullet with a number in it',
            'A one-minute interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'A brief is not a lab report. A busy reader decides from the top third. So it leads with the answer and what it depends on.' },
      {
        say: 'Here is the shape. It fits on one page, with your chart in the middle.',
        board: {
          title: 'The one-page brief',
          lines: [
            '1. Answer: chiplets save about $105 per part',
            '2. Depends on: defect density; small saving if D0 is low',
            '3. Evidence: the chart and the sensitivity table',
            '4. Qualification plan for the chiplet part',
            '5. Assumptions and next steps',
          ],
        },
      },
      { say: 'The qualification section uses unit three. Chiplets add new joints, the bumps between dies, so temperature cycling matters even more here.' },
      {
        check: {
          ask: 'Which qualification risk is new or larger for the chiplet design than for the single big die?',
          replies: ['Fatigue of the many fine joints between dies and package', 'Moisture in the wafer fab', 'The logic design of each core'],
          right: 0,
          why: 'Every chiplet adds thousands of fine bumps that expand at a different rate than the package. Temperature cycling targets exactly those joints.',
        },
      },
      { say: 'Put the saving in terms a manager feels. A cost per part becomes real when you multiply by how many you will sell.' },
      {
        solve: {
          title: 'The saving over a year',
          prompt: 'The chiplet part costs $263.07 and the monolithic part $367.86. The company expects to sell 100,000 parts a year. What is the yearly saving, in millions of dollars?',
          answer: 10.48,
          tolerance: 0.02,
          unit: 'million dollars',
          hints: [
            'Saving per part: $367.86 − $263.07.',
            '$104.79 × 100,000 = $10,479,000. Write it in millions.',
          ],
          solution: 'Saving per part = $367.86 − $263.07 = $104.79. × 100,000 parts = $10,479,000, about $10.48 million a year, before the cost of designing the chiplets.',
          after: 'Note the last words. Designing chiplets and their links costs money too. Your brief should say so, honestly.',
        },
      },
      { say: 'Keep the brief plain. Short sentences, units on every number, and no claim your sheet cannot back up.' },
      { say: 'Now the résumé. One line, an action verb, what you did, and a number. Do not claim a job you did not have. Call it a project, which it is.' },
      {
        say: 'Here is the pattern, and an example. Change it to fit your own numbers.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you built + how + result with a number',
            'Built a wafer yield and package cost model in Excel',
            'comparing a 600 mm² die with four chiplets;',
            'found a $105 saving per part, with sensitivity checks',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for this project. Start with an action verb, say what you built, and give at least one number.',
          starter: 'Responsible for doing a project about chips.',
          tests: [
            { name: 'One sentence', sentences: [1, 1] },
            { name: 'Between 15 and 40 words', words: [15, 40] },
            { name: 'Starts with an action verb', uses: '^\\s*(Built|Modeled|Created|Developed|Designed|Compared|Analyzed|Estimated|Wrote)\\b' },
            { name: 'Has at least one number', uses: '\\d' },
            { name: 'Mentions yield, cost or chiplets', uses: '(yield|cost|chiplet)', flags: 'i' },
          ],
          hints: [
            'Start with Built, Modeled or Compared. Then what: a yield and cost model. Then how, in a few words.',
            'End with the result and a number: … showing four chiplets cost about $105 less per part than one 600 mm² die.',
          ],
          solution: 'Built a wafer yield and package cost model in a spreadsheet, showing four 150 mm² chiplets cost about $105 less per part than one 600 mm² die, and tested the result against defect density.',
          review: 'An action verb, a concrete thing built, a method, and a number. Honest: a project, not a job title.',
          after: 'That line can start a real conversation in an interview. Keep it.',
        },
      },
      { say: 'In an interview, tell it as a short story: the question, what you built, what surprised you, and what you would do next. One minute, out loud.' },
      {
        check: {
          ask: 'An interviewer asks what you would change in your model. Which answer shows the most skill?',
          replies: ['Add test cost and a real D0 from published data, then rerun the sensitivity', 'Nothing: the model is complete', 'Make the chart more colorful'],
          right: 0,
          why: 'Naming the model’s limits and a concrete next step shows judgment. No model is complete, and saying so honestly is a strength.',
        },
      },
      { say: 'The surprise is the best part. Maybe it was how fast yield falls with area, or that clustering narrowed the gap. Interviewers remember a surprise.' },
      {
        say: 'And what next? Here are real places to keep going.',
        board: {
          title: 'What to learn next',
          lines: [
            'SEMI 301 and 302: devices and chip design',
            'Standards: AEC (free), JEDEC (many free with sign-up)',
            'IEEE Electronics Packaging Society, ECTC conference',
            'UCIe: the open standard for chiplet links',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your one-minute interview story in four short lines: the question, what you built, what surprised you, what you would do next.',
          example: 'I asked if chiplets beat one big die. I built a cost model. Clustering surprised me. Next I would add test cost.',
        },
      },
      { pause: PAUSE },
      { say: 'You have followed a chip from wafer test to a customer’s car, and built something real. That is the job. Thank you, and good work.' },
    ],
    recap: [
      'A brief leads with the answer and what it depends on, then the evidence, the qualification plan and the limits.',
      'Turn a per-part saving into a yearly one: $104.79 × 100,000 parts is about $10.5 million, before design costs.',
      'A résumé bullet: action verb, what you built, how, and a number. Call a project a project.',
      'Next: devices and design classes, JEDEC and AEC standards, IEEE packaging groups and UCIe.',
    ],
    words: [
      { term: 'brief', means: 'a short document for a decision maker that leads with the answer' },
      { term: 'résumé bullet', means: 'one line on a résumé describing what you did and its result' },
      { term: 'UCIe', means: 'Universal Chiplet Interconnect Express: an open standard for links between chiplets' },
      { term: 'ECTC', means: 'the Electronic Components and Technology Conference, a leading packaging conference' },
    ],
    homework: {
      deed: 'Finish your one-page brief and résumé bullet, and show them to someone',
      how: '1) Write the one-page brief: the answer, what it depends on, your chart and sensitivity table, a qualification plan for the chiplet part (tests, lots and parts from lesson 11), and your assumptions. 2) Export it as a PDF and put it in the project folder with your spreadsheet; leave your address and phone number off it. 3) Write your résumé bullet and practice your one-minute story out loud. 4) Show the brief to one real person and note one question they asked. 5) Write down which class or topic you will take on next.',
      link: 'https://www.uciexpress.org/',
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
  // ── units 2–4
  {
    ask: 'A tester costs $360 an hour. Each touchdown takes 2 seconds and tests 4 dies at once. What does testing one die cost?',
    replies: ['$0.20', '$0.05', '$0.10', '$0.50'],
    right: 1,
    why: '$360 ÷ 3,600 s = $0.10 per second. × 2 s = $0.20 per touchdown, shared by 4 dies: $0.05 each. Forgetting the four sites gives $0.20.',
  },
  {
    ask: 'Yield stays at 90% while fault coverage rises from 90% to 99%. By DL = 1 − Y^(1 − T), what happens to the share of bad parts shipped?',
    replies: ['It doubles', 'It stays the same, since yield did not change', 'It falls about tenfold, from about 1% to about 0.1%', 'It drops to zero'],
    right: 2,
    why: '1 − 0.9^0.1 ≈ 0.0105 and 1 − 0.9^0.01 ≈ 0.00105. Cutting the missed faults tenfold cuts escapes about tenfold, but never to zero.',
  },
  {
    ask: 'A chip uses 1.5 W in a package with θJA = 50 °C/W, and the air around it is 40 °C. About what is its junction temperature?',
    replies: ['75 °C', '90 °C', '115 °C', '130 °C'],
    right: 2,
    why: 'Tj = Ta + P × θJA = 40 + 1.5 × 50 = 40 + 75 = 115 °C. Leaving out the ambient gives 75 °C, which is only the rise.',
  },
  {
    ask: '100 parts run 1,000 hours at an acceleration factor of 50, with no failures. At 60% confidence (0.916), what is the upper bound on the failure rate?',
    replies: ['About 18 FIT', 'About 183 FIT', 'About 916 FIT', '0 FIT, since nothing failed'],
    right: 1,
    why: 'Equivalent hours = 100 × 1,000 × 50 = 5,000,000. λ ≤ 0.916 ÷ 5,000,000 = 1.83 × 10⁻⁷ per hour = 183 FIT. Zero failures bounds the rate; it never proves zero.',
  },
  {
    ask: 'A product’s sort yield averages 95% with a lot-to-lot standard deviation of 1 point. A lot comes in at 93.5%. Is that a yield excursion?',
    replies: ['Yes: anything below the mean is an excursion', 'Yes: it is 1.5 points low', 'It cannot be told without a wafer map', 'No: it is above the 92% lower control limit, so normal variation'],
    right: 3,
    why: 'The lower control limit is 95 − 3 × 1 = 92%. A lot at 93.5% sits inside the limits, so it is ordinary lot-to-lot noise, not a sign that something changed.',
  },
  {
    ask: 'On a four-site probe card, site 3 shows 40% open/short fails while the other three sites show about 1%. Where should you look first?',
    replies: ['At the probe card’s site 3 needles', 'At the fab’s etch tool', 'At the chip’s logic design', 'At the package molding'],
    right: 0,
    why: 'Dies land under every site alike, so a fab problem would show on all four. One bad site points to the card itself, such as a dirty or bent needle.',
  },
  {
    ask: 'A reel of MSL 3 parts has been out of its dry bag on the factory floor for 300 hours. What should happen before reflow?',
    replies: ['Solder them quickly before more water gets in', 'Nothing: MSL 3 has no time limit', 'Throw them away', 'Bake them dry, as the J-STD-033 handling standard says'],
    right: 3,
    why: 'MSL 3 allows 168 hours out of the bag. Past that, absorbed water can crack the package in reflow, so the parts are baked dry first. They are not scrap.',
  },
  {
    ask: 'A chip for a car’s engine area must be qualified to AEC-Q100 Grade 1. What ambient temperature range does that cover?',
    replies: ['−40 to +85 °C', '−40 to +125 °C', '−40 to +105 °C', '0 to +70 °C'],
    right: 1,
    why: 'Grade 1 is −40 to +125 °C. Grade 0 reaches +150 °C, Grade 2 +105 °C and Grade 3 +85 °C. 0 to +70 °C is an ordinary commercial range.',
  },
  {
    ask: 'Three parts have come back failed, and the root cause is not yet known. In an 8D report, what does D3, containment, do?',
    replies: ['Waits for the root cause before acting', 'Redesigns the chip', 'Protects the customer now, for example by holding and screening the suspect lot', 'Thanks the team and closes the report'],
    right: 2,
    why: 'Containment is quick action to protect the customer while the investigation goes on: hold, screen and report. The cause, fix and prevention come in D4 to D7.',
  },
  {
    ask: 'Real defects cluster on a wafer instead of landing at random. Compared with the Poisson model, what does that do to the yield of large dies?',
    replies: ['Raises it, because several defects often land on a die already lost', 'Lowers it, because clusters hit more dies', 'Nothing, since only the defect count matters', 'Makes it exactly 50%'],
    right: 0,
    why: 'When defects bunch up, several fall on one die and the rest escape. That is why the negative binomial model gives large dies a higher yield than Poisson.',
  },
];
