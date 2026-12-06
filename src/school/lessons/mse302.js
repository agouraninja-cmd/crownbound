// MSE 302 — Phase Diagrams & Heat Treatment. Professor Mei-Ling Tsuchiya, the Process Lab, in
// the Crucible Hall. Sixteen lessons in four units and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'mse302-1',
    title: 'Reading binary phase diagrams',
    minutes: 13,
    goals: [
      'Say what a phase diagram shows and read phases off it',
      'Use a tie line and the lever rule to find the amount of each phase',
      'Recognize a eutectic and explain why solder uses one',
    ],
    steps: [
      {
        say: "Welcome to Phase Diagrams. A phase diagram is a map. Given a recipe and a temperature, it tells you what the material is, solid, liquid or both.",
        board: {
          title: 'Reading Phase Diagrams',
          lines: [
            'Axes: composition (wt%) and temperature',
            'Phases and the lines between them',
            'Tie line and the lever rule',
            'The eutectic, and why solder uses one',
          ],
        },
      },
      { say: "A phase is a region of the material with one structure and one composition. Ice and water in a glass are two phases of the same compound." },
      {
        say: "Alloys add a second axis. A binary diagram mixes two elements. Left edge is pure A, right edge is pure B, and the height is temperature.",
        board: {
          title: 'The map',
          lines: [
            'x-axis: composition, weight percent of B',
            'y-axis: temperature',
            'Liquidus: above it, all liquid',
            'Solidus: below it, all solid',
            'Between them: liquid and solid together',
          ],
        },
      },
      {
        say: "Simplest case: copper-nickel. Both are FCC with nearly the same atom size, so they dissolve in each other in every proportion. One solid phase, alpha.",
      },
      {
        check: {
          ask: 'A copper-nickel alloy sits at a point between the liquidus and the solidus. What is it?',
          replies: ['A mixture of liquid and solid alpha', 'Fully liquid', 'Fully solid', 'Two different solids'],
          right: 0,
          why: 'Between liquidus and solidus a two-phase region applies. The alloy is partly liquid and partly solid, which is why alloys freeze across a range of temperatures, not at one.',
        },
      },
      {
        say: "In a two-phase region, draw a horizontal tie line through your point. Its ends give each phase's composition. The lever rule then gives the amounts.",
        board: {
          title: 'Tie line and lever rule',
          lines: [
            'C0 = alloy overall;  CL = liquid;  Cα = solid alpha',
            'W_α = (C0 − CL) ÷ (Cα − CL)',
            'W_L = (Cα − C0) ÷ (Cα − CL)',
            'Take the arm on the OTHER side, divide by whole tie line',
            'W_α + W_L = 1',
          ],
        },
      },
      {
        say: "Example. Copper with 35 weight percent nickel at 1250 °C. Reading the tie line: liquid has 31.5 percent nickel and the solid has 42.5.",
        board: {
          title: 'Worked example, Cu-Ni at 1250 °C',
          lines: [
            'C0 = 35,  CL = 31.5,  Cα = 42.5   (wt% Ni)',
            'W_α = (35 − 31.5) ÷ (42.5 − 31.5) = 3.5 ÷ 11 = 0.32',
            'W_L = (42.5 − 35) ÷ 11 = 0.68',
            'So 32% solid, 68% liquid',
            'Check: 0.32 + 0.68 = 1',
          ],
        },
      },
      { say: "Why the other side? Think of a seesaw. The alloy is the pivot. The phase nearer the pivot weighs more, so its lever arm is the short one." },
      { say: "Always check your answer. Each fraction must lie between zero and one, and the two must add to one. If not, you flipped an arm." },
      { pause: "Any questions about the lever rule? It is the one calculation you will use all semester, so ask now." },
      {
        say: "Now a different map. Lead and tin dissolve in each other only a little. The liquid forms a V between two solids, with a special point at its bottom.",
        board: {
          title: 'The eutectic',
          lines: [
            'Tin-lead solder: eutectic near 61.9 wt% Sn, 183 °C',
            'The eutectic is the lowest melting composition',
            'Reaction on cooling:  L → α + β  at one temperature',
            'Phase rule at constant pressure:  F = C − P + 1',
            'Eutectic point: 2 − 3 + 1 = 0, no freedom: one temperature',
          ],
        },
      },
      { say: "That is why electronics solder was 63 percent tin: it melts and freezes sharply, with no mushy range. Most solder today is lead-free." },
      { say: "Off the eutectic, an alloy first freezes some primary phase. The leftover liquid then reaches the eutectic composition and freezes last." },
      {
        check: {
          ask: 'An alloy at exactly the eutectic composition cools through the eutectic temperature. What happens?',
          replies: ['All liquid freezes at one temperature into α + β', 'It freezes gradually over a range', 'Nothing; it stays liquid', 'It becomes a single new solid'],
          right: 0,
          why: 'At the eutectic composition the liquid transforms entirely at one temperature into two solids, alpha plus beta, usually as fine layers. Off the eutectic, freezing takes a range.',
        },
      },
      {
        lab: {
          title: 'Cooling curves of solder',
          at: 1,
          intro: "Come to the furnace. Esther melts three samples with a thermocouple in each and logs temperature against time as they cool.",
          steps: [
            {
              do: 'Cool pure tin',
              see: 'The temperature falls steadily, then holds flat at 232 °C for a few minutes while the tin freezes, then falls again. A pure metal freezes at a single temperature.',
            },
            {
              do: 'Cool 63/37 tin-lead solder',
              see: 'This is the eutectic. It falls, then holds flat at 183 °C as it freezes completely to α + β, and then falls again. One plateau, no slushy range.',
            },
            {
              do: 'Cool 50/50 tin-lead solder',
              see: 'The curve bends sharply near 215 °C, where the first solid forms, and keeps falling more slowly. Then it flattens at 183 °C as the leftover liquid freezes as eutectic.',
            },
            {
              do: 'Read the 50/50 curve',
              ask: 'Between 215 °C and 183 °C the 50/50 alloy is...',
              replies: ['Part liquid and part solid', 'Fully liquid', 'Fully solid'],
              right: 0,
              why: 'Above the liquidus it is liquid. Below the eutectic temperature it is solid. In between, solid grows in a liquid, a pasty mix that a plumber can wipe into a joint.',
            },
          ],
          record: 'In your own words: how does a cooling curve tell you whether an alloy is at the eutectic composition?',
          after: 'Cooling curves are one of the oldest ways to draw a phase diagram. You just read the raw data.',
        },
      },
      {
        solve: {
          title: 'The lever rule in copper-nickel',
          prompt: 'At a lower temperature, a Cu-Ni alloy with C0 = 36 wt% Ni has a tie line that gives liquid CL = 30 and solid Cα = 45 wt% Ni (illustrative numbers). What fraction of the alloy is solid alpha? Two decimals.',
          answer: 0.4,
          tolerance: 0.01,
          hints: [
            'W_α = (C0 − CL) ÷ (Cα − CL).',
            '(36 − 30) = 6 and (45 − 30) = 15. Divide.',
          ],
          solution: 'W_α = (36 − 30) ÷ (45 − 30) = 6 ÷ 15 = 0.40. The rest, 0.60, is liquid.',
        },
      },
      {
        solve: {
          title: 'Lever rule below the eutectic',
          prompt: 'A tin-lead alloy with 40 wt% Sn is just below 183 °C. Take the tie line ends as α = 19 wt% Sn and β = 97 wt% Sn. What fraction is α? Two decimals.',
          answer: 0.73,
          tolerance: 0.01,
          hints: [
            'W_α = (Cβ − C0) ÷ (Cβ − Cα), so use the far end of the tie line.',
            '(97 − 40) = 57 and (97 − 19) = 78. Divide.',
          ],
          solution: 'W_α = (97 − 40) ÷ (97 − 19) = 57 ÷ 78 = 0.73. So 73% α and 27% β. (Tie line ends vary a little between sources.)',
          after: 'Alloy 40 is near the α end, so most of it is α. That is the seesaw again.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you find the amount of each phase from a tie line?',
          example: 'Draw a horizontal tie line through the alloy point. The fraction of one phase is the distance from the alloy to the OTHER phase’s end, divided by the whole tie line.',
        },
      },
      { say: "Next we put iron and carbon on this same kind of map. That one diagram explains nearly everything about steel." },
    ],
    recap: [
      'A binary phase diagram shows which phases exist at each composition and temperature; liquidus and solidus bound the pasty region.',
      'Draw a horizontal tie line; its ends give the phase compositions, and W_α = (C0 − CL) ÷ (Cα − CL).',
      'At a eutectic, the liquid freezes at a single temperature into two solids, L → α + β, with zero degrees of freedom.',
      'Cooling curves show plateaus at freezing; an off-eutectic alloy freezes over a range, ending at the eutectic plateau.',
    ],
    words: [
      { term: 'phase', means: 'a region of material with uniform structure and composition' },
      { term: 'liquidus', means: 'the line above which the alloy is entirely liquid' },
      { term: 'solidus', means: 'the line below which the alloy is entirely solid' },
      { term: 'tie line', means: 'a horizontal line in a two-phase region whose ends give each phase’s composition' },
      { term: 'lever rule', means: 'the method to find the fraction of each phase from the tie line' },
      { term: 'eutectic', means: 'the lowest-melting composition, where liquid becomes two solids at one temperature' },
    ],
    homework: {
      deed: 'Find a binary phase diagram online and do a lever-rule problem',
      how: 'Search for a copper-nickel or lead-tin phase diagram (a materials textbook or the University of Cambridge DoITPoMS site). Pick an alloy and temperature in a two-phase region, draw a tie line, read the compositions, and compute the phase fractions. Check that they add to one.',
      link: 'https://www.doitpoms.ac.uk/tlplib/phase-diagrams/index.php',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'mse302-2',
    title: 'The iron-carbon system and steel',
    minutes: 13,
    goals: [
      'Name ferrite, austenite, cementite and pearlite and where each forms',
      'Classify a steel as hypoeutectoid, eutectoid or hypereutectoid',
      'Use the lever rule to find the pearlite fraction of a steel',
    ],
    steps: [
      {
        say: "Steel is iron with a little carbon, and that little carbon is everything. The iron-carbon diagram is the most important phase diagram in engineering.",
        board: {
          title: 'The Iron-Carbon System',
          lines: [
            'Ferrite, austenite, cementite',
            'The eutectoid: 0.76 wt% C at 727 °C',
            'Pearlite',
            'Steels below ~2.1% C; cast irons above',
          ],
        },
      },
      {
        say: "Three phases do the work. Iron changes structure with heat, and carbon, a small atom, tucks into gaps. How much fits depends on the structure.",
        board: {
          title: 'Phases of the Fe-C system',
          lines: [
            'Ferrite (α): BCC iron; holds at most 0.022 wt% C',
            'Austenite (γ): FCC iron; holds up to 2.14 wt% C at 1147 °C',
            'Cementite (Fe₃C): iron carbide, 6.67 wt% C, hard and brittle',
            'Austenite exists only at high temperature (plain steel)',
          ],
        },
      },
      { say: "Why can FCC hold so much more carbon? Its gaps are bigger than BCC's, even though it is denser. Recall interstitial gaps from MSE 301." },
      {
        say: "Cool 0.76 percent carbon austenite slowly to 727 °C. Ferrite cannot hold it, so it splits into two solids at once: the eutectoid reaction.",
        board: {
          title: 'The eutectoid reaction',
          lines: [
            'γ (0.76% C)  →  α (0.022% C) + Fe₃C (6.67% C)',
            'Occurs at 727 °C, a single temperature',
            'The product is thin alternating plates: pearlite',
            'Like a eutectic, but solid turning into two solids',
          ],
        },
      },
      {
        check: {
          ask: 'What is the difference between a eutectic and a eutectoid reaction?',
          replies: ['Eutectic starts from a liquid; eutectoid starts from a solid', 'Eutectic is faster', 'Eutectoid happens only in steel', 'They are identical'],
          right: 0,
          why: 'Both turn one phase into two at a single temperature. A eutectic starts from liquid (L → α + β); a eutectoid starts from a solid (γ → α + Fe₃C).',
        },
      },
      { say: "Slow cooling matters here. The diagram describes equilibrium: cooling so slowly that atoms have time to finish every change." },
      {
        say: "Under a microscope pearlite looks like a fingerprint: soft ferrite plates alternating with hard cementite plates. It is strong and fairly tough.",
      },
      {
        say: "Now classify steels by carbon. Less than 0.76 percent carbon is hypoeutectoid. Exactly 0.76 is eutectoid. More than that is hypereutectoid.",
        board: {
          title: 'Steels by carbon content',
          lines: [
            'Hypoeutectoid:   0.022 – 0.76% C   ferrite + pearlite',
            'Eutectoid:       0.76% C           all pearlite',
            'Hypereutectoid:  0.76 – 2.14% C    cementite + pearlite',
            'Cast iron: more than ~2.1% C (eutectic at 4.3%)',
            'Low C < 0.25,  medium 0.25–0.60,  high > 0.60',
          ],
        },
      },
      { say: "The word 'carbon' hides a lot. Ordinary steel is iron plus well under two percent carbon, with traces of manganese and others. Alloy steels add more." },
      { say: "Plain carbon steels are numbered. A 1040 steel has 0.40 percent carbon: the last two digits are hundredths of a percent." },
      {
        say: "Cool a hypoeutectoid steel slowly and soft ferrite forms first, along the grain boundaries. At 727 °C the leftover austenite turns to pearlite.",
        board: {
          title: 'Pearlite fraction, 0.40% C steel',
          lines: [
            'Just below 727 °C: ferrite α and pearlite',
            'Pearlite came from austenite with 0.76% C',
            'W_pearlite = (C0 − 0.022) ÷ (0.76 − 0.022)',
            '  = (0.40 − 0.022) ÷ 0.738 = 0.51',
            'So about 51% pearlite, 49% proeutectoid ferrite',
          ],
        },
      },
      { say: "Between roughly 790 and 727 °C, a 0.40% C steel is part ferrite, part austenite. Only at 727 °C does the leftover austenite turn to pearlite." },
      { pause: "Any questions about how this lever rule works? The tie line runs from 0.022 to 0.76, because those are the two phases' compositions at 727 degrees." },
      {
        check: {
          ask: 'A slowly cooled steel has 0.95 wt% C. What does its microstructure show at room temperature?',
          replies: ['Pearlite with cementite along the grain boundaries', 'Pearlite with ferrite along the grain boundaries', 'All ferrite', 'All pearlite'],
          right: 0,
          why: 'At 0.95% C the steel is hypereutectoid, so excess carbon leaves austenite first as cementite on the boundaries. The rest becomes pearlite at 727 °C.',
        },
      },
      {
        lab: {
          title: 'Three steels under the microscope',
          at: 0,
          intro: "Come to the demonstration table. Esther set out three polished, etched steel slides under the microscope. Real steels, real structure.",
          steps: [
            {
              do: 'Look at the 0.2% C slide',
              see: 'Mostly light, clean ferrite grains, with dark patches of pearlite sitting between them. Esther estimates about a quarter of the area is dark.',
            },
            {
              do: 'Check against the lever rule',
              ask: 'The lever rule for 0.20% C gives what pearlite fraction?',
              replies: ['About 24%', 'About 76%', 'About 50%'],
              right: 0,
              why: '(0.20 − 0.022) ÷ 0.738 = 0.24. The microscope and the diagram agree: roughly a quarter pearlite, three quarters ferrite.',
            },
            {
              do: 'Look at the 0.8% C slide',
              see: 'The whole field is pearlite, fine parallel stripes of light ferrite and dark cementite. No plain ferrite grains. This is the eutectoid steel.',
            },
            {
              do: 'Look at the 1.2% C slide',
              see: 'Pearlite grains outlined by a thin bright network. The network is cementite that formed first, on the grain boundaries.',
            },
            {
              do: 'Pick the hardest',
              ask: 'Which slide shows the hardest slowly cooled steel?',
              replies: ['The 1.2% C one, with the most cementite', 'The 0.2% C one, with the most ferrite', 'They are equal'],
              right: 0,
              why: 'More carbon means more hard cementite, so more hardness. The price is ductility: a cementite network on the boundaries also makes it brittle.',
            },
          ],
          record: 'In your own words: how can you tell a low-carbon steel from a high-carbon one under a microscope?',
          after: 'The picture and the diagram match. That is the whole point: the map predicts the microstructure.',
        },
      },
      {
        solve: {
          title: 'Pearlite in a 0.30% carbon steel',
          prompt: 'A 0.30 wt% C steel is cooled slowly to just below 727 °C. Use `W = (C0 − 0.022) ÷ (0.76 − 0.022)` for the fraction that is pearlite. Give two decimals.',
          answer: 0.38,
          tolerance: 0.01,
          hints: [
            'C0 − 0.022 = 0.30 − 0.022 = 0.278.',
            'The tie line is 0.76 − 0.022 = 0.738. Divide 0.278 by 0.738.',
          ],
          solution: 'W_pearlite = (0.30 − 0.022) ÷ (0.76 − 0.022) = 0.278 ÷ 0.738 = 0.377 ≈ 0.38. The rest, about 0.62, is proeutectoid ferrite.',
          after: 'More carbon, more pearlite, more strength. That is the dial a steelmaker turns first.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what pearlite is and how it forms.',
          look: ['727', 'austenite', 'ferrite', 'cementite', 'layers'],
          model: 'Pearlite is layers of ferrite and cementite. It forms when austenite with about 0.76% carbon cools to 727 °C and splits, by the eutectoid reaction, into ferrite and cementite.',
        },
      },
      { say: "So steel's structure depends on carbon and on cooling. Next, how fast it cools, and what happens when it cools faster than the diagram assumes." },
    ],
    recap: [
      'Ferrite is BCC iron with at most 0.022% C; austenite is FCC iron holding up to 2.14% C; cementite Fe₃C is 6.67% C.',
      'The eutectoid at 0.76% C and 727 °C turns austenite into pearlite, layers of ferrite and cementite.',
      'Steels below 0.76% C are hypoeutectoid, above it hypereutectoid; above about 2.1% C the alloy is cast iron.',
      'For a hypoeutectoid steel the pearlite fraction is (C0 − 0.022) ÷ (0.76 − 0.022).',
    ],
    words: [
      { term: 'ferrite', means: 'BCC iron, soft, holding very little carbon' },
      { term: 'austenite', means: 'FCC iron that dissolves much more carbon; stable only at high temperature in plain steel' },
      { term: 'cementite', means: 'Fe₃C, a hard brittle iron carbide' },
      { term: 'pearlite', means: 'layers of ferrite and cementite formed by the eutectoid reaction' },
      { term: 'eutectoid', means: 'one solid turning into two other solids at a single temperature' },
      { term: 'hypoeutectoid / hypereutectoid', means: 'steels with less / more carbon than the eutectoid 0.76% C' },
    ],
    homework: {
      deed: 'Work out the microstructure of three steels you can name',
      how: 'Look up the carbon content of three things: a nail (mild steel, about 0.1–0.2% C), a typical spring or hammer (about 0.5–0.7%), and a file or razor (about 1%). For each, say hypo-, hyper- or eutectoid, and for the hypoeutectoid ones compute the pearlite fraction with the lever rule.',
      link: 'https://www.doitpoms.ac.uk/tlplib/phase-diagrams/iron-carbon.php',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'mse302-3',
    title: 'Nucleation, growth and microstructure',
    minutes: 13,
    goals: [
      'Explain nucleation and growth, and why undercooling matters',
      'Read a TTT diagram for steel and name what forms at each cooling rate',
      'Describe martensite and why a fast quench makes steel hard',
    ],
    steps: [
      {
        say: "The phase diagram says what is stable. It does not say how fast the change happens. Time and cooling rate decide what you actually get.",
        board: {
          title: 'Nucleation, Growth, Microstructure',
          lines: [
            'A new phase starts as a tiny nucleus',
            'It then grows, if atoms can reach it',
            'Cooling rate sets the microstructure',
            'TTT diagrams and martensite',
          ],
        },
      },
      { say: "Every phase change takes two steps: nucleation, the new phase's first tiny cluster, then growth. A change the diagram allows may still not happen." },
      {
        say: "A nucleus costs energy: it creates a surface. Only above a critical size does growth pay off. That radius shrinks the further you undercool.",
        board: {
          title: 'Critical nucleus',
          lines: [
            'r* = 2γ·T_m ÷ (ΔH_f · ΔT)',
            'γ = surface energy,  ΔH_f = energy released per volume',
            'ΔT = undercooling below the transition temperature',
            'Larger ΔT  →  smaller r*  →  many more nuclei',
          ],
        },
      },
      { say: "Clean water can stay liquid below zero for lack of a nucleus. Dust, a scratch or a grain boundary gives one a head start: heterogeneous nucleation." },
      {
        check: {
          ask: 'A melt is cooled much farther below its freezing point before it solidifies. What happens to the grain size?',
          replies: ['Grains are finer, since more nuclei form', 'Grains are coarser', 'No change', 'Only one grain forms'],
          right: 0,
          why: 'Deeper undercooling makes a smaller critical nucleus and a flood of nuclei. Many nuclei growing into each other leave many small grains, which means a stronger metal.',
        },
      },
      { say: "Grain size follows the same logic. Cast a metal cold and fast against a mold wall and you get fine grains at the surface, coarse ones inside." },
      {
        say: "Growth needs atoms to move, and that needs heat. So there is a trade: cold favors nucleation, hot favors diffusion. The fastest change lies between.",
        board: {
          title: 'Why the C-shaped curve',
          lines: [
            'Just below the transition: few nuclei, atoms move fast',
            'Far below: many nuclei, but atoms barely move',
            'Overall rate peaks at a middle temperature: the nose',
            'Plot time to transform vs temperature: a letter C',
            'This plot is the TTT diagram',
          ],
        },
      },
      {
        say: "For eutectoid steel the nose sits near 550 °C, at about a second. Above it austenite makes pearlite. Below it, a finer structure called bainite.",
        board: {
          title: 'TTT of eutectoid steel (0.8% C)',
          lines: [
            '727 °C down to ~550 °C:  pearlite',
            '  high T: coarse and soft;  near nose: fine and harder',
            '~550 °C down to ~250 °C:  bainite (fine, tough)',
            'Nose at ~550 °C and about 1 second',
            'Below ~250 °C start (Ms): martensite, if you got there fast',
          ],
        },
      },
      { say: "Quench from 800 °C faster than the nose and the austenite has no time to make pearlite. It survives to a low temperature, then does something sudden." },
      { say: "Martensite plates grow at a large fraction of the speed of sound. The start temperature depends mostly on composition." },
      {
        say: "At the martensite start temperature, a few hundred degrees C, the lattice shears over in a flash. No atoms diffuse. Carbon is trapped in the cell.",
        board: {
          title: 'Martensite',
          lines: [
            'Diffusionless shear of the lattice, nearly instant',
            'Carbon is stuck inside a distorted BCC: BCT',
            'Very hard (about 65 HRC at 0.8% C) and brittle',
            'Needs a cooling rate faster than the nose',
            'More carbon means harder, up to a point',
          ],
        },
      },
      { say: "Cool more slowly and you get bainite or fine pearlite. Real parts cool unevenly, so skin and core may end up with different structures." },
      { pause: "Any questions on TTT diagrams? Keep one picture in your head: a C-curve, and a line you must pass left of the nose." },
      {
        check: {
          ask: 'A thin steel bar is plunged in water from 800 °C and cools through 550 °C in well under a second. What forms?',
          replies: ['Martensite', 'Coarse pearlite', 'Fine pearlite', 'Bainite'],
          right: 0,
          why: 'Missing the nose of the C-curve means no time for pearlite or bainite. The austenite lives on to the martensite start temperature and shears into martensite.',
        },
      },
      {
        lab: {
          title: 'A supercooled hot pack',
          at: 0,
          intro: "Come to the demonstration table. Esther holds a sealed pouch of sodium acetate solution at room temperature: nucleation in your palm.",
          steps: [
            {
              do: 'Feel the pouch',
              see: 'The pouch is clear liquid at room temperature, though the salt would normally freeze solid at about 58 °C. It is far below its freezing point and still liquid. It is undercooled.',
            },
            {
              do: 'Flex the little metal disc',
              see: 'Click. A white spot appears at the disc and spreads across the pouch like frost across a window. The whole pouch turns solid in a few seconds.',
            },
            {
              do: 'Feel the pouch again',
              ask: 'The pouch is now warm, about 54 °C. Where did the heat come from?',
              replies: ['Freezing releases latent heat', 'From the click of the disc', 'Friction between the crystals'],
              right: 0,
              why: 'Freezing releases energy, called the heat of fusion. The liquid had stored it while undercooled. All at once, nucleation and growth let it out as warmth.',
            },
            {
              do: 'Explain why the click was needed',
              ask: 'Why did the liquid stay liquid until the disc clicked?',
              replies: ['It had no nucleus to start growth; the disc made some', 'It was too warm', 'The salt had to dissolve first'],
              right: 0,
              why: 'Nuclei must form before crystals can grow. The click releases tiny seeds, and growth then races through. Steel does the same, with grains and boundaries in place of the pouch.',
            },
          ],
          record: 'In your own words: how are nucleation and growth different, and which one did the click start?',
          after: 'To reset it, you boil the pouch to dissolve every seed. Metallurgists do something similar when they re-melt a casting.',
        },
      },
      {
        solve: {
          title: 'The critical nucleus',
          prompt: 'Use `r* = 2γ·Tm ÷ (ΔHf·ΔT)` with surface energy γ = 0.2 J/m², Tm = 1800 K, ΔHf = 1.8×10⁹ J/m³ and undercooling ΔT = 200 K. Illustrative numbers near iron. Find r* in nanometers.',
          answer: 2,
          tolerance: 0.05,
          unit: 'nm',
          hints: [
            'Top: 2 × 0.2 × 1800 = 720. Bottom: 1.8×10⁹ × 200 = 3.6×10¹¹.',
            '720 ÷ 3.6×10¹¹ = 2.0×10⁻⁹ m. That is 2 nanometers.',
          ],
          solution: 'r* = (2 × 0.2 × 1800) ÷ (1.8×10⁹ × 200) = 720 ÷ 3.6×10¹¹ = 2.0×10⁻⁹ m = 2 nm. Double ΔT and r* drops to 1 nm.',
          after: 'Two nanometers is a cluster of only a few thousand atoms. That is a nucleus.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does a faster cooling rate make a steel harder?',
          example: 'Faster cooling skips the high-temperature structures like pearlite, which need time for atoms to diffuse. Past a critical rate the austenite becomes martensite, which is much harder.',
        },
      },
      { say: "Now you can read the clock. Next time we use it to plan heat treatments on purpose." },
    ],
    recap: [
      'A phase change needs nucleation (a critical nucleus) and growth; deeper undercooling gives a smaller nucleus and finer grains.',
      'Transformation rate peaks at a middle temperature, which makes the C-shaped curve of a TTT diagram.',
      'In eutectoid steel, pearlite forms above about 550 °C, bainite below it, and martensite only if cooling beats the nose.',
      'Martensite is a diffusionless, carbon-trapped structure: very hard and brittle.',
    ],
    words: [
      { term: 'nucleation', means: 'the formation of the first tiny clusters of a new phase' },
      { term: 'undercooling', means: 'how far below the equilibrium transition temperature a material is cooled' },
      { term: 'TTT diagram', means: 'time-temperature-transformation chart showing how fast a phase forms at each temperature' },
      { term: 'bainite', means: 'a fine, tough steel structure that forms between pearlite and martensite temperatures' },
      { term: 'martensite', means: 'a hard, brittle steel phase made by a diffusionless shear on fast cooling' },
      { term: 'hardness (HRC)', means: 'resistance to denting, measured on the Rockwell C scale for steel' },
    ],
    homework: {
      deed: 'Watch a nucleation demo and explain it in writing',
      how: 'Make a quick one: freeze a clean glass of distilled water slowly, or look up a video of supercooled water freezing when tapped or a hand-warmer pouch clicking. In a paragraph, say where the nucleus formed, what grew, and where the heat went.',
      link: 'https://www.doitpoms.ac.uk/tlplib/solidification/index.php',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'mse302-4',
    title: 'Heat treating: quench, temper, anneal',
    minutes: 13,
    goals: [
      'Describe annealing, normalizing, quenching and tempering and what each does',
      'Estimate the cooling rate needed to form martensite',
      'Plan a heat treatment to reach a target hardness',
    ],
    steps: [
      {
        say: "Now we use all of it. A heat treatment is a recipe: heat to a temperature, hold, cool at a chosen rate. The cooling rate picks the microstructure.",
        board: {
          title: 'Heat Treating Steel',
          lines: [
            'Austenitize, then choose the cooling',
            'Anneal and normalize: soft and uniform',
            'Quench: hard and brittle',
            'Temper: trade hardness for toughness',
          ],
        },
      },
      {
        say: "Every treatment begins the same way. Heat into the austenite region so the carbon dissolves, and hold long enough to even out.",
        board: {
          title: 'Austenitizing',
          lines: [
            'Hypoeutectoid: about 30–50 °C above the upper line (A3)',
            'Hypereutectoid: about 30–50 °C above 727 °C',
            'Hold until uniform: soak, usually minutes to an hour',
            'Too hot or too long: coarse grains and weakness',
          ],
        },
      },
      {
        say: "Now cool at four different rates from there. Slowest first. Furnace cooling gives full annealing: coarse pearlite, the softest, most workable state.",
        board: {
          title: 'Choose the cooling',
          lines: [
            'Anneal: cool in the furnace  →  coarse pearlite, soft',
            'Normalize: cool in still air  →  finer pearlite, harder',
            'Quench in oil  →  martensite (alloy steels)',
            'Quench in water  →  martensite (plain steels), harshest',
          ],
        },
      },
      {
        check: {
          ask: 'A shop wants a steel plate as soft as possible so it can be machined easily. Which treatment?',
          replies: ['Full anneal: heat and cool slowly in the furnace', 'Water quench', 'Normalize in air', 'Quench then temper'],
          right: 0,
          why: 'Slow furnace cooling gives the coarsest pearlite, the softest structure. Normalizing is a little harder, and quenching makes martensite.',
        },
      },
      { say: "Choosing a quenchant is a trade. Brine and water cool hardest and crack most. Oil is gentler. Air is gentlest, for highly alloyed steels only." },
      { say: "A quench is violent. The surface cools first and turns to martensite, which expands. The core cools later. This can warp a part, or crack it outright." },
      {
        say: "A quenched steel is very hard, but also very brittle, like glass. Almost nothing uses it that way. We reheat it gently, a step called tempering.",
        board: {
          title: 'Tempering',
          lines: [
            'Reheat quenched steel to 150–650 °C, below 727',
            'Carbon escapes the martensite as tiny carbides',
            'Hardness falls; toughness rises. Temperature sets the balance.',
            'Roughly: 200 °C → very hard (knives, files)',
            'Roughly: 400 °C → springs;  600 °C → tough shafts',
          ],
        },
      },
      { say: "Smiths judged temper by color. Polished steel turns pale straw near 200 °C, then brown, purple and blue by about 300 °C as an oxide film thickens." },
      { say: "One caution. Some steels turn brittle if tempered somewhere around 250 to 400 °C. Real heat-treat sheets for a given steel say which range to avoid." },
      { say: "Time matters in tempering too. A shorter hold at a higher temperature can match a longer one lower down. Shops follow the steel's own tempering chart." },
      { pause: "Any questions about tempering? Many people think it undoes the quench. It softens it by degrees: that is the whole idea." },
      { say: "A common trick for tough parts: carburize first, so the skin is high carbon and the core stays low carbon. Quench: hard skin over a tough core." },
      {
        say: "A thick part has a problem. Its core cannot cool fast enough to beat the nose, so the center stays soft. Alloying elements move the nose to the right.",
        board: {
          title: 'Hardenability',
          lines: [
            'Hardenability: how deep a steel hardens on quenching',
            'Chromium, molybdenum, nickel, manganese push the nose right',
            'Slower quench then still makes martensite: deeper, less cracking',
            'Measured by the Jominy end-quench test',
            'Hardness (max) comes from carbon; depth from alloying',
          ],
        },
      },
      {
        check: {
          ask: 'A large gear must harden all the way through, and the shop wants to quench in oil, not water. What helps most?',
          replies: ['An alloy steel with chromium and molybdenum', 'A steel with much less carbon', 'Quenching from a lower temperature', 'Skipping the tempering step'],
          right: 0,
          why: 'Alloying elements shift the C-curve right, so a slower oil quench still misses the nose deep in the part. More carbon would raise hardness but not depth.',
        },
      },
      {
        lab: {
          title: 'Four bars, four treatments',
          at: 1,
          intro: "Come to the furnace. Esther heated four identical 0.8% carbon bars to about 800 °C. Each gets a different cooling. Then we test them.",
          steps: [
            {
              do: 'Furnace-cool the first bar',
              see: 'Switched off with the door shut, the bar takes hours to cool. The file bites into it easily. Coarse pearlite: soft.',
            },
            {
              do: 'Air-cool the second bar',
              see: 'Left on a brick in still air, it cools in minutes. The file bites, but less. Finer pearlite: harder than the first.',
            },
            {
              do: 'Quench the third bar in water',
              see: 'A hiss of steam, and a faint ping as the bar cools. The file skates across it without cutting. Rockwell reads about 65 HRC. Martensite.',
            },
            {
              do: 'Temper a quenched bar at 400 °C',
              see: 'Esther holds a fourth bar, quenched earlier, at 400 °C for an hour. The file now bites a little. Rockwell reads roughly 50 HRC.',
            },
            {
              do: 'Choose the bar for a spring',
              ask: 'A spring must be strong but flex without snapping. Which bar?',
              replies: ['The quenched and tempered one', 'The as-quenched one', 'The furnace-cooled one'],
              right: 0,
              why: 'As-quenched is too brittle and would snap. The annealed bar is too soft and would stay bent. Quenching then tempering gives strength with toughness.',
            },
          ],
          record: 'In your own words: what did the cooling rate decide, and what did tempering change?',
          after: 'Same steel, same shape, four very different bars. That is what a heat treatment buys.',
        },
      },
      {
        check: {
          ask: 'Your 0.8% C part must be tough and near 50 HRC. The lab bars read 65 HRC as quenched and 50 HRC tempered at 400 °C. Which plan?',
          replies: ['Water quench, then temper near 400 °C', 'Furnace cool and stop there', 'Water quench and use it as quenched', 'Water quench, then temper at 650 °C'],
          right: 0,
          why: 'Quenching makes martensite; tempering near 400 °C lowers it from 65 to about 50 HRC and restores toughness. At 650 °C it would go far softer. As quenched is too brittle.',
        },
      },
      {
        solve: {
          title: 'The cooling rate to miss the nose',
          prompt: 'A thin bar of 0.8% C steel leaves the furnace at 800 °C. The TTT nose is at 550 °C and about 1 second. What average cooling rate in °C per second is needed to reach 550 °C in 1 second?',
          answer: 250,
          unit: '°C per second',
          hints: [
            'The bar must drop from 800 °C to 550 °C: a fall of 250 °C.',
            'Divide the 250 °C drop by the 1 second allowed.',
          ],
          solution: 'Drop = 800 − 550 = 250 °C in 1 s. Rate = 250 ÷ 1 = 250 °C per second, at least, on average.',
          after: 'Water can manage that in a thin bar. In the middle of a thick one, only an alloy steel could keep up.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why quenched steel is tempered, and what tempering temperature controls.',
          look: ['brittle', 'hardness', 'toughness', 'temperature', 'martensite'],
          model: 'Quenched martensite is very hard but brittle. Reheating below 727 °C lets carbon form small carbides, lowering hardness and raising toughness. A higher tempering temperature means softer and tougher steel.',
        },
      },
      { say: "That is the class. You can read a phase diagram, predict a structure and plan a treatment. Knives, springs and turbine blades all start this way." },
    ],
    recap: [
      'Heat treatment: austenitize, hold, then cool at a chosen rate. The cooling rate picks the microstructure.',
      'Furnace cooling (anneal) gives soft coarse pearlite; air cooling (normalize) gives finer, harder pearlite; a fast quench gives martensite.',
      'Quenched steel is hard but brittle; tempering below 727 °C trades hardness for toughness, and the temperature sets the balance.',
      'Alloying (Cr, Mo, Ni, Mn) raises hardenability by moving the nose of the TTT curve to longer times.',
    ],
    words: [
      { term: 'austenitizing', means: 'heating steel into the austenite region before cooling' },
      { term: 'annealing', means: 'heating and cooling slowly in the furnace to make steel soft' },
      { term: 'normalizing', means: 'heating then cooling in still air for a finer, more uniform structure' },
      { term: 'quenching', means: 'cooling rapidly in water or oil to form martensite' },
      { term: 'tempering', means: 'reheating quenched steel below 727 °C to reduce brittleness' },
      { term: 'hardenability', means: 'how deep into a part a steel can be hardened by quenching' },
    ],
    homework: {
      deed: 'Plan a heat treatment for a knife, a spring and a shaft',
      how: 'For each of three items (a kitchen knife, a leaf spring, a drive shaft), write the carbon range you would choose, whether to anneal, normalize or quench and temper, and a rough tempering temperature. Check your plan against a published guide for plain carbon steels such as 1045 or 1095.',
      link: 'https://www.doitpoms.ac.uk/tlplib/steels/index.php',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'mse302-5',
    title: 'Practice: phases and amounts on real diagrams',
    minutes: 13,
    goals: [
      'Find phase compositions and amounts on the copper-nickel and lead-tin diagrams',
      'Split a eutectic alloy into primary phase and eutectic',
      'Catch the common lever-rule mistakes in your own work',
    ],
    steps: [
      {
        say: "Unit two is practice. You already know the tie line and the lever rule. Now we use them on real diagrams until you are sure of every number.",
        board: {
          title: 'Practice: Real Diagrams',
          lines: [
            'Worked example: copper-nickel at 1250 °C',
            'Your turn: lead-tin solder below the eutectic',
            'The mistakes people really make',
            'Two checks that catch them',
          ],
        },
      },
      {
        say: "Worked example first. A 35 wt% nickel alloy at 1250 °C sits in the liquid plus alpha region. Draw the tie line and read both ends.",
        board: {
          title: 'Cu–Ni, 35 wt% Ni, 1250 °C',
          lines: [
            'Liquid end of tie line: CL ≈ 31.5 wt% Ni',
            'Solid end of tie line: Cα ≈ 42.5 wt% Ni',
            'W_α = (35 − 31.5) ÷ (42.5 − 31.5) = 3.5 ÷ 11 ≈ 0.32',
            'W_L = 1 − 0.32 = 0.68',
          ],
        },
      },
      { say: "Notice the solid holds more nickel than the alloy, and the liquid less. Nickel melts higher, so the first solid to freeze is rich in it." },
      { say: "Notice too: the alloy point sits nearer the liquid end, and most of it is liquid. The nearer end is the bigger phase. Always." },
      {
        check: {
          ask: 'On a tie line, your alloy point sits very close to the alpha end. Which phase is most of the material?',
          replies: ['Alpha', 'Liquid', 'They are always equal', 'It cannot be told from the tie line'],
          right: 0,
          why: 'The lever rule uses the opposite arm. A point near the alpha end leaves a long arm toward the liquid, and that long arm sits on top of the alpha fraction.',
        },
      },
      {
        solve: {
          title: 'Your turn: the liquid fraction',
          prompt: 'Same copper-nickel diagram. An alloy of 38 wt% Ni at 1250 °C. The tie line ends are CL = 31.5 and Cα = 42.5 wt% Ni. What fraction of the alloy is liquid? Give a decimal.',
          answer: 0.41,
          tolerance: 0.01,
          hints: [
            'For the liquid, use the arm on the far side: from the alloy point to the alpha end.',
            'W_L = (42.5 − 38) ÷ (42.5 − 31.5) = 4.5 ÷ 11.',
          ],
          solution: 'W_L = (Cα − C0) ÷ (Cα − CL) = (42.5 − 38) ÷ (42.5 − 31.5) = 4.5 ÷ 11 ≈ 0.41. So W_α ≈ 0.59.',
          after: 'Good. More nickel moved the point toward alpha, and the liquid share fell. That is the check working.',
        },
      },
      {
        say: "Now the lead-tin solder diagram. It has a eutectic at 183 °C and 61.9 wt% tin, with alpha up to 18.3 and beta from 97.8 wt% tin.",
        board: {
          title: 'Pb–Sn, 40 wt% Sn, just below 183 °C',
          lines: [
            'Alpha formed first, while cooling: primary alpha',
            'The rest froze at 183 °C as eutectic (α + β layers)',
            'Primary α = (61.9 − 40) ÷ (61.9 − 18.3)',
            'Eutectic  = (40 − 18.3) ÷ (61.9 − 18.3)',
          ],
        },
      },
      { say: "That split uses 61.9, the eutectic point, as one end. It tells you how much is primary alpha and how much is eutectic." },
      { say: "That is a different question from how much alpha there is in all." },
      { say: "Total alpha, counting the alpha inside the eutectic too, uses the full tie line from 18.3 to 97.8. Two questions, two tie lines. Say which you mean." },
      {
        solve: {
          title: 'On your own: primary alpha in solder',
          prompt: 'A 40 wt% Sn lead-tin alloy is cooled slowly to just below 183 °C. Use alpha = 18.3, eutectic = 61.9 wt% Sn. What fraction is primary alpha? Give a decimal.',
          answer: 0.50,
          tolerance: 0.01,
          hints: [
            'Use 18.3 and 61.9 as the ends of the line: primary alpha on one side, eutectic on the other.',
            'Primary α = (61.9 − 40) ÷ (61.9 − 18.3) = 21.9 ÷ 43.6.',
          ],
          solution: 'Primary α = (61.9 − 40) ÷ (61.9 − 18.3) = 21.9 ÷ 43.6 ≈ 0.50. The other half froze as eutectic at 183 °C.',
        },
      },
      { pause: "Any questions so far? The lever rule is easy to write and easy to flip. Ask now if the arms still feel backward." },
      {
        say: "Here are the mistakes graders see most. Learn them by name, and you will catch them in your own work.",
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Using the near arm instead of the far arm',
            'Mixing weight percent and atom percent',
            'Using the lever rule in a one-phase region',
            'Wrong tie line: primary vs total phase',
            'Forgetting it is equilibrium: fast cooling gives coring',
          ],
        },
      },
      { say: "Check one: the fractions must add to one. Check two: the bigger fraction belongs to the phase nearer your alloy point. Both take five seconds." },
      { say: "Write your checks in the margin, every time, until you do them without thinking. Professionals still do." },
      { say: "And remember coring. Real castings cool too fast for the solid to even out, so grains are nickel-rich in the middle. The diagram shows the slow case." },
      {
        check: {
          ask: 'You compute W_α = 0.70 and W_L = 0.45 for one alloy. What do you know at once?',
          replies: ['Something is wrong: they must add to 1', 'The alloy is mostly alpha', 'The alloy is cored', 'Nothing: they need not add up'],
          right: 0,
          why: 'In a two-phase region the two fractions always add to exactly one. A sum of 1.15 means a misread tie line end or a flipped arm.',
        },
      },
      {
        note: {
          prompt: 'Write the two five-second checks for a lever-rule answer, in your own words, and the mistake you are most likely to make.',
          example: 'Fractions add to 1. Bigger share is the phase nearer my point. I tend to use the near arm.',
        },
      },
      { say: "Next lesson we take the same practice to the iron-carbon diagram, where the numbers decide what steel you are holding." },
    ],
    recap: [
      'Read both tie-line ends first, then apply the lever rule with the far arm.',
      'Primary phase versus eutectic uses the eutectic point as an end; total phase uses the full tie line.',
      'Check every answer: fractions add to 1, and the bigger share is the phase nearer the alloy point.',
      'Phase diagrams show equilibrium; real fast cooling leaves cored, uneven grains.',
    ],
    words: [
      { term: 'primary phase', means: 'the phase that forms first, before the eutectic, as an alloy cools' },
      { term: 'eutectic structure', means: 'the fine layered mix of two solids that freezes at the eutectic temperature' },
      { term: 'atom percent', means: 'composition counted by number of atoms, not by weight' },
      { term: 'coring', means: 'uneven composition inside grains, left when an alloy cools too fast to even out' },
    ],
    homework: {
      deed: 'Work four lever-rule problems on a real diagram and check each',
      how: '1. Open the free lead-tin or copper-nickel phase diagram on DoITPoMS (link). 2. Pick four alloy and temperature points: two in a two-phase region, one in a one-phase region, one below a eutectic. 3. For each, write the phases, their compositions and their fractions. 4. Run both checks on each answer and mark it. 5. Keep the page with your sketch of each tie line.',
      link: 'https://www.doitpoms.ac.uk/tlplib/phase-diagrams/index.php',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'mse302-6',
    title: 'Practice: steel by the numbers',
    minutes: 13,
    goals: [
      'Find proeutectoid and pearlite fractions for any plain carbon steel',
      'Tell proeutectoid ferrite from total ferrite and use the right tie line',
      'Estimate a steel’s carbon content from a micrograph',
    ],
    steps: [
      {
        say: "Today, practice on the iron-carbon diagram. Same lever rule, three different tie lines. The skill is picking the right one.",
        board: {
          title: 'Practice: Steel by the Numbers',
          lines: [
            'Proeutectoid phase vs pearlite: ends 0.022 and 0.76',
            'Hypereutectoid: ends 0.76 and 6.70',
            'Total ferrite and cementite: ends 0.022 and 6.70',
            'Backward: carbon from a micrograph',
          ],
        },
      },
      {
        say: "Worked example. A 0.25 wt% carbon steel, slowly cooled. How much is proeutectoid ferrite, and how much pearlite?",
        board: {
          title: '0.25 wt% C, slowly cooled',
          lines: [
            'Pearlite = (0.25 − 0.022) ÷ (0.76 − 0.022)',
            '        = 0.228 ÷ 0.738 ≈ 0.31',
            'Proeutectoid ferrite = 1 − 0.31 = 0.69',
            'Mostly ferrite: soft, easy to weld and bend',
          ],
        },
      },
      { say: "That matches what you see under a microscope: mostly white ferrite grains, with dark islands of pearlite between them." },
      { say: "Now total ferrite. Pearlite is itself mostly ferrite. To count every bit of ferrite, use the full tie line out to cementite at 6.70." },
      {
        check: {
          ask: 'For the same 0.25% steel, which tie line gives the total ferrite, counting the ferrite inside the pearlite?',
          replies: ['0.022 to 6.70', '0.022 to 0.76', '0.76 to 6.70', '0 to 0.76'],
          right: 0,
          why: 'Total ferrite and total cementite are the two phases at room temperature, so the tie line runs from ferrite at 0.022 to cementite at 6.70.',
        },
      },
      { say: "Work it: (6.70 − 0.25) ÷ (6.70 − 0.022) is about 0.97. Ninety-seven percent ferrite in all. Cementite is only 3 percent, yet it does a lot of work." },
      {
        say: "Above 0.76 the excess phase is cementite, and it forms along the old austenite grain boundaries. The tie line now runs from 0.76 to 6.70.",
        board: {
          title: 'Hypereutectoid steel',
          lines: [
            'Proeutectoid cementite = (C0 − 0.76) ÷ (6.70 − 0.76)',
            'Pearlite = (6.70 − C0) ÷ (6.70 − 0.76)',
            'Small cementite share, large effect: hard, brittle network',
            'That is why tool steels are spheroidized before machining',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: cementite in a 1.0% steel',
          prompt: 'A 1.0 wt% carbon steel is cooled slowly. What fraction of it is proeutectoid cementite? Use 0.76 and 6.70 wt% C. Give a decimal to three places.',
          answer: 0.040,
          tolerance: 0.003,
          hints: [
            'The excess phase is cementite, so measure from 0.76 toward 6.70.',
            '(1.0 − 0.76) ÷ (6.70 − 0.76) = 0.24 ÷ 5.94.',
          ],
          solution: 'Proeutectoid cementite = (1.0 − 0.76) ÷ (6.70 − 0.76) = 0.24 ÷ 5.94 ≈ 0.040. The other 0.96 is pearlite.',
          after: 'Only four percent, but it forms a connected shell around each grain. That shell is what makes the steel brittle.',
        },
      },
      { pause: "Any questions? Three tie lines on one diagram trips up nearly everyone the first time. Ask which one you would use and why." },
      {
        say: "Now backward, the way a metallurgist works. You polish and etch a slowly cooled steel, and the picture shows the share of pearlite.",
        board: {
          title: 'Carbon from a micrograph',
          lines: [
            'Measure pearlite area fraction (point count or software)',
            'Area fraction ≈ weight fraction here (similar densities)',
            'C0 ≈ 0.022 + W_pearlite × (0.76 − 0.022)',
            'Only for slow-cooled, hypoeutectoid plain carbon steel',
          ],
        },
      },
      {
        solve: {
          title: 'On your own: what steel is this?',
          prompt: 'A slowly cooled plain carbon steel shows 60% pearlite and 40% ferrite by area. Estimate its carbon content in wt% C. Give two decimals.',
          answer: 0.465,
          tolerance: 0.01,
          unit: 'wt% C',
          hints: [
            'Rearrange the lever rule: C0 = 0.022 + W_pearlite × (0.76 − 0.022).',
            'C0 = 0.022 + 0.60 × 0.738.',
          ],
          solution: 'C0 = 0.022 + 0.60 × (0.76 − 0.022) = 0.022 + 0.443 ≈ 0.47 wt% C. Something close to a 1045 steel.',
        },
      },
      { say: "Real micrographs are messy. Count at least a few hundred points over several fields, and your estimate gets steady." },
      { say: "Point counting is a real standard method: ASTM E562 lays a grid over the image and counts the points that land on each phase." },
      { say: "Catch these errors: using 6.70 for proeutectoid ferrite, and mixing up total and proeutectoid." },
      { say: "And never use this on a quenched steel. A quenched steel has no equilibrium pearlite to count." },
      {
        check: {
          ask: 'A micrograph is of a water-quenched steel. Can you use the pearlite fraction to estimate its carbon?',
          replies: ['No: quenching made martensite, not equilibrium pearlite', 'Yes, the same way', 'Yes, but use 6.70 as the end', 'Only if you double the answer'],
          right: 0,
          why: 'The lever rule describes slow, near-equilibrium cooling. A quenched steel is martensite, so its picture says nothing about the pearlite share. Use a chemical analysis instead.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between proeutectoid ferrite and total ferrite, and which tie line each uses.',
          look: ['pearlite', 'tie line', '0.76', '6.70', 'eutectoid'],
          model: 'Proeutectoid ferrite forms before the eutectoid at 727 °C; it uses the tie line from 0.022 to 0.76. Total ferrite also counts the ferrite inside pearlite, so its tie line runs out to cementite at 6.70.',
        },
      },
      { say: "Good. Next lesson we leave equilibrium behind and read the diagrams that show time: TTT and CCT." },
    ],
    recap: [
      'Proeutectoid phase versus pearlite: tie line from 0.022 to 0.76 (hypo) or 0.76 to 6.70 (hyper).',
      'Total ferrite and total cementite: the full tie line from 0.022 to 6.70.',
      'From a slow-cooled micrograph, C0 ≈ 0.022 + W_pearlite × 0.738 for hypoeutectoid steel.',
      'None of this applies to quenched steel: it is not at equilibrium.',
    ],
    words: [
      { term: 'proeutectoid ferrite', means: 'ferrite that forms from austenite above 727 °C, before the pearlite' },
      { term: 'proeutectoid cementite', means: 'cementite that forms on grain boundaries above 727 °C in steels over 0.76% C' },
      { term: 'point counting', means: 'measuring a phase’s share by laying a grid on a micrograph and counting hits (ASTM E562)' },
      { term: 'micrograph', means: 'a photograph taken through a microscope of a polished, etched sample' },
    ],
    homework: {
      deed: 'Estimate carbon from a real steel micrograph by point counting',
      how: '1. Open a micrograph of a slowly cooled plain carbon steel from the DoITPoMS micrograph library (link). 2. Print it or open it in any image viewer, and lay a grid of 50 or more points over it (draw one, or use a free tool such as ImageJ). 3. Count the points on dark pearlite and on light ferrite. 4. Work out the pearlite fraction and estimate the carbon. 5. Compare with the carbon the library states, and write one line on why they differ.',
      link: 'https://www.doitpoms.ac.uk/miclib/index.php',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'mse302-7',
    title: 'Practice: TTT and CCT paths',
    minutes: 13,
    goals: [
      'Trace an isothermal path on a TTT diagram and name what forms',
      'Use a CCT diagram and a critical cooling rate for real, continuous cooling',
      'Estimate how much martensite a quench leaves, and why some austenite stays',
    ],
    steps: [
      {
        say: "In lesson three you met the C-curve. Today you trace paths on it, and on its partner for real cooling, until reading them is routine.",
        board: {
          title: 'Practice: TTT and CCT',
          lines: [
            'TTT: cool instantly, then hold at one temperature',
            'CCT: cool continuously, as real parts do',
            'Critical cooling rate: the slowest that still misses',
            'Retained austenite: what martensite leaves behind',
          ],
        },
      },
      { say: "A TTT diagram assumes you drop instantly to a temperature and hold there. Labs do that with molten salt baths. Factories mostly do not." },
      {
        say: "Worked example on eutectoid steel. Each path starts as austenite at 760 °C. Read the time axis carefully: it is logarithmic.",
        board: {
          title: 'Three paths, eutectoid steel',
          lines: [
            'Drop to 650 °C, hold 100 s  →  fine pearlite',
            'Drop to 400 °C, hold 1000 s  →  bainite',
            'Drop to 25 °C at once  →  martensite',
            'Drop to 650 °C, hold 3 s, quench  →  some pearlite + martensite',
          ],
        },
      },
      { say: "That last path is the trap. Leave the hold between the start and finish curves, and only part has changed. The rest turns to martensite on quenching." },
      {
        check: {
          ask: 'You hold eutectoid steel at 600 °C past the start curve but before the finish curve, then quench to room temperature. What do you get?',
          replies: ['Pearlite plus martensite', 'All pearlite', 'All martensite', 'All bainite'],
          right: 0,
          why: 'Between start and finish only part of the austenite has become pearlite. The austenite left over shears into martensite when you quench.',
        },
      },
      {
        say: "Real parts cool continuously. For that we use a CCT diagram. Its curves sit later and lower than the TTT curves for the same steel.",
        board: {
          title: 'CCT diagram',
          lines: [
            'Continuous cooling transformation',
            'Curves shifted to longer times and lower temperatures',
            'Read cooling curves, not horizontal holds',
            'Critical cooling rate: plain eutectoid ≈ 140 °C/s',
          ],
        },
      },
      { say: "Using a TTT chart for a continuous cool is the most common mistake here. It overstates how fast you must cool. Always ask which chart you hold." },
      {
        solve: {
          title: 'Your turn: fast enough?',
          prompt: 'A thin eutectoid steel strip is water quenched. Its surface falls from 870 °C to 300 °C in 4 seconds. What is its average cooling rate in °C per second?',
          answer: 142.5,
          tolerance: 1,
          unit: '°C per second',
          hints: [
            'The temperature drop is 870 − 300.',
            '570 °C ÷ 4 s.',
          ],
          solution: 'Drop = 870 − 300 = 570 °C. Rate = 570 ÷ 4 = 142.5 °C per second, just above the critical rate of about 140, so the surface goes martensitic.',
          after: 'Just enough at the surface. The center of a thicker bar would cool slower and could miss.',
        },
      },
      { pause: "Any questions so far about TTT versus CCT? The two look alike. The difference is what kind of cooling each one assumes." },
      {
        say: "Two shop treatments come straight from these charts. Both quench into a hot salt or oil bath just above the martensite start, Ms.",
        board: {
          title: 'Using the charts on purpose',
          lines: [
            'Austempering: hold above Ms until bainite forms',
            '   tough, little distortion, no temper needed',
            'Martempering: hold above Ms until even, then air cool',
            '   martensite with less warping and cracking; then temper',
          ],
        },
      },
      { say: "Now the end of the quench. Martensite does not form all at once at Ms. It grows as temperature falls, and needs a deeper drop to finish." },
      { say: "A common estimate is the Koistinen–Marburger equation: fraction martensite f = 1 − exp(−0.011 × (Ms − T)), with temperatures in °C." },
      { say: "What does not transform stays as retained austenite. It is soft, and it can turn to martensite later and change a part’s size." },
      {
        solve: {
          title: 'On your own: how much martensite?',
          prompt: 'A steel with Ms = 250 °C is quenched to room temperature, 25 °C. Use f = 1 − exp(−0.011 × (Ms − T)). What fraction is martensite? Give a decimal.',
          answer: 0.916,
          tolerance: 0.005,
          hints: [
            'Ms − T = 250 − 25 = 225.',
            'f = 1 − exp(−0.011 × 225) = 1 − exp(−2.475).',
          ],
          solution: 'Ms − T = 225. 0.011 × 225 = 2.475. exp(−2.475) ≈ 0.084. f = 1 − 0.084 ≈ 0.916, so about 8% is retained austenite.',
        },
      },
      { say: "That is why gauges and bearings are sometimes chilled below zero right after the quench. The deep freeze turns more austenite to martensite." },
      {
        check: {
          ask: 'A high-carbon steel has a low Ms, near 150 °C. After a quench to room temperature, compared with a steel at Ms 250 °C, it holds…',
          replies: ['More retained austenite', 'Less retained austenite', 'The same retained austenite', 'No martensite at all'],
          right: 0,
          why: 'A lower Ms leaves a smaller drop from Ms to room temperature, so less of the austenite transforms. More carbon lowers Ms, so high-carbon steels keep more austenite.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write when you would use a TTT chart and when a CCT chart, with one example of each.',
          example: 'TTT: austempering in a salt bath at one temperature. CCT: a shaft cooled in oil.',
        },
      },
      { say: "Next time we finish the practice unit with tempering and hardenability, and you run a real end-quench test." },
    ],
    recap: [
      'TTT diagrams assume an instant drop and a hold; CCT diagrams describe continuous cooling and sit later and lower.',
      'Stopping a hold between start and finish curves, then quenching, gives a mix: the rest becomes martensite.',
      'Austempering holds above Ms for bainite; martempering evens out above Ms, then cools to martensite with less distortion.',
      'Martensite forms as temperature falls below Ms; what is left is retained austenite.',
    ],
    words: [
      { term: 'CCT diagram', means: 'continuous cooling transformation diagram: what forms at each cooling rate' },
      { term: 'critical cooling rate', means: 'the slowest cooling that still gives all martensite' },
      { term: 'austempering', means: 'quenching to just above Ms and holding until bainite forms' },
      { term: 'martempering', means: 'quenching to just above Ms, evening out, then cooling slowly to martensite' },
      { term: 'retained austenite', means: 'austenite left untransformed after a quench' },
    ],
    homework: {
      deed: 'Trace four cooling paths on a real steel CCT diagram',
      how: '1. Find a free CCT or TTT diagram for a common steel such as 1045 or 4140 (the DoITPoMS steels pages, a steel maker’s data sheet, or a library copy of an ASM atlas). 2. Sketch it on paper or copy it into a document. 3. Draw four cooling paths: slow furnace cool, air cool, oil quench and water quench. 4. For each, name the structure you expect and say why. 5. Note whether your chart is TTT or CCT, and the source.',
      link: 'https://www.doitpoms.ac.uk/tlplib/steels/index.php',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'mse302-8',
    title: 'Practice: tempering math and the Jominy test',
    minutes: 14,
    goals: [
      'Use the Hollomon–Jaffe parameter to trade tempering time for temperature',
      'Run and read a Jominy end-quench test',
      'Compare the hardenability of a plain and an alloy steel',
    ],
    steps: [
      {
        say: "Last practice lesson. Two tools heat treaters use every week: a tempering formula and a hardenability test you will run yourself.",
        board: {
          title: 'Tempering and Hardenability',
          lines: [
            'Hollomon–Jaffe: time and temperature trade',
            'The Jominy end-quench test',
            'Reading a Jominy curve',
            'Plain carbon vs alloy steel',
          ],
        },
      },
      { say: "In lesson four you saw that time and temperature both soften martensite. Hollomon and Jaffe put a number on the trade in 1945. It is still used." },
      {
        say: "The parameter is P = T × (C + log t). T in kelvin, t in hours, and C about 20 for carbon and low-alloy steels. Same P, about the same hardness.",
        board: {
          title: 'Hollomon–Jaffe parameter',
          lines: [
            'P = T (C + log₁₀ t)',
            'T in kelvin (°C + 273), t in hours, C ≈ 20',
            'Same P  →  about the same tempered hardness',
            'Example: 500 °C, 1 h  →  P = 773 × 20 = 15,460',
          ],
        },
      },
      { say: "So you can swap a short, hot temper for a long, cooler one and land on the same hardness. Shops do this to fit furnace schedules." },
      { say: "Watch the units. Use kelvin, not Celsius, and hours, not minutes. Those two slips cause most wrong answers with this formula." },
      {
        solve: {
          title: 'Your turn: a longer, cooler temper',
          prompt: 'A shop tempers parts 1 hour at 500 °C (P = 15,460, C = 20). The furnace is booked; it can run 10 hours overnight instead. At what temperature in °C should it run for the same P?',
          answer: 463,
          tolerance: 2,
          unit: '°C',
          hints: [
            'For 10 hours, log₁₀ 10 = 1, so C + log t = 21.',
            'T = 15,460 ÷ 21 in kelvin. Then subtract 273.',
          ],
          solution: 'T = 15,460 ÷ (20 + 1) = 736.2 K. 736.2 − 273 ≈ 463 °C. A ten-hour run near 463 °C matches one hour at 500 °C.',
          after: 'Ten times the time bought you only about 37 degrees. Temperature is the strong lever; time is the fine one.',
        },
      },
      {
        check: {
          ask: 'Someone plugs 500 into the formula instead of 773. What goes wrong?',
          replies: ['P comes out far too low: the formula needs kelvin', 'Nothing: Celsius works too', 'Only the log term changes', 'P comes out too high'],
          right: 0,
          why: 'The parameter is built on absolute temperature. Celsius gives a P of 10,000 instead of 15,460, which matches a very different, much harder temper.',
        },
      },
      {
        say: "Now hardenability. The Jominy test, standardized as ASTM A255 and SAE J406, measures it with one bar and one jet of water.",
        board: {
          title: 'The Jominy end-quench',
          lines: [
            'Bar: 1 inch across, 4 inches long, austenitized',
            'Hung over a water jet that hits only the bottom end',
            'Each point along it cools at its own known rate',
            'Grind a flat; test Rockwell C every 1/16 inch',
          ],
        },
      },
      { say: "The quenched end cools fastest and gets the most martensite. Farther up, cooling slows and hardness falls. The curve is the steel’s fingerprint." },
      {
        lab: {
          title: 'A Jominy test on two steels',
          at: 1,
          intro: "Come to the furnace. Esther has two Jominy bars at 845 °C: plain carbon 1045 and chromium-moly 4140. Same carbon, near enough. Watch.",
          steps: [
            {
              do: 'Move the bar to the fixture fast',
              see: 'Esther lifts each bar with tongs and drops it into the fixture in under five seconds. The jet strikes the bottom face only, and the top glows for a while.',
            },
            {
              do: 'Wait for the bar to cool',
              see: 'After ten minutes the bar is cool enough to handle. She grinds a shallow flat along each side, lightly, with coolant, so the grinding does not temper it.',
            },
            {
              do: 'Test along the 1045 bar',
              see: 'At the quenched end it reads about 55 HRC. By a quarter inch it has dropped to near 30. Past an inch it barely changes: low 20s.',
            },
            {
              do: 'Test along the 4140 bar',
              see: 'It starts near 55 HRC too, but stays near 50 out to half an inch and is still around 40 an inch from the end.',
            },
            {
              do: 'Choose the steel for a thick shaft',
              ask: 'A 2-inch shaft must be hard well below its surface after an oil quench. Which steel?',
              replies: ['4140', '1045', 'Either: same carbon, same result'],
              right: 0,
              why: 'Both reach the same peak, set by carbon. But 4140 holds that hardness much farther from the quenched end, so it hardens deeper in a slower oil quench.',
            },
          ],
          record: 'Sketch both Jominy curves in your notebook and mark where each one falls below 45 HRC.',
          after: 'Same carbon, same peak, very different depth. That difference is what the chromium and molybdenum paid for.',
        },
      },
      { pause: "Any questions about the Jominy curve? The peak tells you about carbon. The slope tells you about alloying." },
      { say: "Shops buy steel to hardenability bands. An H-steel, like 4140H, is guaranteed to fall within a published Jominy band. Ordering one controls the risk." },
      {
        say: "Each distance on the bar matches the cooling rate at some depth in a round part. Published charts link the two, so you can predict a real part.",
        board: {
          title: 'Using a Jominy curve',
          lines: [
            'Jominy distance ↔ cooling rate ↔ depth in a round bar',
            'Read the hardness expected at a part’s center',
            'Order H-steel to guarantee a hardenability band',
            'Peak from carbon; reach from alloying',
          ],
        },
      },
      { say: "So a designer can pick a steel on paper, before anyone heats a single part. That saves weeks of trial and error." },
      { say: "One caution with hardness numbers. Converting Rockwell C to Brinell or to strength uses tables in ASTM E140. They are close estimates, not exact." },
      {
        check: {
          ask: 'Two steels have the same carbon. On the Jominy test, one stays hard much farther from the quenched end. That steel has…',
          replies: ['Higher hardenability', 'Higher maximum hardness', 'Lower carbon', 'A finer grain only'],
          right: 0,
          why: 'Peak hardness is set mainly by carbon. How far the hardness reaches along the bar is hardenability, which alloying raises.',
        },
      },
      {
        explain: {
          ask: 'Explain what a Jominy test measures and why two steels with the same carbon can give different curves.',
          look: ['hardenability', 'cooling rate', 'alloy', 'carbon', 'martensite'],
          model: 'One end is quenched, so each point along the bar cools at a different rate. Hardness along it shows how deep the steel can form martensite. Carbon sets the peak; alloying moves the curves right and keeps hardness farther in.',
        },
      },
      { say: "That ends Practice. Next unit, On the Job, you meet a customer, a drawing and a furnace, and you do the work the way a heat treat shop does it." },
    ],
    recap: [
      'Hollomon–Jaffe: P = T (20 + log t), T in kelvin and t in hours; equal P gives about equal tempered hardness.',
      'Temperature is the strong tempering lever; time is the fine one.',
      'The Jominy end-quench test (ASTM A255) measures hardenability along one bar.',
      'Carbon sets peak hardness; alloying sets how far the hardness reaches.',
    ],
    words: [
      { term: 'Hollomon–Jaffe parameter', means: 'a number combining tempering temperature and time to predict tempered hardness' },
      { term: 'Jominy end-quench test', means: 'a standard test that quenches one end of a bar to measure hardenability' },
      { term: 'H-steel', means: 'a steel grade guaranteed to fall within a published hardenability band' },
      { term: 'Rockwell C (HRC)', means: 'a hardness scale using a diamond cone, used for hardened steel' },
    ],
    homework: {
      deed: 'Build a tempering time-temperature table for one steel',
      how: '1. In a spreadsheet, make columns for temperature in °C, kelvin, time in hours and P = K × (20 + LOG10(hours)). 2. Fill in tempering at 200, 300, 400, 500 and 600 °C for 1 hour. 3. For each, find the temperature that gives the same P in 4 hours. 4. Add a column with any published hardness you can find for a steel such as 4140 at those temperatures. 5. Save the file and write two lines on what it shows.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'mse302-9',
    title: 'On the job: the drawing, the steel and the cert',
    minutes: 14,
    goals: [
      'Read a heat-treat callout on a customer drawing',
      'Decode an SAE/AISI steel number and check a mill test report',
      'Take and judge Rockwell hardness readings to the standard',
    ],
    steps: [
      {
        say: "Welcome to On the Job. For four lessons you work in a heat treat shop. Today a customer sends a drawing and a box of steel pins.",
        board: {
          title: 'The Job Arrives',
          lines: [
            'The drawing: what the customer asks for',
            'The steel: its grade, read from its number',
            'The cert: proof of what the steel really is',
            'The hardness test: proof of what you did',
          ],
        },
      },
      {
        say: "The pins are for a farm equipment maker. The note in the drawing’s corner is the whole job, so read it word by word.",
        board: {
          title: 'The drawing note',
          lines: [
            'MATERIAL: AISI 4140 STEEL BAR',
            'HEAT TREAT: HARDEN AND TEMPER TO 28–32 HRC',
            'TEST LOCATION: END FACE, AFTER FINAL TEMPER',
            'CERTS REQUIRED WITH SHIPMENT',
          ],
        },
      },
      { say: "Harden and temper means austenitize, quench to martensite, then temper back. A range of 28 to 32 HRC is tough, not file-hard. A pin must not snap." },
      {
        say: "Now the steel number. SAE and AISI use four digits. The first two name the family. The last two give the carbon, in hundredths of a percent.",
        board: {
          title: 'Reading SAE/AISI numbers',
          lines: [
            '10xx: plain carbon        41xx: chromium-moly',
            '43xx: nickel-chromium-moly   51xx: chromium',
            'Last two digits: carbon × 100 (4140 → 0.40% C)',
            '1095 → plain carbon, about 0.95% C',
          ],
        },
      },
      {
        solve: {
          title: 'Decode a steel number',
          prompt: 'A job card says the part is SAE 5160, a chromium spring steel. About how much carbon does it hold, in wt%?',
          answer: 0.60,
          tolerance: 0.01,
          unit: 'wt% C',
          hints: [
            'The last two digits are the carbon in hundredths of a percent.',
            '60 hundredths of a percent is 0.60 percent.',
          ],
          solution: 'The last two digits of 5160 are 60, so the steel holds about 0.60 wt% carbon. The 51 means a chromium steel.',
        },
      },
      { say: "So 4140 is a chromium-moly steel with about 0.40% carbon. Its alloying gives it the hardenability you saw on the Jominy bar." },
      { say: "The steel arrives with a mill test report, often called a cert or MTR. It lists the heat number, the measured chemistry and often the hardness." },
      { say: "Check the cert against the grade’s ranges. For 4140: carbon 0.38 to 0.43, chromium 0.80 to 1.10, molybdenum 0.15 to 0.25 percent." },
      { say: "And check the heat number on the cert matches the one stamped or tagged on the bars. A perfect cert for the wrong steel proves nothing." },
      {
        check: {
          ask: 'The cert says chromium 0.45% for a lot sold as 4140. What do you do?',
          replies: ['Stop and report it: 0.45 is below 4140’s range', 'Run the job: it is close enough', 'Quench harder to make up for it', 'Change the cert to match'],
          right: 0,
          why: 'Chromium under 0.80% is not 4140, and it will not harden as deep. Hold the lot and tell your supervisor and the customer. Never alter a cert: that is fraud.',
        },
      },
      { pause: "Any questions about drawings or certs? In a real shop, catching a wrong steel before the furnace saves a whole load." },
      {
        say: "Now the hardness test, done to ASTM E18. A diamond cone presses with a small load, then a large one. Depth of the dent gives the number.",
        board: {
          title: 'Rockwell testing, ASTM E18',
          lines: [
            'HRC: diamond cone, 150 kgf total: hardened steel',
            'HRB: 1/16-inch ball, 100 kgf: softer metals',
            'Check the tester on a certified test block first',
            'Space dents 3 dent widths apart, 2.5 from an edge',
            'Clean, flat surface; part thicker than 10× dent depth',
          ],
        },
      },
      {
        lab: {
          title: 'Rockwell testing the pins',
          intro: "Come to the demonstration table. The hardness tester is warm, and three pins from the first load are waiting. Let us test them right.",
          steps: [
            {
              do: 'Test the certified block first',
              see: 'The block is marked 30.2 ± 1.0 HRC. The tester reads 30.5. Within limits, so the machine is fit to use today. You note it in the log.',
            },
            {
              do: 'Clean and seat the first pin',
              see: 'You file away a speck of scale on the end face and set the pin flat on the anvil. A rocking part reads low, so you check it does not move.',
            },
            {
              do: 'Take five readings across the face',
              see: 'The tester reads 29, 31, 30, 33 and 30 HRC. You space each dent well apart and away from the edge.',
            },
            {
              do: 'Judge the 33',
              ask: 'One reading of five is 33, above the 32 maximum. What is the right next step?',
              replies: ['Follow the procedure: retest, and report all readings', 'Drop the 33 and ship', 'Average it in and ship', 'Temper the whole load again at once'],
              right: 0,
              why: 'A single high reading may be a bad seat or a hard spot. The shop procedure says how to retest, and every reading goes in the record. Never quietly drop a number.',
            },
          ],
          record: 'Write the five readings in your notebook and work out their average.',
          after: 'Careful testing is half of heat treating. A number the customer cannot trust is worth nothing.',
        },
      },
      {
        solve: {
          title: 'The average of five readings',
          prompt: 'The five readings on the first pin were 29, 31, 30, 33 and 30 HRC. What is their average, in HRC?',
          answer: 30.6,
          tolerance: 0.05,
          unit: 'HRC',
          hints: [
            'Add the five readings.',
            '29 + 31 + 30 + 33 + 30 = 153; divide by 5.',
          ],
          solution: 'Sum = 153. Average = 153 ÷ 5 = 30.6 HRC. The average is in range, but one reading is not, so the procedure calls for a retest.',
          after: 'An average inside the range can hide a reading outside it. That is why you record all five.',
        },
      },
      { say: "Write every reading in the record, with the tester, the block check and the date. That record is what you ship with the parts." },
      { say: "On a curved part, Rockwell reads low. E18 gives correction factors for round bars. Testing a flat end face, as this drawing asks, avoids that." },
      {
        check: {
          ask: 'A part reads 15 on the C scale. What should you do?',
          replies: ['Switch to the B scale: HRC below 20 is not valid', 'Report 15 HRC as is', 'Press harder and retest', 'Add the round-bar correction'],
          right: 0,
          why: 'The C scale is meant for roughly 20 to 70. A softer part is tested on the B scale, with the ball indenter and lighter load.',
        },
      },
      {
        note: {
          prompt: 'List, in order, what you check before you put a customer’s steel in the furnace, and why each matters.',
          example: 'Grade on drawing, cert chemistry in range, heat number matches bars, tester verified...',
        },
      },
      { say: "Next lesson you load the furnace, and we talk about what keeps a real furnace honest and the people near it safe." },
    ],
    recap: [
      'A drawing note sets the job: material, treatment, hardness range and where to test.',
      'SAE/AISI numbers: first two digits the family, last two the carbon in hundredths of a percent.',
      'Check the mill test report’s chemistry and heat number before any work; never alter a cert.',
      'Rockwell tests follow ASTM E18: verify on a test block, space the dents, record every reading.',
    ],
    words: [
      { term: 'mill test report (MTR)', means: 'the steel maker’s certificate of a heat’s chemistry and properties' },
      { term: 'heat number', means: 'the ID of one batch of steel, traced from the mill to the part' },
      { term: 'SAE/AISI number', means: 'the four-digit name of a steel: family, then carbon in hundredths of a percent' },
      { term: 'test block', means: 'a certified block of known hardness used to verify a tester' },
      { term: 'harden and temper', means: 'a drawing callout: austenitize, quench, then temper to a stated hardness' },
    ],
    homework: {
      deed: 'Decode five steels and read one real mill test report',
      how: '1. Find five steel grades named on real products or supplier pages (tools, knives, springs, shafts). 2. For each, write its family and carbon content from the number. 3. Find a sample mill test report online (many steel suppliers post one). 4. Mark its heat number, its chemistry and its standard, and check one element against the grade’s published range. 5. Save the page.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'mse302-10',
    title: 'On the job: running the furnace safely',
    minutes: 14,
    goals: [
      'Plan soak times and convert shop temperatures between °F and °C',
      'Explain how furnace atmosphere and pyrometry protect the parts',
      'Name the hazards of a heat treat shop and the rules that control them',
    ],
    steps: [
      {
        say: "Today the pins go into the furnace. A heat treater’s day is mostly planning, logging and safety. The heat is the short part.",
        board: {
          title: 'Running the Furnace',
          lines: [
            'The traveler: the job’s written recipe',
            'Temperatures in °F and °C, and soak times',
            'Atmosphere, scale and decarburization',
            'Pyrometry, safety and honest records',
          ],
        },
      },
      { say: "Every load moves with a traveler, also called a work order or router. It names the part, the steel, each step, and who signed off each one." },
      {
        say: "Most U.S. shops still work in Fahrenheit. Recipes for 4140 often say austenitize at 1550 °F. You must move between scales without a slip.",
        board: {
          title: 'Shop numbers for 4140',
          lines: [
            '°C = (°F − 32) × 5 ÷ 9',
            'Austenitize about 1550 °F; oil quench',
            'Temper to the hardness asked: higher means softer',
            'Soak rule of thumb: about 1 hour per inch',
          ],
        },
      },
      {
        solve: {
          title: 'Fahrenheit to Celsius',
          prompt: 'The traveler says austenitize 4140 at 1550 °F. What is that in °C? Give one decimal place.',
          answer: 843.3,
          tolerance: 0.5,
          unit: '°C',
          hints: [
            'Subtract 32 first: 1550 − 32 = 1518.',
            'Multiply 1518 by 5, then divide by 9.',
          ],
          solution: '(1550 − 32) × 5 ÷ 9 = 1518 × 5 ÷ 9 = 7590 ÷ 9 ≈ 843.3 °C.',
        },
      },
      { say: "Soak time means time at temperature, counted once the part’s center has caught up. A common rule is about one hour per inch of thickness." },
      {
        solve: {
          title: 'How long to soak',
          prompt: 'A load of 4140 blocks is 2.5 inches thick at the thickest section. Using one hour per inch, how many minutes of soak at temperature?',
          answer: 150,
          unit: 'minutes',
          hints: [
            'Thickest section sets the time: 2.5 inches × 1 hour per inch.',
            '2.5 hours × 60 minutes per hour.',
          ],
          solution: '2.5 inches × 1 hour per inch = 2.5 hours = 2.5 × 60 = 150 minutes, counted once the center is at temperature.',
          after: 'A rule of thumb. The steel’s data sheet or the customer’s spec always wins if it says otherwise.',
        },
      },
      { say: "Hot steel in air grows scale, and it loses carbon from its skin. That is decarburization. A decarbed surface stays soft after the quench." },
      {
        say: "So shops protect the steel. They use a controlled gas, a vacuum, salt, or simply foil wrap for small tool steel parts.",
        board: {
          title: 'Protecting the surface',
          lines: [
            'Endothermic gas or nitrogen blends: controlled atmosphere',
            'Vacuum furnaces: clean, bright parts',
            'Stainless foil wrap: small tool steel parts',
            'Leave grind stock if some decarb is expected',
          ],
        },
      },
      {
        check: {
          ask: 'Pins come out at the right core hardness but a file bites easily at the surface. The most likely cause?',
          replies: ['Decarburization of the surface', 'Too much chromium', 'The tester needs a new block', 'The temper was too short'],
          right: 0,
          why: 'Lost carbon at the skin means the skin cannot form hard martensite. A soft skin over a hard core points to decarburization from the furnace atmosphere.',
        },
      },
      { say: "How do you know the furnace is really at 1550? Pyrometry. Thermocouples are calibrated, and surveys check how even the whole work zone is." },
      { say: "Aerospace shops follow AMS 2750 for pyrometry. Automotive suppliers are audited to CQI-9. Both demand records you could show an auditor any day." },
      { pause: "Any questions so far? Next is safety. It is the part of this job that matters most to the people in it." },
      {
        say: "A heat treat shop has real hazards. Know them by name, and know who to ask. Your shop’s safety rules and OSHA set the details in the U.S.",
        board: {
          title: 'Shop safety',
          lines: [
            'Burns: hot steel looks cold. Mark hot parts.',
            'Quench oil fire: submerge fast, keep the lid ready',
            'Never water on an oil fire; use the right extinguisher',
            'Face shield, heat gloves, leather apron, safety shoes',
            'Gas atmospheres: ventilation and CO alarms',
          ],
        },
      },
      { say: "A part lowered too slowly into oil can light the vapor above it. Quench tanks keep the oil cool, covered, and well below its flash point." },
      { say: "And honesty is part of the job. A chart or a cert is a promise. If a load went wrong, you say so." },
      { say: "People have faced criminal charges for faking steel test records. Your signature on a traveler means it happened as written." },
      {
        check: {
          ask: 'Your furnace chart shows the load sat 40 °F below the set point for half the soak. What do you do?',
          replies: ['Record it and tell your supervisor before the load ships', 'Ship it: the hardness was fine', 'Redraw the chart line', 'Say nothing unless the customer asks'],
          right: 0,
          why: 'The record must show what happened. The supervisor and quality team decide whether to re-treat, test more or tell the customer. Hiding it is dishonest and can be dangerous.',
        },
      },
      {
        explain: {
          ask: 'Explain why a shop controls its furnace atmosphere and calibrates its thermocouples. What could go wrong without each?',
          look: ['decarburization', 'scale', 'temperature', 'thermocouple', 'hardness'],
          model: 'Without a protective atmosphere, steel scales and loses carbon at the surface, which stays soft. Without calibrated thermocouples, the real temperature may be off, so the parts may not harden or may overheat.',
        },
      },
      { say: "Next lesson the customer calls. Some pins cracked. You will find out why." },
    ],
    recap: [
      'The traveler carries the job’s recipe and sign-offs; convert °F to °C with (°F − 32) × 5 ÷ 9.',
      'Soak about one hour per inch of the thickest section unless the spec says otherwise.',
      'Controlled atmospheres, vacuum or foil wrap prevent scale and decarburization.',
      'Pyrometry (AMS 2750, CQI-9), safety rules and honest records are part of the job.',
    ],
    words: [
      { term: 'traveler', means: 'the work order that moves with a load and records each step' },
      { term: 'soak time', means: 'time held at temperature once the part’s center has reached it' },
      { term: 'decarburization', means: 'loss of carbon from a steel’s surface when heated in air' },
      { term: 'pyrometry', means: 'measuring and controlling furnace temperature: thermocouples, calibration, surveys' },
      { term: 'flash point', means: 'the lowest temperature at which an oil’s vapor can catch fire' },
    ],
    homework: {
      deed: 'Write a one-page traveler for a 4140 harden-and-temper job',
      how: '1. In a document, lay out a traveler for the 4140 pins: part, steel, heat number, drawing callout. 2. List each step: load, austenitize (°F and °C), soak time, quench medium, temper, hardness test. 3. Add a sign-off box beside each step. 4. Add a short safety section naming the PPE and the quench oil fire rule. 5. Save it. Do not try any heat treating at home: it needs a real furnace, trained staff and fire controls.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'mse302-11',
    title: 'On the job: why did the pins crack?',
    minutes: 14,
    goals: [
      'Use the clues of a failed part to tell a quench crack from a service crack',
      'Read a polished section and a hardness traverse',
      'Run a simple root cause analysis and name the real cause',
    ],
    steps: [
      {
        say: "Bad news. The farm equipment maker found cracked pins in the last shipment. Today you investigate, the way a shop metallurgist would.",
        board: {
          title: 'A Failure Investigation',
          lines: [
            'Gather facts before theories',
            'Look: where the crack starts, and its color',
            'Section, polish, etch, and look under the microscope',
            'Measure: a hardness traverse',
            'Find the root cause, not just the first cause',
          ],
        },
      },
      { say: "Start with the facts. 18 of 600 pins cracked. Every crack starts at the sharp corner where a cross hole meets the pin. None were in service yet." },
      { say: "Cracks found before use point to the shop, not the field. A crack that grows in service usually shows beach marks, the signature of fatigue." },
      {
        say: "Now the fracture faces. Break a cracked pin open and look. The color is a clock: it tells you when the crack was already open.",
        board: {
          title: 'Reading the fracture face',
          lines: [
            'Dark scale or temper colors on the crack: it was open',
            '   during tempering, so it formed in the quench',
            'Bright, clean metal: it broke after heat treat',
            'Beach marks: fatigue in service',
          ],
        },
      },
      {
        check: {
          ask: 'The old crack surface is dark with oxide from the furnace; the fresh break you made is bright. When did the crack form?',
          replies: ['During or right after the quench, before tempering', 'In service, by fatigue', 'When you broke it open', 'At the steel mill'],
          right: 0,
          why: 'Oxide and temper colors grow only when bare steel is heated in air. A crack that took color was open while the part was in the tempering furnace, so it came from the quench.',
        },
      },
      { say: "Next the lab cuts a section across a crack. It is mounted, ground, polished to a mirror and etched with nital, a weak nitric acid in alcohol." },
      { say: "That work follows ASTM E3 for preparing samples and E407 for etching. Trained staff do it under a fume hood with gloves and goggles." },
      {
        lab: {
          title: 'The cracked pin under the microscope',
          intro: "Come to the demonstration table. The section is mounted and etched, and it is under the metal microscope. Look closely.",
          steps: [
            {
              do: 'Look at the crack at low power',
              see: 'A dark, jagged line runs inward from the corner of the cross hole. It follows the old grain boundaries, zig-zagging rather than cutting straight.',
            },
            {
              do: 'Look near the surface',
              see: 'The structure is fine tempered martensite right to the surface, with no light band of ferrite. So the skin was not decarburized.',
            },
            {
              do: 'Look away from the crack',
              see: 'The core is tempered martensite too, even and fine. The heat treatment worked; the part simply cracked as it hardened.',
            },
            {
              do: 'Check the traveler for the load',
              ask: 'The traveler shows this load was quenched in water. The spec said oil. What does that suggest?',
              replies: ['A water quench on 4140 at a sharp corner caused quench cracks', 'The steel was the wrong grade', 'The pins cracked in service'],
              right: 0,
              why: 'Water cools 4140 far harder than it needs. A sharp corner concentrates the stress of martensite forming, and the pin cracked there during the quench.',
            },
          ],
          record: 'Write the three clues that point to a quench crack, in your own words.',
          after: 'Grain-boundary path, temper color, wrong quenchant, sharp corner. The evidence lines up.',
        },
      },
      { pause: "Any questions about the evidence? A good investigator lists every clue, even the ones that point the other way." },
      {
        say: "To check for a soft skin in numbers, labs run a hardness traverse: small Vickers dents in a line from the surface inward, per ASTM E384.",
        board: {
          title: 'Hardness traverse',
          lines: [
            'Microhardness (HV) every 0.1 mm from the surface',
            'Plot hardness against depth',
            'Decarb depth: where hardness reaches the core level',
            'Interpolate between two readings',
          ],
        },
      },
      {
        solve: {
          title: 'Read a traverse',
          prompt: 'A different shaft shows a soft skin. At 0.20 mm deep it reads 420 HV; at 0.30 mm it reads 500 HV. The spec counts the skin as ending at 480 HV. At what depth, in mm, does the reading reach 480 HV?',
          answer: 0.275,
          tolerance: 0.005,
          unit: 'mm',
          hints: [
            '480 is 60 of the 80 HV between the two readings.',
            '0.20 + (60 ÷ 80) × 0.10 mm.',
          ],
          solution: 'Between 0.20 and 0.30 mm hardness rises 80 HV. 480 − 420 = 60, which is 0.75 of the way. 0.20 + 0.75 × 0.10 = 0.275 mm.',
        },
      },
      { say: "Back to the pins. The first cause is the water quench. But ask why again: why was water used? Asking until you reach a fixable cause is the 5 Whys." },
      {
        say: "Here is where the whys led.",
        board: {
          title: 'The 5 Whys',
          lines: [
            'Why cracked? Quenched in water, sharp corner.',
            'Why water? The traveler said water.',
            'Why? It was copied from a 1045 job’s traveler.',
            'Why not caught? No review of new travelers.',
            'Root cause: no traveler review step',
          ],
        },
      },
      { say: "Fixing only the quench would fix one load. Adding a review step fixes every future load. That is the difference between a cause and a root cause." },
      { say: "You may also suggest a design change. A small radius at the cross hole would lower the stress there. The customer decides; you advise." },
      {
        check: {
          ask: 'Which action addresses the root cause in this case?',
          replies: ['Add a second-person review for every new traveler', 'Re-quench this load in oil', 'Retest the cracked pins', 'Buy a new test block'],
          right: 0,
          why: 'Re-quenching handles one load. The root cause was that a copied traveler went unchecked. A review step stops the same error on every job to come.',
        },
      },
      {
        explain: {
          ask: 'Explain how the evidence showed these were quench cracks, and why the root cause is not simply "water was used".',
          look: ['temper color', 'grain boundaries', 'sharp corner', 'traveler', 'root cause'],
          model: 'The crack faces had temper colors, so the cracks were open before tempering. They followed grain boundaries from a sharp corner. Water was the first cause, but it came from an unchecked traveler, which is the root cause.',
        },
      },
      { say: "Next lesson you tell the customer: a clear report, a corrective action, and a date. That email matters as much as the metallurgy." },
    ],
    recap: [
      'Gather facts first: where the crack starts, when it was found, and what the fracture face shows.',
      'Temper colors on an old crack mean it was open during tempering: a quench crack.',
      'Sections are polished and etched (ASTM E3, E407); a hardness traverse (E384) measures a soft skin.',
      'Ask why until you reach a fixable root cause, not just the first cause.',
    ],
    words: [
      { term: 'quench crack', means: 'a crack formed by the stresses of quenching, often at sharp corners' },
      { term: 'beach marks', means: 'curved lines on a fatigue fracture, showing where the crack paused and grew' },
      { term: 'nital', means: 'a weak solution of nitric acid in alcohol used to etch steel samples' },
      { term: 'hardness traverse', means: 'a line of small hardness tests from the surface inward' },
      { term: 'root cause', means: 'the deepest fixable reason a problem happened' },
      { term: '5 Whys', means: 'a method of asking why again and again until the root cause appears' },
    ],
    homework: {
      deed: 'Write a 5 Whys analysis of a real failure you have seen',
      how: '1. Pick a real broken or worn-out metal object at home: a snapped bolt, a bent tool, a cracked hinge, a rusted bracket. Do not break anything on purpose. 2. Photograph it and the broken face, if any. 3. Write the facts: where it broke, how it was used, how old it is. 4. Ask why five times and write each answer. 5. Name the root cause and one fix. 6. Save the photo and the page together.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'mse302-12',
    title: 'On the job: reporting to the customer',
    minutes: 13,
    goals: [
      'Structure a failure report with the 8D method',
      'Work out the numbers a customer will ask for',
      'Write a clear, honest email that reports a problem and its fix',
    ],
    steps: [
      {
        say: "The investigation is done. Now the customer needs to hear it. A clear report keeps the customer’s trust even when the news is bad.",
        board: {
          title: 'Telling the Customer',
          lines: [
            'The 8D report: a standard problem-solving format',
            'Containment: protect the customer now',
            'Root cause and corrective action',
            'A short, honest email with dates',
          ],
        },
      },
      {
        say: "Many manufacturers, especially in automotive, ask suppliers for an 8D report. Eight disciplines, in order.",
        board: {
          title: 'The 8D steps',
          lines: [
            'D1 team · D2 describe the problem · D3 contain it',
            'D4 root cause · D5 choose corrective actions',
            'D6 put them in place and verify',
            'D7 prevent it recurring · D8 recognize the team',
          ],
        },
      },
      { say: "Containment comes before the root cause. The customer needs good parts now. You stop shipping, hold the rest, and sort what is already out." },
      { say: "Here the shop held the whole lot and checked every pin by magnetic particle inspection, ASTM E1444. It shows surface cracks clearly." },
      {
        solve: {
          title: 'The defect rate',
          prompt: 'Magnetic particle inspection found 18 cracked pins in the lot of 600. What percent of the lot was cracked?',
          answer: 3,
          unit: '%',
          hints: [
            'Percent = cracked ÷ total × 100.',
            '18 ÷ 600 = 0.03.',
          ],
          solution: '18 ÷ 600 = 0.03, and 0.03 × 100 = 3%. The other 582 pins passed inspection.',
        },
      },
      {
        check: {
          ask: 'The customer asks why you did not just ship the 582 good pins before writing anything. What is the right reason?',
          replies: ['They were held until every pin was inspected and cleared', 'Shipping fast matters more than the report', 'The report always comes before inspection', 'The good pins must be re-treated anyway'],
          right: 0,
          why: 'Containment means nothing leaves until it is proven good. Once inspection cleared the 582 pins, they could ship, with the inspection record.',
        },
      },
      {
        say: "Containment has its own checklist. It is the part of the 8D the customer reads first.",
        board: {
          title: 'D3: containment',
          lines: [
            'Stop shipping the suspect lot',
            'Hold all stock: at your plant, in transit, at the customer',
            'Sort 100%: inspect every part',
            'Ship only proven-good parts, with records',
          ],
        },
      },
      { say: "D4 and D5 come from last lesson. Root cause: a copied traveler went unchecked. Corrective action: a second person reviews every new traveler." },
      { say: "D6 means proving it worked. The next three loads are oil quenched, inspected 100 percent, and hardness tested. Zero cracks gives evidence, not hope." },
      { say: "D7 spreads the fix. Every traveler in the system is checked for the same copying error, not just the one for this pin." },
      { pause: "Any questions about the 8D? It looks like paperwork, but each step forces a question people forget to ask." },
      {
        say: "Now the email. The customer’s buyer reads it on a phone between meetings. Put the answer first.",
        board: {
          title: 'A good problem email',
          lines: [
            'First line: what happened and that it is contained',
            'Numbers: how many, how found',
            'Root cause in one sentence, plainly',
            'Corrective action and the date it takes effect',
            'What you need from them; your full 8D attached',
          ],
        },
      },
      { say: "Do not hide the fault, and do not blame a person by name. Say what the process allowed and how you changed the process." },
      { say: "Keep it short. A hundred and fifty words beats a page. The 8D attached holds the detail for anyone who wants it." },
      {
        code: {
          title: 'Email to the customer',
          kind: 'write',
          prompt: 'Write the email to the customer’s buyer about the cracked 4140 pins. Say what happened, that it is contained, the numbers, the root cause, the corrective action, and a date. 90 to 200 words.',
          starter: '',
          tests: [
            { name: '90 to 200 words', words: [90, 200] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Says the parts are contained or held', uses: 'contain|held|hold|quarantin', flags: 'i' },
            { name: 'Gives the numbers (18 of 600)', uses: '18' },
            { name: 'Names the root cause', uses: 'root cause', flags: 'i' },
            { name: 'Names the corrective action (oil quench or review)', uses: 'review|oil', flags: 'i' },
            { name: 'Gives a date', uses: 'January|February|March|April|May|June|July|August|September|October|November|December|\\d{1,2}/\\d{1,2}' },
          ],
          hints: [
            'Open with one sentence: some pins cracked, the lot is held, and nothing more will ship until inspected.',
            'Then the numbers, then "The root cause was…", then "We have…" for the fix, then a date such as December 15.',
          ],
          solution: 'Hello Dana,\n\nThank you for flagging the cracked pins in lot 2214. The whole lot is now contained at our plant, and magnetic particle inspection found quench cracks in 18 of the 600 pins. The 582 good pins are ready to ship with their inspection records. The root cause was a traveler copied from another job, which called for a water quench instead of oil. It was not caught because new travelers had no review step. We have corrected the traveler, and from December 15 a second person reviews every new traveler before a load runs. The next three loads will be inspected 100 percent. Please let us know if you want the 582 pins sent now. Our full 8D report is attached.\n\nBest regards,\nSam',
          review: 'Answer first, numbers stated, a plain root cause with no blame on a person, a corrective action with a date, and a clear request.',
          after: 'That is an email a buyer can act on in a minute. It is honest and it closes with a next step.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in this email?',
          replies: ['“The root cause was an unreviewed traveler; reviews start December 15.”', '“Our operator Joe made a mistake.”', '“Steel sometimes cracks, so this is normal.”', '“We are not sure what happened.”'],
          right: 0,
          why: 'It states the cause plainly and gives a dated fix. Blaming a person misses the process failure, and the other two are untrue or unhelpful when you do know the cause.',
        },
      },
      {
        note: {
          prompt: 'Write the 8D steps in your own words, one line each, and star the one you think shops most often rush.',
          example: 'D3 contain: stop bad parts reaching the customer...',
        },
      },
      { say: "That closes On the Job. Next unit is yours: one real project, from plan to finished page you can show an employer." },
    ],
    recap: [
      'The 8D report: team, problem, containment, root cause, corrective action, verification, prevention, recognition.',
      'Contain first: hold and inspect so only proven-good parts reach the customer.',
      'Blame the process, not a person, and prove the fix with evidence.',
      'A good problem email puts the answer first, gives numbers, cause, fix and a date.',
    ],
    words: [
      { term: '8D report', means: 'an eight-step problem-solving report many manufacturers ask suppliers for' },
      { term: 'containment', means: 'quick actions that stop bad parts reaching the customer' },
      { term: 'corrective action', means: 'a change that removes the root cause so the problem cannot return' },
      { term: 'magnetic particle inspection', means: 'a test that shows surface cracks in steel using magnetism and fine iron powder' },
    ],
    homework: {
      deed: 'Write a short 8D report for the failure from your last homework',
      how: '1. Take your 5 Whys page from last lesson. 2. Write a one-page 8D for it, one short paragraph per D (D1 to D8); for D1, the team may be just you. 3. For D6, say how you would prove the fix works. 4. Then write a 120-word email that reports it to a friend or family member who owns the object, and send it or keep it with the 8D. 5. Save both.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'mse302-13',
    title: 'Your project: plan a heat-treat spec',
    minutes: 13,
    goals: [
      'Choose a real steel part you own and find or reasonably assume its steel',
      'Set target properties from the job the part does',
      'Write a project plan with sources, assumptions and a schedule',
    ],
    steps: [
      {
        say: "This unit is your project. Over four lessons you write a real heat-treat specification for a steel part you own, and you keep it.",
        board: {
          title: 'Your Project: A Heat-Treat Spec',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: write the spec',
            'Lesson 15: check it and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: "One firm rule first. This project is done on paper and screen, as an engineer does it." },
      { say: "You do not heat treat at home. That needs a real furnace, fire controls and training. Shops and school labs have them." },
      {
        say: "Pick a steel part you own that clearly needed a heat treatment. A tool is ideal, because its job is plain and its maker often names the steel.",
        board: {
          title: 'Good project parts',
          lines: [
            'A wood chisel, a cold chisel, a punch',
            'A kitchen knife or a pocketknife blade',
            'A wrench, a screwdriver tip, a garden spade',
            'A spring, a bicycle axle, a hitch pin',
          ],
        },
      },
      { say: "Next find the steel. Look for a stamp on the part, the maker’s website, or the manual. Many tool makers name the grade: O1, 1095, S7, 5160." },
      { say: "If no one says, choose a likely grade from what similar parts use, and label it as an assumption. Honest assumptions are fine. Hidden ones are not." },
      {
        say: "Here is a worked example we will follow all unit. Jordan has a wood chisel. The maker’s page says it is O1 tool steel at 58 to 61 HRC.",
        board: {
          title: 'Example: Jordan’s O1 chisel',
          lines: [
            'O1: oil-hardening tool steel, about 0.90% C',
            'Job: hold a keen edge; take mallet blows',
            'Fear: edge rolls if soft, chips if too hard',
            'Target: 58–61 HRC (maker’s stated range)',
          ],
        },
      },
      {
        check: {
          ask: 'Jordan’s chisel edge chips under the mallet. Which way should the target hardness move?',
          replies: ['A little lower, toward more toughness', 'Higher, toward more hardness', 'It does not matter', 'Much lower, below 40 HRC'],
          right: 0,
          why: 'Chipping means the edge is too brittle. A slightly higher temper gives up a little hardness for toughness. Below 40 HRC the edge would roll and dull at once.',
        },
      },
      { say: "Now the facts the spec will need. For each one, write where it came from. A data sheet from a steel maker is the best source." },
      {
        say: "O1’s data sheets give these, in Fahrenheit as U.S. makers publish them. Your steel will have its own numbers.",
        board: {
          title: 'O1 from a maker’s data sheet',
          lines: [
            'Austenitize 1450–1500 °F; hold 10–30 min at heat',
            'Quench in warm oil',
            'Temper at once: about 350–500 °F',
            'Hardness falls as temper temperature rises',
          ],
        },
      },
      {
        solve: {
          title: 'Convert the data sheet',
          prompt: 'Jordan picks the middle of O1’s range: austenitize at 1475 °F. What is that in °C? Give one decimal place.',
          answer: 801.7,
          tolerance: 0.5,
          unit: '°C',
          hints: [
            '°C = (°F − 32) × 5 ÷ 9.',
            '(1475 − 32) = 1443; 1443 × 5 ÷ 9.',
          ],
          solution: '(1475 − 32) × 5 ÷ 9 = 1443 × 5 ÷ 9 = 7215 ÷ 9 ≈ 801.7 °C.',
          after: 'Write both scales in your spec. Readers in other countries, and many standards, use Celsius.',
        },
      },
      { pause: "Any questions about choosing a part or a steel? Choosing well now makes the next three lessons easy." },
      { say: "Keep the scope small: one part, one steel, one treatment. A clear spec for a chisel beats a vague one for a whole toolbox." },
      { say: "Last, plan your four sittings. Today the plan. Next the spec. Then the check against sources and a reviewer. Last, the finished page." },
      {
        check: {
          ask: 'You cannot find the grade of your garden spade anywhere. What is the honest way forward?',
          replies: ['Assume a likely grade, say why, and label it an assumption', 'Pick the grade with the best data sheet and present it as fact', 'Skip the steel entirely', 'Choose a new part every lesson'],
          right: 0,
          why: 'Engineers work with assumptions all the time. The rule is to state them, give a reason, and say how you would confirm them, such as a lab analysis.',
        },
      },
      {
        note: {
          prompt: 'Write your part, its job, the failure you fear most, its steel (or your assumption) and your target hardness.',
          example: 'Wood chisel. Job: hold an edge. Fear: chipping. O1. Target 58–61 HRC.',
        },
      },
      { say: "Do the homework carefully. The next three lessons build on the plan you write today." },
    ],
    recap: [
      'Your project: a real heat-treat specification for a steel part you own, done on paper, not in a home furnace.',
      'Find the grade from a stamp, the maker or a manual, or state a reasoned assumption.',
      'Set the target hardness from the part’s job and the failure you fear most.',
      'Record a source for every number; a steel maker’s data sheet is the best one.',
    ],
    words: [
      { term: 'specification (spec)', means: 'a written document that states exactly what must be done and to what limits' },
      { term: 'data sheet', means: 'a steel maker’s published page of a grade’s chemistry, treatments and properties' },
      { term: 'O1 tool steel', means: 'an oil-hardening tool steel with about 0.9% carbon, common in chisels and dies' },
      { term: 'assumption', means: 'a value taken as true for now, stated openly, to be checked later' },
    ],
    homework: {
      deed: 'Write your project plan: part, steel, target hardness and sources',
      how: '1. Choose one steel part you own. Photograph it. 2. Write its job and the failure you fear most. 3. Find its steel grade (stamp, maker, manual) or choose a likely one and label it an assumption, with your reason. 4. Find a free data sheet for that grade from a steel maker and save the link. 5. Write a target hardness range and where it came from. 6. Save it all as one page named Project Plan. Do not heat treat anything at home.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'mse302-14',
    title: 'Your project: write the specification',
    minutes: 14,
    goals: [
      'Lay out a heat-treat specification section by section',
      'Fill in each step with a temperature, a time and a reason',
      'Use the tempering parameter to adjust a temper to a real schedule',
    ],
    steps: [
      {
        say: "Today you write the spec. A heat treater who has never met you should be able to follow it and get the part right the first time.",
        board: {
          title: 'Writing the Spec',
          lines: [
            'The sections every spec has',
            'Each step: temperature, time, medium, reason',
            'Acceptance: what hardness, tested where',
            'Adjusting the temper with Hollomon–Jaffe',
          ],
        },
      },
      {
        say: "Use these sections, in this order. Real shop specs and drawings carry the same parts, though the layout varies.",
        board: {
          title: 'Spec sections',
          lines: [
            '1 Part, drawing or photo, and steel grade',
            '2 Condition as received (annealed? hardness?)',
            '3 Process: preheat, austenitize, quench, temper',
            '4 Acceptance: hardness range, test location',
            '5 Notes: surface protection, cautions, sources',
          ],
        },
      },
      { say: "In the process section, give every step four things: a temperature in °F and °C, a time, the medium, and one short reason." },
      {
        say: "Here is Jordan’s process section for the O1 chisel, drawn from the data sheet and earlier lessons.",
        board: {
          title: 'O1 chisel: process',
          lines: [
            'Austenitize 1475 °F (802 °C); hold 15 min at heat',
            'Wrap in stainless foil: no decarb at the edge',
            'Quench in warm oil, about 120 °F (49 °C)',
            'Temper at once: 2 h at 392 °F (200 °C), twice',
            'Air cool to room temperature between tempers',
          ],
        },
      },
      { say: "Why temper twice? The first temper softens the martensite. As it cools, some retained austenite turns to fresh martensite. The second tempers that." },
      { say: "Why at once? Untempered martensite is under high stress. Tool steel makers say to temper as soon as the part is cool enough to hold in a bare hand." },
      {
        check: {
          ask: 'Which line is a proper process step for a spec?',
          replies: ['Temper 2 h at 400 °F (204 °C), air cool', 'Temper until it looks right', 'Heat it hot and dunk it', 'Temper as usual'],
          right: 0,
          why: 'A spec step names a temperature, a time and a medium so anyone can repeat it. "Until it looks right" and "as usual" depend on one person’s memory.',
        },
      },
      { pause: "Any questions about the sections? If a line in your spec would make a stranger ask “how hot?” or “how long?”, it is not finished." },
      { say: "Now a real scheduling snag. Suppose the shop’s tempering oven runs one-hour cycles only. You can use lesson eight’s Hollomon–Jaffe parameter." },
      { say: "Keep P the same. Two hours at 200 °C gives P = 473 × (20 + log 2). Solve for the one-hour temperature, which needs log 1 = 0." },
      {
        solve: {
          title: 'One hour instead of two',
          prompt: 'The spec says temper 2 h at 200 °C. Use P = T × (20 + log₁₀ t), T in kelvin, t in hours. What temperature in °C gives the same P in 1 hour?',
          answer: 207,
          tolerance: 1,
          unit: '°C',
          hints: [
            'P = 473 × (20 + 0.301) ≈ 9,602.',
            'For 1 hour, T = 9,602 ÷ 20 in kelvin; subtract 273.',
          ],
          solution: 'P = 473 × 20.301 ≈ 9,602. For 1 h: T = 9,602 ÷ 20 ≈ 480.1 K, and 480.1 − 273 ≈ 207 °C. One hour at about 207 °C matches two hours at 200 °C.',
          after: 'Only seven degrees. Note the change in your spec, with the reason, so the next reader understands it.',
        },
      },
      { say: "Treat that as an estimate. The steel maker’s own tempering chart is the authority. Your spec should cite it." },
      {
        say: "Then the acceptance section. It says how anyone can prove the job was done.",
        board: {
          title: 'O1 chisel: acceptance',
          lines: [
            'Hardness 58–61 HRC, Rockwell C per ASTM E18',
            'Test on the flat back, away from the edge',
            'No cracks on visual check',
            'Record readings with date and tester',
          ],
        },
      },
      { say: "Notice the test location. The cutting edge is too thin for a valid Rockwell test, so the spec names a flat, thicker spot instead." },
      {
        check: {
          ask: 'Why does Jordan’s spec say to test hardness on the flat back, not the cutting edge?',
          replies: ['The edge is too thin for a valid Rockwell dent', 'The edge is always softer', 'Testing the edge is against the law', 'The back is the only steel part'],
          right: 0,
          why: 'ASTM E18 needs the part to be at least ten times as thick as the dent is deep. A thin edge would bend under the load and give a false number.',
        },
      },
      {
        explain: {
          ask: 'Explain why a good spec gives every step a temperature, a time, a medium and a reason.',
          look: ['repeat', 'temperature', 'time', 'reason', 'reader'],
          model: 'So anyone can repeat it exactly and get the same result, and so the next reader knows why each step is there and will not change it carelessly.',
        },
      },
      { say: "Write your own spec for homework. Next lesson you check it against sources, run it on test pieces here, and make it better." },
    ],
    recap: [
      'A spec has five parts: part and steel, condition received, process, acceptance and notes.',
      'Each process step gives a temperature in °F and °C, a time, a medium and a reason.',
      'Tool steels are tempered at once after quenching, often twice.',
      'Hollomon–Jaffe can adjust a temper to a schedule; the maker’s chart stays the authority.',
    ],
    words: [
      { term: 'acceptance criteria', means: 'the tests and limits that prove a job was done right' },
      { term: 'double temper', means: 'tempering twice, so martensite formed after the first temper is tempered too' },
      { term: 'condition as received', means: 'the state a part or bar arrives in, such as annealed, before treatment' },
      { term: 'preheat', means: 'warming a part partway before full heat, to reduce distortion and cracking' },
    ],
    homework: {
      deed: 'Write the full heat-treat specification for your project part',
      how: '1. Open your Project Plan. 2. In a document, write all five sections: part and steel, condition as received, process, acceptance and notes. 3. Give every process step a temperature in °F and °C, a time, a medium and a reason, each taken from your data sheet. 4. Write the hardness range, the test method and where on the part to test. 5. List your sources. 6. Save it as Spec, version 1. Paper only: no heat treating at home.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'mse302-15',
    title: 'Your project: check it and improve it',
    minutes: 14,
    goals: [
      'Check a spec against its sources and a review checklist',
      'Test a spec on coupons and read what the results say',
      'Revise the spec and record what changed and why',
    ],
    steps: [
      {
        say: "Your spec is written. Today you try to break it. Every real spec is checked by someone other than its author before it is used.",
        board: {
          title: 'Check and Improve',
          lines: [
            'Check every number against its source',
            'Run the review checklist',
            'Trial it on test coupons',
            'Revise, and log what changed',
          ],
        },
      },
      {
        say: "Start with the checklist. Go line by line. Most errors are small and dull, which is why they get through.",
        board: {
          title: 'Spec review checklist',
          lines: [
            'Every temperature in °F and °C, and they agree',
            'Every number traced to a source',
            'Hardness range reachable for this steel',
            'Test location valid (thick and flat enough)',
            'Risks named: decarb, cracking, warping',
          ],
        },
      },
      { say: "Do it slowly, with the data sheet open beside the spec. Tick each number only when you have found it in the source." },
      { say: "Unit mix-ups are the classic. A temper written as 400 with no scale could be 400 °F or 400 °C. Those give very different hardness." },
      {
        check: {
          ask: 'A spec reads: "Temper 2 h at 400." What is wrong?',
          replies: ['No unit: 400 °F and 400 °C are very different tempers', 'Nothing: shops know what is meant', 'Two hours is too long for any steel', '400 is too hot for any steel'],
          right: 0,
          why: '400 °F is about 204 °C, a light temper for a hard tool. 400 °C would soften O1 far below its target. A missing unit can ruin a load.',
        },
      },
      { say: "Next, check the hardness target against the steel maker’s tempering chart. Can this steel reach this hardness at this temper? Read it off the chart." },
      {
        solve: {
          title: 'Read the tempering chart',
          prompt: 'A data sheet lists O1 tempered at 175 °C as 62 HRC and at 260 °C as 58 HRC. Assume a straight line between. What tempering temperature, in °C, should give 60 HRC?',
          answer: 217.5,
          tolerance: 1,
          unit: '°C',
          hints: [
            '60 HRC is halfway between 62 and 58.',
            'Halfway from 175 to 260 °C: 175 + 0.5 × 85.',
          ],
          solution: '60 is halfway between 62 and 58, so take halfway between 175 and 260: 175 + 0.5 × 85 = 217.5 °C.',
          after: 'A straight line is only an estimate between two points. If the chart shows a curve, read the curve.',
        },
      },
      { pause: "Any questions so far about checking a spec? If you find nothing wrong, look again: a first version always has something." },
      {
        say: "The chart says yes, so the target is reachable. Now the risks. Name each one in the spec, with what you do about it.",
        board: {
          title: 'Risks for the chisel',
          lines: [
            'Decarb at the thin edge: wrap in foil',
            'Overheating the thin edge: hold time, not extra heat',
            'Cracking: temper at once, never leave it untempered',
            'Warping: lower the part into oil straight, not flat',
          ],
        },
      },
      { say: "Now the trial. Engineers prove a new spec on test coupons, small pieces of the same steel, before risking real parts. Esther will run Jordan’s." },
      {
        lab: {
          title: 'Trial the chisel spec on coupons',
          at: 1,
          intro: "Come to the furnace. Esther has three O1 coupons, the chisel’s thickness. Two are foil-wrapped; one, by mistake, is not. Let us run Jordan’s spec.",
          steps: [
            {
              do: 'Austenitize at 1475 °F and quench in oil',
              see: 'After fifteen minutes at heat, each coupon goes into warm oil with a short flare of smoke. The lid is beside the tank. They come out dark and hard.',
            },
            {
              do: 'Temper twice at the spec temperature',
              see: 'Two hours, cool to room temperature, two hours more. The coupons take on a faint straw color where the foil was opened.',
            },
            {
              do: 'Test the wrapped coupons',
              see: 'Readings on the two wrapped coupons: 60, 59, 61 and 60 HRC. Inside the 58–61 range.',
            },
            {
              do: 'Test the unwrapped coupon',
              see: 'The surface reads 54 HRC. Esther grinds off 0.3 mm and tests again: 60 HRC. The skin was soft and the core was fine.',
            },
            {
              do: 'Decide what to change in the spec',
              ask: 'What does the unwrapped coupon tell you to change?',
              replies: ['Make foil wrap a required step, or leave grind stock', 'Raise the austenitizing temperature', 'Quench in water instead', 'Drop the second temper'],
              right: 0,
              why: 'The soft skin was decarburization in air. The core was right, so the recipe works. The fix is to require surface protection, or to leave metal to grind off.',
            },
          ],
          record: 'Write the readings for each coupon, and the change the trial told you to make.',
          after: 'That is why trials exist. The spec worked, and one weak line became a required step.',
        },
      },
      { say: "Next, get a second reader: a teacher, a machinist, a classmate, or someone in a metalworking club." },
      { say: "Ask them one plain question: what would you do differently? Then listen, and do not argue while they answer." },
      { say: "Thank them, and take every comment seriously, even the ones you reject. If you reject one, write why. That habit marks a professional." },
      {
        say: "Then revise. Keep a revision log at the bottom of the spec. Every serious spec has one.",
        board: {
          title: 'Revision log',
          lines: [
            'Rev A: first issue',
            'Rev B: foil wrap now required (trial: soft skin)',
            'Rev B: temper units written in °F and °C',
            'Each line: what changed, why, date, who',
          ],
        },
      },
      {
        check: {
          ask: 'Why keep a revision log instead of just editing the spec?',
          replies: ['So readers know what changed, why, and which version they hold', 'Logs make the spec longer, which looks better', 'Only lawyers read them', 'Edits are forbidden after Rev A'],
          right: 0,
          why: 'A shop may hold parts made to Rev A and Rev B. The log tells everyone which rules applied when, and why the change was made, so no one undoes it.',
        },
      },
      {
        explain: {
          ask: 'Explain what the trial on coupons proved, and why the soft unwrapped coupon was useful, not a failure.',
          look: ['coupon', 'decarburization', 'foil', 'core', 'revise'],
          model: 'The wrapped coupons hit the target, so the recipe works. The unwrapped one lost carbon at the surface, which showed that surface protection must be a required step. Finding that on a coupon is cheap; on real parts it is not.',
        },
      },
      { say: "Your homework is your own check and revision. Next lesson, the last, you finish the spec and learn to show it to an employer." },
    ],
    recap: [
      'Check every number against its source, and write every temperature with its unit.',
      'Read the steel maker’s tempering chart to confirm the target is reachable.',
      'Trial a spec on coupons before real parts; a surprise there is cheap.',
      'Get a second reader, revise, and keep a revision log: what, why, when, who.',
    ],
    words: [
      { term: 'test coupon', means: 'a small piece of the same material, treated with the parts to prove the process' },
      { term: 'revision log', means: 'a list at the end of a document of each change, its reason, date and author' },
      { term: 'grind stock', means: 'extra metal left on a part to be ground off after heat treatment' },
      { term: 'peer review', means: 'a check of your work by another qualified person before it is used' },
    ],
    homework: {
      deed: 'Review your spec, get one outside comment, and issue Rev B',
      how: '1. Run the five-line checklist from class on your spec and mark each line pass or fix. 2. Check each number against your data sheet. 3. Send the spec to one person who knows tools or metal (a teacher, a machinist, a classmate) and ask what they would change. 4. Make your fixes and add a revision log at the bottom. 5. Save it as Spec, Rev B, with their comment kept beside it.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'mse302-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the spec as a clean, one-page document',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next in heat treating and materials',
    ],
    steps: [
      {
        say: "Last lesson. You finish the spec and learn to show it. A finished, honest piece of work is worth more than ten good ideas.",
        board: {
          title: 'Finish and Show',
          lines: [
            'A clean one-page spec, Rev B or later',
            'A short project summary',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: "Finish the page first. One page, a clear title, the five sections, the revision log, and your sources. Export a PDF so it looks the same anywhere." },
      { say: "Add a photo of the part and a simple sketch showing where the hardness is tested. Pictures make a spec quick to read." },
      {
        say: "Then write a short project summary for a portfolio. Four parts, a sentence or two each.",
        board: {
          title: 'Project summary',
          lines: [
            'The problem: the part and what it must do',
            'What I did: steel, process, numbers',
            'How I checked it: sources, trial, review',
            'The result and what I would do next',
          ],
        },
      },
      { say: "Be exact about what you did. You wrote, checked and had a spec reviewed. You did not run a furnace or a trial. Honest claims hold up in an interview." },
      {
        solve: {
          title: 'The trial’s average hardness',
          prompt: 'Jordan’s summary quotes the class trial run on his spec. The wrapped coupons read 60, 59, 61 and 60 HRC. What is the average, in HRC?',
          answer: 60,
          unit: 'HRC',
          hints: [
            'Add the four readings.',
            '60 + 59 + 61 + 60 = 240; divide by 4.',
          ],
          solution: '(60 + 59 + 61 + 60) ÷ 4 = 240 ÷ 4 = 60 HRC, with a spread of 59 to 61, inside the 58–61 target.',
        },
      },
      { say: "Quote it with its range: average 60 HRC, readings 59 to 61, target 58 to 61. Quote only data that was really measured on your work." },
      {
        say: "Now the résumé line. Start with a strong verb, name the work, and give one number. Put it under Projects.",
        board: {
          title: 'A résumé line',
          lines: [
            'Wrote a heat-treat specification for an O1 tool',
            'steel chisel (58–61 HRC); checked against the',
            'maker’s data sheet and peer review; issued Rev B',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is both strong and honest for this project?',
          replies: ['Wrote and peer-reviewed a heat-treat spec for O1 steel, 58–61 HRC target', 'Ran an industrial heat treat line for O1 tooling', 'Expert in all steels', 'Helped with some metal stuff'],
          right: 0,
          why: 'It names the real work and a number. Claiming you ran a production line is untrue, “expert in all steels” cannot be backed up, and the last says nothing.',
        },
      },
      { pause: "Any questions about showing the work? Practice saying the project out loud once before anyone asks you about it." },
      { say: "In an interview, tell it as a story: the situation, the task, what you did, and the result." },
      { say: "The mistake your review caught is your best part. It shows you check your own work and fix what you find." },
      {
        code: {
          title: 'Your project summary',
          kind: 'write',
          prompt: 'Write a portfolio summary of your heat-treat spec project: the part and its job, the steel and process, how you checked it, and the result. 80 to 160 words, in the first person.',
          starter: '',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'In the first person', uses: '\\bI\\b' },
            { name: 'Names a hardness in HRC', uses: 'HRC' },
            { name: 'Says how you checked it', uses: 'review|trial|coupon|checked|data sheet', flags: 'i' },
            { name: 'Names a temper or a quench', uses: 'temper|quench', flags: 'i' },
          ],
          hints: [
            'One or two sentences each: the part, the process, the check, the result.',
            'Example opening: "I wrote a heat-treat specification for my O1 steel wood chisel, which must hold an edge under mallet blows."',
          ],
          solution: 'I wrote a heat-treat specification for my O1 steel wood chisel, which must hold a keen edge under mallet blows without chipping. From the steel maker’s data sheet I set a process: austenitize at 1475 °F, quench in warm oil, and temper twice for two hours near 400 °F, with a target of 58 to 61 HRC. I checked every number against its source and asked a machinist to review it. He warned that the thin edge would lose carbon in open air, so Rev B now requires foil wrap. Next I would like to study tempering charts for other tool steels.',
          review: 'Clear part and job, a real process with numbers, an honest account of how it was checked, a result with a number, and a next step.',
          after: 'That is a summary an engineer would be glad to read. Put it beside the spec in your portfolio.',
        },
      },
      { say: "What next? The ASM Handbook, Volume 4, is the standard reference on heat treating. Many libraries hold it. ASM International has student memberships." },
      { say: "Groups like the ASM Heat Treating Society hold conferences and post job boards. Going once is a good way to meet people in the trade." },
      {
        say: "Here is a short map of where this class can lead.",
        board: {
          title: 'What to learn next',
          lines: [
            'Polymers, ceramics and composites: beyond metal',
            'Metallography: preparing and reading samples',
            'Surface hardening: carburizing, nitriding, induction',
            'CALPHAD: computed phase diagrams',
          ],
        },
      },
      { say: "Beyond that, metallography is a hands-on skill worth learning, and computational tools now predict phase diagrams from data, a method called CALPHAD." },
      {
        check: {
          ask: 'Which is the best next step to grow this project into a skill?',
          replies: ['Write a second spec for a different steel and compare them', 'Heat treat parts at home with a torch', 'Stop now: one spec is enough', 'Memorize every data sheet'],
          right: 0,
          why: 'A second spec, for a steel that behaves differently, builds judgment. Home heat treating with a torch is unsafe without training and the right equipment.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for this project and one thing you want to learn next in materials.',
          example: 'Wrote and reviewed a heat-treat spec for O1 steel... Next: metallography.',
        },
      },
      { say: "That is the class. You can read a phase diagram, plan a treatment, run it like a shop, and write it up. Well done. I hope you keep going." },
    ],
    recap: [
      'Finish the spec as a one-page PDF with photo, sketch, revision log and sources.',
      'A portfolio summary covers the problem, what you did, how you checked it and the result.',
      'Résumé lines are strong and honest: a verb, the real work, one number.',
      'Next: the ASM Handbook (Vol. 4), metallography, and computational tools such as CALPHAD.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work that you can show to an employer' },
      { term: 'project summary', means: 'a short write-up of a project: problem, work, check and result' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'CALPHAD', means: 'a computer method that calculates phase diagrams from measured data' },
    ],
    homework: {
      deed: 'Finish your spec as a PDF and add it to your portfolio with a summary',
      how: '1. Clean up your spec into one page: title, five sections, revision log, sources, a photo and a test-location sketch. 2. Export it as a PDF. 3. Write a 100-word project summary and one résumé line. 4. Put the PDF and summary in a portfolio folder or online page. 5. Practice the two-minute STAR story out loud once and record it on your phone. 6. Send the PDF to the person who reviewed it, with thanks.',
      link: 'https://www.asminternational.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A binary alloy sits between its liquidus and solidus temperatures. What phases are present?',
    replies: ['Only liquid', 'Only solid', 'Liquid and solid together', 'Two different liquids'],
    right: 2,
    why: 'Between liquidus and solidus the alloy is partly frozen: a liquid and a solid coexist. That is why alloys melt and freeze over a range.',
  },
  {
    ask: 'In a two-phase region, C0 = 30, the liquid is 20 and the solid is 40 (wt% B). What fraction is solid?',
    replies: ['0.25', '0.75', '0.33', '0.50'],
    right: 3,
    why: 'W_solid = (30 − 20) ÷ (40 − 20) = 10 ÷ 20 = 0.50. The alloy is exactly halfway along the tie line, so half and half.',
  },
  {
    ask: 'Why is a eutectic composition useful for solder?',
    replies: ['It is the hardest composition', 'It melts and freezes at one sharp temperature', 'It contains no tin', 'It never oxidizes'],
    right: 1,
    why: 'A eutectic has the lowest melting point of the system and freezes completely at a single temperature, with no pasty range for a joint to be disturbed in.',
  },
  {
    ask: 'Which phase of iron is FCC and can dissolve up to 2.14 wt% carbon?',
    replies: ['Ferrite', 'Cementite', 'Pearlite', 'Austenite'],
    right: 3,
    why: 'Austenite is FCC iron, with larger gaps for carbon than BCC ferrite, so it holds far more. Cementite is the carbide Fe₃C, and pearlite is a mixture.',
  },
  {
    ask: 'A slowly cooled steel with 0.76 wt% C is examined at room temperature. What do you see?',
    replies: ['Entirely pearlite', 'Ferrite grains only', 'Martensite', 'Pearlite with cementite along the boundaries'],
    right: 0,
    why: 'At the eutectoid composition all the austenite becomes pearlite at 727 °C, with no excess ferrite or cementite.',
  },
  {
    ask: 'What fraction of a slowly cooled 0.40 wt% C steel is pearlite? Use 0.022 and 0.76 as the tie line ends.',
    replies: ['About 0.49', 'About 0.51', 'About 0.40', 'About 0.76'],
    right: 1,
    why: '(0.40 − 0.022) ÷ (0.76 − 0.022) = 0.378 ÷ 0.738 = 0.51. The other 0.49 is proeutectoid ferrite.',
  },
  {
    ask: 'A melt is undercooled much more before freezing. Compared with a slow freeze, the grains will usually be…',
    replies: ['Coarser', 'Finer', 'The same size', 'A single large grain'],
    right: 1,
    why: 'Deeper undercooling shrinks the critical nucleus and starts many more nuclei. Many growing grains meet while small.',
  },
  {
    ask: 'On a TTT diagram of eutectoid steel, you cool fast enough to miss the nose, down to the martensite start temperature. What forms?',
    replies: ['Coarse pearlite', 'Fine pearlite', 'Martensite', 'More ferrite'],
    right: 2,
    why: 'Passing left of the nose gives no time for diffusion-controlled pearlite or bainite. Below Ms, the lattice shears into hard, brittle martensite.',
  },
  {
    ask: 'A quenched steel part cracks in use. What heat treatment step was probably skipped?',
    replies: ['Annealing at 1200 °C', 'Normalizing in air', 'Tempering', 'Austenitizing'],
    right: 2,
    why: 'As-quenched martensite is very hard but brittle. Tempering reheats it below 727 °C, trading some hardness for toughness.',
  },
  {
    ask: 'A thick shaft must harden through, quenched in oil. What most improves its hardenability?',
    replies: ['Alloying with Cr and Mo', 'Cooling it slower', 'Removing carbon', 'Austenitizing at a lower temperature'],
    right: 0,
    why: 'Chromium and molybdenum shift the TTT nose to longer times, so a slower oil quench still avoids pearlite deep inside the part.',
  },
  {
    ask: 'A 40 wt% Sn lead-tin alloy is cooled slowly to just below 183 °C. Which tie line ends give the share of primary alpha versus eutectic?',
    replies: ['0 and 100 wt% Sn', '18.3 and 61.9 wt% Sn', '18.3 and 97.8 wt% Sn', '40 and 61.9 wt% Sn'],
    right: 1,
    why: 'Primary alpha versus eutectic uses alpha’s limit, 18.3, and the eutectic point, 61.9. The line from 18.3 to 97.8 gives total alpha and beta instead.',
  },
  {
    ask: 'A slowly cooled plain carbon steel shows about 50% pearlite and 50% ferrite. About how much carbon does it hold?',
    replies: ['0.76 wt%', '0.10 wt%', '1.0 wt%', 'About 0.39 wt%'],
    right: 3,
    why: 'C0 ≈ 0.022 + 0.50 × (0.76 − 0.022) ≈ 0.39 wt% C. Pearlite alone would be 0.76; half pearlite is roughly halfway along the tie line.',
  },
  {
    ask: 'Why is a CCT diagram, not a TTT diagram, the right chart for a shaft cooled in oil?',
    replies: ['The shaft cools continuously, not at one held temperature', 'CCT diagrams are only for alloy steels', 'TTT diagrams are for heating only', 'Oil quenches have no transformations'],
    right: 0,
    why: 'A TTT diagram assumes an instant drop and a hold at one temperature. Real parts cool continuously, and the CCT curves sit at later times and lower temperatures.',
  },
  {
    ask: 'Using P = T(20 + log t), with T in kelvin and t in hours, what is P for tempering 1 hour at 500 °C?',
    replies: ['10,000', '7,730', '15,460', '20,500'],
    right: 2,
    why: '500 °C is 773 K. log 1 = 0, so P = 773 × 20 = 15,460. Using 500 instead of 773 gives 10,000, the classic units mistake.',
  },
  {
    ask: 'On a Jominy test, 1045 and 4140 both read about 55 HRC at the quenched end, but 4140 stays hard much farther along. Why?',
    replies: ['4140 has far more carbon', 'The 1045 bar was tested wrong', 'They were quenched in different liquids', 'Chromium and molybdenum give 4140 higher hardenability'],
    right: 3,
    why: 'With similar carbon, peak hardness is similar. Alloying in 4140 slows the transformation to pearlite, so martensite forms deeper along the bar.',
  },
  {
    ask: 'A drawing calls for SAE 1095 steel. What does the number tell you?',
    replies: ['A plain carbon steel with about 0.95% carbon', 'A chromium steel with 10.95% chromium', 'A nickel steel with 0.10% carbon', 'A steel to be tempered at 1095 °F'],
    right: 0,
    why: 'The first two digits, 10, mean plain carbon steel. The last two give carbon in hundredths of a percent: 95, or about 0.95%.',
  },
  {
    ask: 'Parts come out with the right core hardness but a soft surface that a file bites easily. What is the most likely cause?',
    replies: ['Too much alloy in the steel', 'Decarburization in the furnace atmosphere', 'The temper was skipped', 'The quench was too fast'],
    right: 1,
    why: 'Hot steel in air loses carbon from its skin. With less carbon the skin cannot form hard martensite. Controlled atmosphere, vacuum or foil wrap prevents it.',
  },
  {
    ask: 'A cracked part’s old crack faces show blue-brown temper colors, while a fresh break is bright. When did the crack form?',
    replies: ['In service, by fatigue', 'When the lab broke it open', 'Before tempering, during the quench', 'At the steel mill, before machining'],
    right: 2,
    why: 'Temper colors grow only when bare steel is heated in air. A crack that took color was open while the part was being tempered, so it formed in the quench.',
  },
  {
    ask: 'In an 8D report, what does containment (D3) do?',
    replies: ['Names the team that will work the problem', 'Finds the root cause', 'Thanks the team at the end', 'Stops suspect parts reaching the customer while the cause is found'],
    right: 3,
    why: 'Containment protects the customer at once: stop shipping, hold stock and sort it, so only proven-good parts go out while the root cause is investigated.',
  },
  {
    ask: 'A spec says “Temper 2 h at 400.” What is the most important fix?',
    replies: ['Add the unit: 400 °F and 400 °C are very different tempers', 'Make it three hours', 'Remove the time', 'Change it to “temper as usual”'],
    right: 0,
    why: '400 °F is about 204 °C, a light temper; 400 °C would soften a tool steel far more. Every temperature in a spec needs its unit, and ideally both scales.',
  },
];
