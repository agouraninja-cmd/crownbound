// SEMI 302 — VLSI: Digital Chip Design. Professor Maarten Verhoeven, the Clean Room
// (the Foundry, Coppercrown). CMOS gates from two kinds of transistor, layout and the
// design rules, delay / sizing / power, and the flow from hardware code to tapeout.
// Its stations: 0 the demonstration table (a switch board of CMOS gates), 1 the
// lithography bay (Mireille: a layout on a screen beside its mask plate, and a reticle),
// 2 the probe station (Jun-ho: a ring oscillator). Builds on SEMI 301 (the MOSFET as a
// switch with an on-resistance); how a transistor is printed is SEMI 202’s, how a die is
// tested and packaged SEMI 303’s. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'semi302-1',
    title: 'CMOS Gates: Logic from Two Kinds of Transistor',
    minutes: 13,
    goals: [
      'Say which transistor pulls an output down and which pulls it up',
      'Build a NAND, a NOR and a compound gate from series and parallel switches',
      'Count the transistors a gate needs and say why it burns no power while it holds',
    ],
    steps: [
      {
        say: 'Welcome back to the Clean Room. Until now we made one transistor. Today we wire them into logic, the part every chip is actually made of.',
        board: {
          title: 'SEMI 302 · Lesson 1: CMOS gates',
          lines: [
            'A transistor, for logic, is a switch',
            'NMOS pulls the output down, PMOS pulls it up',
            'Series = AND-like, parallel = OR-like',
            'Today: inverter, NAND, NOR, a compound gate',
          ],
        },
      },
      { say: 'A modern processor holds billions of transistors, but no designer thinks of them one by one. They think in gates, and a gate is a few switches.' },
      {
        say: 'From SEMI 301 you know the MOSFET’s curves. For logic we squint and see a switch. There are two kinds, and they are mirror images.',
        board: {
          title: 'The two switches',
          lines: [
            'NMOS: gate = 1 → switch closed, gate = 0 → open',
            'PMOS: gate = 0 → switch closed, gate = 1 → open',
            'PMOS is drawn with a small bubble on its gate',
            'NMOS passes a strong 0, PMOS passes a strong 1',
          ],
        },
      },
      { say: 'Why “strong”? An NMOS passing a 1 stalls a threshold voltage short of the supply. So NMOS only ever pulls down, and PMOS only ever pulls up.' },
      {
        say: 'Put one of each in a stack and you have the inverter, the simplest gate. PMOS up to the supply, NMOS down to ground, both gates tied to the input.',
        board: {
          title: 'The CMOS inverter',
          lines: [
            'VDD ── PMOS ──┬── NMOS ── GND',
            'input A drives both gates; output Y is the middle',
            'A = 0: PMOS closed, NMOS open → Y = 1',
            'A = 1: PMOS open, NMOS closed → Y = 0',
          ],
        },
      },
      { say: 'Read it as a tug of war. When the input is low, the top switch ties the output to the supply. When it is high, the bottom switch ties it to ground.' },
      { say: 'Notice that one switch is always open. There is never a steady path from the supply to ground. That is the whole trick of CMOS: complementary pairs.' },
      {
        check: {
          ask: 'An inverter’s input is held at 0 volts. What are its two transistors doing?',
          replies: ['PMOS open, NMOS closed', 'Both closed, so current flows to ground', 'PMOS closed, NMOS open', 'Both open, so the output floats'],
          right: 2,
          why: 'A low gate closes a PMOS and leaves an NMOS open. The output is tied to the supply, so Y = 1. Both closed would be a short, and CMOS is built so that never happens.',
        },
      },
      {
        say: 'Now the general rule. Every static CMOS gate is two networks on one output: a pull-down network of NMOS and a pull-up network of PMOS.',
        board: {
          title: 'Two networks, one output',
          lines: [
            'Pull-up network (PMOS) joins Y to VDD',
            'Pull-down network (NMOS) joins Y to GND',
            'For any input, exactly one network conducts',
            'The two networks are duals: swap series and parallel',
          ],
        },
      },
      {
        say: 'Take the NAND. Its pull-down is two NMOS in series: both inputs must be high to reach ground. Its pull-up is two PMOS in parallel.',
        board: {
          title: 'NAND2: Y = NOT(A · B)',
          lines: [
            'Pull-down: NMOS(A) in series with NMOS(B)',
            'Pull-up: PMOS(A) in parallel with PMOS(B)',
            'A B → Y:  00→1   01→1   10→1   11→0',
            '4 transistors',
          ],
        },
      },
      { say: 'Check the logic. The output goes to ground only when A and B are both 1. Any single 0 closes a parallel PMOS and pulls it up. That is NAND.' },
      { say: 'The NOR is the mirror image: NMOS in parallel on the bottom, PMOS in series on top. Either input high pulls the output down. Only two lows pull it up.' },
      {
        check: {
          ask: 'A two-input NOR has A = 1 and B = 0. What happens at the output?',
          replies: ['Y = 1, because the series PMOS pair is closed', 'Y = 0, because the NMOS for A is closed', 'Y = 0, because both NMOS are closed', 'Y floats, because one input is low'],
          right: 1,
          why: 'In a NOR the NMOS are in parallel, so one high input is enough to connect Y to ground. The PMOS pair is in series, and A = 1 has opened one of them. NOR(1, 0) = 0.',
        },
      },
      {
        say: 'You can build any function this way. Write the pull-down, then flip every series to parallel and every parallel to series for the pull-up.',
        board: {
          title: 'A compound gate: Y = NOT(A·B + C)',
          lines: [
            'Pull-down: (NMOS A series NMOS B) parallel NMOS C',
            'Pull-up: (PMOS A parallel PMOS B) series PMOS C',
            'Check: C = 1 pulls down alone; C = 0 and A·B = 0 pulls up',
            '6 transistors for one gate',
          ],
        },
      },
      {
        lab: {
          title: 'Switch board: CMOS gates',
          at: 0,
          intro: 'Come to the demonstration table. I have a board of real transistor switches with a lamp on each output, and a meter on the supply.',
          steps: [
            {
              do: 'Set A and B high on the NAND board',
              see: 'Both series NMOS switches click closed, and the parallel PMOS pair is open. The output lamp is dark. Y = 0.',
            },
            {
              do: 'Flip A low and watch the lamp',
              see: 'The series path breaks and one PMOS closes. The lamp lights. The supply meter barely moves in either state.',
            },
            {
              do: 'Move to the compound board, set A = 1, B = 0, C = 0',
              ask: 'The board is Y = NOT(A·B + C). With A = 1, B = 0, C = 0, what does the lamp do?',
              replies: ['It lights, Y = 1', 'It stays dark, Y = 0', 'It flickers'],
              right: 0,
              why: 'A·B = 1·0 = 0 and C = 0, so the inside is 0 and NOT 0 is 1. No pull-down path is closed, and the pull-up path through PMOS C and PMOS B is.',
            },
            {
              do: 'Now set C = 1',
              see: 'The lone NMOS on C closes, and the output is tied to ground at once. The lamp goes dark, whatever A and B are doing.',
            },
            {
              do: 'Read the supply meter in every setting',
              ask: 'Holding any steady input, what does the supply meter read?',
              replies: ['Essentially zero, only a trickle of leakage', 'A steady milliamp while the lamp is lit', 'It rises whenever the output is 0'],
              right: 0,
              why: 'At rest, exactly one network conducts, so there is no path from supply to ground. Current flows only while an output is switching, plus a small leakage.',
            },
          ],
          record: 'In your own words: how could you tell from the board that a gate’s two networks were never both closed?',
          after: 'That is why CMOS won. A billion gates sit still, and not one of them draws current for it.',
        },
      },
      { say: 'Notice every gate so far inverts. An AND is a NAND followed by an inverter, six transistors, not four. That is why designers think in NAND and NOR.' },
      {
        solve: {
          title: 'Count the transistors',
          prompt: 'A gate computes `Y = NOT(A·B + C·D)`. Its pull-down is two series pairs in parallel. How many transistors does the whole gate need, counting the pull-up too?',
          answer: 8,
          unit: 'transistors',
          hints: [
            'Pull-down: A in series with B, and C in series with D. How many NMOS is that?',
            'The pull-up is the dual: two parallel pairs in series. That is also 4 PMOS. Add the two networks.',
          ],
          solution: 'Pull-down: A–B and C–D pairs in parallel, 4 NMOS. The dual pull-up is (A parallel B) in series with (C parallel D), 4 PMOS. 4 + 4 = 8 transistors.',
          after: 'Eight switches for one gate. This one is called AOI22: AND–OR–Invert, two ANDs of two inputs.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a CMOS gate use almost no power while it holds a steady output?',
          look: ['pull-up', 'pull-down', 'path', 'ground', 'switching'],
          model: 'In a steady state exactly one network conducts. The pull-up ties the output to the supply or the pull-down ties it to ground, never both, so no current flows from supply to ground. Power is used only when outputs switch.',
        },
      },
      { pause: PAUSE },
      { say: 'Gates are logic. But a gate is also a drawing someone has to make. Next lesson you draw one and pass the foundry’s rules.' },
    ],
    recap: [
      'For logic, an NMOS is a switch closed by a high gate and a PMOS by a low gate. NMOS pulls down, PMOS pulls up.',
      'A static CMOS gate is a pull-down network of NMOS and its dual pull-up of PMOS: series becomes parallel, parallel becomes series.',
      'NAND2 and NOR2 take four transistors, an inverter two, AND2 six, and Y = NOT(A·B + C·D) eight.',
      'With exactly one network on, there is no steady supply-to-ground path, so a gate that is holding uses almost no power.',
    ],
    words: [
      { term: 'CMOS', means: 'complementary MOS: NMOS and PMOS transistors paired so one is always off' },
      { term: 'pull-down network', means: 'the NMOS switches that connect a gate’s output to ground' },
      { term: 'pull-up network', means: 'the PMOS switches that connect a gate’s output to the supply' },
      { term: 'NAND / NOR', means: 'gates that invert an AND / an OR; the cheap, natural CMOS gates' },
      { term: 'dual', means: 'the pull-up network found by swapping series and parallel in the pull-down' },
      { term: 'static CMOS', means: 'gates that tie the output firmly to supply or ground, using no steady current' },
    ],
    homework: {
      deed: 'Draw Y = NOT(A·(B + C)) at transistor level on paper',
      how: 'Draw the NMOS pull-down (A in series with B parallel C) and its dual PMOS pull-up. You should need 6 transistors. Then fill in all 8 rows of the truth table and check each row by asking which network is closed. Optional: build an inverter from one NMOS and one PMOS in the free Falstad circuit simulator and watch the output flip.',
      link: 'https://falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'semi302-2',
    title: 'Layout: Drawing a Gate and Passing Design Rules',
    minutes: 13,
    goals: [
      'Read the layers of a standard cell and find where its transistors are',
      'Apply minimum width and spacing rules to a drawing',
      'Say what a design rule check and a layout-versus-schematic check each catch',
    ],
    steps: [
      {
        say: 'A schematic says what connects to what. A layout says where. The masks are made from it, so every polygon you draw will be printed in silicon.',
        board: {
          title: 'SEMI 302 · Lesson 2: Layout',
          lines: [
            'Schematic: what is connected',
            'Layout: where it is, as polygons on layers',
            'One layer is one mask',
            'Design rules: what the foundry can print',
          ],
        },
      },
      { say: 'You already know the process from SEMI 202. Now you are on the other side: you decide what shapes each mask holds.' },
      {
        say: 'A simple cell is drawn on five layers (real ones add implant layers too). Each matches a step in the flow you learned.',
        board: {
          title: 'The layers of a simple cell',
          lines: [
            'n-well: the pocket where PMOS transistors sit',
            'active: where silicon is exposed, the source/drain/channel',
            'poly: the polysilicon lines that are the gates',
            'contact: small holes from metal down to silicon or poly',
            'metal 1: the first wire layer',
          ],
        },
      },
      { say: 'Key fact: wherever a poly line crosses active, you get a transistor. Poly over active is the gate, and the active either side is source and drain.' },
      {
        say: 'Two numbers describe it. Length L is the poly’s width across the channel. Width W is how far the poly runs across the active.',
        board: {
          title: 'W and L from the drawing',
          lines: [
            'L = poly width where it crosses active (the short way)',
            'W = length of the crossing (the long way)',
            'More W: more current, and more gate capacitance',
            'Designers mostly choose W; L stays at the minimum',
          ],
        },
      },
      {
        check: {
          ask: 'In a layout, one vertical poly stripe crosses one horizontal bar of active. What did you just draw?',
          replies: ['A contact between two wires', 'A well tap that ties the body to the supply', 'One transistor, with its gate under the crossing', 'A short circuit between poly and active'],
          right: 2,
          why: 'Poly crossing active forms a transistor: the overlap is the channel, and the active on each side is source and drain. A contact is a separate layer, and the oxide keeps poly from touching the silicon.',
        },
      },
      {
        say: 'Now an inverter’s layout. PMOS goes on top in the n-well, NMOS below on plain substrate. One poly stripe runs through both: the shared input.',
        board: {
          title: 'Inverter layout, top view',
          lines: [
            'metal rail along the top = VDD',
            'n-well with the PMOS active in it',
            'ONE poly stripe through both = input A',
            'NMOS active below; metal rail along the bottom = GND',
            'metal 1 joins the two drains = output Y',
          ],
        },
      },
      { say: 'The PMOS is usually drawn wider than the NMOS. The reason is speed, and we will get to it next lesson. For now, just notice it.' },
      {
        lab: {
          title: 'A standard cell, one layer at a time',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has a cell’s layout on a screen next to its mask plate, and she can turn each layer on and off.',
          steps: [
            {
              do: 'Show only the poly layer',
              see: 'Two thin vertical stripes. By themselves they connect nothing and make nothing. They only matter where they cross something.',
            },
            {
              do: 'Add the active layer',
              see: 'Two horizontal bars appear, one near the top, one near the bottom. Each poly stripe now crosses both bars, so four crossings light up.',
            },
            {
              do: 'Count the crossings',
              ask: 'There are two poly stripes and two active bars, crossing four times. How many transistors is that?',
              replies: ['2', '4', '8'],
              right: 1,
              why: 'Every crossing is one transistor, and 2 × 2 = 4. Two on the top bar are PMOS, two on the bottom bar are NMOS. That is a two-input NAND or NOR, four transistors.',
            },
            {
              do: 'Turn on the n-well and metal 1',
              see: 'A tinted rectangle covers the top bar: the n-well. Two metal rails run along the top and bottom edges, and short metal strips join drains to the output.',
            },
            {
              do: 'Ask which rail is VDD',
              ask: 'Which rail is the supply, VDD?',
              replies: ['The one at the bottom, next to the NMOS', 'The one at the top, next to the n-well and the PMOS'],
              right: 1,
              why: 'The PMOS pull-up connects to the supply, and PMOS sits in the n-well. The rail beside the n-well is VDD, and the one beside the NMOS is ground.',
            },
          ],
          record: 'In your own words: how do you find a transistor, and a gate’s inputs, in a layout?',
          after: 'Every cell in a chip library looks like this. Same rails, same height, so they can be placed in rows like bricks.',
        },
      },
      { say: 'Now the rules. The foundry cannot print every shape you can draw. Thin lines break, close lines fuse, and holes must sit well inside their layers.' },
      {
        say: 'Design rules are numbers: a minimum width, a minimum spacing, an extension or an enclosure. Textbooks write them in lambda, half the smallest feature.',
        board: {
          title: 'A classroom rule set, in λ',
          lines: [
            'metal 1: width ≥ 3, spacing ≥ 3',
            'poly: width ≥ 2, spacing ≥ 2',
            'active: width ≥ 3, spacing ≥ 3',
            'contact: exactly 2 × 2',
            'poly must extend ≥ 2 past the edge of active',
          ],
        },
      },
      { say: 'This is a teaching set. A real foundry gives you a design kit in nanometers, with thousands of rules. The idea is the same.' },
      {
        check: {
          ask: 'With these rules, two metal 1 wires are drawn 2 λ apart. What is wrong?',
          replies: ['They are too thin, because width must be 3 λ', 'Nothing, because spacing may be anything from 2 λ up', 'They are too close: the spacing rule needs at least 3 λ, or they may print joined', 'They are too far apart, so the cell is wasteful'],
          right: 2,
          why: 'Metal spacing must be at least 3 λ. At 2 λ the two lines can blur together in lithography and short. The width rule is about each wire’s own thickness, and distance is the spacing rule.',
        },
      },
      {
        say: 'Software checks all this. A design rule check, DRC, tests every polygon against every rule and lists each violation. It must come back clean.',
        board: {
          title: 'Two checks, two questions',
          lines: [
            'DRC: can the foundry print this drawing?',
            'LVS: does the drawing match the schematic?',
            'LVS extracts a netlist from the polygons and compares',
            'Both must be clean before the design goes out',
          ],
        },
      },
      { say: 'A clean DRC does not mean the layout is right: it may print fine and be wired wrong. LVS, layout versus schematic, rebuilds the circuit and compares.' },
      { say: 'One more thing. FinFET layouts count width in fins, so W comes in whole steps. And wires add resistance and capacitance, which decide speed.' },
      {
        solve: {
          title: 'Wires in a channel',
          prompt: 'A routing channel is 60 λ wide. Metal 1 wires are drawn at the minimum width of 3 λ with the minimum spacing of 3 λ between neighbors. What is the greatest number of wires that fit?',
          answer: 10,
          unit: 'wires',
          hints: [
            'N wires take N × 3 λ of metal, and there are N − 1 gaps of 3 λ between them.',
            'N × 3 + (N − 1) × 3 = 6N − 3. Find the largest whole N with 6N − 3 ≤ 60.',
          ],
          solution: 'N wires use 3N + 3(N − 1) = 6N − 3 λ. For N = 10 that is 57 λ, which fits. For N = 11 it is 63 λ, too wide. So 10 wires fit.',
          after: 'The wiring pitch is 6 λ. Every layer has a pitch like this, and it limits how many wires a design can run across a gap.',
        },
      },
      {
        explain: {
          ask: 'In your own words: if a circuit works on paper, why must its layout still pass the design rules?',
          look: ['foundry', 'print', 'width', 'spacing', 'short'],
          model: 'The schematic only says what connects to what. The layout has to be something the foundry can print: lines too thin may break and lines too close may fuse into a short, so the drawing must meet the minimum widths and spacings.',
        },
      },
      { pause: PAUSE },
      { say: 'Drawing is half the story. Now that the gate exists, how fast is it, and how hot does it get? That is next.' },
    ],
    recap: [
      'A standard cell is drawn on layers: n-well, active, poly, contact and metal 1. Each layer is one mask.',
      'Wherever poly crosses active there is a transistor. L is the poly width there, W is the length of the crossing.',
      'Design rules set minimum widths, spacings, extensions and enclosures. DRC checks them all.',
      'LVS compares a netlist extracted from the layout with the schematic. DRC and LVS both must be clean.',
    ],
    words: [
      { term: 'layout', means: 'the drawing of every polygon on every layer that the masks are made from' },
      { term: 'standard cell', means: 'a pre-drawn gate with fixed height and power rails, placed in rows' },
      { term: 'design rules', means: 'the foundry’s minimum widths, spacings, extensions and enclosures' },
      { term: 'lambda (λ)', means: 'a unit equal to half the smallest feature, used to write scalable rules' },
      { term: 'DRC', means: 'design rule check: software that finds shapes the foundry cannot print' },
      { term: 'LVS', means: 'layout versus schematic: checks that the drawn circuit matches the intended one' },
      { term: 'n-well', means: 'the n-type pocket in the substrate where PMOS transistors are built' },
    ],
    homework: {
      deed: 'Draw an inverter layout on graph paper and check the rules',
      how: 'Let one grid square be 1 λ. Draw n-well, active for PMOS and NMOS, one poly stripe through both, metal rails for VDD and GND, contacts and the output wire, using the rule set from class. Then check every rule with a ruler: write a tick for each pass and fix any violation. Optional: try the free KLayout viewer from klayout.de.',
      link: 'https://www.klayout.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'semi302-3',
    title: 'Speed and Power: Delay, Sizing and Heat',
    minutes: 14,
    goals: [
      'Estimate a gate’s delay from its resistance and the capacitance it drives',
      'Size a chain of gates with logical effort',
      'Compute dynamic power and say which knobs lower it',
    ],
    steps: [
      {
        say: 'You have gates and a layout. Two questions decide whether the chip is any good: how fast does it run, and how much heat does it make?',
        board: {
          title: 'SEMI 302 · Lesson 3: Speed and power',
          lines: [
            'Delay ≈ 0.69 × R × C',
            'Logical effort: delay = g·h + p',
            'Dynamic power = α · C · V² · f',
            'Every watt becomes heat',
          ],
        },
      },
      { say: 'Start with delay. A gate’s output is a wire plus the inputs of the next gates. That is a capacitor, and switching means charging or discharging it.' },
      {
        say: 'The transistor that does it has an on-resistance. So a gate driving a load is a resistor charging a capacitor. You know that curve from electronics.',
        board: {
          title: 'The RC model of a gate',
          lines: [
            'R = on-resistance of the transistor doing the switching',
            'C = wire + the gate capacitance of what it drives',
            't_pd ≈ 0.69 × R × C (output reaches halfway)',
            'Wider transistor: R falls, but its own input C rises',
          ],
        },
      },
      { say: 'That last line is the tension of sizing. Double a transistor’s width and it drives twice as hard, but it presents twice the load to its own driver.' },
      { say: 'Now last lesson’s width question. In silicon, holes move two to three times slower than electrons, so a PMOS is weaker than an NMOS of equal size.' },
      {
        check: {
          ask: 'An inverter is drawn with its PMOS and NMOS the same width. Which edge of the output is slower?',
          replies: ['The falling edge, because the NMOS is weak', 'Neither: both edges take the same time', 'The rising edge, because the PMOS pulls up more weakly', 'Both are slow, because the widths are the same'],
          right: 2,
          why: 'Holes are slower than electrons, so a PMOS of equal width is weaker. The output rises through the PMOS, so the rising edge lags. That is why designers make the PMOS about twice as wide.',
        },
      },
      {
        say: 'So a standard inverter has a PMOS about twice as wide as its NMOS. In a NAND, the series NMOS are doubled to match an inverter’s pull-down.',
        board: {
          title: 'Sizing for equal drive (inverter = 1 NMOS, 2 PMOS)',
          lines: [
            'inverter: N 1, P 2 → input cap 3, logical effort g = 1',
            'NAND2: N 2, P 2 → input cap 4, g = 4/3',
            'NOR2: N 1, P 4 → input cap 5, g = 5/3',
            'Series stacks cost size, so NAND beats NOR',
          ],
        },
      },
      {
        say: 'Logical effort turns this into a rule of thumb. Delay is g times h plus p. The g is how much worse than an inverter the gate is at driving.',
        board: {
          title: 'Logical effort',
          lines: [
            'd = g·h + p, in units of τ (an inverter’s basic delay)',
            'g = how hard the gate is to drive vs an inverter',
            'h = C_out ÷ C_in, the fanout',
            'p = the gate’s own self-loading: inverter 1, NAND2 2',
          ],
        },
      },
      { say: 'Example: a NAND2 driving three times its input capacitance has d = (4/3)(3) + 2 = 6 τ. An inverter driving four copies of itself: 1·4 + 1 = 5 τ.' },
      { say: 'For a path of gates, the best split gives every stage the same effort, about 4 each. So the stage count is about log base 4 of the total.' },
      {
        check: {
          ask: 'A signal must drive a pad with 256 times the first inverter’s input capacitance. About how many inverter stages give the best delay, at 4× each?',
          replies: ['2', '4', '8', '16'],
          right: 1,
          why: 'Each stage multiplies the drive by about 4. 4 × 4 × 4 × 4 = 256, so four stages. Fewer stages would need bigger steps, and each big step is slower than a stage of 4.',
        },
      },
      {
        lab: {
          title: 'Ring oscillator on the probe station',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a test structure: 25 inverters in a ring, an odd number so it never settles. It oscillates on its own.',
          steps: [
            {
              do: 'Land the probes on supply, ground and the output pad',
              see: 'The scope fills with a clean square wave. The ring is running on its own: each inverter’s delay is passing the edge around the loop.',
            },
            {
              do: 'Read the frequency: 1.00 GHz',
              ask: 'The ring has 25 stages. The edge goes around twice per period, 50 gate delays. What is one gate’s delay?',
              replies: ['20 ps', '40 ps', '1 ns'],
              right: 0,
              why: 'Period = 1 / 1 GHz = 1 ns = 1,000 ps. Period = 2 × 25 × t_pd, so t_pd = 1,000 ÷ 50 = 20 ps.',
            },
            {
              do: 'Raise the supply from 0.8 V to 1.0 V',
              see: 'The frequency climbs, and the supply meter climbs faster. More voltage means the transistors push more current, so the gates switch faster.',
            },
            {
              do: 'Lower the supply to 0.6 V',
              ask: 'What happens to the frequency and to the power at 0.6 V?',
              replies: ['It slows a lot, and power falls a lot', 'It slows down, but the power stays the same', 'It speeds up, because there is less to charge'],
              right: 0,
              why: 'Lower voltage means weaker drive, so delay grows. Power depends on V squared times frequency, so it falls on both counts. Speed and power are traded through the supply.',
            },
          ],
          record: 'In your own words: why is a ring oscillator a good way to measure the speed of a process?',
          after: 'Foundries put rings on every wafer. Their frequency is the first number anyone checks about how fast the chips will be.',
        },
      },
      {
        say: 'Now power. Chips spend it three ways, and in a busy chip the first usually dominates: charging and discharging all those capacitors, dynamic power.',
        board: {
          title: 'Power in a CMOS chip',
          lines: [
            'Dynamic: P = α · C · V² · f',
            'α = fraction of cycles a node switches (activity)',
            'C = total switched capacitance, f = clock frequency',
            'Also: leakage (always on) and short-circuit (brief)',
          ],
        },
      },
      { say: 'Why V squared? Charging C to V takes C·V² from the supply: half is stored, half burned in the transistor. The stored half is lost on the way down.' },
      {
        check: {
          ask: 'A block runs at 1.0 V. Without changing anything else, you lower the supply to 0.9 V. Its dynamic power becomes about:',
          replies: ['90% of before', '81% of before', '100%, because frequency did not change', '73% of before'],
          right: 1,
          why: 'Power goes with V², and 0.9² = 0.81. A 10% voltage cut saves 19% of the power. That squared effect is why designers lower the voltage first.',
        },
      },
      {
        solve: {
          title: 'A block’s dynamic power',
          prompt: 'A block switches 2 nF of total capacitance with activity α = 0.1 at V = 0.8 V and f = 2 GHz. What is its dynamic power, `α·C·V²·f`?',
          answer: 0.256,
          tolerance: 0.005,
          unit: 'watts',
          hints: [
            'Convert units: C = 2 × 10⁻⁹ F and f = 2 × 10⁹ Hz. Their product is 4.',
            'V² = 0.64. So power = 0.1 × 4 × 0.64.',
          ],
          solution: 'C·f = 2×10⁻⁹ × 2×10⁹ = 4. V² = 0.8² = 0.64. P = 0.1 × 4 × 0.64 = 0.256 W.',
          after: 'About a quarter of a watt for one block. A whole chip has many, so a phone processor lives on a power budget.',
        },
      },
      { say: 'The knobs follow the formula. Lower V is strongest. Lower f. Lower C with shorter wires. Lower α with clock gating, which stops idle logic switching.' },
      { say: 'Leakage is the other half: off gates still leak a little, so idle blocks can be powered down. Phones scale voltage and frequency together, constantly.' },
      { say: 'All of it ends as heat. Temperature rise is power times thermal resistance. A 50 W chip at 0.8 °C per watt runs 40 degrees above the air.' },
      {
        explain: {
          ask: 'In your own words: why does cutting the supply voltage by 20% save more power than cutting the clock frequency by 20%?',
          look: ['squared', 'V²', 'frequency', 'linear'],
          model: 'Dynamic power goes with V² times f. A 20% cut in f gives 0.8 times the power, but a 20% cut in V gives 0.8² = 0.64, a saving of 36%. Voltage counts twice, though a lower voltage also slows the gates.',
        },
      },
      { pause: PAUSE },
      { say: 'So speed comes from sizing and voltage, and power from switching and voltage. Next, how a team builds a whole chip around those trade-offs.' },
    ],
    recap: [
      'A gate’s delay is about 0.69·R·C: its on-resistance times the capacitance it drives. Wider transistors drive harder but load their driver.',
      'PMOS is drawn about twice as wide as NMOS because holes are slower. Logical effort, d = g·h + p, ranks gates, and the best stage effort is about 4.',
      'Dynamic power is α·C·V²·f. Voltage has the biggest lever because it is squared; clock gating lowers α.',
      'All power ends as heat: temperature rise is power times thermal resistance.',
    ],
    words: [
      { term: 'propagation delay', means: 'the time for a gate’s output to respond to a change at its input' },
      { term: 'on-resistance', means: 'the resistance of a transistor that is switched on, which sets how fast it charges a load' },
      { term: 'logical effort', means: 'g: how much harder a gate is to drive than an inverter' },
      { term: 'fanout', means: 'how many gate inputs, or how much capacitance, an output has to drive' },
      { term: 'dynamic power', means: 'power spent charging and discharging capacitance: α·C·V²·f' },
      { term: 'activity factor (α)', means: 'the fraction of clock cycles in which a node switches' },
      { term: 'clock gating', means: 'stopping the clock to idle logic so it does not switch' },
      { term: 'thermal resistance', means: 'degrees of temperature rise per watt, in °C per watt' },
    ],
    homework: {
      deed: 'Read a 74HC00 datasheet and compare delay at two supplies',
      how: 'Search for the 74HC00 quad NAND gate datasheet from any maker. Find its propagation delay at two supply voltages (for example 2 V and 4.5 V). Write both numbers and say what happened to the delay and why, then look up its power supply current at rest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'semi302-4',
    title: 'The Design Flow: From Code to Tapeout',
    minutes: 14,
    goals: [
      'Put the steps from hardware code to tapeout in order',
      'Compute setup slack for a path and say how a violation is fixed',
      'Say what a tapeout hands the mask shop, and why it comes last',
    ],
    steps: [
      {
        say: 'Nobody draws a billion gates by hand. Today you see how a team goes from an idea to the file that the mask shop prints, and where the checks come in.',
        board: {
          title: 'SEMI 302 · Lesson 4: The design flow',
          lines: [
            '1. RTL code   2. Verification',
            '3. Synthesis   4. Floorplan and place',
            '5. Clock tree   6. Route',
            '7. Signoff checks   8. Tapeout',
          ],
        },
      },
      { say: 'It starts with code. Designers write the behavior in a hardware description language, Verilog or VHDL, at the register-transfer level, RTL.' },
      {
        say: 'Here is a two-way selector in Verilog. It looks like software, but it describes wires and gates that all exist at once.',
        board: {
          title: 'RTL: a 2-to-1 multiplexer',
          code: 'module mux2 (\n  input  a, b, s,\n  output y\n);\n  assign y = s ? b : a;\nendmodule',
        },
      },
      { say: 'The `assign` line is not an instruction that runs. It is a standing fact: y is b when s is 1, and a otherwise. Registers change only on a clock edge.' },
      { say: 'Before anything is built, the team verifies: simulation with testbenches, and formal proofs. On real projects it is often as much work as the design.' },
      {
        say: 'Then synthesis. A tool turns the RTL into a netlist of standard cells, using your constraints: the clock period it must meet.',
        board: {
          title: 'Synthesis',
          lines: [
            'Input: RTL code + the target clock period',
            'Library: standard cells (NAND, NOR, flip-flops…)',
            'Each cell is pre-drawn, with measured delay and power',
            'Output: a netlist of cells and the wires between them',
          ],
        },
      },
      {
        check: {
          ask: 'What does a synthesis tool produce from the RTL?',
          replies: ['The mask files for the foundry', 'A netlist built from standard cells, sized to meet the clock', 'A layout with every wire already routed', 'A faster version of the testbench'],
          right: 1,
          why: 'Synthesis maps the behavior onto library cells and returns a netlist. Placing and routing come later, and the masks are made only after tapeout.',
        },
      },
      {
        say: 'Next, physical design. The cells are placed in rows inside a floorplan, the clock is distributed, and the wires are routed.',
        board: {
          title: 'Physical design',
          lines: [
            'Floorplan: chip size, big blocks, power grid',
            'Placement: cells into rows, shortest wires',
            'Clock tree: a balanced network of buffers',
            'Routing: metal wires, layer by layer',
          ],
        },
      },
      { say: 'The clock tree matters. The clock must reach every flip-flop at nearly the same instant. A difference in arrival is called skew, and it eats timing.' },
      {
        say: 'Is the chip fast enough? Static timing analysis checks every path without simulating. Two rules matter: setup and hold.',
        board: {
          title: 'Static timing',
          lines: [
            'Setup: data must arrive before the next clock edge',
            'slack = T − t_clk→Q − t_logic − t_setup',
            'Slack ≥ 0 passes. Negative slack is a violation',
            'Hold: data must not change too soon after the edge',
          ],
        },
      },
      {
        check: {
          ask: 'Static timing reports a hold violation on one short path. Which fix works?',
          replies: ['Slow the clock down', 'Make the whole chip bigger', 'Raise the supply voltage', 'Add delay to that short path'],
          right: 3,
          why: 'Hold compares data against the same clock edge, so the period is irrelevant and a slower clock does not help. A setup violation is the one a slower clock fixes. Hold needs delay buffers.',
        },
      },
      { say: 'Then signoff. Wire parasitics are extracted and timing is checked at slow, typical and fast corners, since chips vary. DRC and LVS must pass.' },
      { say: 'When every check is clean, the team tapes out: the final layout goes out as a GDSII or OASIS file. The name dates from layouts sent on magnetic tape.' },
      {
        lab: {
          title: 'A reticle from a mask set',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has a reticle from a mask set: the glass that your layout becomes after tapeout.',
          steps: [
            {
              do: 'Hold the reticle up to the amber lamp',
              see: 'Clear quartz with a chrome pattern, and a thin transparent film stretched over it on a frame: a pellicle that keeps dust out of focus.',
            },
            {
              do: 'Read the markings at its border',
              see: 'Alignment marks and test structures sit around the edge. The chip’s pattern is in the middle, and it is drawn four times larger than it will print.',
            },
            {
              do: 'Check the scale',
              ask: 'A wire prints 40 nm wide on the wafer. With a 4× reduction, how wide is it on the reticle?',
              replies: ['10 nm', '40 nm', '160 nm'],
              right: 2,
              why: 'The lens shrinks the image four times, so the pattern on the reticle is four times larger: 4 × 40 nm = 160 nm.',
            },
            {
              do: 'Look at the case of the whole mask set',
              see: 'One reticle for every layer, stacked in a case. A modern chip needs dozens of them, and a leading-edge set can cost millions of dollars.',
            },
            {
              do: 'Think about errors',
              ask: 'Why do teams spend months simulating and checking before tapeout?',
              replies: ['Because the fab will not accept files earlier', 'Because a bug found after tapeout means new masks and months of fab time', 'Because masks wear out and must be saved'],
              right: 1,
              why: 'A mistake found in silicon needs a respin: new masks, new wafers, another two or three months in the fab. Checking is cheap by comparison.',
            },
          ],
          record: 'In your own words: which check would you trust last before tapeout, and why?',
          after: 'Tapeout is the point of no return. That is why this flow is built out of so many checks.',
        },
      },
      { say: 'After tapeout comes silicon. The fab takes months, then the first chips come back and the lab tests them. SEMI 303 covers that part.' },
      {
        solve: {
          title: 'Setup slack',
          prompt: 'A path runs at 500 MHz. The flip-flop’s clock-to-output is 0.25 ns, the logic takes 1.40 ns and the next flop needs 0.10 ns of setup. What is the setup slack?',
          answer: 0.25,
          tolerance: 0.005,
          unit: 'ns',
          hints: [
            'The period is 1 ÷ 500 MHz = 2 ns.',
            'Slack = T − t_clk→Q − t_logic − t_setup = 2 − 0.25 − 1.40 − 0.10.',
          ],
          solution: 'T = 1 ÷ 500 MHz = 2.00 ns. Slack = 2.00 − 0.25 − 1.40 − 0.10 = 0.25 ns. Positive, so the path passes with 0.25 ns to spare.',
          after: 'Positive slack passes. A team pushes the clock until the worst path in the whole chip sits right at zero.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do designers use standard cells and synthesis instead of drawing every transistor?',
          look: ['library', 'billions', 'automatic', 'reuse', 'verified'],
          model: 'A chip has billions of transistors, too many to draw by hand. Standard cells are drawn and measured once, then tools place and wire them automatically, so the team writes behavior and reuses verified cells.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole route: code, checks, cells, wires, signoff, tapeout. Behind every chip in your pocket is a team that did exactly this. Good work.' },
    ],
    recap: [
      'The flow: RTL code, verification, synthesis, floorplan and placement, clock tree, routing, signoff checks and tapeout.',
      'Synthesis maps RTL onto standard cells under a clock constraint. Static timing checks setup and hold on every path.',
      'Setup slack = period − clock-to-output − logic delay − setup time. Hold violations are fixed by adding delay, not by slowing the clock.',
      'Tapeout sends the final layout, as GDSII or OASIS, to the mask shop. A bug found afterward costs new masks and months.',
    ],
    words: [
      { term: 'RTL', means: 'register-transfer level: code that describes hardware as registers and logic' },
      { term: 'synthesis', means: 'turning RTL into a netlist of standard cells' },
      { term: 'netlist', means: 'a list of cells and the wires that join them' },
      { term: 'static timing analysis', means: 'checking every path’s timing by calculation, without simulation' },
      { term: 'slack', means: 'time to spare on a path; negative slack means a timing violation' },
      { term: 'clock skew', means: 'the difference in when the clock reaches two flip-flops' },
      { term: 'tapeout', means: 'sending the final layout to be made into masks' },
      { term: 'GDSII', means: 'the standard file format for a chip’s final layout' },
    ],
    homework: {
      deed: 'Solve three beginner problems on HDLBits',
      how: 'Open HDLBits, a free site that runs Verilog in your browser. Work the first problems under Getting Started and Verilog Language, such as the simple wire, the inverter and the AND gate. Then find the 2-to-1 multiplexer under Circuits and write the one from class. Write down in a sentence why the code describes hardware, not instructions.',
      link: 'https://hdlbits.01xz.net',
    },
  },
];

export const EXAM = [
  {
    ask: 'In a static CMOS gate, which transistors form the network that connects the output to ground?',
    replies: ['NMOS transistors, because they pass a strong 0', 'PMOS transistors, because they pass a strong 0', 'NMOS and PMOS wired in a loop', 'Resistors that stand in for transistors'],
    right: 0,
    why: 'NMOS passes a strong 0 and stalls on a 1, so NMOS makes the pull-down network. PMOS passes a strong 1 and makes the pull-up.',
  },
  {
    ask: 'A three-input NAND gate is built in static CMOS. How are its transistors arranged?',
    replies: ['Three NMOS in parallel and three PMOS in series', 'Six NMOS in a row', 'Three NMOS in series and three PMOS in series', 'Three NMOS in series and three PMOS in parallel'],
    right: 3,
    why: 'NAND pulls down only when all inputs are 1, so its NMOS are in series. Any one low input should pull up, so its PMOS are in parallel. Six transistors in all.',
  },
  {
    ask: 'A gate computes Y = NOT(A + B·C). How many transistors does its static CMOS version take?',
    replies: ['4', '5', '6', '8'],
    right: 2,
    why: 'Pull-down: NMOS A in parallel with (B in series with C) is 3 NMOS. The dual pull-up is PMOS A in series with (B parallel C), 3 PMOS. Total 6.',
  },
  {
    ask: 'A layout passes the design rule check but fails layout versus schematic. What is the likely problem?',
    replies: ['A wire is too thin for the foundry to print', 'The shapes are printable, but the circuit they form is wired differently from the schematic', 'Two metal lines are too close and will fuse', 'The poly extends too little past the active'],
    right: 1,
    why: 'DRC asks whether the shapes can be printed. LVS asks whether they make the right circuit. A clean DRC with a failed LVS means a printable drawing that is wired wrong.',
  },
  {
    ask: 'With a metal 1 rule of 3 λ width and 3 λ spacing, how many parallel wires fit side by side in a 45 λ channel?',
    replies: ['8', '7', '9', '15'],
    right: 0,
    why: 'N wires need 3N + 3(N − 1) = 6N − 3 λ. N = 8 uses 45 λ and fits exactly. N = 9 needs 51 λ.',
  },
  {
    ask: 'Why is the PMOS in a standard inverter drawn about twice as wide as the NMOS?',
    replies: ['So that the input capacitance is smaller', 'PMOS transistors carry less voltage', 'The n-well takes up extra space', 'Holes move more slowly than electrons, so a wider PMOS is needed to pull up as hard as the NMOS pulls down'],
    right: 3,
    why: 'A PMOS carries current with holes, which are slower than electrons, so at the same width it is weaker. About twice the width makes the rising and falling edges match.',
  },
  {
    ask: 'A signal must drive a load 16 times the first inverter’s input capacitance. With the best stage effort of about 4, how many inverter stages are used?',
    replies: ['1', '4', '2', '16'],
    right: 2,
    why: 'Each stage multiplies the drive by about 4, and 4 × 4 = 16. Two stages, each with an effort of 4.',
  },
  {
    ask: 'A block’s supply drops from 1.2 V to 0.6 V at the same frequency and activity. What happens to its dynamic power?',
    replies: ['It halves', 'It drops to a quarter', 'It stays the same', 'It drops to an eighth'],
    right: 1,
    why: 'Dynamic power goes with V². Half the voltage gives (1/2)² = 1/4 of the power. The gates will also be slower, which is the trade.',
  },
  {
    ask: 'What does logic synthesis hand to the next step of the flow?',
    replies: ['A set of masks', 'The results of the testbench', 'The final GDSII file', 'A netlist of standard cells meeting the clock constraint'],
    right: 3,
    why: 'Synthesis turns RTL into a netlist of library cells under timing constraints. Placement, routing, signoff and tapeout come after it.',
  },
  {
    ask: 'A path has a hold violation but plenty of setup slack. Which change fixes it?',
    replies: ['Raise the clock frequency', 'Lower the clock frequency', 'Add delay on that fast path with buffers', 'Make the logic on the path faster'],
    right: 2,
    why: 'Hold is about data changing too soon after the same edge, so the clock period is irrelevant. The fix is to slow that path with buffers. A faster path would make hold worse.',
  },
];
