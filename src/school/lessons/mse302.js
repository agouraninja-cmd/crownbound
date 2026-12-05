// MSE 302 — Phase Diagrams & Heat Treatment. Professor Mei-Ling Tsuchiya, the Process Lab, in
// the Crucible Hall. Four lessons and the final test; the shape is written at the top of ./index.js.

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
];
