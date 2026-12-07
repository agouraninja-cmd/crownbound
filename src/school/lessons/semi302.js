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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'semi302-5',
    title: 'Practice: Any Function at Transistor Level',
    minutes: 13,
    goals: [
      'Turn any inverting function into a pull-down network and its dual pull-up',
      'Build an XOR and count what it costs',
      'Catch a miswired gate by checking every row of its truth table',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the rules from lesson 1. Today you use them on harder gates until the method is automatic, and you check yourself.',
        board: {
          title: 'SEMI 302 · Lesson 5: Practice with gates',
          lines: [
            'A worked case, then one with me, then one alone',
            'The recipe: write NOT(…), build the pull-down, take the dual',
            'XOR: the gate that needs both A and NOT A',
            'The mistakes people really make, and how to catch them',
          ],
        },
      },
      {
        say: 'Here is the recipe. Every step matters, and skipping the first one is the most common slip of all.',
        board: {
          title: 'The recipe',
          lines: [
            '1. Write the function as Y = NOT(something)',
            '2. Pull-down: AND = series, OR = parallel (NMOS)',
            '3. Pull-up: the dual — swap series and parallel (PMOS)',
            '4. Same input letters on both networks',
            '5. Check every row: exactly one network conducts',
          ],
        },
      },
      {
        say: 'A worked case: Y = NOT((A + B) · C), called OAI21. Inside the NOT is an OR of A and B, then an AND with C.',
        board: {
          title: 'Worked case: OAI21, Y = NOT((A + B) · C)',
          lines: [
            'Pull-down: (NMOS A parallel NMOS B) in series with NMOS C',
            'Pull-up: (PMOS A series PMOS B) parallel PMOS C',
            'Row A=1, B=0, C=1: pull-down path A–C closed → Y = 0',
            'Row A=0, B=0, C=1: PMOS A and B both closed → Y = 1',
            '6 transistors',
          ],
        },
      },
      { say: 'Notice the order of thought. I never designed the pull-up from scratch. I wrote the pull-down and flipped it. Faster, and always consistent.' },
      { say: 'Count as you go. Each input letter appears once in each network, so a gate with four input letters has four NMOS and four PMOS: eight in all.' },
      {
        check: {
          ask: 'Your turn. Y = NOT(A · B · C + D). How is its pull-down network built?',
          replies: ['A, B and C in parallel, all in series with D', 'A, B, C and D all in series', 'A, B and C in series, with D in parallel across all three', 'Four NMOS all in parallel'],
          right: 2,
          why: 'The AND of A, B and C is a series chain. The OR with D puts D in parallel with that chain. Its dual pull-up is (A parallel B parallel C) in series with D: 8 transistors.',
        },
      },
      { say: 'Good. That one was yours with my help. The next one is harder, and it is the gate that every adder in every processor depends on.' },
      { say: 'Now a gate that is not in the simple form: XOR. It is 1 when A and B differ. You cannot write it with A and B alone inside a single NOT.' },
      {
        say: 'The trick is to use the inverted inputs too. XOR is 0 exactly when both are 1 or both are 0, and that gives you the pull-down.',
        board: {
          title: 'XOR in static CMOS',
          lines: [
            'Y = A ⊕ B = NOT(A·B + A̅·B̅)',
            'Pull-down: (A series B) parallel (A̅ series B̅)',
            'Pull-up: the dual, (A parallel B) series (A̅ parallel B̅)',
            'Plus two inverters to make A̅ and B̅',
          ],
        },
      },
      {
        solve: {
          title: 'The price of an XOR',
          prompt: 'Build `Y = NOT(A·B + A̅·B̅)` in static CMOS, and make A̅ and B̅ with two inverters inside the cell. How many transistors does the whole XOR cell take?',
          answer: 12,
          unit: 'transistors',
          hints: [
            'The core is an AOI22 with inputs A, B, A̅ and B̅. Count its pull-down and its pull-up.',
            'The core is 4 NMOS + 4 PMOS = 8. Each inverter adds 2.',
          ],
          solution: 'Core: (A series B) parallel (A̅ series B̅) is 4 NMOS, and its dual is 4 PMOS, so 8. Two inverters for A̅ and B̅ add 2 × 2 = 4. Total 12 transistors.',
          after: 'Twelve. That is why adders, full of XORs, get special cells in a library, and why designers count XORs.',
        },
      },
      { say: 'Now the mistakes. I have graded these for years, and the same four come back every term. Learn them now and you will catch them in your own work.' },
      {
        say: 'Read the list. Every one of them gives a gate that looks fine in the drawing and fails on one or two rows of the truth table.',
        board: {
          title: 'Mistakes that really happen',
          lines: [
            'Building the pull-down for Y, not for NOT Y',
            'Copying the pull-down shape into the pull-up (no dual)',
            'PMOS in the pull-down or NMOS in the pull-up',
            'An input missing from one of the two networks',
          ],
        },
      },
      { say: 'The check that catches all four is dull and it works: walk every row. For each input, find which network conducts. Exactly one must, every time.' },
      { say: 'If both conduct, you have a short from supply to ground, called contention. If neither does, the output floats. Either one is a broken gate.' },
      {
        lab: {
          title: 'Debugging a miswired gate',
          at: 0,
          intro: 'Come to the demonstration table. A student wired this board as a NOR2. It fails, and the supply meter tells us something is wrong.',
          steps: [
            {
              do: 'Set A = 0, B = 0',
              see: 'The lamp lights. Y = 1, which is right for a NOR. The supply meter reads almost nothing.',
            },
            {
              do: 'Set A = 1, B = 0',
              see: 'The lamp glows dimly, and the supply meter jumps to several milliamps and stays there.',
            },
            {
              do: 'Diagnose the fault',
              ask: 'The pull-down is right. What wiring of the pull-up explains a dim lamp and a steady current at A = 1, B = 0?',
              replies: ['The two PMOS are in parallel, not in series', 'The two PMOS are in series, as they should be', 'The NMOS for A is missing'],
              right: 0,
              why: 'With PMOS in parallel, B = 0 closes PMOS B, while A = 1 closes NMOS A. Both networks conduct: a supply-to-ground path. The output sits in between, so the lamp is dim.',
            },
            {
              do: 'Rewire the PMOS in series and repeat',
              see: 'At A = 1, B = 0 the lamp is dark and the meter falls back to a trickle. All four rows now match the NOR table.',
            },
          ],
          record: 'In your own words: what did the supply meter tell you that the lamp alone could not?',
          after: 'A steady supply current in CMOS almost always means contention. Test engineers measure it on real chips for exactly that reason.',
        },
      },
      {
        check: {
          ask: 'You check a new gate row by row. On one row, neither the pull-up nor the pull-down conducts. What is wrong?',
          replies: ['Nothing: the output holds its last value safely', 'The output floats, so the networks are not true duals', 'There is a short from supply to ground', 'The gate is just slow on that row'],
          right: 1,
          why: 'In static CMOS exactly one network must conduct on every row. If neither does, the output floats and can drift or pick up noise. The networks are not duals of each other.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you check a transistor-level gate you have just drawn, and what are you looking for?',
          look: ['truth table', 'every row', 'one network', 'short', 'float'],
          model: 'I walk every row of the truth table and find which network conducts. Exactly one must: if both conduct there is a short from supply to ground, and if neither does the output floats. Then I check that the output matches the function.',
        },
      },
      { pause: PAUSE },
      { say: 'Good. Gates on paper are now routine for you. Next lesson we put them in silicon efficiently, with shared diffusion and a stick diagram.' },
    ],
    recap: [
      'Write the function as NOT(…), build the NMOS pull-down from it, then take the dual for the PMOS pull-up.',
      'OAI21 and AOI21 take 6 transistors. XOR built as NOT(A·B + A̅·B̅) takes 12, counting its two inverters.',
      'The common slips: designing for Y not NOT Y, no dual, wrong transistor type, a missing input.',
      'Check every row: exactly one network conducts. Both means contention, neither means a floating output.',
    ],
    words: [
      { term: 'OAI / AOI gate', means: 'OR–AND–Invert or AND–OR–Invert: a compound gate built in one stage' },
      { term: 'XOR', means: 'exclusive OR: 1 when its two inputs differ' },
      { term: 'contention', means: 'both networks conducting at once, a short from supply to ground' },
      { term: 'floating output', means: 'an output tied to neither supply nor ground, so its value is not defined' },
      { term: 'truth table', means: 'a table of the output for every combination of inputs' },
    ],
    homework: {
      deed: 'Design three CMOS gates and prove each row by row',
      how: '1) On paper, draw at transistor level three gates you have not built in class: an OAI22, Y = NOT((A + B) · (C + D)); an AOI211, Y = NOT(A·B + C + D); and a 2-input XNOR. 2) For each, write the full truth table and, on every row, mark which network conducts. 3) Count the transistors of each. 4) Build one of them in the free Falstad circuit simulator with its MOSFETs and switches, and check two rows. Keep a photo of the page and a screenshot.',
      link: 'https://falstad.com/circuit/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'semi302-6',
    title: 'Practice: Stick Diagrams and Shared Diffusion',
    minutes: 13,
    goals: [
      'Sketch a gate as a stick diagram before drawing its layout',
      'Find a common Euler path so each network is one unbroken strip',
      'Estimate a standard cell’s area from its track height and poly pitch',
    ],
    steps: [
      {
        say: 'Lesson 2 drew one inverter. Real cells are packed tight. Today you practice the sketch layout engineers make first, and the trick that saves space.',
        board: {
          title: 'SEMI 302 · Lesson 6: Practice with layout',
          lines: [
            'The stick diagram: layout as colored lines',
            'Shared diffusion: neighbors use one source/drain',
            'The Euler path: one input order for both networks',
            'Cell area from tracks and poly pitch',
          ],
        },
      },
      {
        say: 'A stick diagram is a layout without the sizes. A line for each layer, a cross for each contact. It shows order and connection, not microns.',
        board: {
          title: 'A stick diagram',
          lines: [
            'Vertical lines: poly, one per input',
            'Horizontal bars: active, PMOS on top, NMOS below',
            'Rails top and bottom: VDD and GND in metal 1',
            'An X marks a contact; metal 1 joins the outputs',
          ],
        },
      },
      { say: 'Why sketch first? Because the order of the poly lines decides how much space you need. Get the order right on paper and the layout is easy.' },
      { say: 'Real teams still do this. Before drawing a new cell in a layout tool, an engineer sketches its sticks on paper or a whiteboard in a few minutes.' },
      { say: 'Here is the space saver. Two transistors in series share a node. Put them side by side and that node is one strip of diffusion, with no contact.' },
      {
        say: 'If you can walk through every transistor of a network once, in one go, the whole network is one strip. That walk is called an Euler path.',
        board: {
          title: 'The Euler path',
          lines: [
            'Draw each network as a graph: nodes are wires',
            'Each transistor is an edge labeled by its input',
            'An Euler path uses every edge exactly once',
            'Same input order in both networks → two unbroken strips',
          ],
        },
      },
      {
        say: 'A worked case: Y = NOT(A·B + C), the gate from lesson 1. Try the order C, A, B in both networks and walk it.',
        board: {
          title: 'Worked case: Y = NOT(A·B + C)',
          lines: [
            'Pull-down: GND –C– Y –A– n1 –B– GND',
            'Pull-up: VDD –C– m –A– Y –B– m',
            'Both walks use the order C, A, B',
            'So poly lines go C, A, B: no break in either strip',
          ],
        },
      },
      {
        check: {
          ask: 'A NAND2 has two NMOS in series and two PMOS in parallel. Can both networks be drawn as single unbroken strips with the order A, B?',
          replies: ['No: parallel transistors always need two strips', 'No: series transistors cannot share a node', 'Only if the PMOS is drawn as wide as the NMOS', 'Yes: A then B is an Euler path in both networks'],
          right: 3,
          why: 'Pull-down: GND–A–n1–B–Y. Pull-up: VDD–A–Y–B–VDD, with the two outer ends both on VDD. Each walk uses every transistor once, in the order A, B.',
        },
      },
      { say: 'When no common order exists, the strip must break. A break costs a full gap of active spacing, so the cell grows. That is the thing to avoid.' },
      { say: 'Before you draw, check your sketch by hand against a few rules. Then let the software check the real drawing. Both habits save hours.' },
      {
        lab: {
          title: 'A design rule check on a hand-drawn cell',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has entered a student’s NAND2 layout and will run the design rule check on it.',
          steps: [
            {
              do: 'Run the check',
              see: 'Three markers light up on the screen: one on metal 1 near the output, one where a poly line meets the active edge, and one around a contact.',
            },
            {
              do: 'Zoom in on the poly marker',
              ask: 'The poly ends 1 λ past the edge of the active. Our rule says it must extend at least 2 λ. Why does the rule exist?',
              replies: ['So the gate still covers the channel if the masks shift slightly', 'So the poly has more resistance', 'So the contact fits on top of the gate'],
              right: 0,
              why: 'Layers never align perfectly. If the poly stops right at the edge, a small shift leaves a sliver of uncovered channel that never turns off. The extension is margin for misalignment.',
            },
            {
              do: 'Zoom in on the metal marker',
              see: 'The output strip runs 2 λ from the GND rail. The rule is 3 λ. Mireille drags it up one unit, and that marker clears.',
            },
            {
              do: 'Fix the last error and run it again',
              see: 'The contact was 3 × 3 λ; the rule says exactly 2 × 2. Redrawn, the check runs clean: zero violations.',
            },
          ],
          record: 'In your own words: what are the three errors, and which would have broken a real chip?',
          after: 'Clean DRC, on the first cell of your life. A real cell gets the same run against thousands of rules.',
        },
      },
      {
        say: 'Now area. Standard cells all share one height, counted in metal tracks. The width grows by one poly pitch for every gate line.',
        board: {
          title: 'Cell area, roughly',
          lines: [
            'Height = tracks × metal pitch (9, 7.5 or 6 tracks are common)',
            'Width ≈ poly lines × contacted poly pitch, plus edges',
            'Area = height × width',
            'Fewer breaks in diffusion → fewer pitches → less area',
          ],
        },
      },
      {
        solve: {
          title: 'A NAND2 cell’s area',
          prompt: 'A library is 9 tracks tall, with a metal pitch of 6 λ (3 λ wide + 3 λ space). A NAND2 cell is 3 poly pitches wide, at 8 λ each. What is its area in λ²?',
          answer: 1296,
          unit: 'λ²',
          hints: [
            'Height = 9 × 6 λ. Width = 3 × 8 λ.',
            'Height 54 λ, width 24 λ. Multiply.',
          ],
          solution: 'Height = 9 tracks × 6 λ = 54 λ. Width = 3 × 8 λ = 24 λ. Area = 54 × 24 = 1,296 λ².',
          after: 'In a real kit you read the cell size straight from the library, in microns. This is how you sanity-check it.',
        },
      },
      { say: 'A library offers each gate in several drive strengths, often marked 1, 2 and 4. Stronger cells have wider transistors, so they take more poly pitches.' },
      { say: 'Slips to catch in your sketches: a strip break you did not need, a contact on a shared series node, and inputs in different orders top and bottom.' },
      {
        check: {
          ask: 'A layout puts the NMOS poly lines in order A, B but the PMOS in order B, A. What is the usual result?',
          replies: ['Nothing changes, the order never matters', 'Poly lines must cross or jog, costing area and extra wiring', 'The gate computes a different function', 'The DRC refuses all poly lines'],
          right: 1,
          why: 'Each poly line runs straight through both networks as one input. If the orders differ, lines must jog or extra wiring is needed. The function can stay right, but the cell grows.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, sketch the stick diagram of Y = NOT(A·B + C) with the order C, A, B, and mark where no contact is needed.',
          example: 'Poly lines C, A, B left to right. Top strip: VDD contact, C, node m, A, Y contact, B, m. Bottom: GND, C, Y, A, n1 (no contact), B, GND.',
        },
      },
      { pause: PAUSE },
      { say: 'Your layouts are now tight and checked. Next lesson we make them fast: sizing a whole path with logical effort.' },
    ],
    recap: [
      'A stick diagram shows the layers, their order and contacts, without sizes. Sketch it before you draw.',
      'If one input order is an Euler path of both networks, each network is one unbroken strip of diffusion.',
      'Cell height is tracks × metal pitch; width grows by one poly pitch per gate line, and every break adds more.',
      'DRC errors come from widths, spacings, extensions and enclosures. Each rule is margin for a real printing limit.',
    ],
    words: [
      { term: 'stick diagram', means: 'a layout sketch of lines and contacts that shows order, not size' },
      { term: 'shared diffusion', means: 'two neighboring transistors using one strip of active as a common source or drain' },
      { term: 'Euler path', means: 'a walk through a graph that uses every edge exactly once' },
      { term: 'diffusion break', means: 'a gap where an active strip must stop and restart, costing area' },
      { term: 'track', means: 'one metal routing pitch; a cell’s height is counted in tracks' },
      { term: 'poly pitch', means: 'the center-to-center distance of neighboring gate lines' },
    ],
    homework: {
      deed: 'Sketch stick diagrams for two gates and estimate their area',
      how: '1) On graph paper, find a common Euler path and draw the stick diagram of OAI21 and of AOI22. 2) Mark every contact and every shared node. 3) Count the poly pitches each needs and estimate its area with 9 tracks of 6 λ and an 8 λ poly pitch. 4) Redo both areas for a 7.5-track library with the same metal pitch, and write one line on what the shorter cells save. Keep a photo of your sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'semi302-7',
    title: 'Practice: Sizing a Path with Logical Effort',
    minutes: 14,
    goals: [
      'Compute a path’s effort, best stage count and least delay',
      'Size each gate on the path, working back from the load',
      'Spot the usual errors in a logical effort calculation',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you d = g·h + p for one gate. Today you size a whole path, the way a designer fixes a slow route through a chip.',
        board: {
          title: 'SEMI 302 · Lesson 7: Practice with logical effort',
          lines: [
            'Path effort F = G · B · H',
            'Best stages N ≈ log₄ F; stage effort f = F^(1/N)',
            'Least delay D = N·f + P',
            'Size each gate backward: C_in = g · C_out ÷ f',
          ],
        },
      },
      {
        say: 'Three numbers describe a whole path. G multiplies the gates’ logical efforts. H is the load over the first input. B counts branching.',
        board: {
          title: 'The path numbers',
          lines: [
            'G = g₁ × g₂ × …   (inverter 1, NAND2 4/3, NOR2 5/3)',
            'H = C_load ÷ C_in of the first gate',
            'B = branching: how much drive leaks off the path',
            'P = p₁ + p₂ + …   (inverter 1, NAND2 2, NOR2 2)',
          ],
        },
      },
      { say: 'Branching first, because people forget it. If a gate drives the path and two other equal gates, only a third of its drive stays on the path.' },
      { say: 'So that gate’s branching is 3, and B for the path is the product of every gate’s branching. With no side loads, B is just 1.' },
      { say: 'Then the method has three moves. Find F. Pick N near log base 4 of F. Share F equally, so every stage carries the same effort.' },
      {
        say: 'Worked case. A NAND2 drives an inverter, which drives a load 12 times the NAND2’s input. No branching. Watch every step.',
        board: {
          title: 'Worked case: NAND2 → inverter, H = 12',
          lines: [
            'G = 4/3 × 1 = 4/3;  B = 1;  H = 12',
            'F = 4/3 × 12 = 16;  N = 2 (already given)',
            'f = √16 = 4 per stage',
            'D = 2 × 4 + (2 + 1) = 11 τ',
          ],
        },
      },
      { say: 'Now size it. Start at the load and work back. The inverter’s input is its g times its output load, divided by the stage effort.' },
      {
        solve: {
          title: 'Size the inverter',
          prompt: 'In the worked case the NAND2’s input capacitance is 4 units, so the load is 12 × 4 = 48 units. With f = 4 per stage, what input capacitance should the inverter have? Use `C_in = g × C_out ÷ f`.',
          answer: 12,
          unit: 'units',
          hints: [
            'For an inverter g = 1, and its output drives the 48-unit load.',
            'C_in = 1 × 48 ÷ 4.',
          ],
          solution: 'C_in = g × C_out ÷ f = 1 × 48 ÷ 4 = 12 units. Check the NAND2: (4/3) × 12 ÷ 4 = 4 units, its own input. The sizes close the loop.',
          after: 'The check at the end matters: working back must land on the first gate’s input. If it does not, you slipped somewhere.',
        },
      },
      {
        check: {
          ask: 'A path of inverters drives a load 64 times its first input. How many stages, and what is the least delay?',
          replies: ['2 stages, 18 τ', '3 stages, 15 τ', '4 stages, 16 τ', '6 stages, 18 τ'],
          right: 1,
          why: 'F = 64, and log₄ 64 = 3 stages with f = 4. D = 3 × 4 + 3 × 1 = 15 τ. Two stages need f = 8: D = 16 + 2 = 18 τ. Four stages: f ≈ 2.8, D ≈ 15.3 τ.',
        },
      },
      { say: 'Notice that 3 and 4 stages are close. The best is a broad minimum, which is why a stage effort anywhere from about 3 to 6 is fine in practice.' },
      { say: 'And when the stage count is not a whole number, round to the nearest and recompute f. Do not force a stage effort of exactly 4.' },
      { say: 'Now one on your own. Three different gates, no help from me until you ask for a hint.' },
      {
        solve: {
          title: 'On your own: NAND2 → NOR2 → inverter',
          prompt: 'A path is NAND2, then NOR2, then an inverter, driving a load 27 times the NAND2’s input. No branching. Keep 3 stages. What is the least delay D, in τ? (g: 4/3, 5/3, 1. p: 2, 2, 1.)',
          answer: 16.7,
          tolerance: 0.15,
          unit: 'τ',
          hints: [
            'G = 4/3 × 5/3 × 1 = 20/9. F = G × H = 20/9 × 27 = 60.',
            'f = 60^(1/3) ≈ 3.91. D = 3 × 3.91 + (2 + 2 + 1).',
          ],
          solution: 'G = 20/9, H = 27, B = 1, so F = 60. f = 60^(1/3) ≈ 3.915. P = 2 + 2 + 1 = 5. D = 3 × 3.915 + 5 ≈ 11.74 + 5 = 16.7 τ.',
          after: 'Right. If τ is about 3 ps, as in a recent process, that path takes about 50 ps.',
        },
      },
      {
        say: 'Now the slips I see on homework. Each one gives a number that looks reasonable, which is what makes them dangerous.',
        board: {
          title: 'Slips to catch',
          lines: [
            'Forgetting P, the parasitic delays, in D',
            'Leaving out branching B when a gate feeds two places',
            'Using a NOR’s g for a NAND, or the reverse',
            'Not checking that sizing back lands on the first gate',
          ],
        },
      },
      {
        check: {
          ask: 'A gate on your path also drives a second, identical gate off the path. What happens to the path effort F?',
          replies: ['It doubles, because B = 2 at that gate', 'It halves, because the work is shared', 'It is unchanged, because the second gate is off the path', 'It squares'],
          right: 0,
          why: 'Half the drive goes off the path, so the gate must be twice as strong for the same delay. B = (on-path + off-path) ÷ on-path = 2, and F = G·B·H doubles.',
        },
      },
      { say: 'A last habit: estimate before you calculate. Log base 4 of F tells you the stage count in your head. If your answer is far from that, look again.' },
      {
        explain: {
          ask: 'In your own words: why is adding more stages to a path sometimes faster, even though each stage adds its own delay?',
          look: ['stage effort', 'load', 'parasitic', 'balance'],
          model: 'A big load split over more stages gives each stage a smaller effort, so each is faster. But each stage adds its parasitic delay. The best balance is near a stage effort of 4; too few stages makes each one slow, too many adds parasitics.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now size a path on one page. Next, the budgets that decide whether a whole block meets its clock and its power.' },
    ],
    recap: [
      'Path effort F = G·B·H. The best stage count is about log₄ F, each stage carries f = F^(1/N), and D = N·f + P.',
      'Size from the load backward with C_in = g·C_out ÷ f, and check that you land on the first gate’s input.',
      'Branching multiplies F. The minimum is broad: stage efforts from about 3 to 6 all work.',
      'Common slips: leaving out P or B, using the wrong g, and not checking the result against log₄ F.',
    ],
    words: [
      { term: 'path effort (F)', means: 'the product G·B·H for a whole path of gates' },
      { term: 'path logical effort (G)', means: 'the product of the logical efforts of the gates on a path' },
      { term: 'branching effort (B)', means: 'how much a gate’s drive is shared with gates off the path' },
      { term: 'stage effort (f)', means: 'g·h for one stage; best near 4' },
      { term: 'parasitic delay (p)', means: 'a gate’s delay from its own capacitance, even with no load' },
      { term: 'τ (tau)', means: 'the basic delay unit of a process, used to measure gate delays' },
    ],
    homework: {
      deed: 'Size two gate paths with logical effort in a spreadsheet',
      how: '1) In a free spreadsheet (Google Sheets or LibreOffice), make columns for g, p, B and H. 2) Enter the NAND2 → NOR2 → inverter path from class with H = 27 and check that D comes out near 16.7 τ. 3) Add a second path of your own: four gates of your choice with H = 100. 4) For each, compute F, the best N, f and D, then size every gate backward. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'semi302-8',
    title: 'Practice: Timing and Power Budgets',
    minutes: 14,
    goals: [
      'Find a path’s fastest clock and its setup and hold slack with skew',
      'Speed up a slow path by pipelining it',
      'Add up a block’s dynamic and leakage power against a budget',
    ],
    steps: [
      {
        say: 'Last practice lesson. You will check a block the way a lead engineer does before signing it off: does it meet the clock, and does it fit the power?',
        board: {
          title: 'SEMI 302 · Lesson 8: Timing and power budgets',
          lines: [
            'Fastest clock: T_min = t_clk→Q + t_logic + t_setup',
            'Skew helps setup and hurts hold, or the reverse',
            'Pipelining: cut a long path with a register',
            'Power = dynamic + leakage, against a budget',
          ],
        },
      },
      { say: 'Start with speed. From lesson 4, a register-to-register path must fit in one period. Turn that around and you get the fastest clock the path allows.' },
      {
        solve: {
          title: 'The fastest clock for a path',
          prompt: 'A path has clock-to-Q of 0.08 ns, logic of 0.75 ns and setup of 0.05 ns. Ignoring skew, what is the highest clock frequency it allows, in MHz?',
          answer: 1136,
          tolerance: 6,
          unit: 'MHz',
          hints: [
            'T_min = 0.08 + 0.75 + 0.05 ns.',
            'T_min = 0.88 ns. f_max = 1 ÷ 0.88 ns. 1 ÷ 1 ns is 1,000 MHz.',
          ],
          solution: 'T_min = 0.08 + 0.75 + 0.05 = 0.88 ns. f_max = 1 ÷ 0.88 ns ≈ 1.136 GHz = 1,136 MHz.',
          after: 'About 1.14 GHz. The chip’s clock is set by its worst such path, and there are millions.',
        },
      },
      {
        say: 'Now skew. If the clock reaches the capturing flop later than the launching one, setup gets that much extra time. Hold loses the same amount.',
        board: {
          title: 'Slack with skew (skew = capture clock − launch clock)',
          lines: [
            'Setup slack = T + skew − t_clk→Q − t_logic − t_setup',
            'Hold slack = t_clk→Q + t_logic,min − t_hold − skew',
            'Positive skew: more setup slack, less hold slack',
            'Hold does not depend on T at all',
          ],
        },
      },
      {
        check: {
          ask: 'A short path has clock-to-Q 0.08 ns, minimum logic 0.02 ns, hold 0.03 ns and skew +0.10 ns. What is its hold slack?',
          replies: ['+0.07 ns, passing', '−0.03 ns, a hold violation', '+0.17 ns, passing', 'It depends on the clock period'],
          right: 1,
          why: 'Hold slack = 0.08 + 0.02 − 0.03 − 0.10 = −0.03 ns. Negative, so a violation. A slower clock cannot fix it; a delay buffer on the path or less skew can.',
        },
      },
      { say: 'Read the formulas closely. A skew that helps one check hurts the other, so a clock tree is balanced to keep skew small everywhere.' },
      { say: 'When a path is simply too long for the clock you want, there is a standard cure: pipelining. Cut the logic in two and put a register in the middle.' },
      {
        say: 'You pay once more for clock-to-Q and setup, and you add a cycle of latency. In return, each stage only has half the logic.',
        board: {
          title: 'Pipelining a 2.0 ns path',
          lines: [
            'Before: 0.10 + 2.00 + 0.05 = 2.15 ns → 465 MHz',
            'After: 0.10 + 1.00 + 0.05 = 1.15 ns → 870 MHz',
            'Cost: one more register stage, one cycle of latency',
            'Each result takes 2 cycles, but one finishes every cycle',
          ],
        },
      },
      {
        lab: {
          title: 'A shmoo plot on the probe station',
          at: 2,
          intro: 'Come to the probe station. Jun-ho has a test chip running a self-check at many supply voltages and clock speeds. Each try is pass or fail.',
          steps: [
            {
              do: 'Start the sweep',
              see: 'A grid fills on the screen: voltage up the side, frequency across. Passing points are green, failing points red. The boundary is a ragged diagonal.',
            },
            {
              do: 'Read the corner at 0.75 V',
              ask: 'At 0.75 V the chip passes up to 1.2 GHz and fails above. What is limiting it there?',
              replies: ['Setup timing: the slowest path no longer fits in the period', 'Hold timing, which gets worse as the clock speeds up', 'Leakage, which falls at high speed'],
              right: 0,
              why: 'Faster clocks shrink the period, and setup fails first on the slowest path. Hold does not depend on the period, so a hold failure would show at every frequency.',
            },
            {
              do: 'Raise the supply to 0.9 V',
              see: 'The passing region reaches 1.6 GHz. Stronger drive makes every gate faster, so the worst path fits in a shorter period.',
            },
            {
              do: 'Look at the very bottom rows',
              see: 'At 0.5 V every point fails, even the slowest clock. Below a certain voltage the circuits stop working at all.',
            },
          ],
          record: 'In your own words: what does the edge between green and red on a shmoo plot tell a designer?',
          after: 'Every new chip gets shmooed. The plot sets the voltage and frequency pairs its software is allowed to use.',
        },
      },
      {
        say: 'Now power. A block has a budget, and you add up what it spends. Dynamic power from lesson 3, plus leakage, which flows even when nothing switches.',
        board: {
          title: 'A power budget',
          lines: [
            'Dynamic: α · C · V² · f',
            'Leakage: V × I_leak (always, even when idle)',
            'Total must fit the budget, with margin',
            'Leakage rises steeply with temperature',
          ],
        },
      },
      {
        solve: {
          title: 'Does the block fit its budget?',
          prompt: 'A block switches C = 1.5 nF with α = 0.15 at V = 0.75 V and f = 1.2 GHz. It leaks 40 mA at 0.75 V. What is its total power in watts?',
          answer: 0.1819,
          tolerance: 0.002,
          unit: 'watts',
          hints: [
            'Dynamic: 0.15 × 1.5×10⁻⁹ × 0.75² × 1.2×10⁹. C × f = 1.8.',
            'Dynamic = 0.15 × 1.8 × 0.5625 = 0.1519 W. Leakage = 0.75 × 0.040 = 0.030 W. Add.',
          ],
          solution: 'C·f = 1.5×10⁻⁹ × 1.2×10⁹ = 1.8. V² = 0.5625. Dynamic = 0.15 × 1.8 × 0.5625 = 0.1519 W. Leakage = 0.75 × 0.040 = 0.030 W. Total ≈ 0.182 W.',
          after: 'About 182 mW. Against a 200 mW budget that is about 9 percent margin: tight, but it fits.',
        },
      },
      { say: 'If it had not fit, use the knobs you know: lower the voltage if timing still closes, cut activity with clock gating, or lower the frequency.' },
      { say: 'Watch leakage. In idle mode the clock stops and dynamic power falls to nearly nothing, but leakage keeps flowing.' },
      { say: 'That is why phones switch whole idle blocks off with power gating, and wake them in microseconds when they are needed.' },
      {
        check: {
          ask: 'A block is clock-gated and idle for most of the day. Which part of its power is now the main concern?',
          replies: ['Dynamic power, which still runs at full rate', 'Short-circuit power from switching', 'Leakage, which flows whenever it has power', 'None: a gated block uses nothing'],
          right: 2,
          why: 'Clock gating stops switching, so dynamic power nearly vanishes. Leakage flows as long as the block is powered, so long idle periods call for power gating: switching the supply off.',
        },
      },
      { say: 'Check your own budget work in two ways: the units, nano times giga cancel, and a sanity range. A phone block is milliwatts to watts, never kilowatts.' },
      {
        note: {
          prompt: 'Write the two slack formulas with skew in your notebook, and one line on which fix works for setup and which for hold.',
          example: 'Setup: T + skew − tcq − tlogic − tsetup. Hold: tcq + tmin − thold − skew. Setup: faster logic or a slower clock. Hold: add delay.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit you go to work: a real request from a manager, the real tools, and a result you have to explain.' },
    ],
    recap: [
      'The fastest clock a path allows is 1 ÷ (t_clk→Q + t_logic + t_setup).',
      'Skew that delays the capture clock adds setup slack and takes away hold slack. Hold does not depend on the period.',
      'Pipelining cuts a long path with a register: a faster clock, at the cost of a cycle of latency and more flops.',
      'Total power is dynamic plus leakage. Clock gating cuts dynamic power; only power gating stops leakage.',
    ],
    words: [
      { term: 'f_max', means: 'the highest clock frequency at which every path still meets setup' },
      { term: 'hold slack', means: 'how much later than required data changes after a clock edge; negative is a violation' },
      { term: 'pipelining', means: 'splitting long logic with registers so each stage fits a shorter clock period' },
      { term: 'latency', means: 'how many clock cycles a result takes to come out' },
      { term: 'leakage power', means: 'power lost by transistors that are off but still pass a little current' },
      { term: 'power gating', means: 'switching off the supply to an idle block to stop its leakage' },
      { term: 'shmoo plot', means: 'a grid of pass and fail results over supply voltage and clock frequency' },
    ],
    homework: {
      deed: 'Build a timing and power budget sheet for a block',
      how: '1) In a free spreadsheet, make a timing table for five paths: clock-to-Q, logic delay, setup, skew. Compute setup slack at 1 GHz and f_max for each, and mark the worst. 2) Pipeline the worst one on paper and recompute. 3) Add a power table: C, α, V, f and leakage, and compute total power at 0.9 V and at 0.75 V. 4) Write two sentences on which change you would choose and why. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'semi302-9',
    title: 'On the Job: Writing and Testing RTL',
    minutes: 14,
    goals: [
      'Write a small block in synthesizable SystemVerilog from a one-page spec',
      'Plan a self-checking testbench and catch the common RTL bugs',
      'Report a bug so another engineer can reproduce it',
    ],
    steps: [
      {
        say: 'Unit three is the job. Today you are a new engineer on a chip team, and your lead hands you your first block. Small, but real.',
        board: {
          title: 'SEMI 302 · Lesson 9: Writing and testing RTL',
          lines: [
            'The case: a counter for a sensor block, from a spec',
            'Synthesizable RTL, the way teams write it today',
            'A self-checking testbench and the usual bugs',
            'Result: a bug report and a status note to your lead',
          ],
        },
      },
      { say: 'Your lead, Priya, sends a one-page spec. The sensor block needs a 4-bit counter that counts clock cycles while enabled.' },
      { say: 'She wants the RTL and a testbench by Friday. That is a normal first task: small, clear, and checked by someone senior.' },
      {
        say: 'Read the spec first, and read it twice. Every line of it becomes a line of code and a line of the test plan.',
        board: {
          title: 'The spec (one page, cut down)',
          lines: [
            'Inputs: clk, rst (synchronous, active high), en',
            'Output: count, 4 bits',
            'On each rising clock edge: rst → count = 0',
            'else if en → count = count + 1, wrapping 15 → 0',
            'else → count holds its value',
          ],
        },
      },
      {
        say: 'Here is the RTL. It is SystemVerilog, which most teams use today. Every line maps to one line of the spec.',
        board: {
          title: 'counter4.sv',
          code: 'module counter4 (\n  input  logic       clk, rst, en,\n  output logic [3:0] count\n);\n  always_ff @(posedge clk) begin\n    if (rst)     count <= 4\'d0;\n    else if (en) count <= count + 4\'d1;\n  end\nendmodule',
        },
      },
      { say: 'Two details. Use always_ff for registers and always_comb for logic: the tools then warn you if you write one when you meant the other.' },
      { say: 'And inside a clocked block, assign with <=, the nonblocking arrow. All registers then update together at the edge, the way real flip-flops do.' },
      {
        check: {
          ask: 'Why do teams use nonblocking assignments (<=) in clocked blocks?',
          replies: ['They make the simulation run faster', 'They are needed to get a 4-bit width', 'They stop the synthesis tool from adding flip-flops', 'Every register updates at once, so simulation matches the hardware'],
          right: 3,
          why: 'With <=, every right-hand side is read before any register changes, as real flip-flops all sample at the edge. Blocking = in clocked code can make simulation disagree with the hardware.',
        },
      },
      { say: 'Notice there is no code for the wrap from 15 to 0. A 4-bit sum simply drops its fifth bit, so 15 + 1 is 0. The spec and the hardware agree for free.' },
      {
        solve: {
          title: 'Predict the counter',
          prompt: 'The counter is reset, then `en` is held high for 37 rising clock edges. What value does `count` show after the 37th edge?',
          answer: 5,
          hints: [
            'A 4-bit counter wraps every 16 counts.',
            '37 = 2 × 16 + 5.',
          ],
          solution: 'After reset count = 0. Each edge adds 1 modulo 16. 37 mod 16 = 5, so count = 5.',
          after: 'That is the expected value your testbench will check. Predicting it by hand is the first test of the test.',
        },
      },
      {
        say: 'Now the testbench. It drives the inputs and checks the outputs by itself, so it can run every night without anyone watching waveforms.',
        board: {
          title: 'Test plan for counter4',
          lines: [
            'Reset, then check count = 0',
            'Enable 37 cycles: check 5 (proves the wrap)',
            'Drop en for 3 cycles: check it holds',
            'Reset in the middle of counting: check it clears',
            'Print PASS or FAIL with the cycle and the values',
          ],
        },
      },
      { say: 'The tools have common names. Free: Icarus Verilog and Verilator, with GTKWave for waveforms. Paid: Synopsys VCS, Cadence Xcelium and Siemens Questa.' },
      { say: 'Before simulating, run a lint check, for example verilator --lint-only. It catches width mismatches and accidental latches in seconds.' },
      {
        say: 'These are the RTL bugs that reach review most often. Lint finds some, and a good testbench finds the rest.',
        board: {
          title: 'Common RTL bugs',
          lines: [
            'An if without else in always_comb → an unwanted latch',
            'Mixing = and <= in clocked code',
            'Widths that do not match: 3 bits into 4',
            'A register left out of the reset',
            'A test that prints values but never checks them',
          ],
        },
      },
      {
        check: {
          ask: 'In an always_comb block, an if sets y when sel is 1, and there is no else. What does synthesis build?',
          replies: ['A latch, because y must keep its old value when sel is 0', 'A plain AND gate', 'Nothing: the tool rejects all if statements', 'A flip-flop clocked by sel'],
          right: 0,
          why: 'When sel is 0, the code leaves y unassigned, so y must remember its old value. Memory without a clock is a latch. Give y a value on every path, or a default at the top.',
        },
      },
      { say: 'Say your testbench catches a bug: with en low, count still moves once after a reset. The block owner needs a bug report, written so it can be fixed.' },
      {
        code: {
          title: 'Write the bug report',
          kind: 'write',
          prompt: 'Write a short bug report for the counter: what you did to reproduce it, what you expected, what actually happened, and how bad it is. Use the real values.',
          starter: 'Counter is broken. Please fix.',
          tests: [
            { name: '40 to 130 words', words: [40, 130] },
            { name: 'Says how to reproduce it', uses: 'reproduc|steps', flags: 'i' },
            { name: 'Says what was expected', uses: 'expect', flags: 'i' },
            { name: 'Says what actually happened', uses: 'actual|observed|instead', flags: 'i' },
            { name: 'Names the signal en', uses: '\\ben\\b' },
            { name: 'Gives a number', uses: '\\d' },
          ],
          hints: [
            'Use four short parts: steps to reproduce, expected, actual, severity.',
            'Steps: reset, en = 0, two clock edges. Expected: count stays 0. Actual: count reads 1 after the first edge.',
          ],
          solution: 'Steps to reproduce: run counter4_tb, hold rst high for 2 cycles, then drop rst with en = 0 and give 2 clock edges. Expected: count stays 0. Actual: count reads 1 after the first edge after reset, then holds. Severity: high, because the sensor block would report one extra cycle. Seen in Icarus Verilog with the test at commit a41f.',
          review: 'Can another engineer reproduce it from the steps alone? Expected and actual given with real values, and a severity with a reason.',
          after: 'That report can be fixed without a meeting. That is the standard to aim for.',
        },
      },
      { say: 'Then tell Priya. Lead with status: what passes, what is open, and what you need. Teams track this in a bug tracker such as Jira, and in git commits.' },
      {
        explain: {
          ask: 'In your own words: why should a testbench check its own results, instead of an engineer reading the waveforms?',
          look: ['automatic', 'every run', 'expected', 'regression', 'miss'],
          model: 'A self-checking testbench compares every output to the expected value on every run, so it can rerun after each change as a regression. A person reading waveforms gets tired and misses things, and cannot recheck hundreds of tests every night.',
        },
      },
      { pause: PAUSE },
      { say: 'Your first block is in. Next, the synthesis tool says it is too slow, and you have to close timing.' },
    ],
    recap: [
      'Write RTL straight from the spec: always_ff with <= for registers, always_comb for logic, every output assigned on every path.',
      'Run lint first, then a self-checking testbench that covers reset, normal use, wrap-around and holding.',
      'Free tools: Icarus Verilog, Verilator and GTKWave. Industry: VCS, Xcelium and Questa.',
      'A good bug report gives steps to reproduce, expected and actual values, and how serious it is.',
    ],
    words: [
      { term: 'SystemVerilog', means: 'the hardware description language most chip teams use, an extension of Verilog' },
      { term: 'always_ff / always_comb', means: 'SystemVerilog blocks for clocked registers and for combinational logic' },
      { term: 'nonblocking assignment', means: 'the <= assignment, where all registers update together at the clock edge' },
      { term: 'testbench', means: 'code that drives a design’s inputs and checks its outputs in simulation' },
      { term: 'lint', means: 'a quick automatic check of code for likely mistakes, without running it' },
      { term: 'latch', means: 'a memory element with no clock edge, often built by accident from incomplete logic' },
      { term: 'regression', means: 'rerunning the full set of tests after every change' },
    ],
    homework: {
      deed: 'Write and simulate a 4-bit counter with a self-checking testbench',
      how: '1) Make a free account on EDA Playground. 2) Paste counter4 from class into the design pane. 3) In the testbench pane, write a test that resets, enables 37 cycles and checks count == 5, holds en low for 3 cycles and checks it holds, and prints PASS or FAIL. 4) Run it with Icarus Verilog (add -g2012 to its options if it rejects the SystemVerilog) and open the waveform. 5) Break the design on purpose (take out the reset) and confirm the test fails. Save the share link.',
      link: 'https://www.edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'semi302-10',
    title: 'On the Job: Synthesis and Timing Closure',
    minutes: 14,
    goals: [
      'Write a clock constraint and read a timing report’s worst path',
      'Choose a fix for a setup violation and say what it costs',
      'Report timing status honestly, without hiding a problem in the constraints',
    ],
    steps: [
      {
        say: 'Today’s case: your block went through synthesis and placement, and it fails timing. This happens on every project. Closing it is daily work.',
        board: {
          title: 'SEMI 302 · Lesson 10: Timing closure',
          lines: [
            'The case: −0.12 ns on a 1 GHz multiply-accumulate',
            'Constraints: telling the tools what “fast enough” is',
            'Reading the worst path in a timing report',
            'The fixes, their costs, and the status email',
          ],
        },
      },
      { say: 'Marco, who leads physical design, writes: your multiply-accumulate block has a worst negative slack of −0.12 ns at 1 GHz. Can you fix it by Thursday?' },
      {
        say: 'First, what the tools were told. Timing constraints are written in SDC, a text format every major tool reads. This is the heart of it.',
        board: {
          title: 'Constraints (SDC)',
          code: 'create_clock -name clk -period 1.0 \\\n  [get_ports clk]\nset_clock_uncertainty 0.05 [get_clocks clk]\nset_input_delay 0.2 -clock clk [all_inputs]\nset_output_delay 0.2 -clock clk [all_outputs]',
        },
      },
      { say: 'The period is 1.0 ns, so 1 GHz. Uncertainty holds back 50 ps for jitter and skew. Input and output delay say how much time the neighbors already use.' },
      {
        say: 'Now the report. Every tool prints the worst path the same way: where it starts, where it ends, when data arrives, and when it was required.',
        board: {
          title: 'The worst path, cut down',
          lines: [
            'Startpoint: a_reg (rising clk)  Endpoint: acc_reg',
            'Data arrival time: 1.04 ns',
            'Required: 1.00 − 0.05 uncertainty − 0.03 setup',
            'Slack = required − arrival',
            'WNS = worst slack; TNS = sum of all negative slacks',
          ],
        },
      },
      {
        solve: {
          title: 'Read the slack',
          prompt: 'From the report: period 1.00 ns, clock uncertainty 0.05 ns, setup 0.03 ns, data arrival 1.04 ns. What is the slack in ns? (Give the sign.)',
          answer: -0.12,
          tolerance: 0.004,
          unit: 'ns',
          hints: [
            'Required time = 1.00 − 0.05 − 0.03.',
            'Required = 0.92 ns. Slack = 0.92 − 1.04.',
          ],
          solution: 'Required = 1.00 − 0.05 − 0.03 = 0.92 ns. Slack = required − arrival = 0.92 − 1.04 = −0.12 ns. Negative, so the path fails setup by 120 ps.',
          after: 'Exactly Marco’s number. Always rebuild the slack yourself once; it proves you are reading the report right.',
        },
      },
      { say: 'Timing is checked at corners: process, voltage and temperature. Setup is usually worst at the slow corner, hold at the fast one. Check both.' },
      {
        say: 'Now the fixes. They run from cheap and local to costly and wide. Try them in this order.',
        board: {
          title: 'Fixing a setup violation',
          lines: [
            'Upsize weak cells on the path (stronger drive)',
            'Buffer or reroute long wires',
            'Swap to low-Vt cells: faster, but they leak more',
            'Restructure the logic, or use useful skew',
            'Pipeline: changes the design and its latency',
          ],
        },
      },
      {
        check: {
          ask: 'You swap ten cells on the path to low threshold voltage (low-Vt) versions. The path now passes. What did it cost?',
          replies: ['Nothing: low-Vt cells are better in every way', 'Leakage power, because low-Vt cells leak more when off', 'A clock cycle of latency', 'A new mask set'],
          right: 1,
          why: 'A lower threshold makes a transistor switch on harder and sooner, so it is faster, but it also leaks more when off. Teams limit how many low-Vt cells a block may use.',
        },
      },
      {
        solve: {
          title: 'How many cells to swap',
          prompt: 'The path fails by 0.12 ns. Each cell you upsize on it saves about 0.03 ns. What is the smallest number of cells you must upsize to reach a slack of zero or better?',
          answer: 4,
          unit: 'cells',
          hints: [
            'Divide what you need by what each swap gives.',
            '0.12 ÷ 0.03 = ?',
          ],
          solution: '0.12 ÷ 0.03 = 4. Four upsized cells bring the slack to 0.00 ns, which passes. In practice you take one or two more for margin.',
          after: 'And then you rerun timing, because a bigger cell loads the cell before it. You learned that in lesson 3.',
        },
      },
      { say: 'Upsizing and buffering are local: you can do them yourself in the layout tool, then rerun timing to see what moved.' },
      { say: 'Pipelining is the strongest fix, but it adds a cycle of latency. That changes the design, so the RTL owner and the architect must agree first.' },
      { say: 'The tools: Synopsys Fusion Compiler and PrimeTime, Cadence Genus, Innovus and Tempus. Free and open: Yosys, OpenROAD and OpenSTA.' },
      { say: 'Now ethics. You can make any report clean by marking a path false or loosening a constraint. If the path is real, the chip fails in silicon.' },
      { say: 'Timing exceptions are allowed, and real designs have them. But each one is reviewed, written down and owned by someone who can explain it.' },
      {
        check: {
          ask: 'A colleague suggests marking your failing path as a false path to clear the report before the deadline. What do you do?',
          replies: ['Do it: the report will be clean', 'Do it, and fix it after tapeout', 'Refuse to discuss constraints at all', 'Only if the path truly can never carry data, agreed in review and written down'],
          right: 3,
          why: 'A false path tells the tools to ignore a path. That is right only when the logic can never use it. Hiding a real path makes a chip that fails, so exceptions are reviewed and recorded.',
        },
      },
      {
        note: {
          prompt: 'Write your three-sentence status email to Marco: what you changed, the new slack, and what it cost.',
          example: 'I upsized five cells on the a_reg to acc_reg path. WNS is now +0.02 ns at the slow corner, and hold is clean at the fast corner. Leakage rose about 1 percent.',
        },
      },
      { pause: PAUSE },
      { say: 'Timing is met. Next: the layout has to pass physical checks, and the power grid has to hold up.' },
    ],
    recap: [
      'Constraints in SDC tell the tools the clock period, uncertainty and input and output delays.',
      'Slack = required − arrival. WNS is the worst slack; TNS adds up all negative slack. Check setup and hold at every corner.',
      'Fix setup by upsizing, buffering, low-Vt swaps or restructuring; pipelining changes latency and needs agreement.',
      'Never hide a real path with a false-path exception. Report the new slack and what the fix cost.',
    ],
    words: [
      { term: 'SDC', means: 'Synopsys Design Constraints: the text format for clocks and timing limits' },
      { term: 'WNS', means: 'worst negative slack: the slack of the single worst path' },
      { term: 'TNS', means: 'total negative slack: the sum of negative slack over all failing paths' },
      { term: 'timing closure', means: 'the work of getting every path to meet its timing' },
      { term: 'corner', means: 'one combination of process, voltage and temperature at which timing is checked' },
      { term: 'low-Vt cell', means: 'a cell with lower threshold voltage: faster, but leakier' },
      { term: 'false path', means: 'a path the tools are told to ignore because it can never carry data in use' },
    ],
    homework: {
      deed: 'Synthesize your counter with Yosys and read its cell report',
      how: '1) In EDA Playground, open your counter from last lesson. 2) Choose Yosys as the tool, which synthesizes instead of simulating, and run it. 3) In the log, find the statistics: how many cells and of which kinds (flip-flops, adders, gates). 4) Write down the counts and explain in two sentences why there are exactly 4 flip-flops. 5) Make the counter 8 bits and compare. Save the logs or screenshots.',
      link: 'https://www.edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'semi302-11',
    title: 'On the Job: Physical Signoff and the Power Grid',
    minutes: 14,
    goals: [
      'Work a block through the signoff checklist and say what each check catches',
      'Compute an IR drop and judge it against a budget',
      'Treat a design rule waiver as the foundry’s decision, not your own',
    ],
    steps: [
      {
        say: 'Two weeks to tapeout. Your block meets timing. Now it must pass every physical check, and that list is long. Today you own it.',
        board: {
          title: 'SEMI 302 · Lesson 11: Physical signoff',
          lines: [
            'The case: a block two weeks before tapeout',
            'The signoff checklist, item by item',
            'IR drop and electromigration: the power grid',
            'Waivers, and who may grant them',
          ],
        },
      },
      { say: 'The tapeout lead, Aisha, keeps a checklist for every block. Each line must be clean or have a signed waiver. Here is yours.' },
      { say: 'Every check runs on the final layout, after the last edit. A result from last week does not count, because any change can break something.' },
      {
        say: 'You know DRC and LVS from lesson 2. A real signoff adds several more, each for a different way a chip can fail.',
        board: {
          title: 'The signoff checklist',
          lines: [
            'DRC: every shape printable, including density rules',
            'LVS: the layout is the netlist, nothing more or less',
            'Antenna: no long wire left to charge a bare gate',
            'IR drop and electromigration on power and signals',
            'Timing at every corner, with extracted parasitics',
          ],
        },
      },
      {
        say: 'The antenna rule surprises people. During plasma etching, a long metal wire collects charge. If it ends only on a thin gate oxide, it can damage it.',
        board: {
          title: 'The antenna effect',
          lines: [
            'Happens while the chip is being made, not in use',
            'Long metal tied only to a gate collects plasma charge',
            'Charge through thin gate oxide damages the transistor',
            'Fix: a small diode at the gate, or jump to a higher metal',
          ],
        },
      },
      {
        check: {
          ask: 'The antenna check flags a long metal 2 wire that ends on one gate. Which fix works?',
          replies: ['Make the gate oxide thinner', 'Slow the clock', 'Add a small diode at the gate, or break the wire with a jump to a higher layer', 'Mark it as a false path'],
          right: 2,
          why: 'A diode gives the charge a safe path to the substrate, and a jump up a layer keeps the long piece from connecting to the gate until the very end. The clock and timing exceptions do not matter here.',
        },
      },
      {
        lab: {
          title: 'An LVS mismatch on the screen',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has your block’s LVS results up. It did not come back clean.',
          steps: [
            {
              do: 'Open the summary',
              see: 'The layout has one net fewer than the netlist. Two nets the schematic keeps apart have been merged in the layout: out_q and VDD.',
            },
            {
              do: 'Diagnose the merge',
              ask: 'A signal and the supply have been joined into one net. What is that in silicon?',
              replies: ['A short circuit', 'An open circuit', 'An antenna violation'],
              right: 0,
              why: 'Two nets that should be separate are touching, so the signal is tied to the supply. On a real chip that output could never go low, and the supply would fight its driver.',
            },
            {
              do: 'Highlight the merged net',
              see: 'A via between metal 1 and metal 2 sits where the output wire crosses the power strap. One stray via has joined them.',
            },
            {
              do: 'Delete the via and rerun LVS',
              see: 'The net counts match and the comparison comes back correct. DRC is rerun too, because every edit can break something else.',
            },
          ],
          record: 'In your own words: why did DRC pass while LVS failed?',
          after: 'One via among millions. That is why LVS is never skipped, even on a small change.',
        },
      },
      {
        say: 'Now the power grid. Current flows to every cell through thin metal, and metal has resistance. The supply sags on the way in.',
        board: {
          title: 'IR drop',
          lines: [
            'Drop = current × grid resistance (V = I × R)',
            'Cells see a lower supply, so they get slower',
            'Budget: often about 5 percent of the supply',
            'Fix: wider straps, more vias, more power bumps',
          ],
        },
      },
      {
        solve: {
          title: 'IR drop on a block',
          prompt: 'A block draws 0.8 A from a 0.75 V supply through a grid with an effective resistance of 25 mΩ. What is the IR drop, in millivolts?',
          answer: 20,
          unit: 'mV',
          hints: [
            'V = I × R, with R = 0.025 Ω.',
            '0.8 × 0.025 = 0.020 V. Turn volts into millivolts.',
          ],
          solution: 'V = I × R = 0.8 A × 0.025 Ω = 0.020 V = 20 mV. That is 20 ÷ 750 ≈ 2.7 percent of the supply, inside a 5 percent budget.',
          after: 'Inside budget. Static numbers like this come first; the tools also simulate the sudden surges when many cells switch at once.',
        },
      },
      { say: 'Electromigration is slower and sneakier. Steady current pushes metal atoms along a wire. Over years a thin wire can thin out and break.' },
      { say: 'It gets worse with heat and with narrow wires, and it does not show on the first day. A chip can pass every test and fail in the field years later.' },
      { say: 'So each layer has a current density limit, set by the foundry for a lifetime at a temperature. The tools check every wire against it.' },
      { say: 'The tools you will meet: Siemens Calibre, Synopsys IC Validator and Cadence Pegasus for DRC and LVS. Free: Magic, KLayout and Netgen.' },
      { say: 'Now waivers. Sometimes a rule flags a shape that is known to be fine. A waiver records the exception, and the foundry must approve it.' },
      { say: 'A waiver is a request, not a shortcut. It names the rule, the place, the reason it is safe and who approved it.' },
      {
        check: {
          ask: 'You have one DRC error left the night before tapeout and you think it is harmless. What do you do?',
          replies: ['Waive it yourself and send the files', 'Delete the rule from the deck', 'Document it and ask for a waiver through the tapeout lead and the foundry', 'Say nothing, since one error is rare'],
          right: 2,
          why: 'Only the foundry knows whether a rule can safely be broken in its process. A waiver is a written, approved record. Waiving it alone risks the chip and your team’s trust.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can too much IR drop make a chip fail its timing, even when the timing report was clean?',
          look: ['voltage', 'slower', 'delay', 'supply', 'margin'],
          model: 'Gates under a sagging supply have less voltage to drive their loads, so they switch more slowly. If timing was checked at the full supply, the real paths are slower than reported and can miss setup. So IR drop is checked and timing includes its effect.',
        },
      },
      { pause: PAUSE },
      { say: 'Your block is clean. Send Aisha one line per checklist item: clean with its report date, or the waiver and its owner. Next, the tapeout review.' },
    ],
    recap: [
      'Signoff covers DRC, LVS, antenna, IR drop, electromigration and timing at every corner, all on the final layout.',
      'A merged net in LVS is a short; a missing connection is an open. DRC can pass while LVS fails.',
      'IR drop is I × R and slows gates; keep it inside its budget, often about 5 percent. Electromigration wears wires over years.',
      'A waiver is a documented exception the foundry approves. Never waive a rule on your own.',
    ],
    words: [
      { term: 'signoff', means: 'the final set of checks a design must pass before tapeout' },
      { term: 'antenna effect', means: 'charge collected by long wires during manufacturing that can damage a gate oxide' },
      { term: 'IR drop', means: 'the fall in supply voltage across the resistance of the power grid' },
      { term: 'electromigration', means: 'metal atoms pushed along a wire by current, which can break it over years' },
      { term: 'short / open', means: 'two nets wrongly joined / one net wrongly broken' },
      { term: 'waiver', means: 'a documented, approved exception to a check' },
      { term: 'parasitic extraction', means: 'computing the real resistance and capacitance of the drawn wires' },
    ],
    homework: {
      deed: 'Open a real open-source cell layout and identify its layers',
      how: '1) Install the free KLayout viewer. 2) From the SkyWater SKY130 open PDK’s standard cell library (its documentation links to the files), download the layout (a .gds file) of a 2-input NAND cell, for example sky130_fd_sc_hd__nand2_1. 3) Open it and turn layers on and off to find the poly, the diffusion, the n-well, the contacts and metal 1. 4) Count the transistors and measure the cell’s width and height with the ruler tool. Save a screenshot and write your measurements under it.',
      link: 'https://skywater-pdk.readthedocs.io',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'semi302-12',
    title: 'On the Job: The Tapeout Review',
    minutes: 14,
    goals: [
      'Estimate a block’s area from its cells and placement utilization',
      'Present a block’s status in a tapeout review, risks included',
      'Name the rules on design data: licensed IP, NDAs and U.S. export controls',
    ],
    steps: [
      {
        say: 'Last case of the unit: the tapeout review. Every block owner stands up and says whether the block is ready. Today that is you.',
        board: {
          title: 'SEMI 302 · Lesson 12: The tapeout review',
          lines: [
            'The case: a review meeting the week before tapeout',
            'Area and floorplan: does the block fit?',
            'Status: green, yellow or red, with the evidence',
            'Design data: IP, NDAs and export rules',
          ],
        },
      },
      { say: 'The program manager, Tom, runs the meeting. He has twenty blocks to hear and an hour. Each owner gets three minutes and must be clear.' },
      {
        say: 'First he asks whether your block fits its space on the floorplan. Cells cannot fill every spot: wires and buffers need room between them.',
        board: {
          title: 'Area from utilization',
          lines: [
            'Cell area: the sum of every cell’s size',
            'Utilization = cell area ÷ core area',
            'Typical: about 60 to 80 percent',
            'Core area = cell area ÷ utilization',
          ],
        },
      },
      {
        solve: {
          title: 'Does the block fit?',
          prompt: 'Your block’s cells add up to 0.84 mm², and the team places at 70 percent utilization. What core area does the block need, in mm²?',
          answer: 1.2,
          tolerance: 0.005,
          unit: 'mm²',
          hints: [
            'Core area = cell area ÷ utilization.',
            '0.84 ÷ 0.70 = ?',
          ],
          solution: 'Core area = 0.84 ÷ 0.70 = 1.20 mm². If the floorplan gave the block 1.25 mm², it fits with a little room.',
          after: 'Right. Push utilization too high and the router cannot finish the wires, so teams stay well under 100 percent.',
        },
      },
      {
        say: 'Then status. Most teams use three colors, and each must come with evidence, not feelings.',
        board: {
          title: 'Status in a review',
          lines: [
            'Green: every check clean, with the report dates',
            'Yellow: an open item with a fix and a date',
            'Red: a problem that could stop the tapeout',
            'Always: the numbers, the risk, and what you need',
          ],
        },
      },
      { say: 'Say your block has a clean DRC and LVS, timing met at all corners, and one waiver still waiting on the foundry. That is yellow, not green.' },
      {
        check: {
          ask: 'Your block passes every check except one waiver that the foundry has not approved yet. What status do you give?',
          replies: ['Green, because the error is probably harmless', 'Red, because nothing can be shipped', 'Yellow, naming the waiver, who owns it and the expected date', 'No status until the foundry answers'],
          right: 2,
          why: 'One open item with an owner and a date is yellow. Calling it green hides a risk from the people deciding to spend millions on masks. Red is for a problem that could stop the tapeout.',
        },
      },
      { say: 'If a bug turns up after tapeout, teams can often fix it with an ECO, an engineering change order, using spare cells already placed in the layout.' },
      { say: 'A metal-only ECO changes just the wiring masks, so it costs far less than a full new mask set. That is why designers scatter spare cells.' },
      {
        code: {
          title: 'Your three-minute status',
          kind: 'write',
          prompt: 'Write the status you will read in the review for your block: its color, the evidence, the open item with its owner and date, and what you need.',
          starter: 'Everything looks good I think.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Gives a status color', uses: '\\b(green|yellow|red)\\b', flags: 'i' },
            { name: 'Mentions timing', uses: 'timing|slack', flags: 'i' },
            { name: 'Mentions DRC or LVS', uses: '\\b(DRC|LVS)\\b' },
            { name: 'Gives a date or a day', uses: '\\b(Mon|Tues|Wednes|Thurs|Fri)day\\b|\\d{1,2}/\\d{1,2}', flags: 'i' },
            { name: 'Says what you need', uses: '\\bneed', flags: 'i' },
          ],
          hints: [
            'Open with the color and the reason in one sentence.',
            'Then: timing at all corners, DRC and LVS clean, the waiver with its owner and day, and what you need from the room.',
          ],
          solution: 'MAC block: yellow. Timing is met at all corners, with a worst setup slack of +0.02 ns at the slow corner and hold clean. DRC and LVS are clean as of Tuesday. One open item: a density waiver on metal 3, submitted to the foundry by Aisha, with an answer expected Thursday. I need the floorplan team to confirm the 1.25 mm² region is final.',
          review: 'Clear color first, real evidence with numbers, the open risk with an owner and a date, and a specific request.',
          after: 'Under a minute to read, and nobody has to ask a follow-up question. That is a good status.',
        },
      },
      {
        say: 'Now the rules on the data itself. A chip uses licensed IP, such as processor cores and interface blocks, under contracts and NDAs.',
        board: {
          title: 'Design data: the rules',
          lines: [
            'Licensed IP and foundry kits: under contract and NDA',
            'Keep them on company machines only',
            'U.S. export controls (EAR) may apply',
            'When unsure, ask the compliance team first',
          ],
        },
      },
      { say: 'Never copy licensed IP or a foundry’s design kit to a personal laptop or a public repository. Those files are under contract, and leaks end careers.' },
      { say: 'In the U.S., some chip technology and design software fall under export controls, the Export Administration Regulations.' },
      { say: 'You do not decide what may be shared or shipped abroad. Your company’s compliance team does, and you ask them before you send.' },
      {
        check: {
          ask: 'A friend at another company asks for a copy of your foundry’s design rule manual to help with a hobby project. What do you do?',
          replies: ['Send it, since it only lists rules', 'Decline: it is under NDA, and point them to an open PDK', 'Send a photo of a few pages', 'Post it publicly so everyone can use it'],
          right: 1,
          why: 'A foundry design kit is confidential under NDA. Sharing any part of it breaks the contract. Open PDKs, such as SkyWater SKY130 and GF180MCU, exist so anyone can learn and build legally.',
        },
      },
      { say: 'The good news: open PDKs from SkyWater, GlobalFoundries and IHP let students design real chips, and shared shuttles make small runs affordable.' },
      {
        lab: {
          title: 'The reticle field of a shared shuttle',
          at: 1,
          intro: 'Come back to the lithography bay. Mireille has a reticle from a multi-project wafer run: many teams’ chips on one mask set.',
          steps: [
            {
              do: 'Look at the field under the lamp',
              see: 'The field is a patchwork of rectangles of different sizes, each a different team’s design, with test structures around the edges.',
            },
            {
              do: 'Think about the cost',
              ask: 'Why do universities and startups share one mask set like this?',
              replies: ['The mask set’s cost is split among all the designs on it', 'Shared masks print faster', 'A single design is not allowed on a reticle'],
              right: 0,
              why: 'A mask set is expensive, and a small design fills a small corner. Sharing the field splits the cost, so each team pays for its area.',
            },
            {
              do: 'Find one small square in a corner',
              see: 'Mireille points to a tiny tile. It is a student’s design, on the same wafers as everyone else’s, made with an open PDK.',
            },
          ],
          record: 'In your own words: what does a shared shuttle make possible for a small team?',
          after: 'Programs such as Tiny Tapeout put many small designs on one chip in the same way. Yours could be one of them someday.',
        },
      },
      {
        note: {
          prompt: 'Write the three things a tapeout status must always contain, and one thing you must never do with design data.',
          example: 'Status: a color, the evidence with numbers and dates, and the open risks with owners. Never copy licensed IP or a foundry kit outside the company.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the job, from spec to review. Next unit is your own project: a real block, designed, tested and shown, by you.' },
    ],
    recap: [
      'Core area = cell area ÷ utilization, with utilization usually about 60 to 80 percent.',
      'Give status as green, yellow or red, with numbers, dates, open risks, owners and what you need. Never round yellow up to green.',
      'After tapeout, spare cells and metal-only ECOs can fix small bugs at much lower cost than a full new mask set.',
      'Licensed IP and foundry kits are under NDA; in the U.S., export rules may apply. Open PDKs let anyone learn legally.',
    ],
    words: [
      { term: 'utilization', means: 'the share of a block’s core area filled by cells' },
      { term: 'tapeout review', means: 'the meeting where every block’s readiness is checked before tapeout' },
      { term: 'ECO', means: 'engineering change order: a small, late change to a finished design' },
      { term: 'spare cells', means: 'unused gates placed in a layout so later fixes need only wiring changes' },
      { term: 'NDA', means: 'non-disclosure agreement: a contract to keep information confidential' },
      { term: 'open PDK', means: 'a process design kit published freely, such as SkyWater SKY130' },
      { term: 'multi-project wafer', means: 'a shuttle run that shares one mask set among many designs' },
    ],
    homework: {
      deed: 'Write a one-page tapeout status for your counter block',
      how: '1) Using your counter from lessons 9 and 10, write a one-page status as if for a tapeout review: a color, the test results (which tests pass), the Yosys cell count, and one open item with an owner and a date. 2) Estimate its area: look up the size of a SKY130 flip-flop and a few gates in the open PDK, add them up and divide by 0.7. 3) Add one line on what you would need from the team. Save it as a PDF.',
      link: 'https://skywater-pdk.readthedocs.io',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'semi302-13',
    title: 'Project Plan: Spec Your Own Chip Block',
    minutes: 13,
    goals: [
      'Write a one-page spec for a small digital block: inputs, outputs, states and timing',
      'Size its state register and its timer before writing code',
      'Plan the tests, including the one safety property that must never fail',
    ],
    steps: [
      {
        say: 'Unit four is yours. One block, four sittings, done on your own computer with free tools, and kept. By the end it is designed, tested and shown.',
        board: {
          title: 'SEMI 302 · Lesson 13: Plan your project',
          lines: [
            'The project: a traffic-light controller, as a chip block',
            'Today: the spec, the sizes and the test plan',
            'Next: build it, then check and improve it, then show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'Why a traffic light? It is a real state machine with a timer and a sensor, small enough to finish, and it has a safety rule you can prove.' },
      { say: 'Be clear about one thing. This is a model for learning. It drives no real lamp, and it never will.' },
      { say: 'Real traffic signals are designed by licensed traffic engineers to national standards, and tested far beyond anything we do here.' },
      { say: 'The tools are free: EDA Playground in a browser, or Icarus Verilog, GTKWave and Yosys on your own computer. Git for your history. Nothing to buy.' },
      {
        say: 'Here is the spec, the way a team would write it. A main road and a side road with a car sensor. Main stays green unless a car is waiting.',
        board: {
          title: 'The spec',
          lines: [
            'Inputs: clk (a 10 Hz tick), rst, car (side road sensor)',
            'Outputs: main and side lights, each red, yellow or green',
            'Main green at least 30 s, then only if car = 1',
            'Yellow 3 s, side green 10 s, yellow 3 s, back to main',
            'Reset: main green, timer restarted',
          ],
        },
      },
      {
        say: 'That gives four states, and a transition out of each. Write them as a list before you draw anything.',
        board: {
          title: 'States and transitions',
          lines: [
            'MG (main green) → MY when timer done and car = 1',
            'MY (main yellow) → SG when timer done',
            'SG (side green) → SY when timer done',
            'SY (side yellow) → MG when timer done',
          ],
        },
      },
      {
        check: {
          ask: 'The four states are stored in binary. How many flip-flops does the state register need?',
          replies: ['1', '2', '4', '16'],
          right: 1,
          why: 'Two bits give four codes: 00, 01, 10 and 11. One-hot encoding would use four flip-flops, one per state, in exchange for simpler next-state logic.',
        },
      },
      { say: 'Now the timer. It counts ticks of the 10 hertz clock. The longest wait sets how many bits it needs. Work it out before you code.' },
      {
        solve: {
          title: 'How wide is the timer?',
          prompt: 'The longest wait is the 30-second main green, and the clock ticks at 10 Hz. What is the smallest number of bits a binary counter needs to count that many ticks?',
          answer: 9,
          unit: 'bits',
          hints: [
            '30 s × 10 ticks per second = 300 ticks.',
            '2⁸ = 256 is too few. 2⁹ = 512 is enough.',
          ],
          solution: '30 × 10 = 300 ticks. 8 bits count to 255, too few. 9 bits count to 511. So the timer needs 9 bits.',
          after: 'So you expect 2 + 9 = 11 flip-flops in the finished block. Write that down: synthesis will check you in lesson 15.',
        },
      },
      {
        say: 'Next, the test plan, written before the code. One line in it matters more than all the rest: both roads must never be green at once.',
        board: {
          title: 'Test plan',
          lines: [
            'After reset: main green, side red',
            'No car: main stays green past 30 s',
            'Car: the full cycle MG → MY → SG → SY → MG',
            'Every state and every transition visited',
            'Always: never both green (a checked assertion)',
          ],
        },
      },
      {
        check: {
          ask: 'Which test protects people, and so must run on every single clock cycle of every test?',
          replies: ['That reset gives main green', 'That the side green lasts 10 s', 'That the main and side lights are never both green', 'That the timer has 9 bits'],
          right: 2,
          why: 'Both roads green is the failure that causes crashes. It is written as an assertion that is checked on every cycle, not only at a few chosen moments.',
        },
      },
      {
        lab: {
          title: 'A traffic-light state machine on a lamp board',
          at: 0,
          intro: 'Come to the demonstration table. I have a little lamp board run by a state machine like yours, with a switch for the car sensor.',
          steps: [
            {
              do: 'Reset the board and wait, with no car',
              see: 'Main stays green, side red. Thirty seconds pass, then a minute. Nothing changes: with no car waiting, main keeps the green.',
            },
            {
              do: 'Flip the car switch on',
              see: 'Main turns yellow at once, since 30 s have already passed. Three seconds later main is red and side is green.',
            },
            {
              do: 'Predict the next change',
              ask: 'Side has just turned green and the car switch is off again. What happens next?',
              replies: ['Side stays green until another car comes', 'After 10 s side turns yellow, then main goes green', 'Main turns green at once'],
              right: 1,
              why: 'In the spec, SG leaves when its 10 s timer is done, whatever the sensor says. Then 3 s of yellow, and back to main green.',
            },
            {
              do: 'Watch every change of state for a full cycle',
              see: 'At each change one light goes to yellow or red before the other goes green. There is never a moment with both green.',
            },
          ],
          record: 'In your own words: what are the four states, and what makes each one leave?',
          after: 'That is your whole spec, running. Now it has to become code.',
        },
      },
      {
        say: 'Last, set up the project folder now, so it is tidy from the first day. Employers do look at how a project is organized.',
        board: {
          title: 'The project folder',
          lines: [
            'README.md: the spec, then later the results',
            'rtl/traffic.sv: the design',
            'tb/traffic_tb.sv: the testbench',
            'synth/: the Yosys script and its report',
            'A git repository, committed after every step',
          ],
        },
      },
      { say: 'And the schedule: build next lesson, check and improve the one after, then finish and show.' },
      { say: 'Each step is one homework, about half an hour to forty minutes. Small steps, each one finished and saved, are how real projects get done.' },
      {
        note: {
          prompt: 'Write the one sentence that says what your block does, and the one property it must never break.',
          example: 'My block runs a two-road traffic light that gives the side road a turn only when a car is waiting. It must never show green on both roads at once.',
        },
      },
      { pause: PAUSE },
      { say: 'Your spec is your homework. Next lesson you turn it into SystemVerilog and a testbench.' },
    ],
    recap: [
      'The project: a traffic-light controller block with four states, a 9-bit timer and a car sensor, built with free tools.',
      'Write the spec first: inputs, outputs, states, transitions and times. Size the registers before you code: 2 + 9 = 11 flip-flops.',
      'Write the test plan before the code, with the safety property, never both green, checked on every cycle.',
      'It is a learning model. Real traffic signals are engineered by licensed professionals to national standards.',
    ],
    words: [
      { term: 'state machine', means: 'logic that moves between a fixed set of states on clock edges, by rules' },
      { term: 'spec', means: 'a short document that says exactly what a block must do' },
      { term: 'one-hot encoding', means: 'storing a state with one flip-flop per state, exactly one of them set' },
      { term: 'assertion', means: 'a check in the code that a property holds, reported the moment it fails' },
      { term: 'safety property', means: 'something bad that must never happen, such as both roads green' },
    ],
    homework: {
      deed: 'Write a one-page spec and test plan for your traffic-light block',
      how: '1) Create a folder with README.md, rtl/, tb/ and synth/, and make it a git repository (git init). 2) In README.md write the spec: inputs, outputs, the four states with their transitions, and the times. 3) Draw the state diagram on paper and photograph it into the folder. 4) Write the test plan, with the never-both-green property at the top. 5) Write your predicted flip-flop count. Commit it with a clear message.',
      link: 'https://www.edaplayground.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'semi302-14',
    title: 'Project Build: Write the RTL and the Testbench',
    minutes: 14,
    goals: [
      'Write the state machine and its timer in synthesizable SystemVerilog',
      'Use parameters so tests run fast without changing the design',
      'Write a self-checking testbench with the safety assertion and run it',
    ],
    steps: [
      {
        say: 'Today you build. By the end of your homework, the block will run in simulation and check itself on every cycle.',
        board: {
          title: 'SEMI 302 · Lesson 14: Build it',
          lines: [
            'The state register and next-state logic',
            'The timer, loaded on every change of state',
            'Parameters for the times, short ones for testing',
            'The testbench, with the safety assertion',
          ],
        },
      },
      { say: 'Split the block the standard way: one always_ff for the registers, one always_comb for the next state. You used both in lesson 9.' },
      {
        say: 'Here is the heart of it. An enum names the states, so waveforms show MG and SG instead of 00 and 10.',
        board: {
          title: 'Next-state logic',
          code: 'typedef enum logic [1:0]\n  {MG, MY, SG, SY} state_t;\nstate_t state, next;\nalways_comb begin\n  next = state;          // default: stay\n  case (state)\n    MG: if (done && car) next = MY;\n    MY: if (done)        next = SG;\n    SG: if (done)        next = SY;\n    SY: if (done)        next = MG;\n  endcase\nend',
        },
      },
      {
        check: {
          ask: 'What does the line next = state at the top of the always_comb block prevent?',
          replies: ['A latch, because next now has a value on every path', 'A short circuit between states', 'The timer from counting', 'The reset from working'],
          right: 0,
          why: 'Without a default, a state whose if is false would leave next unassigned, and synthesis would build a latch. The default says: unless a rule fires, stay.',
        },
      },
      {
        say: 'The timer is a down-counter. When the state changes, load it with that state’s time. When it reaches zero, raise done.',
        board: {
          title: 'The timer',
          lines: [
            'On a change of state: load the new state’s time − 1',
            'Otherwise, if not zero: count down by 1',
            'done = (timer == 0)',
            '9 bits, from your plan',
          ],
        },
      },
      { say: 'Do not hard-code 300 for thirty seconds. Make each time a parameter. The real block uses the real times, and the test can pass in tiny ones.' },
      {
        say: 'This is how teams test slow things fast. Same design, different numbers. A test that would take thousands of cycles takes a few dozen.',
        board: {
          title: 'Parameters',
          lines: [
            'parameter int T_MG = 300, T_Y = 30, T_SG = 100',
            'Real block: 10 Hz ticks, so 30 s, 3 s and 10 s',
            'Test: traffic #(.T_MG(6), .T_Y(2), .T_SG(4)) dut (…)',
            'Same logic, so the same bugs show up, sooner',
          ],
        },
      },
      {
        solve: {
          title: 'How long is one full cycle?',
          prompt: 'With the real times and a car always waiting, one full cycle is main green 30 s, yellow 3 s, side green 10 s, yellow 3 s. At 10 Hz, how many clock cycles is that?',
          answer: 460,
          unit: 'cycles',
          hints: [
            'Add the times: 30 + 3 + 10 + 3 seconds.',
            '46 s × 10 ticks per second.',
          ],
          solution: '30 + 3 + 10 + 3 = 46 s. 46 × 10 = 460 clock cycles.',
          after: 'With the test parameters, 6 + 2 + 4 + 2 = 14 cycles. Same states, same transitions, about 33 times faster.',
        },
      },
      { say: 'Now the testbench. It makes a clock, applies reset, drives car, and checks the lights at the moments your test plan names.' },
      { say: 'Use the same short parameters in the testbench copy of the block. Then every check you write lands on an exact, predictable cycle.' },
      {
        say: 'And the safety assertion runs on every clock edge. Simple immediate assertions work in Icarus Verilog with its 2012 option.',
        board: {
          title: 'The safety check, every cycle',
          code: 'always @(posedge clk)\n  assert (!(main_green && side_green))\n    else $error("BOTH GREEN at %0t", $time);',
        },
      },
      {
        check: {
          ask: 'Your test passes, but you never set car = 1 during the run. What do you really know?',
          replies: ['The whole design works', 'Only that main green holds and reset works; SG and SY were never tested', 'That the assertion is wrong', 'That the timer is 9 bits'],
          right: 1,
          why: 'A test only proves what it exercises. Without a car, the machine never leaves MG, so three states and three transitions were never visited. Next lesson you measure that.',
        },
      },
      { say: 'The lights come straight from the state: main green in MG, yellow in MY, red otherwise. Decode them in always_comb, so they change with the state.' },
      { say: 'Commit after each piece works: the design, then the first test, then the full test. Small commits with clear messages show how you work.' },
      { say: 'If a test fails, read the first error only, and open the waveform at that time. Fix one thing, rerun, and commit. Do not fix five things at once.' },
      {
        explain: {
          ask: 'In your own words: why make the times parameters instead of typing 300, 30 and 100 straight into the logic?',
          look: ['parameter', 'test', 'faster', 'same design', 'reuse'],
          model: 'Parameters let the same design run with short times in simulation and real times in the chip. The tests finish in a few dozen cycles but exercise exactly the same logic, and the block can be reused with other times without editing it.',
        },
      },
      { pause: PAUSE },
      { say: 'Build it at home. Next lesson we check how well it is tested, synthesize it, and make it better.' },
    ],
    recap: [
      'Use an enum for the states, always_ff for registers, and always_comb with a default for the next state.',
      'The timer is a down-counter loaded on each change of state; done is timer == 0.',
      'Times are parameters: real values in the block, tiny ones in the test, same logic.',
      'The testbench checks results at planned moments, and an assertion checks never-both-green on every cycle.',
    ],
    words: [
      { term: 'enum', means: 'a SystemVerilog type that gives names to a set of values, such as states' },
      { term: 'parameter', means: 'a named constant of a module that can be set differently for each copy' },
      { term: 'down-counter', means: 'a counter that counts down to zero and then signals that it is done' },
      { term: 'immediate assertion', means: 'an assert statement checked at the moment it runs' },
      { term: 'commit', means: 'a saved snapshot of your files in git, with a message' },
    ],
    homework: {
      deed: 'Write your traffic-light RTL and testbench and run them clean',
      how: '1) In rtl/traffic.sv, write the state register, the next-state logic with a default, the 9-bit timer and the light outputs. 2) In tb/traffic_tb.sv, use short parameter times, apply reset, test with no car, then with a car, and check the lights at each step. 3) Add the never-both-green assertion. 4) Run it in Icarus Verilog (iverilog -g2012) or EDA Playground until it prints PASS. 5) Save a waveform screenshot of one full cycle and commit everything.',
      link: 'https://steveicarus.github.io/iverilog/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'semi302-15',
    title: 'Project Check: Coverage, Synthesis and One Improvement',
    minutes: 14,
    goals: [
      'Measure what your tests cover and prove they can catch a planted bug',
      'Synthesize the block with Yosys and compare the cells to your plan',
      'Make one improvement and show it with numbers',
    ],
    steps: [
      {
        say: 'Your block runs and passes. Today you ask the harder question: how do you know your tests are any good? Then you make the block better.',
        board: {
          title: 'SEMI 302 · Lesson 15: Check and improve',
          lines: [
            'Coverage: did the tests visit everything?',
            'Planted bugs: do the tests catch them?',
            'Synthesis: does the hardware match the plan?',
            'One improvement, measured',
          ],
        },
      },
      { say: 'Start with coverage. Make a table with every state and every transition, and tick each one your tests actually reached.' },
      { say: 'Your waveforms or a print in the testbench will tell you. Industry simulators count coverage for you; by hand works fine for a block this size.' },
      {
        say: 'Your spec has four states and five transitions, if you count staying in MG when no car comes. Every one needs a tick.',
        board: {
          title: 'Coverage table',
          lines: [
            'States: MG, MY, SG, SY',
            'MG stays (no car) · MG → MY · MY → SG',
            'SG → SY · SY → MG',
            'Plus: reset in the middle of each state',
            'Any blank box is a hole in your testing',
          ],
        },
      },
      {
        solve: {
          title: 'Your coverage',
          prompt: 'Your coverage table has 9 items: 4 states and 5 transitions. Your current test reached 4 states and 3 transitions. What percentage of the items is covered?',
          answer: 77.8,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Items reached: 4 + 3 = 7 of 9.',
            '7 ÷ 9 × 100.',
          ],
          solution: 'Reached 4 + 3 = 7 of 9 items. 7 ÷ 9 = 0.778, so 77.8 percent. Two transitions still need a test.',
          after: 'Teams aim for 100 percent of the items that matter, and explain any they cannot reach.',
        },
      },
      { say: 'Next, plant a bug on purpose. Change one line of the design and rerun. If every test still passes, your tests could not see that bug.' },
      {
        say: 'Try these three. Each is a real mistake, and a good test catches each one. Put the line back after each try.',
        board: {
          title: 'Bugs to plant',
          lines: [
            'SY goes to SG instead of MG',
            'MG leaves on done alone, ignoring car',
            'Side green turns on in MY as well as in SG',
            'Each should make a test or the assertion fail',
          ],
        },
      },
      {
        check: {
          ask: 'You plant a bug and every test still passes. What does that tell you?',
          replies: ['The bug is harmless', 'The tests have a hole: add one that sees the bug', 'The simulator is broken', 'The design is now correct'],
          right: 1,
          why: 'A planted bug that survives shows behavior no test looks at. Add a check that fails on it, then remove the bug and make sure the new test passes.',
        },
      },
      { say: 'Now synthesis. Run Yosys on your design: read it, synthesize it, and print its statistics. Three commands.' },
      {
        say: 'Look first at the flip-flop count. You predicted it in lesson 13. If the tool disagrees, find out why before you go on.',
        board: {
          title: 'Synthesis with Yosys',
          code: 'read_verilog -sv rtl/traffic.sv\nsynth -top traffic\nstat',
        },
      },
      {
        lab: {
          title: 'Reading a synthesis report',
          at: 1,
          intro: 'Come to the lithography bay. Mireille has a student’s traffic block synthesized, with the report on her screen.',
          steps: [
            {
              do: 'Find the flip-flop count',
              ask: 'The plan said 2 state bits and a 9-bit timer. The report shows 13 flip-flops. What should you suspect first?',
              replies: ['Extra registers the design did not need, such as registered outputs', 'A broken synthesis tool', 'That 13 is always the answer'],
              right: 0,
              why: 'Two more flip-flops means something is stored that the plan did not expect. Here, main_green and side_green were assigned inside always_ff, so each got a register.',
            },
            {
              do: 'Move the light outputs into always_comb and rerun',
              see: 'The report now shows 11 flip-flops, as planned. The lights are decoded straight from the state, with no extra delay.',
            },
            {
              do: 'Read the total cell count',
              see: 'About fifty cells in all: the flip-flops, the timer’s decrement logic, a compare for zero and a little decoding for the lights.',
            },
          ],
          record: 'In your own words: why is it useful to predict the flip-flop count before you synthesize?',
          after: 'A prediction turns a report full of numbers into a quick yes or no. That is a habit worth keeping for life.',
        },
      },
      { say: 'Now one improvement. Pick one, measure before and after, and write down both numbers. An improvement without numbers is only an opinion.' },
      {
        say: 'Good choices for this block. Each one is small, and each one is the kind of change real teams make.',
        board: {
          title: 'Pick one improvement',
          lines: [
            'Add a pedestrian button with its own walk state',
            'Try one-hot encoding and compare the cell count',
            'Close the coverage holes and reach 100 percent',
            'Share the timer’s load logic to save cells',
          ],
        },
      },
      {
        check: {
          ask: 'You switch from binary to one-hot state encoding. What do you expect in the report?',
          replies: ['Fewer flip-flops and more logic', 'No change at all', 'Two more flip-flops, often with simpler next-state logic', 'The timer disappears'],
          right: 2,
          why: 'One-hot uses one flip-flop per state, 4 instead of 2. In exchange each state is a single bit, so the logic that decodes it is often simpler. Measure to see which wins here.',
        },
      },
      { say: 'Whichever you pick, rerun every test and the synthesis after the change. An improvement that breaks a test is not an improvement.' },
      { say: 'Last, ask someone to review your code, a friend who codes or an online forum. Fresh eyes find what you stopped seeing.' },
      {
        note: {
          prompt: 'Write your improvement as a before-and-after line with numbers.',
          example: 'Before: 7 of 9 coverage items and 52 cells. After: 9 of 9 items with two new tests; cells unchanged at 52.',
        },
      },
      { pause: PAUSE },
      { say: 'Your block is tested, measured and better. Next lesson you finish it and learn to show it.' },
    ],
    recap: [
      'Coverage is a table of every state and transition: any blank box is a hole in your testing.',
      'Plant a bug on purpose: if no test fails, add the test that would have caught it.',
      'Synthesize with Yosys (read_verilog -sv, synth, stat) and compare the flip-flop count to your plan.',
      'Make one improvement and record it with numbers, before and after.',
    ],
    words: [
      { term: 'coverage', means: 'how much of a design’s behavior the tests actually exercised' },
      { term: 'mutation testing', means: 'planting a small bug on purpose to see whether the tests catch it' },
      { term: 'Yosys', means: 'a free, open-source logic synthesis tool' },
      { term: 'cell count', means: 'how many library cells a synthesized design uses' },
      { term: 'code review', means: 'another person reading your code to find problems before it is final' },
    ],
    homework: {
      deed: 'Measure coverage, plant three bugs, synthesize and improve your block',
      how: '1) Make the coverage table in README.md and tick what your tests reach; add tests until every box is ticked. 2) Plant the three bugs from class one at a time, record which test caught each, and restore the line. 3) Run Yosys (read_verilog -sv, synth -top traffic, stat) and save the report in synth/. 4) Compare the flip-flop count with your prediction. 5) Make one improvement and write its before-and-after numbers. Commit.',
      link: 'https://yosyshq.net/yosys/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'semi302-16',
    title: 'Project Finish: Document, Show and What Next',
    minutes: 13,
    goals: [
      'Write a README that lets a stranger run and trust your project',
      'Describe the project in a résumé bullet and a one-minute interview story',
      'Choose your next step in chip design',
    ],
    steps: [
      {
        say: 'Last lesson. The block works. Now you make it something another person can read, run and trust, and you learn to talk about it.',
        board: {
          title: 'SEMI 302 · Lesson 16: Finish and show',
          lines: [
            'The README: what, how to run, results, limits',
            'Publishing: what may go public, and what may not',
            'A résumé bullet and a one-minute story',
            'What to learn next',
          ],
        },
      },
      { say: 'A hiring engineer will spend about a minute on your project. The README is what they read. Write it for that minute.' },
      {
        say: 'Here is the order that works. Put the results near the top, because that is what a reader wants to know first.',
        board: {
          title: 'The README',
          lines: [
            'One line: what the block does',
            'Results: tests passing, coverage, cells, flip-flops',
            'How to run: the exact commands, copy and paste',
            'Design: the spec, the state diagram, the I/O table',
            'Limits: what it does not do, and what you would add',
          ],
        },
      },
      { say: 'Include the waveform screenshot of a full cycle, and the coverage table. A picture of the machine working is worth more than a paragraph.' },
      { say: 'Write the limits honestly. It is a learning model, it has not been made in silicon, and its timer assumes a perfect 10 hertz tick.' },
      { say: 'Honesty reads as skill. An engineer who knows the limits of a design is one a team can trust with a bigger one.' },
      {
        say: 'Now publishing. Your own code may go on GitHub. Some things may never go public, and a reviewer will notice if they do.',
        board: {
          title: 'Public or not',
          lines: [
            'Yes: your own RTL, tests, scripts, reports',
            'Yes: files from open PDKs, under their licenses',
            'No: any employer’s or school’s confidential files',
            'No: foundry kits or IP under NDA',
            'Add a license file, such as MIT or Apache 2.0',
          ],
        },
      },
      {
        check: {
          ask: 'You did an internship and want to add one of that company’s cells to your public repository to make it look bigger. What is right?',
          replies: ['Add it, since you worked on it', 'Add it without the company’s name', 'Rename it and add it', 'Leave it out: it belongs to the company, likely under NDA'],
          right: 3,
          why: 'Work done for an employer belongs to the employer, and leaking it can break your contract and the law. Describe the kind of work in words; publish only your own.',
        },
      },
      {
        say: 'Now the résumé. One bullet: a strong verb, what you built, the tools, and a number. Numbers are what make a bullet believable.',
        board: {
          title: 'A strong bullet',
          lines: [
            'Verb: designed, verified, synthesized',
            'What: a traffic-light controller state machine',
            'Tools: SystemVerilog, Icarus Verilog, Yosys, git',
            'Number: 100 percent coverage, 11 flip-flops, cells',
          ],
        },
      },
      {
        solve: {
          title: 'The number for your bullet',
          prompt: 'Your improvement cut the block from 52 cells to 44. By what percentage did you reduce the cell count?',
          answer: 15.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The saving is 52 − 44 = 8 cells.',
            '8 ÷ 52 × 100.',
          ],
          solution: 'Saving = 52 − 44 = 8 cells. 8 ÷ 52 = 0.154, so a 15.4 percent reduction. Always divide by the starting value.',
          after: 'Say “cut cell count 15 percent” in the bullet. Rounded, true and easy to remember.',
        },
      },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project: a strong verb, what you built, the tools, and at least one number.',
          starter: 'Responsible for a traffic light project.',
          tests: [
            { name: '18 to 45 words', words: [18, 45] },
            { name: 'Names the language', uses: 'Verilog' },
            { name: 'Names a tool', uses: 'Yosys|Icarus|Verilator|EDA Playground', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Starts with a strong verb', uses: '^\\s*(Designed|Built|Verified|Wrote|Created|Developed|Implemented|Synthesized)\\b' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start with Designed or Verified, never with Responsible for.',
            'Designed and verified a … in SystemVerilog; self-checking testbench with … percent coverage; synthesized with Yosys to … cells.',
          ],
          solution: 'Designed and verified a traffic-light controller in SystemVerilog, with a self-checking testbench and safety assertion reaching 100% state and transition coverage; synthesized it with Yosys to 44 cells, cutting the cell count 15%.',
          review: 'A strong first verb, the real thing built, the tools by name, and numbers that are true.',
          after: 'That bullet would hold up in an interview, because every word of it is something you did and can explain.',
        },
      },
      { say: 'In an interview, tell it as a story: situation, task, action, result. One minute, no more.' },
      { say: 'The best part of the story is usually a bug your own tests caught, and what you did about it.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer is strongest?',
          replies: ['I did a traffic light. It works.', 'I read about state machines in a textbook.', 'My planted-bug test showed a hole, so I added a test and reached full coverage', 'It is like what real companies do, but smaller.'],
          right: 2,
          why: 'It is specific, it shows you checked your own work, and it ends in a measurable result. Interviewers remember a real problem you found and fixed.',
        },
      },
      { say: 'What next? Programs such as Tiny Tapeout put small designs like yours onto real shared chips, made with open PDKs.' },
      { say: 'It costs money, so it is optional. Check its site for the current shuttle, the price and the dates.' },
      { say: 'To learn more: the free OpenROAD flow takes RTL all the way to a layout, on an open PDK such as SKY130.' },
      { say: 'The textbook CMOS VLSI Design by Weste and Harris is the standard next read. And then SEMI 303, where chips get tested and packaged.' },
      {
        note: {
          prompt: 'Write your next step: one thing you will build or learn next, and by when.',
          example: 'Next I will run my traffic block through the OpenROAD flow on SKY130 and look at its layout in KLayout, by the end of next month.',
        },
      },
      { pause: PAUSE },
      { say: 'You built a chip block the way the industry does: spec, code, tests, synthesis, review. That is real skill. I am proud of this work. Well done.' },
    ],
    recap: [
      'The README puts results first, then exact commands, the design, and honest limits.',
      'Publish only your own work and open-PDK files under their licenses; never an employer’s files or anything under NDA.',
      'A résumé bullet has a strong verb, what you built, the tools and a true number. Tell it in an interview as a short story.',
      'Next steps: Tiny Tapeout, the OpenROAD flow, the Weste and Harris textbook, and SEMI 303.',
    ],
    words: [
      { term: 'README', means: 'the front page of a project that says what it is and how to run it' },
      { term: 'open-source license', means: 'a file that says how others may use your code, such as MIT or Apache 2.0' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'Tiny Tapeout', means: 'a program that puts many small designs onto one shared chip' },
      { term: 'OpenROAD', means: 'a free, open-source flow that turns a netlist into a chip layout' },
    ],
    homework: {
      deed: 'Publish your project with its README and write your résumé bullet',
      how: '1) Finish README.md: one-line summary, results, the exact commands to run the tests and synthesis, the spec and state diagram, the coverage table, a waveform screenshot and the limits. 2) Add a license file. 3) Push the repository to GitHub (or export the README as a PDF). Check that nothing in it belongs to anyone else. 4) Write your résumé bullet and a one-minute STAR story. 5) Show the project to one real person and note one question they asked.',
      link: 'https://tinytapeout.com',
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
  {
    ask: 'A static CMOS XOR is built as NOT(A·B + A̅·B̅), with two inverters inside the cell to make A̅ and B̅. How many transistors does it take?',
    replies: ['8', '12', '6', '16'],
    right: 1,
    why: 'The core is an AOI22: 4 NMOS and 4 PMOS, so 8. The two inverters add 4 more. Forgetting the inverters gives 8.',
  },
  {
    ask: 'Checking a new gate row by row, you find one input where both the pull-up and the pull-down conduct. What is wrong?',
    replies: ['There is contention: a path from supply to ground, so the networks are not duals', 'The output floats on that row', 'Nothing, as long as the output reads correctly', 'The gate is only slow on that row'],
    right: 0,
    why: 'In static CMOS exactly one network conducts on every row. Both at once is a short from supply to ground, called contention. Neither would leave the output floating.',
  },
  {
    ask: 'A path of inverters drives a load 64 times its first input capacitance. With the best number of stages, what is its least delay D = N·f + P?',
    replies: ['12 τ', '18 τ', '15 τ', '64 τ'],
    right: 2,
    why: 'F = 64, so N = log₄ 64 = 3 and f = 4. P = 3 × 1 = 3. D = 3 × 4 + 3 = 15 τ. Leaving out P gives 12 τ.',
  },
  {
    ask: 'A path has clock-to-Q 0.10 ns, logic 2.00 ns and setup 0.05 ns. A register is placed so each half has 1.00 ns of logic. About what clock can it now reach?',
    replies: ['465 MHz', '1 GHz', '500 MHz', '870 MHz'],
    right: 3,
    why: 'Each stage needs 0.10 + 1.00 + 0.05 = 1.15 ns, and 1 ÷ 1.15 ns ≈ 870 MHz. Before pipelining it was 2.15 ns, about 465 MHz. The cost is a cycle of latency.',
  },
  {
    ask: 'A block is clock-gated and idle most of the time. Which technique stops most of the power it still uses?',
    replies: ['Raising the clock frequency', 'Power gating: switching off its supply to stop leakage', 'Upsizing its cells', 'Adding hold buffers'],
    right: 1,
    why: 'Clock gating already stopped the switching, so dynamic power is near zero. What remains is leakage, which flows whenever the block has power. Only switching the supply off stops it.',
  },
  {
    ask: 'In an always_comb block, an if assigns y only when sel is 1, with no else and no default. What does synthesis build?',
    replies: ['An AND gate', 'A flip-flop clocked by sel', 'A latch, so y can keep its old value', 'Nothing: the code is rejected'],
    right: 2,
    why: 'When sel is 0 the code leaves y unassigned, so y must remember its value. Memory without a clock edge is a latch. A default assignment at the top prevents it.',
  },
  {
    ask: 'A timing report shows: period 1.00 ns, clock uncertainty 0.05 ns, setup 0.03 ns, data arrival 1.04 ns. What is the slack?',
    replies: ['+0.04 ns', '−0.04 ns', '−0.12 ns', '+0.12 ns'],
    right: 2,
    why: 'Required = 1.00 − 0.05 − 0.03 = 0.92 ns. Slack = required − arrival = 0.92 − 1.04 = −0.12 ns, a setup violation. Ignoring uncertainty and setup gives −0.04.',
  },
  {
    ask: 'A block draws 0.8 A through a power grid with an effective resistance of 25 mΩ. What is the IR drop, and why does it matter?',
    replies: ['20 mV, and it slows the gates that see the lower supply', '2 mV, and it does not matter', '20 mV, and it only raises leakage', '200 mV, and it damages the gate oxide'],
    right: 0,
    why: 'V = I × R = 0.8 × 0.025 = 0.020 V = 20 mV. Gates under a sagging supply drive more weakly, so they switch more slowly and paths can miss timing.',
  },
  {
    ask: 'A block’s cells add up to 0.84 mm², and the team places at 70 percent utilization. What core area does the block need?',
    replies: ['0.59 mm²', '0.84 mm²', '1.54 mm²', '1.20 mm²'],
    right: 3,
    why: 'Core area = cell area ÷ utilization = 0.84 ÷ 0.70 = 1.20 mm². Multiplying instead of dividing gives 0.59, smaller than the cells themselves.',
  },
  {
    ask: 'In your project you plant a bug, sending SY to SG instead of MG, and every test still passes. What should you do?',
    replies: ['Add a test that checks the SY to MG transition, then restore the line', 'Keep the bug, since the tests pass', 'Raise the coverage goal and change nothing else', 'Synthesize again'],
    right: 0,
    why: 'A planted bug that survives shows behavior no test checks. Add a test that fails on the bug, restore the design, and confirm the new test passes on the real block.',
  },
];
