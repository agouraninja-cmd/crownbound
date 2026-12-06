// AERO 302 — Aerospace Structures & Materials. Professor Yusuf Tarhan, the Wing
// & Wave Room (the Survey Hall, Ironhold). Loads and the flight envelope;
// thin-walled beams, skins and stiffeners; fatigue, fracture and damage
// tolerance; composites and sizing a wing box. Its stations: 0 the
// demonstration table (the load rack, the paperclips), 1 the wing models (a
// cut-away wing, slit tubes, carbon coupons), 2 the wave tank (not used here).
// The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything — hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "aero302-1",
    title: "Loads on an airframe: the flight envelope",
    minutes: 13,
    goals: [
      "Find the load factor of a plane in a turn or a pull-up",
      "Read a flight envelope: limit load, ultimate load and gusts",
      "Compute the ultimate load a structure must carry",
    ],
    steps: [
      {
        say: "Welcome back to the Wing & Wave Room. An airliner flies for decades. Its structure has to survive the worst load it will ever meet.",
        board: {
          title: "AERO 302 · Lesson 1: Loads and the envelope",
          lines: [
            "Load factor: how many times its weight",
            "The flight envelope (V-n diagram)",
            "Limit load and ultimate load",
            "Gusts, and the maneuvering speed",
          ],
        },
      },
      { say: "Structures start with a question: how hard will this thing be pushed? Without that answer, no one can say how strong it must be." },
      {
        say: "The load factor n is the lift divided by the weight. Pilots call it g's. In steady level flight, n is exactly 1.",
        board: {
          title: "Load factor",
          lines: [
            "n = L / W",
            "level flight: n = 1",
            "steady level turn at bank angle φ: n = 1 / cos φ",
            "60° bank: n = 2 · 45° bank: n = 1.41",
          ],
        },
      },
      { say: "In a turn the wing's lift is tilted. Only its vertical part holds the plane up, so the wing must make more lift. The wing carries the extra." },
      {
        check: {
          ask: "A plane holds a steady level turn at 45° of bank. Roughly how many times its weight does the wing carry?",
          replies: ["1.0", "1.41", "2.0", "0.71"],
          right: 1,
          why: "n = 1/cos 45° = 1/0.707 = 1.41. Only the vertical part of the lift balances the weight, so the wing must make about 41% more lift than in level flight.",
        },
      },
      { say: "Pull up from a dive and you feel heavy: the seat pushes with n times your weight. The wing's bending at the root grows with n too." },
      {
        say: "Engineers draw all the allowed loads on one chart: speed across, load factor up. It is the flight envelope, or V-n diagram.",
        board: {
          title: "The flight envelope (V-n diagram)",
          lines: [
            "curve on the left: the stall, n = q S C_Lmax / W",
            "flat top: the largest positive n allowed",
            "flat bottom: the largest negative n allowed",
            "right edge: the design dive speed",
            "gusts add extra n on top",
          ],
        },
      },
      { say: "At low speed a wing cannot make much lift, so it stalls before the load gets large. That is the curve on the left of the chart." },
      {
        say: "The structure carries two kinds of load. Limit load is the most it should ever see in service. Ultimate load adds a margin of safety.",
        board: {
          title: "Limit and ultimate load",
          lines: [
            "limit load: biggest load expected in service",
            "no permanent deformation at limit load",
            "ultimate load = 1.5 × limit load (factor of safety)",
            "no failure at ultimate load, held for 3 seconds",
          ],
        },
      },
      {
        say: "In the U.S., light planes must carry about +3.8 g (normal), 4.4 (utility) or 6 (aerobatic). Airliners carry at least +2.5 and −1.0.",
        board: {
          title: "Typical limit load factors (U.S.)",
          lines: [
            "airliner (transport): at least +2.5 and −1.0",
            "light plane, normal category: +3.8",
            "utility category: +4.4",
            "aerobatic category: +6",
            "(check the current rule for the exact figures)",
          ],
        },
      },
      {
        check: {
          ask: "A light airplane has a limit load factor of 3.8 g. What is the load factor it must hold without failing?",
          replies: ["3.8 g", "5.7 g", "2.5 g", "7.6 g"],
          right: 1,
          why: "Ultimate = 1.5 × limit = 1.5 × 3.8 = 5.7 g. At 3.8 g nothing may bend for good, and at 5.7 g the plane may be damaged but must not break.",
        },
      },
      { say: "Air itself adds loads. A gust is a sudden updraft. It raises the wing's angle of attack, so the lift jumps, and so does n." },
      { say: "That is why a bumpy ride loads the wings. For many airliners, gust loads can set the strength needed in parts of the wing." },
      { say: "Words only go so far with loads. Let us put a wing on a rack and load it until it breaks, the way a test lab does." },
      {
        lab: {
          title: "Loading a model wing to failure",
          at: 0,
          intro: "Come over to the demonstration table. A model wing is clamped at the root, with a rack for weights. We will load it up the way engineers do.",
          steps: [
            {
              do: "Hang 1 kg at the wing's tip",
              see: "The tip dips about 4 mm. Take the weight off and the wing springs back flat. The metal is elastic.",
            },
            {
              do: "Predict the dip at 2 kg",
              ask: "In the elastic range, how far will the tip dip with 2 kg?",
              replies: ["About 2 mm", "About 8 mm", "About 16 mm"],
              right: 1,
              why: "In the elastic range, deflection is proportional to load. Double the load, double the dip: 8 mm.",
            },
            {
              do: "Hang 4 kg, the wing's limit load",
              see: "The tip dips 16 mm. Unloaded, it returns exactly flat. No permanent bend: that is what the limit load must allow.",
            },
            {
              do: "Work out the ultimate load",
              ask: "This wing has a 4 kg limit load and the usual factor of safety. What is its ultimate load?",
              replies: ["2.7 kg", "6 kg", "8 kg"],
              right: 1,
              why: "Ultimate = 1.5 × limit = 1.5 × 4 kg = 6 kg. Dividing by 1.5 is the wrong direction.",
            },
            {
              do: "Hang 6 kg and hold it for 3 seconds",
              see: "The tip sits 24 mm down. The wing holds, though it keeps a slight set when unloaded. It carried the ultimate load without failing.",
            },
            {
              do: "Keep loading until it fails",
              see: "At about 9.5 kg the upper skin buckles, the lower cap yields and the wing folds. That is the real margin: failure sits well above ultimate.",
            },
          ],
          record: "In your own words: what is the difference between limit load and ultimate load?",
          after: "That is how every wing is proved: a test to ultimate load, and often on to failure to learn the real margin.",
        },
      },
      {
        say: "One speed is worth knowing: the maneuvering speed V_A. Below it, a full pull stalls the wing before the load can break the structure.",
        board: {
          title: "Maneuvering speed",
          lines: [
            "At the stall, n = (V / V_S)²",
            "so n reaches the limit at V_A = V_S × √n_limit",
            "V_S = 25 m/s, n_limit = 3.8: V_A = 49 m/s",
            "below V_A, the wing stalls first",
          ],
        },
      },
      {
        check: {
          ask: "A plane stalls at 30 m/s and its limit load factor is 4. What is its maneuvering speed?",
          replies: ["120 m/s", "15 m/s", "60 m/s", "34 m/s"],
          right: 2,
          why: "V_A = V_S × √n = 30 × √4 = 60 m/s. At that speed, a full pull reaches 4 g right at the stall.",
        },
      },
      {
        solve: {
          title: "Lift in a steep turn",
          prompt: "A 12,000 N airplane flies a steady level turn at 60° of bank. How much lift must its wings make? Use `n = 1 / cos φ` and `L = n · W`.",
          answer: 24000,
          tolerance: 100,
          unit: "N",
          hints: [
            "cos 60° = 0.5, so n = 1 ÷ 0.5.",
            "n = 2. Multiply by the weight, 12,000 N.",
          ],
          solution: "n = 1/cos 60° = 1/0.5 = 2. L = n × W = 2 × 12,000 = 24,000 N.",
          after: "Twice the weight, held steady. A wing sized only for level flight would not last long.",
        },
      },
      {
        solve: {
          title: "Ultimate load of the airplane",
          prompt: "The same 12,000 N airplane has a limit load factor of 3.8. What total lift must its structure carry at ultimate load, with the factor of safety 1.5?",
          answer: 68400,
          tolerance: 100,
          unit: "N",
          hints: [
            "Limit load = 3.8 × 12,000 N.",
            "That is 45,600 N. Multiply by 1.5.",
          ],
          solution: "Limit load = 3.8 × 12,000 = 45,600 N. Ultimate load = 1.5 × 45,600 = 68,400 N.",
          after: "About 68 kilonewtons, nearly six times the plane's weight. The structure is strong, but only just enough.",
        },
      },
      {
        explain: {
          ask: "In your own words: why must a wing be built to survive loads it will almost never meet?",
          look: ["limit", "ultimate", "safety", "gust"],
          model: "Rare events still happen: a gust, a hard pull, a bad landing. A failed wing cannot be repaired in flight. So the wing is built to carry the limit load without permanent damage and 1.5 times that without breaking.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Load factor n = L/W. In a steady level turn n = 1/cos φ, so 60° of bank is 2 g.",
      "The flight envelope shows every load the plane may meet: stall curve, load limits and gusts.",
      "Limit load is the most expected in service. Ultimate load is 1.5 times that, and the structure must carry it without failing.",
      "Maneuvering speed V_A = V_S × √n_limit: below it, the wing stalls before it can overload the structure.",
    ],
    words: [
      { term: "load factor", means: "n = L/W, the lift divided by the weight, often in g's" },
      { term: "flight envelope", means: "the chart of speeds and load factors a plane is built and cleared to fly" },
      { term: "limit load", means: "the largest load expected in service; no permanent deformation is allowed" },
      { term: "ultimate load", means: "1.5 × limit load; the structure must hold it without failing" },
      { term: "factor of safety", means: "the margin between limit and ultimate load, 1.5 for aircraft" },
      { term: "gust load", means: "the extra load from a sudden updraft or downdraft" },
      { term: "maneuvering speed", means: "V_A, the speed below which a full pull stalls the wing before it overloads the structure" },
    ],
    homework: {
      deed: "Sketch the flight envelope of a light airplane",
      how: "Look up the stall speed, maneuvering speed and load limits of a plane such as the Cessna 172 in its handbook or an encyclopedia page. On graph paper, draw speed across and load factor up. Draw the stall curve n = (V/V_S)², then the positive and negative load-factor lines and the dive speed. Shade the envelope.",
      link: "https://en.wikipedia.org/wiki/Flight_envelope",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "aero302-2",
    title: "Thin-walled beams, skins and stiffeners",
    minutes: 14,
    goals: [
      "Find the bending stress in a thin-walled beam",
      "Find shear flow and stress in a closed section under torque",
      "Explain why skins buckle and how stiffeners prevent it",
    ],
    steps: [
      {
        say: "A wing is a hollow beam. Metal costs weight, so every gram has to be doing a job. That is why aerospace uses thin walls everywhere.",
        board: {
          title: "AERO 302 · Lesson 2: Thin-walled beams",
          lines: [
            "Bending stress in a thin-walled beam",
            "Skins, stringers, spars and ribs",
            "Torsion of a closed section",
            "Buckling: why thin skin needs help",
          ],
        },
      },
      { say: "In a wing, a few places carry most of the strength. The skin looks thin because stringers and spar caps are doing the heavy work." },
      {
        say: "You met σ = M·y / I in Mechanics of Materials. In a beam, material far from the neutral axis does the work. Material near it does little.",
        board: {
          title: "Bending of a thin-walled beam",
          lines: [
            "σ = M y / I",
            "thin flanges (booms): I = Σ A y²",
            "top flange in compression, bottom in tension",
            "stress is biggest at the largest y",
          ],
        },
      },
      {
        say: "So a wing box puts its metal far from the middle: stringers and spar caps on top and bottom, thin skin and webs between them.",
        board: {
          title: "A semi-monocoque wing",
          lines: [
            "skin: carries shear and forms the shape",
            "stringers: run along the span, carry bending",
            "spars: the main beams, caps carry bending",
            "ribs: stand across, hold the shape of the section",
          ],
        },
      },
      {
        check: {
          ask: "Why do a wing box's spar caps and stringers sit at the top and bottom, far from the middle?",
          replies: [
            "Metal there is cheaper to buy",
            "Material far from the neutral axis resists bending best",
            "Metal there is protected from lightning",
            "It makes the wing look thinner",
          ],
          right: 1,
          why: "In σ = My/I, I = ΣA·y², so each bit of area counts for more the farther it sits from the neutral axis. That puts the metal where it helps most.",
        },
      },
      {
        say: "Torsion is twisting, and lift acts off the wing's center line, so the wing twists. A closed box carries it as shear flow q around the loop.",
        board: {
          title: "Torsion of a closed thin-walled section",
          lines: [
            "shear flow  q = T / (2 A_m)   (N/m)",
            "A_m: area enclosed by the wall's mid-line",
            "shear stress  τ = q / t",
            "q is the same all the way round a single cell",
          ],
        },
      },
      {
        say: "An open section can't do this. Slit a thin tube and the shear flow has no loop to circle. It twists thousands of times more easily.",
      },
      {
        lab: {
          title: "Inside a wing, and a slit tube",
          at: 1,
          intro: "Come over to the wing models. One wing is cut away to show its insides, and Ibrahim has two cardboard tubes, one with a slit along its length.",
          steps: [
            {
              do: "Look inside the cut-away wing",
              see: "Thin skin on the outside. Stringers run along the span inside it, ribs stand across at intervals, and two tall spars carry the main loads.",
            },
            {
              do: "Find what holds the shape",
              ask: "Which part keeps the airfoil section from squashing flat as the skin is pushed?",
              replies: ["The ribs", "The stringers", "The paint"],
              right: 0,
              why: "Ribs stand across the span and hold the cross-section's shape. Stringers run along the span: they carry bending and stiffen the skin.",
            },
            {
              do: "Twist the slit tube",
              see: "It twists easily and floppily. The two edges of the slit slide past each other, and there is almost no resistance.",
            },
            {
              do: "Twist the uncut tube",
              see: "It barely twists at all. Same cardboard, same length, same wall, yet it is far stiffer.",
            },
            {
              do: "Explain the difference",
              ask: "Why is the closed tube so much stiffer in torsion?",
              replies: [
                "Shear can flow all the way around the closed loop",
                "It has more cardboard",
                "Its paint is thicker",
              ],
              right: 0,
              why: "A closed section carries torque as shear flow circulating round the loop. A slit breaks the loop. For a thin round tube, the closed one is about 3r²/t² times stiffer.",
            },
            {
              do: "Press the skin between two stringers",
              see: "The skin ripples inward in a gentle wave and snaps back. Closer stringers would make that ripple harder to start.",
            },
          ],
          record: "In your own words: why is a closed box so much better than an open section at carrying twist?",
          after: "That is why wing boxes, fuselages and tail booms are closed cells, and why a missing panel or access hole needs a patch.",
        },
      },
      {
        say: "That ripple is buckling. A thin plate in compression or shear can wave sideways long before the material gives way.",
        board: {
          title: "Buckling of a thin plate",
          lines: [
            "σ_cr = k π² E / (12 (1 − ν²)) × (t / b)²",
            "t = thickness, b = width between supports",
            "k = 4 for a long plate, simply supported on its sides",
            "aluminum: E = 72 GPa, ν = 0.33",
          ],
        },
      },
      {
        say: "Put in numbers. A 1 mm aluminum skin between stringers 100 mm apart buckles at only about 27 MPa. Aluminum itself would yield at around 345 MPa.",
      },
      { say: "Stringers cut b. Since σ_cr goes with (t/b)², halving the stringer spacing makes the skin four times harder to buckle." },
      {
        check: {
          ask: "The stringer spacing on a skin is halved, with the same skin thickness. How does the buckling stress change?",
          replies: ["It doubles", "It is unchanged", "It halves", "It quadruples"],
          right: 3,
          why: "σ_cr is proportional to (t/b)². Half the b means (1/0.5)² = 4 times the buckling stress.",
        },
      },
      { say: "Some designs even let thin shear webs buckle at high loads and keep carrying them. That is called tension-field action." },
      { say: "Two problems now: bending in the caps, then twist in a closed box. Keep paper handy and watch the units." },
      {
        solve: {
          title: "Bending stress in a spar",
          prompt: "A thin-walled spar has two flanges, each of area 200 mm², 50 mm above and below the neutral axis (ignore the web). It carries a bending moment of 5,000 N·m. What is the flange stress? Use `σ = M y / I` with `I = ΣA y²`.",
          answer: 250,
          tolerance: 2,
          unit: "MPa",
          hints: [
            "I = 2 × 200 × 50² = 1,000,000 mm⁴. Use M = 5,000,000 N·mm.",
            "σ = 5,000,000 × 50 ÷ 1,000,000.",
          ],
          solution: "I = ΣA·y² = 2 × 200 × 50² = 1.0 × 10⁶ mm⁴. M = 5 × 10⁶ N·mm. σ = M y / I = 5 × 10⁶ × 50 / 10⁶ = 250 MPa.",
          after: "250 MPa is below the typical 345 MPa yield of 2024-T3 aluminum, but not by a lot. That is how tight these designs run.",
        },
      },
      {
        solve: {
          title: "Shear stress in a torque box",
          prompt: "A closed torque box has a mid-line area A = 0.02 m² and a wall thickness of 2 mm. It carries a torque of 4,000 N·m. What is the shear stress in the wall? Use `q = T / (2A)` and `τ = q / t`.",
          answer: 50,
          tolerance: 0.5,
          unit: "MPa",
          hints: [
            "q = 4,000 ÷ (2 × 0.02) = 100,000 N/m, which is 100 N/mm.",
            "τ = q ÷ t = 100 N/mm ÷ 2 mm.",
          ],
          solution: "q = T/(2A) = 4,000 / 0.04 = 100,000 N/m = 100 N/mm. τ = q/t = 100 / 2 = 50 N/mm² = 50 MPa.",
          after: "A wall only 2 mm thick, carrying 4 kilonewton-meters. Closed cells are efficient.",
        },
      },
      { say: "Notice the pattern: find the load, find the section property, divide. Most structures problems are that same three-step walk." },
      {
        note: {
          prompt: "In your own words: what does each part of a wing box do: skin, stringer, spar, rib?",
          example: "Skin: shear and shape. Stringers and spar caps: bending. Ribs: hold the section's shape.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Bending stress σ = My/I. In a thin-walled beam the metal far from the neutral axis does the work.",
      "A wing's parts divide the job: skin for shear and shape, stringers and caps for bending, ribs for the shape.",
      "A closed section carries torque as shear flow: q = T/(2A) and τ = q/t. An open section is far weaker.",
      "Thin skins buckle at σ_cr ∝ (t/b)². Stringers cut b and so raise the buckling stress a lot.",
    ],
    words: [
      { term: "semi-monocoque", means: "a shell of thin skin stiffened by stringers and frames, as in a wing or fuselage" },
      { term: "stringer", means: "a long stiffener running along the span of a wing or fuselage" },
      { term: "spar", means: "the main spanwise beam of a wing" },
      { term: "rib", means: "a cross-wise member that holds a wing's section shape" },
      { term: "shear flow", means: "q, the shear force per unit length of wall in a thin-walled section" },
      { term: "buckling", means: "sideways collapse of a slender or thin part under compression, well below yield" },
    ],
    homework: {
      deed: "Twist a slit tube and a whole tube, then buckle a can",
      how: "Take two cardboard tubes of the same size (paper-towel tubes). Cut a slit along the length of one. Twist each by hand and note the difference. Then press straight down on the top of an empty aluminum can with your palm: it holds. Tap the side with a finger and it collapses. Write down what each test showed.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "aero302-3",
    title: "Fatigue, fracture and damage tolerance",
    minutes: 14,
    goals: [
      "Explain fatigue and apply Miner's rule to count the damage",
      "Estimate the stress intensity at a crack and the critical crack size",
      "Describe the damage-tolerance approach to inspection",
    ],
    steps: [
      {
        say: "Bend a paperclip back and forth. It does not break the first time or the tenth. Then it snaps. That is fatigue, and it governs airframes.",
        board: {
          title: "AERO 302 · Lesson 3: Fatigue and fracture",
          lines: [
            "Fatigue: damage from repeated loads",
            "Stress concentration",
            "Cracks: stress intensity and toughness",
            "Damage tolerance and inspection",
          ],
        },
      },
      { say: "Fatigue is damage from repeated loads, each far below the metal's strength. An airliner sees gusts, landings and a pressurization cycle every flight." },
      {
        say: "An S-N curve plots the stress against the number of cycles to failure. Low stress lasts long. High stress fails in few cycles.",
        board: {
          title: "S-N curve",
          lines: [
            "S: stress range · N: cycles to failure",
            "high stress: few cycles; low stress: many",
            "steel often has an endurance limit",
            "aluminum alloys have none: any stress eventually cracks",
          ],
        },
      },
      {
        say: "Real loads vary. Miner's rule adds up the damage. Each load level uses up the fraction n over N of the life.",
        board: {
          title: "Miner's rule",
          lines: [
            "damage from one level = n / N",
            "n: cycles applied · N: cycles to failure at that stress",
            "Σ (n / N) = 1 predicts failure",
            "a rule of thumb: real design adds test data and margins",
          ],
        },
      },
      {
        check: {
          ask: "A load is applied 5,000 times at a stress where the part would last 50,000 cycles. What share of its life has been used?",
          replies: ["50%", "1%", "10%", "5,000%"],
          right: 2,
          why: "n/N = 5,000 / 50,000 = 0.10, so 10% of the life. Miner's rule adds such fractions across all the load levels the part sees.",
        },
      },
      { say: "A fatigue failure needs three things: loads that repeat, a tensile stress, and a flaw or notch where a crack can start." },
      { say: "Cracks do not start just anywhere. Holes, notches and sharp corners raise the stress locally. A round hole in a wide plate multiplies it by 3." },
      {
        say: "In 1954 two de Havilland Comets, the first jet airliners, broke up in flight. Investigators pressurized a fuselage again and again in a water tank.",
        board: {
          title: "The Comet lesson",
          lines: [
            "two Comets lost in 1954, within three months",
            "investigators pressurized a fuselage in a tank, over and over",
            "fatigue cracks grew from the corners of window cutouts",
            "stress concentration plus pressure cycles",
            "cutouts get generous radii and reinforcement",
          ],
        },
      },
      {
        lab: {
          title: "Wearing out a paperclip, tearing paper",
          at: 0,
          intro: "Come over to the demonstration table. Paperclips, a sheet of paper and scissors. We are going to break things the slow way.",
          steps: [
            {
              do: "Bend a paperclip through 90° and back",
              see: "It survives a few bends. The metal at the bend warms. After a dozen or so cycles it snaps clean through.",
            },
            {
              do: "Bend a second clip only 20° each way",
              ask: "How will its life compare with the first clip's?",
              replies: ["Many more cycles", "Fewer cycles", "About the same"],
              right: 0,
              why: "Small bends mean small strains and low stress, so the metal lasts far longer. That is the S-N curve: lower stress, more cycles.",
            },
            {
              do: "Tear a plain sheet of paper",
              see: "It tears raggedly, and the tear wanders. The sheet is an even field of fibers with nowhere special to fail.",
            },
            {
              do: "Nick the edge with scissors, tear again",
              see: "The tear starts at the nick and runs straight across with hardly any effort. A tiny cut did the work of a big load.",
            },
            {
              do: "Explain the nick",
              ask: "Why did a tiny nick matter so much?",
              replies: [
                "Stress piles up at the tip of a crack",
                "Scissors weaken all of the paper",
                "The nick makes the paper thinner everywhere",
              ],
              right: 0,
              why: "A crack tip focuses the load: the stress there is far above the average. That focusing, not the size of the cut, is what makes cracks dangerous.",
            },
            {
              do: "Punch a hole at the tip of a nick",
              see: "The tear stops at the hole, or needs much more force to continue. A round hole is gentler than a sharp tip. Engineers stop-drill real cracks the same way.",
            },
          ],
          record: "In your own words: why did the nicked paper tear so easily, and how did the hole help?",
          after: "A crack is a stress focuser. Everything in fracture mechanics is a way to count how much.",
        },
      },
      { say: "A fatigue break leaves curved marks on its surface, like tree rings. Investigators read them to see where the crack began." },
      {
        say: "Fracture mechanics measures a crack by its stress intensity K. Failure comes when K reaches the material's fracture toughness.",
        board: {
          title: "Stress intensity",
          lines: [
            "K = Y σ √(π a)   (a = crack length, Y about 1)",
            "fracture when K reaches the toughness K_c",
            "σ = 100 MPa, a = 10 mm: K = 17.7 MPa√m",
            "growth: da/dN = C (ΔK)^m (Paris law)",
          ],
        },
      },
      { say: "Notice K grows with the square root of the crack length. A crack that grows gets worse faster, so most of its life is spent small and slow." },
      {
        say: "Airframes are damage tolerant by design. Assume a crack exists, know how fast it grows, and inspect before it reaches critical size.",
        board: {
          title: "Damage tolerance",
          lines: [
            "safe life: retire the part at a set life",
            "fail-safe: several load paths, one may fail",
            "damage tolerant: assume flaws, inspect, repair",
            "inspect several times between detectable and critical size",
          ],
        },
      },
      { say: "In 1988 an old Aloha Airlines 737 lost part of its roof in flight. Many small cracks in a lap joint had joined up. Aging-aircraft rules followed." },
      {
        solve: {
          title: "Fatigue damage by Miner's rule",
          prompt: "A part sees 20,000 cycles at a stress where it would last 100,000, then 3,000 cycles at a higher stress where it would last 12,000. What is Miner's sum? (Failure is predicted at 1.)",
          answer: 0.45,
          tolerance: 0.005,
          hints: [
            "First level: 20,000 ÷ 100,000 = 0.20.",
            "Second level: 3,000 ÷ 12,000 = 0.25. Add the two.",
          ],
          solution: "First level: n/N = 20,000/100,000 = 0.20. Second: 3,000/12,000 = 0.25. Sum = 0.45. So 45% of the life is used and 55% is left, by this rule.",
          after: "Not yet half spent. The higher stress used more life in 3,000 cycles than the lower did in 20,000.",
        },
      },
      {
        check: {
          ask: "The stress on a cracked plate doubles. Using K = σ√(πa), the critical crack length at which it fractures becomes:",
          replies: [
            "Half as long",
            "A quarter as long",
            "Twice as long",
            "The same",
          ],
          right: 1,
          why: "Fracture when σ√(πa) = K_c, so a_crit = K_c² / (π σ²). Doubling σ makes σ² four times as big, so the critical crack is a quarter as long.",
        },
      },
      {
        solve: {
          title: "Critical crack length",
          prompt: "A plate material has a toughness K_c = 30 MPa√m (for this problem). With a stress of 150 MPa and Y = 1, how long a crack is critical? Use `a = (1/π)(K_c / σ)²`. Answer in mm.",
          answer: 12.7,
          tolerance: 0.2,
          unit: "mm",
          hints: [
            "K_c ÷ σ = 30 ÷ 150 = 0.2, in √m. Square it: 0.04.",
            "a = 0.04 ÷ π = 0.01273 m. Turn meters into millimeters.",
          ],
          solution: "(K_c/σ)² = (30/150)² = 0.04 m. a = 0.04/π = 0.01273 m = 12.7 mm.",
          after: "A crack about half an inch long. Inspectors must find cracks long before then.",
        },
      },
      {
        check: {
          ask: "A crack takes 6,000 flights to grow from detectable size to critical size. Why inspect every 1,000 flights, not every 6,000?",
          replies: [
            "Inspectors work faster that way",
            "The crack only starts growing after 1,000 flights",
            "Inspections can miss a crack, so several chances are wanted",
            "Cracks heal if watched closely",
          ],
          right: 2,
          why: "An inspection may miss a crack. Several inspections between detectable and critical size give several chances to find it, which is what damage tolerance relies on.",
        },
      },
      {
        explain: {
          ask: "In your own words: why do designers assume cracks exist, instead of trying to build parts with none?",
          look: ["crack", "inspect", "detect", "grow"],
          model: "No part is perfect, and cycles will start cracks over decades. So designers assume small flaws exist, work out how fast they grow, and set inspections so a crack is found and repaired before it can reach a size that fails.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Fatigue is damage from repeated loads far below the strength. Miner's rule: the failure sum Σ n/N reaches 1.",
      "Holes and corners concentrate stress. Rounded corners, reinforced cutouts and stop drills exist because of lessons like the Comet's.",
      "K = Yσ√(πa). A crack fractures when K reaches the toughness, and the critical length falls as stress squared rises.",
      "Damage tolerance assumes flaws exist, tracks their growth and inspects often enough to catch them first.",
    ],
    words: [
      { term: "fatigue", means: "damage and cracking from repeated loads, each well below the material's strength" },
      { term: "S-N curve", means: "a plot of stress against the number of cycles to failure" },
      { term: "Miner's rule", means: "adds the fractions n/N over all load levels; failure is predicted at a sum of 1" },
      { term: "stress concentration", means: "a local rise of stress at a hole, notch or corner" },
      { term: "stress intensity", means: "K, a measure of how severe a crack is, from stress and crack length" },
      { term: "fracture toughness", means: "K_c, the value of K at which a cracked material breaks suddenly" },
      { term: "damage tolerance", means: "a design approach that assumes flaws and uses inspection to find them before they fail the structure" },
    ],
    homework: {
      deed: "Fatigue some paperclips and chart the cycles",
      how: "Take six paperclips. Bend three of them through 90° and back, counting each cycle until they break. Bend the other three through only 45° each way and count again. Write the counts down and note which group lasted longer. Then read a short account of Aloha Airlines Flight 243 and write three sentences on what inspection could have caught.",
      link: "https://en.wikipedia.org/wiki/Aloha_Airlines_Flight_243",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "aero302-4",
    title: "Composites and sizing a wing box",
    minutes: 14,
    goals: [
      "Explain how a composite laminate works and use the rule of mixtures",
      "Choose ply angles for a load and name composites' weak points",
      "Size the covers of a simple wing box in aluminum or composite",
    ],
    steps: [
      {
        say: "Now the last piece: new materials, and putting it all together to size a part of a wing.",
        board: {
          title: "AERO 302 · Lesson 4: Composites and sizing",
          lines: [
            "Fibers in a matrix: composites",
            "Plies and their angles",
            "Where composites are weak",
            "Sizing the covers of a wing box",
          ],
        },
      },
      {
        say: "A composite is two materials working together. Carbon fibers are very stiff and strong along their length. A resin matrix holds them in place.",
        board: {
          title: "Carbon fiber composite (CFRP)",
          lines: [
            "fibers: carry the load along their length",
            "matrix (resin): holds and shares load between fibers",
            "density about 1,600 kg/m³; aluminum about 2,800",
            "built up from thin plies, fibers one way in each",
          ],
        },
      },
      {
        say: "The stiffness along the fibers is a weighted average of the two parts: the rule of mixtures.",
        board: {
          title: "Rule of mixtures",
          lines: [
            "E₁ = V_f E_f + V_m E_m   (along the fibers)",
            "V_f: fiber volume fraction, V_m = 1 − V_f",
            "V_f = 0.6, E_f = 230 GPa, E_m = 3.5 GPa",
            "E₁ = 138 + 1.4 = 139 GPa (about)",
          ],
        },
      },
      { say: "A ply is thinner than a fingernail. A skin is dozens of plies, laid by hand or machine in a mold, then cured under heat and pressure." },
      { say: "Strong in one direction and weak across it: that is anisotropic. So a laminate stacks plies at different angles, each placed to carry a load." },
      {
        say: "The layup follows the loads. 0° plies run along the span for bending. ±45° plies carry shear and torque. 90° plies resist cross loads.",
        board: {
          title: "Ply angles",
          lines: [
            "0° plies: along the span, carry bending and axial load",
            "±45° plies: carry shear and torsion",
            "90° plies: carry load across the fibers",
            "mix them to match the loads",
          ],
        },
      },
      {
        check: {
          ask: "A strip is cut so all its fibers run across its width, then pulled along its length. How does it behave?",
          replies: [
            "Very stiff, like a 0° strip",
            "Weak and floppy, carried only by the resin",
            "Stiffer than the 0° strip",
            "It cannot be pulled at all",
          ],
          right: 1,
          why: "Load along the strip is across the fibers, so the weak matrix does the carrying. Strength and stiffness are a small fraction of the fiber direction's.",
        },
      },
      {
        say: "Why bother? Compare stiffness per unit weight: E divided by density. Carbon beats aluminum about three to one.",
        board: {
          title: "Specific stiffness, E / ρ",
          lines: [
            "aluminum: 70 GPa / 2.7 g/cm³ = 26",
            "steel: 200 / 7.8 = 26",
            "CFRP (along the fibers): 140 / 1.6 = 88",
            "units: GPa per (g/cm³)",
          ],
        },
      },
      { say: "That is why the Boeing 787 and Airbus A350 are about half composite by weight." },
      { say: "Composites have weak points too: layers can separate (delaminate), a hit can leave damage no one sees, and carbon can corrode aluminum it touches." },
      {
        check: {
          ask: "A tool is dropped on a carbon skin and leaves only a faint dent. Why must it still be inspected?",
          replies: [
            "The paint is surely cracked",
            "Faint dents always grow into holes",
            "Plies may have separated inside, out of sight",
            "Carbon fibers rust where hit",
          ],
          right: 2,
          why: "Impacts can delaminate plies beneath a surface that looks nearly fine. That barely visible damage can cut the strength a lot, so it is inspected with instruments.",
        },
      },
      { say: "Before the numbers, feel the material. Ibrahim has cut strips from one carbon plate at different angles." },
      {
        lab: {
          title: "Strips cut from a carbon plate",
          at: 1,
          intro: "Come over to the wing models. Ibrahim has strips cut from one carbon plate at different angles, and a damaged test coupon.",
          steps: [
            {
              do: "Flex the strip with fibers along its length",
              see: "It is stiff. A finger pushes the tip only a little and it springs back at once.",
            },
            {
              do: "Flex the strip with fibers across its length",
              see: "Same size, same plate, but it flops easily. The weak resin between the fibers is doing the bending.",
            },
            {
              do: "Pull the ±45° strip",
              see: "It stretches visibly more than the 0° strip. The plies scissor against each other, which is exactly what they are for in shear.",
            },
            {
              do: "Choose a layup",
              ask: "A wing skin must carry bending along the span and also twist. Which plies would you use?",
              replies: [
                "All 0° plies",
                "A mix of 0° and ±45° plies",
                "All 90° plies",
              ],
              right: 1,
              why: "0° plies carry the bending and ±45° plies carry the shear and twist. All 0° would be weak in shear, and 90° plies carry almost nothing along the span.",
            },
            {
              do: "Cut open the damaged coupon",
              see: "A faint dent on top. Beneath it, a cone-shaped region where the plies have separated. The top surface looked nearly fine.",
            },
          ],
          record: "In your own words: why do composites need their plies laid at several angles?",
          after: "That is the craft of composites: the strength is there, but only where you put the fibers.",
        },
      },
      {
        say: "Now put it together. Treat a wing box as two covers of area A, a height h apart. The moment M becomes a push and a pull in the covers.",
        board: {
          title: "Sizing the covers of a wing box",
          lines: [
            "I ≈ 2 · A · (h/2)², so σ = M / (A h)",
            "A = M / (σ_allow · h)",
            "thickness t = A / w  (w = cover width)",
            "margin of safety MS = σ_allow / σ_applied − 1",
          ],
        },
      },
      { say: "The allowable stress is below the metal's strength, after buckling, fatigue and damage rules. Real designs use tested values. We use round ones." },
      {
        solve: {
          title: "Sizing an aluminum cover",
          prompt: "A wing box is 0.30 m tall and its root carries an ultimate bending moment of 450 kN·m. The design stress for aluminum is 300 MPa. What cover area A is needed? Use `A = M / (σ·h)`. Answer in mm².",
          answer: 5000,
          tolerance: 25,
          unit: "mm²",
          hints: [
            "Use consistent units: M = 450,000 N·m, σ = 300,000,000 Pa, h = 0.30 m.",
            "A = 450,000 ÷ (300,000,000 × 0.30) = 0.005 m². Turn m² into mm².",
          ],
          solution: "A = M/(σ h) = 450,000 / (300 × 10⁶ × 0.30) = 0.005 m² = 5,000 mm². At a cover width of 500 mm that is a 10 mm skin, with stringers counted in.",
          after: "Five thousand square millimeters per cover. Next, the same box in carbon.",
        },
      },
      {
        solve: {
          title: "The same box in carbon fiber",
          prompt: "Use CFRP covers instead: design stress 240 MPa (set by allowable strain, so lower than aluminum's), density 1,600 kg/m³. For the same box (M = 450 kN·m, h = 0.30 m), what is the mass of ONE cover per meter of span?",
          answer: 10,
          tolerance: 0.1,
          unit: "kg/m",
          hints: [
            "A = 450,000 ÷ (240,000,000 × 0.30) = 0.00625 m².",
            "Mass per meter = A × density = 0.00625 × 1,600.",
          ],
          solution: "A = M/(σ h) = 450,000 / (240 × 10⁶ × 0.30) = 0.00625 m² = 6,250 mm². Mass per meter = 0.00625 × 1,600 = 10 kg/m. The aluminum cover: 0.005 × 2,800 = 14 kg/m.",
          after: "The carbon cover is bigger but lighter: 10 kg/m against 14. A saving of about 29% in these illustrative numbers.",
        },
      },
      {
        check: {
          ask: "A cover carries an applied stress of 240 MPa at ultimate load, and its allowable is 300 MPa. What is the margin of safety?",
          replies: ["0.80", "0.25", "1.25", "60"],
          right: 1,
          why: "MS = σ_allow / σ_applied − 1 = 300/240 − 1 = 0.25. A positive margin means the part is strong enough. Zero is exactly enough, and negative means too weak.",
        },
      },
      {
        explain: {
          ask: "In your own words: why can a carbon cover be thicker than an aluminum one and still be lighter?",
          look: ["density", "lighter", "stress", "mass"],
          model: "Mass comes from area times density. The carbon cover needs more area because its design stress is lower, but its density is much lower, about 1,600 against 2,800 kg/m³. So the total mass can still be smaller.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A composite is fibers in a matrix. Along the fibers E₁ = V_f·E_f + V_m·E_m, and it is weak across them.",
      "Plies are laid at 0°, ±45° and 90° to match the bending, shear and cross loads.",
      "Composites are stiff for their weight, but delaminate, hide impact damage and can corrode aluminum they touch.",
      "To size a box: σ = M/(A h), so A = M/(σ_allow h). The margin of safety is σ_allow/σ_applied − 1.",
    ],
    words: [
      { term: "composite", means: "a material made of strong fibers held in a matrix of resin" },
      { term: "ply", means: "one thin layer of a laminate, with its fibers running one way" },
      { term: "laminate", means: "a stack of plies bonded together" },
      { term: "anisotropic", means: "having different properties in different directions" },
      { term: "delamination", means: "separation of the layers of a laminate" },
      { term: "wing box", means: "the closed structure of spars, covers and ribs that carries a wing's loads" },
      { term: "margin of safety", means: "MS = allowable stress ÷ applied stress − 1; positive means strong enough" },
    ],
    homework: {
      deed: "Compare four materials by stiffness per weight",
      how: "From a materials table (MatWeb.com or an engineering handbook), find Young's modulus E and density for aluminum 2024, 4130 steel, titanium Ti-6Al-4V and a carbon fiber epoxy laminate. Work out E divided by density for each. Rank them, and write two sentences on why the best one is not always the right choice.",
      link: "https://www.matweb.com",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "aero302-5",
    title: "Practice: gust loads and the loads along a wing",
    minutes: 13,
    goals: [
      "Work out the extra load factor from a gust",
      "Find the shear and bending moment at a wing's root",
      "Check your own loads work for units and common slips",
    ],
    steps: [
      {
        say: "Welcome back. Unit one gave you the ideas. Now we practice on real-sized numbers until loads work feels routine.",
        board: {
          title: "AERO 302 · Lesson 5: Gusts and spanwise loads",
          lines: [
            "The gust formula, worked and then yours",
            "Shear and bending along the span",
            "Inertia relief: the wing's own weight helps",
            "Checking your own work",
          ],
        },
      },
      { say: "In lesson one a gust raised the angle of attack and the lift jumped. Engineers put a number on that jump with a short formula." },
      {
        say: "Here it is. Δn grows with gust speed, airspeed and lift slope, and shrinks with wing loading W/S. K_g softens it for real gusts.",
        board: {
          title: "Gust load factor (light-plane method)",
          lines: [
            "Δn = K_g · ρ₀ · U · V · a / (2 · W/S)",
            "U, V: gust speed and airspeed (equivalent, m/s)",
            "a: lift slope per radian, about 5 for a real wing",
            "K_g: gust alleviation, about 0.7 for a light plane",
            "n = 1 + Δn (an up-gust in level flight)",
          ],
        },
      },
      { say: "A worked one first. ρ₀ = 1.225, U = 15.2 m/s, V = 60 m/s, a = 5, W/S = 700 N/m², K_g = 0.7. Δn comes to 2.79, so n = 3.79." },
      { say: "That is right at a light plane's 3.8 g limit. Gusts can set the design, not only the pilot's pull on the stick." },
      {
        solve: {
          title: "Your turn: the same gust, slower",
          prompt: "The same airplane meets the same gust but flies at 45 m/s instead of 60. ρ₀ = 1.225 kg/m³, U = 15.2 m/s, a = 5 per radian, W/S = 700 N/m², K_g = 0.7. What is the total load factor n? Use `Δn = K_g ρ₀ U V a / (2 W/S)` and `n = 1 + Δn`.",
          answer: 3.09,
          tolerance: 0.03,
          hints: [
            "Top: 0.7 × 1.225 × 15.2 × 45 × 5 = 2,932.7. Bottom: 2 × 700 = 1,400.",
            "Δn = 2,932.7 ÷ 1,400 = 2.09. Add the 1 g of level flight.",
          ],
          solution: "Δn = 0.7 × 1.225 × 15.2 × 45 × 5 / (2 × 700) = 2,932.7 / 1,400 = 2.09. n = 1 + 2.09 = 3.09.",
          after: "Slowing down in rough air cuts the gust load. That is why pilots slow to the rough-air speed in turbulence.",
        },
      },
      {
        check: {
          ask: "Two planes fly at the same speed through the same gust. One has twice the wing loading W/S. How does its Δn compare?",
          replies: ["Twice as big", "About half", "The same", "Four times as big"],
          right: 1,
          why: "W/S sits on the bottom of the formula. Double it and Δn halves (K_g shifts a little too). Heavily loaded airliners ride rough air better.",
        },
      },
      {
        say: "Next, how the load spreads along the wing. Treat each half-wing as a cantilever fixed at the root, with lift pushing up along its span.",
        board: {
          title: "Shear and bending along the span",
          lines: [
            "half-span s, lift on it L_half",
            "root shear: V = L_half",
            "uniform lift: root moment M = L_half · s / 2",
            "elliptic lift: M = L_half · 4s / (3π) ≈ 0.42 L_half s",
            "moment is biggest at the root, zero at the tip",
          ],
        },
      },
      { say: "Real wings carry closer to the elliptic shape. A uniform spread is a safe first guess: it puts the lift farther out, so it overstates M." },
      {
        say: "The wing's own weight and the fuel in it push down. That inertia relief cuts the root moment, which is one reason fuel lives in the wings.",
        board: {
          title: "Inertia relief",
          lines: [
            "net load on half-wing = lift − wing weight − fuel",
            "each multiplied by the same load factor n",
            "full wing tanks: smaller root moment",
            "so outboard fuel is burned last on many jets",
          ],
        },
      },
      {
        solve: {
          title: "Root moment with inertia relief",
          prompt: "A half-wing is 5 m long and carries 20,000 N of lift, spread evenly. The wing structure and fuel in it weigh 3,000 N, also spread evenly. What is the net bending moment at the root? Use `M = (net load) × s / 2`.",
          answer: 42500,
          tolerance: 100,
          unit: "N·m",
          hints: [
            "Net load = 20,000 − 3,000 = 17,000 N.",
            "Both are spread evenly, so the net acts at mid-span: 17,000 × 5 ÷ 2.",
          ],
          solution: "Net load = 20,000 − 3,000 = 17,000 N, spread evenly over 5 m, so it acts at 2.5 m. M = 17,000 × 2.5 = 42,500 N·m. Without the wing's weight it would be 50,000 N·m.",
          after: "Fifteen percent less moment at the root, for free. Designers count on it, and must also check the case with empty tanks.",
        },
      },
      {
        check: {
          ask: "A student puts the whole airplane's lift on ONE half-wing to find its root moment. What happens to the answer?",
          replies: ["It comes out right", "It comes out half too small", "It comes out twice too big", "It comes out negative"],
          right: 2,
          why: "Each half-wing carries half the lift. Using all of it on one half doubles the shear and the moment. Always draw the free body of the piece you cut.",
        },
      },
      { say: "That slip is common because it gives a number that looks reasonable. A habit of checking catches it." },
      {
        say: "Here is the checking habit I want after every loads problem. It takes a minute and saves a redesign.",
        board: {
          title: "Check your own loads work",
          lines: [
            "units: newtons, not kilograms; N·m, not N",
            "the free body: which piece did you cut?",
            "size: is M about lift × a sensible arm?",
            "a limit case: no lift gives no moment",
            "the sign: up-bending puts the top in compression",
          ],
        },
      },
      { say: "Take the last problem: 17,000 N at an arm of 2.5 m. Forty thousand-odd N·m sounds right. Four million would not." },
      {
        note: {
          prompt: "Write your own five-line checklist for a loads calculation, in the order you will use it.",
          example: "1. Units in newtons and meters. 2. Draw the free body. 3. Rough size check…",
        },
      },
      { pause: PAUSE },
      { say: "Next time, the same practice on thin-walled sections, where the numbers get bigger and the units get trickier." },
    ],
    recap: [
      "Gust load: Δn = K_g ρ₀ U V a / (2 W/S). Slower flight and higher wing loading both soften it.",
      "Treat each half-wing as a cantilever: root shear is its lift, root moment is that lift times its arm.",
      "Inertia relief: wing weight and fuel push down and cut the root moment. Check the empty-tank case too.",
      "Check every answer: units, the free body, a rough size, a limit case and the sign.",
    ],
    words: [
      { term: "gust alleviation factor", means: "K_g, a factor below 1 that allows for a real gust building up over distance" },
      { term: "wing loading", means: "W/S, the weight divided by the wing area" },
      { term: "root bending moment", means: "the bending moment where the wing meets the fuselage, the largest on the wing" },
      { term: "inertia relief", means: "the drop in wing loads because the wing's own weight and fuel push against the lift" },
      { term: "spanwise lift distribution", means: "how the lift is spread along the wing from root to tip" },
    ],
    homework: {
      deed: "Find a real plane's root bending moment and check it",
      how: "1. Look up the maximum takeoff weight and wingspan of a light plane, such as the Cessna 172, in its handbook or an encyclopedia page. 2. Take half the weight as one half-wing's lift and the half-span as s. 3. Work out the root moment at n = 1 with uniform lift, then at its limit load factor. 4. Run your five-line checklist on it. 5. Keep the page.",
      link: "https://en.wikipedia.org/wiki/Cessna_172",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "aero302-6",
    title: "Practice: booms, webs and stringer columns",
    minutes: 13,
    goals: [
      "Find the stress in each boom of an idealized section",
      "Find the shear flow and stress in a spar web",
      "Check a stringer between ribs for column buckling",
    ],
    steps: [
      {
        say: "Today we practice the thin-walled beam from lesson two, the way a stress engineer really sets one up: as booms and webs.",
        board: {
          title: "AERO 302 · Lesson 6: Booms, webs, columns",
          lines: [
            "Idealize: booms carry bending, webs carry shear",
            "Find the neutral axis first",
            "Shear flow in a spar web",
            "A stringer as a column between ribs",
          ],
        },
      },
      { say: "Real sections are messy: curved skin, stringers of odd shapes. So we lump each stringer and its share of skin into one small area, a boom." },
      {
        say: "Booms carry the bending stress. The thin webs between them carry only shear. It is an approximation, and a very good one for wing boxes.",
        board: {
          title: "The idealized section",
          lines: [
            "neutral axis: ȳ = ΣA·y / ΣA (measure y from it)",
            "I = ΣA·y²  (booms only)",
            "boom stress σ = M·y / I",
            "two-boom spar web: q = V / h, τ = q / t",
          ],
        },
      },
      { say: "A worked one. Four booms of 300 mm² sit 100 mm above and below the axis. I = 4 × 300 × 100² = 12 million mm⁴." },
      { say: "With M = 30 kN·m, that is 30 million N·mm. σ = 30,000,000 × 100 ÷ 12,000,000 = 250 MPa. Notice: everything in newtons and millimeters." },
      {
        solve: {
          title: "Your turn: a six-boom box",
          prompt: "A wing box has six booms, each 200 mm²: three on top at y = +80 mm and three below at y = −80 mm. It carries a bending moment of 20 kN·m. What is the stress in each boom? Use `I = ΣA y²` and `σ = M y / I`.",
          answer: 208.3,
          tolerance: 1,
          unit: "MPa",
          hints: [
            "I = 6 × 200 × 80² = 7,680,000 mm⁴. M = 20,000,000 N·mm.",
            "σ = 20,000,000 × 80 ÷ 7,680,000.",
          ],
          solution: "I = 6 × 200 × 80² = 7.68 × 10⁶ mm⁴. M = 20 kN·m = 2.0 × 10⁷ N·mm. σ = 2.0 × 10⁷ × 80 / 7.68 × 10⁶ = 208.3 MPa, tension below and compression on top.",
          after: "Good. Now the trap: what if the booms are not equal top and bottom?",
        },
      },
      { say: "Then the neutral axis is not halfway. Measure y from the wrong line and every stress is wrong, sometimes by half." },
      { say: "So the first line of every section calculation is the same: find the centroid of the booms, then measure every y from it." },
      {
        check: {
          ask: "A spar has a 400 mm² cap at y = 200 mm and a 200 mm² cap at y = 0. Where is its neutral axis?",
          replies: ["At y = 100 mm", "At y = 133 mm", "At y = 67 mm", "At y = 200 mm"],
          right: 1,
          why: "ȳ = ΣA·y / ΣA = (400 × 200 + 200 × 0) / 600 = 133 mm. The axis moves toward the bigger cap.",
        },
      },
      { say: "Now shear. In a spar with two caps, the web between them carries the shear force as a steady shear flow, q = V/h." },
      {
        solve: {
          title: "Shear stress in a spar web",
          prompt: "A spar is 200 mm deep between its caps and carries a shear force of 40 kN. Its web is 2 mm thick. What is the shear stress in the web? Use `q = V / h` and `τ = q / t`.",
          answer: 100,
          tolerance: 0.5,
          unit: "MPa",
          hints: [
            "q = 40,000 N ÷ 200 mm = 200 N/mm.",
            "τ = 200 N/mm ÷ 2 mm.",
          ],
          solution: "q = V/h = 40,000 / 200 = 200 N/mm. τ = q/t = 200 / 2 = 100 N/mm² = 100 MPa.",
          after: "A thin web, but a big shear. That is why webs need stiffeners, or are allowed to carry tension-field loads.",
        },
      },
      { say: "Notice the caps took the bending and the web took the shear. Each part does one job, which is what makes this method so quick." },
      {
        say: "A stringer in compression between two ribs is a little column. It can buckle as a whole, which Euler's formula tells you.",
        board: {
          title: "A stringer as a column",
          lines: [
            "P_cr = π² E I / L²  (pinned ends)",
            "L: the rib spacing",
            "halve L and P_cr goes up four times",
            "check σ = P / A against the skin's buckling too",
          ],
        },
      },
      {
        check: {
          ask: "To save weight, the ribs are moved 1.5 times farther apart. What happens to a stringer's column buckling load?",
          replies: ["It rises 1.5 times", "It falls to about 44%", "It falls to 67%", "It is unchanged"],
          right: 1,
          why: "P_cr goes as 1/L². (1/1.5)² = 0.44. Fewer ribs save rib weight but the stringers must grow to make up for it.",
        },
      },
      {
        solve: {
          title: "Buckling load of a stringer",
          prompt: "An aluminum stringer (E = 72,000 MPa) has I = 5,000 mm⁴ about its weak axis. The ribs are 500 mm apart. Treat it as pinned at each rib. What is its buckling load? Use `P_cr = π² E I / L²`.",
          answer: 14212,
          tolerance: 70,
          unit: "N",
          hints: [
            "π² × 72,000 × 5,000 = 3.553 × 10⁹ N·mm².",
            "Divide by 500² = 250,000.",
          ],
          solution: "P_cr = π² × 72,000 × 5,000 / 500² = 3.553 × 10⁹ / 2.5 × 10⁵ = 14,212 N, about 14.2 kN.",
          after: "In a real wing the stringer is held partly by the skin, so engineers use a column curve that blends this with crippling of its flanges.",
        },
      },
      { say: "So a full stringer check has three parts: the material's strength, column buckling between ribs, and crippling of its thin flanges." },
      { say: "Whichever gives the lowest load is the one that governs. A good engineer checks all three and says which one won." },
      {
        say: "The mistakes I see most in this work all come from setup, not arithmetic. Here they are, so you can hunt them in your own pages.",
        board: {
          title: "Slips in thin-walled work",
          lines: [
            "mm and m mixed: I is off by 10¹²",
            "y measured from the wrong axis",
            "kN·m left unconverted to N·mm",
            "bending checked, buckling forgotten",
          ],
        },
      },
      {
        explain: {
          ask: "In your own words: why must you find the neutral axis before you work out any boom stress?",
          look: ["neutral axis", "y", "centroid", "stress"],
          model: "Bending stress depends on y, the distance from the neutral axis. If the booms are unequal the axis is not in the middle, so y measured from the middle is wrong and so is every stress. The axis sits at the centroid, ΣAy/ΣA.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Idealize a section as booms for bending and webs for shear. Find the neutral axis first: ȳ = ΣAy/ΣA.",
      "Boom stress σ = My/I with I = ΣAy². Keep everything in newtons and millimeters.",
      "A two-cap spar's web carries q = V/h, and τ = q/t.",
      "A stringer between ribs buckles at P_cr = π²EI/L², so the rib spacing matters a great deal.",
    ],
    words: [
      { term: "boom", means: "a lumped area standing for a stringer or spar cap and its share of skin" },
      { term: "idealized section", means: "a section modeled as booms carrying bending and webs carrying shear" },
      { term: "neutral axis", means: "the line through the centroid where bending stress is zero" },
      { term: "spar cap", means: "the heavy flange at the top or bottom of a spar" },
      { term: "Euler buckling", means: "column buckling at P_cr = π²EI/L²" },
      { term: "rib spacing", means: "the distance between ribs, which sets a stringer's column length" },
    ],
    homework: {
      deed: "Idealize a real wing section into booms and find its stresses",
      how: "1. Print or trace the section of a wing box from a textbook figure or a museum photo of a cut wing. 2. Mark each stringer and spar cap as a boom and guess its area. 3. Find the neutral axis and I. 4. Choose a root moment from lesson five's homework and work out the top and bottom boom stresses. 5. Run the slip list over it and keep the page.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "aero302-7",
    title: "Practice: mean stress, crack growth and inspections",
    minutes: 14,
    goals: [
      "Correct a fatigue limit for mean stress with the Goodman line",
      "Estimate the cycles for a crack to grow with the Paris law",
      "Turn a crack-growth life into an inspection interval",
    ],
    steps: [
      {
        say: "Lesson three gave you S-N curves, Miner's rule and K. Today you use them the way an airline's structures team does.",
        board: {
          title: "AERO 302 · Lesson 7: Cracks and inspections",
          lines: [
            "Mean stress: the Goodman line",
            "Crack growth: the Paris law",
            "From detectable to critical",
            "The inspection interval",
          ],
        },
      },
      { say: "A wing never cycles about zero. In flight it sits at 1 g and swings up and down from there. That steady part is the mean stress." },
      {
        say: "A tensile mean stress shortens fatigue life. The Goodman line tells you how much alternating stress is still allowed.",
        board: {
          title: "Goodman mean-stress correction",
          lines: [
            "σ_a / S_e + σ_m / S_u = 1",
            "σ_a: alternating stress · σ_m: mean stress",
            "S_e: fatigue strength at zero mean",
            "S_u: ultimate tensile strength",
            "allowed σ_a = S_e × (1 − σ_m / S_u)",
          ],
        },
      },
      {
        solve: {
          title: "Allowed alternating stress",
          prompt: "An aluminum part has S_e = 140 MPa and S_u = 480 MPa. In flight it carries a mean stress of 100 MPa. By the Goodman line, what alternating stress is allowed? Use `σ_a = S_e (1 − σ_m / S_u)`.",
          answer: 110.8,
          tolerance: 0.6,
          unit: "MPa",
          hints: [
            "σ_m / S_u = 100 ÷ 480 = 0.208.",
            "σ_a = 140 × (1 − 0.208) = 140 × 0.792.",
          ],
          solution: "σ_m/S_u = 100/480 = 0.208. σ_a = 140 × 0.792 = 110.8 MPa. The steady stress has cost about a fifth of the fatigue strength.",
        },
      },
      { say: "That is why a pressurized fuselage is hard on fatigue: every flight adds a big steady tension, and the bumps ride on top of it." },
      { say: "Now cracks. Damage tolerance assumes a crack is already there. The question is how fast it grows, and when we will find it." },
      {
        say: "The Paris law links growth per cycle to the range of stress intensity. For m = 4 it can be integrated by hand, as here.",
        board: {
          title: "The Paris law",
          lines: [
            "da/dN = C · (ΔK)^m,  ΔK = Δσ √(πa)",
            "aluminum: m about 3 to 4",
            "for m = 4 (Y = 1):",
            "N = (1/a_i − 1/a_f) / (C · Δσ⁴ · π²)",
            "a in meters, Δσ in MPa",
          ],
        },
      },
      { say: "Worked one. C = 1 × 10⁻¹¹, Δσ = 100 MPa, a crack from 1 mm to 20 mm. 1/a_i − 1/a_f = 1,000 − 50 = 950 per meter." },
      { say: "Bottom: 10⁻¹¹ × 10⁸ × 9.87 = 0.00987. N = 950 ÷ 0.00987 = about 96,000 cycles. The crack spends most of them while it is small." },
      {
        solve: {
          title: "Your turn: a 20% higher stress range",
          prompt: "Same crack, from 1 mm to 20 mm, same C = 1 × 10⁻¹¹ and m = 4, but the stress range is 120 MPa. How many cycles does it take? Use `N = (1/a_i − 1/a_f) / (C Δσ⁴ π²)` with a in meters.",
          answer: 46418,
          tolerance: 400,
          unit: "cycles",
          hints: [
            "120⁴ = 2.0736 × 10⁸. Times 10⁻¹¹ times π² (9.870) = 0.02047.",
            "N = 950 ÷ 0.02047.",
          ],
          solution: "Δσ⁴ = 120⁴ = 2.0736 × 10⁸. C Δσ⁴ π² = 10⁻¹¹ × 2.0736 × 10⁸ × 9.870 = 0.02047. N = 950 / 0.02047 = 46,400 cycles.",
          after: "Twenty percent more stress, half the life: 1.2⁴ is about 2.07. Fatigue punishes small stress increases hard.",
        },
      },
      {
        check: {
          ask: "Why does the crack spend most of its life while it is still small?",
          replies: [
            "Small cracks are hidden by paint",
            "ΔK grows with √a, so growth speeds up as the crack lengthens",
            "Metal gets stronger as it cracks",
            "Inspections slow the crack down",
          ],
          right: 1,
          why: "ΔK = Δσ√(πa), and da/dN goes as ΔK to the 3rd or 4th power. A short crack crawls and a long one races. That is why we hunt them small.",
        },
      },
      {
        lab: {
          title: "Watching a crack grow",
          at: 0,
          intro: "Come to the demonstration table. A small fatigue rig is shaking an aluminum strip with a drilled hole. A strobe lets us see the crack.",
          steps: [
            {
              do: "Look at the hole under the strobe",
              see: "A hairline crack, about 1 mm long, runs out sideways from the edge of the hole. The counter reads 40,000 cycles.",
            },
            {
              do: "Read the crack every 5,000 cycles",
              see: "1.0 mm, then 1.3, 1.8, 2.6 and 4.0 mm. Each step adds more than the one before it.",
            },
            {
              do: "Predict the next reading",
              ask: "The last steps added 0.8 mm and 1.4 mm. What is the next 5,000 cycles likely to add?",
              replies: ["Less than 0.8 mm", "About 1.4 mm", "Well over 1.4 mm"],
              right: 2,
              why: "Growth speeds up as the crack lengthens, because ΔK rises with √a. The next step is larger still: the rig shows about 2.5 mm.",
            },
            {
              do: "Look at the broken face with a lens",
              see: "Fine curved lines, like ripples on sand, spread from the hole. Each is a striation: one or a few cycles of growth.",
            },
          ],
          record: "In your own words: how would you know from a broken part that fatigue caused it?",
          after: "Investigators read those striations to count the flights a crack took. Real accident reports show them.",
        },
      },
      {
        say: "Now the payoff. Find the crack life from detectable to critical, then divide by a scatter factor. That is the inspection interval.",
        board: {
          title: "From crack life to inspection interval",
          lines: [
            "a_det: smallest crack the method reliably finds",
            "a_crit: from K = K_Ic at limit load",
            "N_grow: cycles from a_det to a_crit",
            "interval = N_grow ÷ scatter factor (often 2)",
            "so a missed crack is still caught next time",
          ],
        },
      },
      {
        check: {
          ask: "A crack takes 46,000 cycles to grow from detectable to critical. With a scatter factor of 2, how often should you inspect?",
          replies: ["Every 92,000 cycles", "Every 46,000 cycles", "Every 23,000 cycles", "Only once"],
          right: 2,
          why: "Interval = 46,000 ÷ 2 = 23,000 cycles. Then a crack missed at one look gets a second chance to be found before it is critical.",
        },
      },
      { say: "Commonest slips: a in millimeters inside √(πa), the peak stress used where the range belongs, and an interval with no scatter factor." },
      { say: "Catch them the same way as before: write units beside every number, and ask whether the life you got sounds like years of flying." },
      { say: "A short-haul jet may fly six or more flights a day. Twenty thousand cycles is then about nine years. Weeks would mean a slip." },
      {
        note: {
          prompt: "Write the four steps from a stress range to an inspection interval, with the formula for each.",
          example: "1. ΔK = Δσ√(πa). 2. Paris law to get N from a_det to a_crit…",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A tensile mean stress cuts the allowed alternating stress: σ_a = S_e(1 − σ_m/S_u), the Goodman line.",
      "The Paris law da/dN = C(ΔK)^m makes cracks speed up as they grow. A small rise in stress range cuts life a lot.",
      "Inspection interval = crack life from detectable to critical, divided by a scatter factor such as 2.",
      "Use a in meters inside √(πa), and the stress range, not the peak.",
    ],
    words: [
      { term: "mean stress", means: "the steady part of a cycling stress, halfway between its peak and its low" },
      { term: "alternating stress", means: "half the stress range: how far the stress swings above and below the mean" },
      { term: "Goodman line", means: "a straight-line rule for how mean stress cuts the allowed alternating stress" },
      { term: "Paris law", means: "da/dN = C(ΔK)^m, the rate a fatigue crack grows per cycle" },
      { term: "striation", means: "a fine ripple on a fatigue fracture surface, one for each cycle or few" },
      { term: "scatter factor", means: "a divisor on a predicted life to allow for spread in real parts" },
      { term: "inspection interval", means: "how often a part is checked, set so a crack is found before it is critical" },
    ],
    homework: {
      deed: "Read an accident report's fatigue findings and summarize them",
      how: "1. Open the NTSB's summary of Aloha Airlines Flight 243 (1988), or any fatigue accident report you can find. 2. Note where the cracks started, how they grew and why they were missed. 3. Write five lines: the part, the cause, the inspection gap, what changed afterward, and one lesson for you. 4. Keep the page.",
      link: "https://www.ntsb.gov",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "aero302-8",
    title: "Practice: checking a composite panel and its bolts",
    minutes: 13,
    goals: [
      "Find a composite allowable from a design strain and knockdowns",
      "Check a bolted joint for bearing stress",
      "Run a margin checklist over a finished calculation",
    ],
    steps: [
      {
        say: "Last practice lesson. Lesson four sized a box in carbon. Today we check one the way it is really done: by strain, with knockdowns.",
        board: {
          title: "AERO 302 · Lesson 8: Checking a composite panel",
          lines: [
            "Design strain and the allowable",
            "Hot, wet and damaged: knockdowns",
            "Bolts: bearing stress",
            "The margin checklist",
          ],
        },
      },
      { say: "Composites are usually checked by strain, not stress. Their weak point is damage you can hardly see, and strain captures it well." },
      {
        say: "A carbon laminate is often held to about 0.3 to 0.4% strain at ultimate load. That limit comes from tests on panels that were hit first.",
        board: {
          title: "From design strain to allowable stress",
          lines: [
            "allowable σ = E_laminate × ε_design × knockdown",
            "quasi-isotropic carbon: E about 50–60 GPa",
            "ε_design: about 0.003–0.004 (0.3–0.4%)",
            "hot and wet: resin softens, knockdown below 1",
            "MS = allowable / applied − 1",
          ],
        },
      },
      { say: "Why hot and wet? Epoxy absorbs a little moisture over years, and heat softens it. Compression strength suffers most." },
      { say: "Hot here means a dark panel parked in summer sun, which can run well above the air temperature. The tests are run that way on purpose." },
      {
        solve: {
          title: "Allowable and margin for a cover",
          prompt: "A laminate has E = 60 GPa and a design strain of 0.004. The hot-wet knockdown is 0.8. At ultimate load the cover carries 150 MPa. What is the margin of safety? Use `σ_allow = E ε k` and `MS = σ_allow / σ_applied − 1`.",
          answer: 0.28,
          tolerance: 0.005,
          hints: [
            "σ_allow = 60,000 MPa × 0.004 × 0.8 = 192 MPa.",
            "MS = 192 ÷ 150 − 1.",
          ],
          solution: "σ_allow = 60,000 × 0.004 × 0.8 = 192 MPa. MS = 192/150 − 1 = 1.28 − 1 = 0.28.",
          after: "Positive: the cover passes. Notice the knockdown alone took 48 MPa away. Forget it and you overstate the margin badly.",
        },
      },
      {
        check: {
          ask: "Why is a composite panel tested AFTER being struck with a small impact before its allowable is set?",
          replies: [
            "Impact makes it stiffer",
            "Hidden damage inside it can cut compression strength a lot",
            "It is a rule for paint only",
            "To make the test faster",
          ],
          right: 1,
          why: "A dropped tool can leave barely visible damage: a small dent outside and delaminations inside. Compression after impact can be far lower, so the allowable assumes it.",
        },
      },
      {
        lab: {
          title: "A tool dropped on carbon",
          at: 1,
          intro: "Come to the wing models. Ibrahim has two carbon coupons cut from one panel. One had a steel ball dropped on it.",
          steps: [
            {
              do: "Look at both coupons in raking light",
              see: "The struck one has a dent hardly the size of a lentil. Under normal light you would miss it.",
            },
            {
              do: "Tap each with a coin",
              see: "The clean coupon rings clearly. Around the dent the struck one sounds dull, over a patch the size of a thumb.",
            },
            {
              do: "Explain the dull sound",
              ask: "Why does the patch sound dull when the dent is so small?",
              replies: [
                "The paint is thicker there",
                "Plies inside have separated over a wider area",
                "The coin is too light",
              ],
              right: 1,
              why: "Impact delaminates the plies inside, in a cone that spreads wider than the dent. The separated layers damp the tap. That is the tap test.",
            },
            {
              do: "Crush both coupons in the compression jig",
              see: "The clean one fails at 52 kN. The struck one fails at 31 kN, about 60% of it, along the damaged patch.",
            },
          ],
          record: "In your own words: what is barely visible impact damage, and why does it matter?",
          after: "That is why composite allowables include impact, and why mechanics tap-test and scan carbon after any hit.",
        },
      },
      {
        say: "Now bolts. Wherever a panel is bolted, the bolt pushes on the side of its hole. That push spread over d × t is the bearing stress.",
        board: {
          title: "Bearing stress at a fastener",
          lines: [
            "σ_br = P / (d · t)",
            "P: load on one fastener",
            "d: fastener diameter · t: sheet thickness",
            "compare with the bearing allowable",
          ],
        },
      },
      {
        solve: {
          title: "Bearing stress at a bolt",
          prompt: "A 6.35 mm (¼ inch) bolt carries 6 kN through a 4 mm thick laminate. What is the bearing stress? Use `σ_br = P / (d t)`.",
          answer: 236.2,
          tolerance: 1.2,
          unit: "MPa",
          hints: [
            "d × t = 6.35 × 4 = 25.4 mm².",
            "σ_br = 6,000 ÷ 25.4.",
          ],
          solution: "d·t = 6.35 × 4 = 25.4 mm². σ_br = 6,000 / 25.4 = 236.2 MPa. With a bearing allowable of 400 MPa, MS = 400/236 − 1 = 0.69.",
        },
      },
      { say: "Bearing is only one way a joint fails. The bolt can shear, or the panel can tear out behind the hole. Each has its own check." },
      { say: "Composite holes also need care in drilling: the wrong drill frays the plies. Real shops use special bits and backing boards." },
      {
        say: "Laminates follow layup rules too. Three are worth knowing by heart, because a checker will catch you on them.",
        board: {
          title: "Layup rules of thumb",
          lines: [
            "symmetric about the mid-plane: no warping",
            "balanced: as many +45° plies as −45°",
            "at least about 10% of plies in each of 0, ±45, 90",
            "avoid many like plies stacked together",
          ],
        },
      },
      {
        check: {
          ask: "Besides its 0° and 90° plies, a layup has six +45° plies but only two −45° plies. Which rule does it break?",
          replies: ["Balance", "The 10% rule for 0° plies", "Bearing", "The Goodman line"],
          right: 0,
          why: "A balanced laminate has as many +45° as −45° plies. Unbalanced, it twists when you pull it, which a wing cover must not do by accident.",
        },
      },
      {
        say: "Before you hand any calculation on, run this list. It is the one checkers use on everyone, so use it on yourself first.",
        board: {
          title: "The margin checklist",
          lines: [
            "right load case, and is it ultimate or limit?",
            "right allowable: material, basis, environment",
            "every failure mode: strength, buckling, bearing",
            "units and a rough size check",
            "lowest margin named, and positive",
          ],
        },
      },
      { say: "Most rejected calculations are not wrong in their arithmetic. They checked one failure mode and forgot another." },
      { say: "That ends the practice unit. Next unit, you meet these same tools in the hands of people paid to use them." },
      {
        explain: {
          ask: "In your own words: why does a composite cover's allowable sit well below what a clean, dry coupon can carry?",
          look: ["impact", "hot", "wet", "knockdown"],
          model: "In service the cover can be hit and keep hidden delaminations, and over years it gets warm and takes up moisture, which softens the resin. The allowable assumes the worst of these, so a knockdown and an impact-based design strain pull it well below a clean coupon's strength.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Composites are checked by strain: allowable = E × design strain × knockdown, often 0.3–0.4% at ultimate.",
      "Hot and wet conditions and hidden impact damage lower composite strength, so the allowables assume them.",
      "Bearing stress at a fastener is P/(d t). Check it as well as the panel itself.",
      "Before handing a calculation on, check the load case, allowable, every failure mode, units and the lowest margin.",
    ],
    words: [
      { term: "design strain", means: "the largest strain a composite part is allowed at ultimate load" },
      { term: "knockdown factor", means: "a factor below 1 that lowers an allowable for heat, moisture or damage" },
      { term: "BVID", means: "barely visible impact damage, a small dent hiding wider damage inside" },
      { term: "bearing stress", means: "the push of a fastener on its hole, P divided by d times t" },
      { term: "balanced laminate", means: "a layup with as many +θ as −θ plies" },
      { term: "tap test", means: "tapping a composite to hear dull patches where plies have separated" },
    ],
    homework: {
      deed: "Check a bolted bracket's margins with the margin checklist",
      how: "1. Pick a bracket you can see in real life, such as a shelf bracket, and measure its screw size and sheet thickness. 2. Guess the load on one screw from what the shelf carries. 3. Work out the bearing stress, and look up a bearing allowable for the metal in a handbook or on MatWeb. 4. Run the margin checklist and write the lowest margin. Keep the page. Do not load anything until it breaks.",
      link: "https://www.matweb.com",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "aero302-9",
    title: "On the job: a stress check on a wing fitting",
    minutes: 14,
    goals: [
      "Check a lug fitting for net tension and bearing",
      "Lay out a margin summary the way a stress report does",
      "Tell a design lead the result in a short, clear email",
    ],
    steps: [
      {
        say: "Welcome to unit three: the work as it is done by people paid to do it. Today you are a stress engineer at an aircraft maker.",
        board: {
          title: "AERO 302 · Lesson 9: A stress check",
          lines: [
            "The request from design",
            "Loads, allowables, analysis, margins",
            "A lug fitting: net tension and bearing",
            "The margin summary and the email",
          ],
        },
      },
      { say: "Monday morning, a message from the design lead: a new aluminum lug holds a flap actuator to the rear spar. Can you clear it by Thursday?" },
      { say: "The part is in the CAD model, in CATIA or Siemens NX at most companies. The loads come from the loads group as a table of load cases." },
      {
        say: "Every stress check, at every company, follows the same shape. The report that records it follows the same shape too.",
        board: {
          title: "The shape of a stress report",
          lines: [
            "1. the part, its drawing number and its job",
            "2. loads: each case, and limit or ultimate",
            "3. materials and allowables (MMPDS for metals)",
            "4. analysis: hand calculation and/or FEA",
            "5. margin summary: every mode, lowest named",
          ],
        },
      },
      { say: "MMPDS is the handbook of metal allowables the industry uses. For composites it is CMH-17, and often the company's own tested values." },
      { say: "Before any formula, you draw the free body: the lug, the pin's pull, and where it is held. Half the errors in industry start there." },
      {
        say: "A lug is a plate with a hole and a pin through it. It fails three main ways: across the hole, by crushing the hole, or tearing out the end.",
        board: {
          title: "Checking a lug",
          lines: [
            "net tension: σ = P / ((w − D) · t)",
            "bearing: σ_br = P / (D · t)",
            "shear-out: the end tears out ahead of the hole",
            "w: lug width · D: hole diameter · t: thickness",
          ],
        },
      },
      {
        solve: {
          title: "Net-section stress in the lug",
          prompt: "The lug is 40 mm wide and 10 mm thick, with a 16 mm hole. At ultimate load the pin pulls with 30 kN. What is the net-section tension stress? Use `σ = P / ((w − D) t)`.",
          answer: 125,
          tolerance: 0.7,
          unit: "MPa",
          hints: [
            "The metal left beside the hole: (40 − 16) × 10 = 240 mm².",
            "σ = 30,000 ÷ 240.",
          ],
          solution: "Net area = (40 − 16) × 10 = 240 mm². σ = 30,000 / 240 = 125 MPa.",
        },
      },
      { say: "Notice the hole took 40% of the width away. Holes are where structures fail, which is why each one is checked." },
      {
        solve: {
          title: "Bearing stress and its margin",
          prompt: "Same lug: 30 kN on a 16 mm pin through 10 mm of metal. The bearing allowable for this lug is 450 MPa. What is the bearing margin of safety? Use `σ_br = P / (D t)` and `MS = allowable / applied − 1`.",
          answer: 1.4,
          tolerance: 0.01,
          hints: [
            "σ_br = 30,000 ÷ (16 × 10) = 187.5 MPa.",
            "MS = 450 ÷ 187.5 − 1.",
          ],
          solution: "σ_br = 30,000 / 160 = 187.5 MPa. MS = 450/187.5 − 1 = 2.4 − 1 = 1.4.",
          after: "Say the net-tension allowable from the lug method is 300 MPa: MS = 300/125 − 1 = 1.4 too. Then shear-out decides.",
        },
      },
      {
        check: {
          ask: "A lug's margins are: net tension 1.40, bearing 1.40, shear-out 0.35. Which one goes in the report's summary as governing?",
          replies: ["Net tension", "Bearing", "Shear-out", "The average, 1.05"],
          right: 2,
          why: "The lowest margin governs: the part fails by its weakest mode first. Shear-out at 0.35 is the one to name, and to watch if loads grow.",
        },
      },
      { say: "Today, much of this is also done with finite element analysis, in programs such as Nastran, Abaqus or Ansys. They show stress everywhere." },
      {
        say: "But no one trusts an FEA number alone. You check it against a hand calculation like this one. If they disagree, find out why.",
        board: {
          title: "Trusting FEA",
          lines: [
            "check the loads and supports in the model",
            "check the mesh is fine where stress peaks",
            "compare a hand calculation: same order?",
            "never report a peak you can't explain",
          ],
        },
      },
      {
        check: {
          ask: "Your FEA model of the lug shows 60 MPa net-section stress. Your hand calculation says 125 MPa. What do you do?",
          replies: [
            "Report 60 MPa, since software is more exact",
            "Average them to 92 MPa",
            "Find why they differ before reporting either",
            "Report whichever gives the bigger margin",
          ],
          right: 2,
          why: "A twofold gap means one of them is set up wrong: a load applied half as large, a wrong unit, a wrong support. Find it. Picking the kinder number is how failures happen.",
        },
      },
      { say: "One more habit of the trade: your work is checked. A second engineer signs as checker, and in the U.S. approval follows FAA rules." },
      { say: "So write for the checker: every number with its source, every formula named. If they can't follow you, they will send it back." },
      {
        note: {
          prompt: "Write the five parts of a stress report from memory, with one line on what goes in each.",
          example: "1. The part: drawing number, material, its job. 2. Loads: the cases…",
        },
      },
      { say: "Last, the answer goes to the person who asked. A busy design lead wants the answer first, then the detail if they need it." },
      {
        code: {
          title: "The margin summary email",
          kind: "write",
          prompt: "Write a short email to the design lead: the lug passes, with its governing margin and failure mode, and one thing that would change the answer.",
          starter: "The lug is fine.",
          tests: [
            { name: "Between 50 and 120 words", words: [50, 120] },
            { name: "Names the margin", uses: "margin", flags: "i" },
            { name: "Gives the governing number 0.35", uses: "0\\.35" },
            { name: "Names the governing mode", uses: "shear[- ]out", flags: "i" },
            { name: "Says what could change it", uses: "if |would change|unless", flags: "i" },
            { name: "Three to seven sentences", sentences: [3, 7] },
          ],
          hints: [
            "Lead with the answer: the lug passes at ultimate load, with its lowest margin and the mode.",
            "Then one line on the other margins, and one on what would change it: a load increase, a thinner lug, a smaller edge distance.",
          ],
          solution: "Hi Maria, the flap actuator lug passes at ultimate load. The governing margin of safety is 0.35, in shear-out at the lug end. Net tension and bearing both have margins of 1.40. If the actuator load grows by more than about a third, or the edge distance is cut, shear-out would need another look. Calculations and sources are in the attached report for checking.",
          review: "A good email leads with the result, names the governing mode and its margin, gives the others briefly, flags what would change the answer, and points to the report.",
          after: "That is the whole job in five sentences: the answer, the governing case, the margin left and the risk.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "A stress report follows one shape: the part, loads, allowables, analysis and a margin summary.",
      "A lug is checked for net tension P/((w − D)t), bearing P/(D t) and shear-out. The lowest margin governs.",
      "FEA in Nastran, Abaqus or Ansys is checked against a hand calculation. A gap you cannot explain is a warning.",
      "Write for the checker and the lead: the answer first, the governing mode and margin, and what could change it.",
    ],
    words: [
      { term: "stress engineer", means: "the engineer who proves each part is strong enough and records it in a report" },
      { term: "lug", means: "a plate with a hole that a pin passes through to join parts" },
      { term: "net section", means: "the metal left beside a hole, which carries the load past it" },
      { term: "shear-out", means: "the end of a lug tearing out ahead of the pin" },
      { term: "MMPDS", means: "the industry handbook of design allowables for aerospace metals" },
      { term: "finite element analysis", means: "FEA: a computer model that splits a part into small pieces to find its stresses" },
      { term: "governing margin", means: "the lowest margin of safety of a part, from the mode that fails first" },
    ],
    homework: {
      deed: "Write a one-page stress check of a real bracket with a margin summary",
      how: "1. Pick a metal bracket or hook in your home and measure it. 2. Pick a load (say, a 10 kg bag on it) and set ultimate load at 1.5 times its weight. 3. Check net tension and bearing at the screw hole. 4. Lay it out in the five parts of a stress report, with a margin summary table. 5. Write the two-line email you would send. Do not test it to failure.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "aero302-10",
    title: "On the job: certifying the structure by test",
    minutes: 14,
    goals: [
      "Name the rules a transport airplane's structure must meet",
      "Explain the building block of tests, from coupon to whole airframe",
      "Read a coupon test and tell A-basis from B-basis values",
    ],
    steps: [
      {
        say: "Analysis is half the proof. The other half is test. Today you are on the test team for a new airliner wing.",
        board: {
          title: "AERO 302 · Lesson 10: Certifying by test",
          lines: [
            "The rules: 14 CFR Part 25",
            "The building block of tests",
            "Coupon tests and design values",
            "The full-scale static and fatigue tests",
          ],
        },
      },
      {
        say: "In the U.S., transport airplanes must meet 14 CFR Part 25. Europe's EASA has CS-25, written to match it closely. A few sections run this course.",
        board: {
          title: "Part 25 sections you will hear (U.S.)",
          lines: [
            "25.301–25.307: loads, factor of safety, proof",
            "25.303: factor of safety 1.5",
            "25.305: limit with no harm, ultimate for 3 seconds",
            "25.571: damage tolerance and fatigue",
            "25.613: material strength and design values",
          ],
        },
      },
      { say: "25.307 says strength must be shown by analysis backed by test. You cannot simply calculate an airliner into the sky." },
      { say: "And 25.571 asks you to show the structure tolerates fatigue and damage for its whole life. That is lesson three, made law." },
      {
        say: "Testing is built like a pyramid. Thousands of small coupons at the bottom, then elements and panels, then a few big pieces, then one whole airframe.",
        board: {
          title: "The building block approach",
          lines: [
            "coupons: thousands, give the material values",
            "elements: joints, stiffened panels",
            "subcomponents: a wing box section, a door frame",
            "full scale: the whole airframe, static and fatigue",
          ],
        },
      },
      { say: "Each level checks that the analysis predicted the one above it. Surprises are cheap at the bottom and terribly expensive at the top." },
      {
        lab: {
          title: "Pulling an aluminum coupon",
          at: 0,
          intro: "Come to the demonstration table. The small test frame holds a dog-bone coupon of aluminum, 50 mm² across, with an extensometer clipped on.",
          steps: [
            {
              do: "Load it to 10 kN and read the strain",
              see: "The extensometer reads 0.0028, a strain of 0.28%. Unloaded, it returns to zero: still elastic.",
            },
            {
              do: "Work out the stiffness",
              ask: "10 kN on 50 mm² is 200 MPa, at a strain of 0.0028. What is E?",
              replies: ["About 56 GPa", "About 71 GPa", "About 140 GPa"],
              right: 1,
              why: "E = σ/ε = 200 MPa / 0.0028 = 71,400 MPa, about 71 GPa: right for aluminum. Dividing the other way gives nonsense units.",
            },
            {
              do: "Load it on slowly until it yields",
              see: "The curve bends over near 17 kN. Drawing a line parallel to the start, offset by 0.2% strain, it crosses at 345 MPa: the yield strength.",
            },
            {
              do: "Pull it to failure",
              see: "It necks down and breaks at 24.2 kN: 484 MPa ultimate. The break is a cup and cone, dull and grey: a ductile failure, not fatigue.",
            },
          ],
          record: "Write what you would put in the test log for this coupon: the numbers and one observation.",
          after: "One coupon is one point. Design values come from many, from several batches, by statistics.",
        },
      },
      {
        say: "From many coupons come the design values. A-basis and B-basis are statistical floors under the scatter.",
        board: {
          title: "A-basis and B-basis values",
          lines: [
            "A-basis: 99% of the material exceeds it,",
            "  with 95% confidence",
            "B-basis: 90% exceeds it, with 95% confidence",
            "single load path: A-basis",
            "redundant structure: B-basis allowed",
          ],
        },
      },
      {
        check: {
          ask: "A part is the only path for its load: if it breaks, nothing else can carry it. Which design value must be used?",
          replies: ["B-basis", "A-basis", "The average of the coupons", "The highest coupon"],
          right: 1,
          why: "A single load path has no backup, so it must use the stricter A-basis value. Redundant structure, where another part can take over, may use B-basis.",
        },
      },
      {
        say: "Then the big ones. The full-scale static test bends a whole airframe to ultimate load. Boeing's 787 wings flexed about 25 feet up in 2010.",
      },
      { say: "In 2006 the A380's test wing broke at 1.45 times limit load, just short of 1.5. Airbus reinforced it. That is exactly what the test is for." },
      {
        solve: {
          title: "Target for the static test",
          prompt: "At limit load the wing root carries a bending moment of 2.4 MN·m. To what root moment must the static test go to show ultimate strength? Use the factor of safety 1.5.",
          answer: 3.6,
          tolerance: 0.02,
          unit: "MN·m",
          hints: [
            "Ultimate = 1.5 × limit.",
            "1.5 × 2.4.",
          ],
          solution: "Ultimate = 1.5 × 2.4 = 3.6 MN·m. The rig must hold that for at least 3 seconds without failure.",
        },
      },
      { say: "A second airframe goes on a fatigue rig, flown on the ground flight after flight for years. It runs well past the plane's design life." },
      {
        solve: {
          title: "How long the fatigue test runs",
          prompt: "A jet is designed for 60,000 flights. The fatigue test must cover three lifetimes. The rig manages 40 simulated flights an hour, around the clock. About how many DAYS does the test take?",
          answer: 187.5,
          tolerance: 1,
          unit: "days",
          hints: [
            "Three lifetimes: 3 × 60,000 = 180,000 flights.",
            "Flights per day: 40 × 24 = 960. Divide.",
          ],
          solution: "180,000 flights ÷ (40 × 24 = 960 a day) = 187.5 days, over six months, with stops for inspection that make it longer.",
        },
      },
      { say: "During those months the rig stops for inspections, as an airline would. Cracks found on the rig become inspections in the maintenance program." },
      {
        check: {
          ask: "A test technician sees a strain gauge reading drift and is told to delete it so the test summary looks clean. What is right?",
          replies: [
            "Delete it: the test passed anyway",
            "Keep the data, record the anomaly and report it",
            "Change it to match the prediction",
            "Rerun only the parts that looked good",
          ],
          right: 1,
          why: "Test data is evidence to a regulator. Altering or hiding it is fraud and can hide a real problem. Record it, explain it and report it.",
        },
      },
      { say: "The FAA or its designees witness key tests, and the test article is inspected to prove it matches the drawings. Paperwork is part of the proof." },
      {
        explain: {
          ask: "In your own words: why test thousands of coupons, but only one or two whole airframes?",
          look: ["coupon", "scatter", "cost", "building block"],
          model: "Coupons are cheap, so many are tested to learn the material's scatter and set A- and B-basis values. A whole airframe costs a fortune, so only one or two are built, to prove the analysis that the smaller tests have already backed up.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "In the U.S. transport structures meet 14 CFR Part 25: 1.5 factor of safety, limit and ultimate rules, and 25.571 damage tolerance.",
      "Tests build up a pyramid: many coupons, then elements, subcomponents and finally full-scale static and fatigue tests.",
      "A-basis (99%) and B-basis (90%) values, both with 95% confidence, set the allowables. Single load paths use A-basis.",
      "Test data is evidence. Record every anomaly honestly and report it.",
    ],
    words: [
      { term: "Part 25", means: "the U.S. airworthiness standards for transport category airplanes, in 14 CFR" },
      { term: "building block approach", means: "proving a structure with tests that grow from coupons up to the full airframe" },
      { term: "coupon", means: "a small standard test piece of a material" },
      { term: "A-basis", means: "a value 99% of the material exceeds, with 95% confidence" },
      { term: "B-basis", means: "a value 90% of the material exceeds, with 95% confidence" },
      { term: "full-scale static test", means: "loading a whole airframe to ultimate load to prove its strength" },
      { term: "load path", means: "the route a load takes through the structure to its supports" },
    ],
    homework: {
      deed: "Read Part 25.305 and 25.571 and explain each in plain words",
      how: "1. Open 14 CFR 25.305 and 25.571 on the eCFR website. 2. Read each slowly. 3. For each, write three sentences in your own words: what it requires, why, and one way a company shows it. 4. Watch one video of a full-scale wing test and note the load reached. Keep the page.",
      link: "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-C/part-25",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "aero302-11",
    title: "On the job: damage found in service",
    minutes: 14,
    goals: [
      "Name the documents and inspection methods used on damaged structure",
      "Size a simple riveted doubler repair",
      "Write a clear damage entry and handoff",
    ],
    steps: [
      {
        say: "Today you work for an airline. A catering truck bumped a jet's lower fuselage overnight. The plane is due out at 7 a.m.",
        board: {
          title: "AERO 302 · Lesson 11: Damage in service",
          lines: [
            "The documents: AMM, SRM, SBs and ADs",
            "Finding damage: the inspection methods",
            "Allowable damage or repair",
            "A doubler repair, and the handoff",
          ],
        },
      },
      { say: "A licensed mechanic, in the U.S. an A&P, finds a dent and a scratch. The question for you, the engineer: can it fly, and if not, what fixes it?" },
      { say: "The clock matters, but it never decides. A plane that leaves at seven with an unknown crack is a far worse day than a late departure." },
      {
        say: "The answers start in the manufacturer's documents, each with a job of its own. Learn their names: you will use them every day.",
        board: {
          title: "The documents of the trade",
          lines: [
            "AMM: maintenance manual, how to do each task",
            "SRM: structural repair manual, allowable damage",
            "  and standard repairs",
            "SB: service bulletin, the maker's advice",
            "AD: airworthiness directive, from the FAA: required",
          ],
        },
      },
      { say: "The SRM gives allowable damage limits: dents and scratches small enough to leave. Beyond them, a standard repair from the SRM." },
      { say: "Every limit in the SRM was set by an analysis like the ones you did in unit two. Someone ran those numbers so the mechanic can use a table." },
      { say: "Beyond the SRM, the repair needs engineering approval from the manufacturer or an approved engineer. That is where many structures engineers work." },
      {
        say: "First, find all the damage. A dent you can see may hide a crack you can't, so each method sees something different.",
        board: {
          title: "Nondestructive inspection (NDI)",
          lines: [
            "visual, with light and a magnifier",
            "eddy current: surface cracks in metal",
            "ultrasound: inside thickness, disbonds, delamination",
            "X-ray: hidden parts · dye penetrant: open cracks",
            "tap test and thermography: composites",
          ],
        },
      },
      {
        check: {
          ask: "You must look for a crack hidden under the paint at a fastener hole in aluminum skin. Which method suits it best?",
          replies: ["Dye penetrant", "Eddy current", "A tap test", "Looking harder"],
          right: 1,
          why: "Eddy current finds surface and near-surface cracks in metal, even through paint, and is the usual tool around fastener holes. Penetrant needs the crack open to the surface.",
        },
      },
      {
        lab: {
          title: "Inspecting a struck skin panel",
          at: 1,
          intro: "Come to the wing models. Ibrahim has a fuselage skin panel with a dent from a staged bump, and an eddy current probe on a bench unit.",
          steps: [
            {
              do: "Measure the dent with a straightedge",
              see: "It is 40 mm across and 1.8 mm deep, with a sharp crease at one edge.",
            },
            {
              do: "Compare it with the SRM's limit",
              ask: "The SRM allows smooth dents up to 1 mm deep and no creases. Can it be left?",
              replies: ["Yes, it is small", "No, it is too deep and creased", "Yes, if painted"],
              right: 1,
              why: "It fails both limits: 1.8 mm is past 1 mm, and a crease concentrates stress. It must be repaired, and checked for cracks first.",
            },
            {
              do: "Sweep the eddy current probe across the crease",
              see: "The trace jumps sharply along 12 mm of the crease. Away from it, the trace stays flat. There is a crack in the crease.",
            },
            {
              do: "Sweep the nearest fastener row",
              see: "Flat traces at every hole. The damage is local, which keeps the repair simple.",
            },
          ],
          record: "Write the inspection result as you would log it: what, where, how big, and the method used.",
          after: "Damage cut out, a doubler riveted over the hole: that is the standard repair. Let's size one.",
        },
      },
      {
        say: "A doubler is a patch riveted over the cut-out. The load that went through the removed skin must go into the patch and out again through the rivets.",
        board: {
          title: "Sizing a doubler repair",
          lines: [
            "load to carry: P = σ_skin × width removed × t",
            "doubler at least as strong as the skin removed",
            "rivets per side: n = P / (one rivet's allowable)",
            "round up, then follow the SRM's spacing rules",
          ],
        },
      },
      {
        solve: {
          title: "Rivets for the doubler",
          prompt: "The damaged skin is cut out 50 mm wide. The skin is 1.6 mm thick and carries up to 150 MPa. Each rivet can carry 1,100 N. How many rivets are needed on EACH side of the cut-out? Round up to a whole rivet.",
          answer: 11,
          hints: [
            "Load to carry: 150 × 50 × 1.6 = 12,000 N.",
            "12,000 ÷ 1,100 = 10.9. Round up.",
          ],
          solution: "P = 150 MPa × 50 mm × 1.6 mm = 12,000 N. n = 12,000 / 1,100 = 10.9, so 11 rivets each side, laid out to the SRM's pitch and edge distance.",
          after: "Always round up. A tenth of a rivet missing is a joint short of strength.",
        },
      },
      { say: "The doubler is usually one gauge thicker than the skin, and the SRM sets rivet type, pitch and edge distance. You follow it exactly." },
      {
        note: {
          prompt: "List the documents and inspection methods of this lesson, with one line each on when you would use it.",
          example: "SRM: is this dent allowable, and what is the standard repair? Eddy current: cracks at holes…",
        },
      },
      { say: "Repairs are not small things. In 1978 a tail-strike repair to a 747's rear pressure bulkhead used the wrong splice." },
      { say: "One row of rivets carried the load where two were planned. Cracks grew for seven years. In 1985, flying as Japan Airlines 123, it failed: 520 died." },
      {
        check: {
          ask: "What is the lesson of the Japan Airlines 123 repair for an engineer signing off a repair today?",
          replies: [
            "Repairs only need to look neat",
            "A repair must carry its load as designed, and be inspected for fatigue",
            "Use as few rivets as possible",
            "Old aircraft cannot be repaired",
          ],
          right: 1,
          why: "A repair changes the load path. It must be made exactly as approved, and its fatigue life checked, often with a new inspection added to the plane's program.",
        },
      },
      { say: "Last, the handoff. The mechanic does the repair and signs for the work. You sign for the engineering. Both must be readable by a stranger." },
      {
        code: {
          title: "The damage entry",
          kind: "write",
          prompt: "Write the damage entry for the logbook record: what was found, where, its size, how it was inspected, and the repair called for.",
          starter: "Dent on the plane, fixed.",
          tests: [
            { name: "Between 40 and 110 words", words: [40, 110] },
            { name: "Gives a size in millimeters", uses: "\\d+(\\.\\d+)? ?mm" },
            { name: "Names the inspection method", uses: "eddy current|ultrasound|ultrasonic|visual|X-ray|penetrant", flags: "i" },
            { name: "Names the repair source", uses: "SRM|structural repair manual|engineering", flags: "i" },
            { name: "Says where it is", uses: "station|frame|stringer|left|right|lower|upper", flags: "i" },
            { name: "Three to six sentences", sentences: [3, 6] },
          ],
          hints: [
            "Where: name the area by frame or stringer, and the side. What: the dent's size and depth, and the crease.",
            "Then the method (eddy current), what it found (a 12 mm crack), and the repair called for (a doubler to the SRM).",
          ],
          solution: "Lower left fuselage skin, between frames 32 and 33 at stringer 18, struck by a ground vehicle. Dent 40 mm across and 1.8 mm deep with a crease, beyond SRM allowable damage. Eddy current inspection found a 12 mm crack in the crease, and no cracks at the adjacent fastener row. Damage to be cut out and repaired with a riveted doubler per the SRM standard repair, 11 rivets each side.",
          review: "A good entry says where by frame and stringer, gives sizes in millimeters, names the inspection and what it found, and names the approved repair.",
          after: "A stranger at another base could pick that up at 3 a.m. and know exactly what was done. That is the standard.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "The AMM says how, the SRM sets allowable damage and standard repairs, SBs advise and FAA ADs are required.",
      "NDI finds hidden damage: eddy current for cracks in metal, ultrasound and tap tests for composites, and more.",
      "A doubler carries the removed skin's load. Rivets per side = load ÷ one rivet's allowable, rounded up.",
      "A repair changes the load path. It must be made as approved, inspected for fatigue and written up clearly.",
    ],
    words: [
      { term: "SRM", means: "structural repair manual: allowable damage limits and standard repairs from the maker" },
      { term: "airworthiness directive", means: "AD: an FAA order requiring an inspection or fix on a type of aircraft" },
      { term: "service bulletin", means: "SB: a manufacturer's notice recommending an inspection or change" },
      { term: "NDI", means: "nondestructive inspection: finding damage without harming the part" },
      { term: "eddy current", means: "an NDI method that finds cracks in metal from changes in an induced current" },
      { term: "doubler", means: "a patch of skin riveted over a repair to carry the load around it" },
      { term: "allowable damage", means: "damage small enough, by the SRM, to leave without repair" },
    ],
    homework: {
      deed: "Read an airworthiness directive and summarize what it requires",
      how: "1. Search the FAA's Dynamic Regulatory System (drs.faa.gov) for airworthiness directives on a structure, such as a wing spar or fuselage skin. 2. Pick one. 3. Write five lines: the aircraft, the problem found, the inspection or fix required, its deadline, and why it matters. 4. Keep the page.",
      link: "https://drs.faa.gov",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "aero302-12",
    title: "On the job: weight, schedule and speaking up",
    minutes: 13,
    goals: [
      "Track how a load change eats into a margin",
      "Weigh the pressure of weight and schedule against safety",
      "Raise a safety concern in writing, clearly and calmly",
    ],
    steps: [
      {
        say: "Last lesson of the unit. Today's case has no new formula. It is about the hardest part of the job: holding a line under pressure.",
        board: {
          title: "AERO 302 · Lesson 12: Under pressure",
          lines: [
            "The weight budget",
            "Margins that shrink as the design grows",
            "Codes of ethics and who you answer to",
            "Raising a concern in writing",
          ],
        },
      },
      { say: "Every airplane has a weight budget. Each part is given a share. Extra kilograms cost fuel on every flight for thirty years." },
      { say: "So structures teams are pushed to cut weight, and margins get thin on purpose. A margin near zero is not wrong. It is the target." },
      { say: "The engineer's skill is to remove weight where the margin is large, and leave it where the margin is small. That is real optimization." },
      {
        say: "But designs grow. A heavier engine, a new load case, a redrawn part: each raises the loads, and the margins you signed shrink.",
        board: {
          title: "When the load grows",
          lines: [
            "new applied stress = old × (new load / old load)",
            "MS = allowable / applied − 1",
            "a 12% load rise can halve a 0.25 margin",
            "loads change → every margin is rechecked",
          ],
        },
      },
      {
        solve: {
          title: "A margin after a load increase",
          prompt: "A spar cap had an applied stress of 200 MPa at ultimate and an allowable of 250 MPa: MS = 0.25. A new engine raises the loads by 12%. What is the new margin of safety?",
          answer: 0.116,
          tolerance: 0.003,
          hints: [
            "New applied stress = 200 × 1.12 = 224 MPa.",
            "MS = 250 ÷ 224 − 1.",
          ],
          solution: "Applied = 200 × 1.12 = 224 MPa. MS = 250/224 − 1 = 1.116 − 1 = 0.116. Still positive, but more than half the margin is gone.",
          after: "Still passing. Now imagine the next change is another 12%: MS = 250/251 − 1, just below zero.",
        },
      },
      {
        check: {
          ask: "The new loads bring one part to a margin of −0.03. The manager says the program can't afford a redesign. What is the engineer's duty?",
          replies: [
            "Round it to zero and sign it",
            "Report it plainly and help find a fix",
            "Quietly lower the factor of safety",
            "Leave it for the next engineer",
          ],
          right: 1,
          why: "A negative margin means the part does not meet the requirement. It must be reported as it is. Fixes exist: a thicker cap, a better material, a lower load. Hiding it is not one.",
        },
      },
      {
        say: "Engineers' codes put this plainly. The NSPE code begins: hold paramount the safety, health and welfare of the public.",
        board: {
          title: "Who you answer to",
          lines: [
            "the public first: NSPE and AIAA codes of ethics",
            "the regulator: honest data, honest findings",
            "your employer: loyal, but never above safety",
            "U.S. aviation workers who report safety issues",
            "  are protected by law (AIR21)",
          ],
        },
      },
      { say: "Good companies want to hear it early. Most have an internal safety reporting channel, and many accept anonymous reports." },
      { say: "In the U.S. the FAA also runs a hotline for safety concerns. Use the company's channel first, but know the others exist." },
      { say: "Loads assumptions matter too. In 2001, American Airlines 587's composite tail came off after large, rapid rudder reversals by the pilot." },
      { say: "The fin broke above its ultimate load: it met its certification. The NTSB blamed the rudder inputs, with the rudder design and training behind them." },
      {
        check: {
          ask: "What is the structures lesson of American 587, where the tail failed above its certified ultimate load?",
          replies: [
            "Composites should never be used",
            "Structures can only be as good as the loads assumed, so check how a plane is really flown",
            "Pilots should never use the rudder",
            "The factor of safety should be 10",
          ],
          right: 1,
          why: "The structure did what it was designed to do. The loads met in service were beyond the design loads. Structures, loads, pilots' training and controls must be checked together.",
        },
      },
      { say: "Now speaking up, which is a skill. A good concern is specific, uses numbers, asks for a decision and stays calm. No blame, no drama." },
      {
        say: "Here is a shape that works. It gets read, and it leaves a record that you said it.",
        board: {
          title: "Raising a concern in writing",
          lines: [
            "what: the part and the finding, with the number",
            "why it matters: the requirement it misses",
            "options: two or three ways to fix it",
            "ask: the decision you need, and by when",
          ],
        },
      },
      {
        code: {
          title: "The concern email",
          kind: "write",
          prompt: "Write a calm email to your manager: the spar cap now has a margin of −0.03 after the engine change, why that matters, two options to fix it, and what you need decided.",
          starter: "We have a big problem with the spar and someone messed up.",
          tests: [
            { name: "Between 60 and 140 words", words: [60, 140] },
            { name: "Gives the margin", uses: "-0\\.03|−0\\.03|minus 0\\.03|negative" , flags: "i" },
            { name: "Names the requirement", uses: "ultimate|requirement|Part 25|factor of safety", flags: "i" },
            { name: "Offers options", uses: "option|could|either", flags: "i" },
            { name: "Asks for a decision", uses: "decision|decide|approve|by (Monday|Tuesday|Wednesday|Thursday|Friday)", flags: "i" },
            { name: "Leaves blame out", lacks: "messed up|fault|stupid|blame", flags: "i" },
          ],
          hints: [
            "Open with the finding: after the engine change, the rear spar cap's margin at ultimate is −0.03.",
            "Then why it matters (it no longer meets ultimate load), two options (a thicker cap, a stronger alloy), and the decision you need by a day.",
          ],
          solution: "Hi Dan, after the new engine loads, the rear spar cap at rib 4 has a margin of safety of −0.03 at ultimate load. That means it no longer meets the ultimate load requirement, so it cannot be released as drawn. I see two options: thicken the cap by 1 mm, about 1.8 kg a side, or change to the stronger 7000-series plate already used outboard. Both are in the attached check. Could we decide on one by Friday, so the drawing change stays on schedule?",
          review: "A good concern gives the part and the number, states the requirement it misses, offers real options with their cost, asks for a decision by a date, and blames no one.",
          after: "Specific, calm and useful. A manager can act on that in five minutes, and it is on record.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is a margin near zero fine, but a negative margin never fine?",
          look: ["margin", "weight", "ultimate", "requirement"],
          model: "A margin near zero means the part just meets ultimate load with no extra weight, which is efficient. A negative margin means it fails the requirement: it might break below ultimate load. Efficiency is a goal; meeting the requirement is not optional.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Weight costs fuel for decades, so margins run thin on purpose. A margin near zero is efficient; a negative one fails.",
      "When loads grow, every margin is rechecked: new MS = allowable ÷ (old stress × load ratio) − 1.",
      "The public comes first in engineering codes. Report findings honestly; U.S. aviation whistleblowers are protected by law.",
      "Raise a concern with the finding and its number, the requirement, options, and the decision you need by when.",
    ],
    words: [
      { term: "weight budget", means: "the share of the airplane's weight each part is allowed" },
      { term: "negative margin", means: "a margin of safety below zero: the part does not meet its requirement" },
      { term: "code of ethics", means: "a profession's written duties, such as the NSPE or AIAA code" },
      { term: "whistleblower protection", means: "laws that protect a worker who reports a safety issue from retaliation" },
      { term: "design loads", means: "the loads a structure is designed and certified to carry" },
    ],
    homework: {
      deed: "Read an engineering code of ethics and write your own line",
      how: "1. Read the NSPE Code of Ethics for Engineers (its Fundamental Canons) or the AIAA code. 2. Pick the two canons you think matter most in aerospace. 3. For each, write one real situation where it would be tested. 4. Write one sentence you would say to a manager in that situation. Keep the page.",
      link: "https://www.nspe.org/resources/ethics/code-ethics",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "aero302-13",
    title: "Your project: plan a card wing spar",
    minutes: 13,
    goals: [
      "Write requirements for a spar that can be tested and passed or failed",
      "Predict its stiffness and strength with this class's formulas",
      "Plan a safe test with a log you could hand to someone else",
    ],
    steps: [
      {
        say: "Unit four is yours: one real project over four lessons, kept for good. You will design, build and test a wing spar made of card.",
        board: {
          title: "AERO 302 · Lesson 13: Plan the project",
          lines: [
            "The project in one sentence",
            "Requirements: limit, ultimate, stiffness, mass",
            "The design and its predictions",
            "The test plan and its safety",
          ],
        },
      },
      { say: "The spar is a closed box of thin card, held at one end like a wing at its root, with a weight hung from its tip. Every lesson of this class is in it." },
      { say: "Card costs nothing, it is safe at a kitchen table, and it behaves like a thin-walled structure: it bends, it buckles, it fails at joints." },
      {
        say: "Real programs start with requirements you can pass or fail with a number. Here are ours, written as an aerospace firm would write them.",
        board: {
          title: "Requirements",
          lines: [
            "R1: a 500 mm cantilever, held at its root",
            "R2: limit load 300 g at the tip, no lasting bend",
            "R3: ultimate load 450 g held 3 seconds, no failure",
            "R4: tip deflection at limit under 5 mm",
            "R5: as light as possible (weigh it)",
          ],
        },
      },
      {
        check: {
          ask: "Which of these is a good requirement for the spar?",
          replies: [
            "The spar should be pretty strong",
            "The tip deflects less than 5 mm under 300 g",
            "The spar should look like a real wing",
            "The spar should be built carefully",
          ],
          right: 1,
          why: "A good requirement has a number and a way to measure it, so the test says pass or fail. \"Pretty strong\" can't be failed, so it can't be passed either.",
        },
      },
      {
        say: "The design: a box 20 mm wide and 40 mm tall, of card 0.4 mm thick, such as a cereal box. Tall, because height is what bending wants.",
        board: {
          title: "The design and its section",
          lines: [
            "box: b = 20 mm wide, h = 40 mm tall, t = 0.4 mm",
            "faces: 2 × (b·t)·(h/2)²",
            "sides: 2 × t·h³/12",
            "I = faces + sides",
            "card: E about 3,000 MPa (you will measure it)",
          ],
        },
      },
      {
        solve: {
          title: "The second moment of area of the box",
          prompt: "Work out I for the box: top and bottom faces 20 mm × 0.4 mm at 20 mm from the neutral axis, and two side walls 0.4 mm thick and 40 mm tall. Use `I = 2 (b t)(h/2)² + 2 (t h³ / 12)`.",
          answer: 10667,
          tolerance: 60,
          unit: "mm⁴",
          hints: [
            "Faces: 2 × (20 × 0.4) × 20² = 2 × 8 × 400 = 6,400 mm⁴.",
            "Sides: 2 × 0.4 × 40³ ÷ 12 = 2 × 0.4 × 64,000 ÷ 12 = 4,267. Add them.",
          ],
          solution: "Faces: 2 × 8 × 400 = 6,400 mm⁴. Sides: 2 × 0.4 × 64,000 / 12 = 4,267 mm⁴. I = 10,667 mm⁴.",
          after: "Notice the faces give 60% of I with only a third of the card. Height and faces do the work.",
        },
      },
      {
        say: "Now predictions, made before anything is cut. A cantilever's tip deflection and root stress come straight from beam theory.",
        board: {
          title: "Predictions",
          lines: [
            "tip deflection: δ = P L³ / (3 E I)",
            "root stress: σ = P L (h/2) / I",
            "top face buckles: σ_cr = 4π²E/(12(1 − ν²)) (t/b)²",
            "300 g weighs 2.94 N · ν about 0.3",
          ],
        },
      },
      {
        solve: {
          title: "Predicted tip deflection at limit load",
          prompt: "Predict the tip deflection under the 300 g limit load: P = 2.94 N, L = 500 mm, E = 3,000 MPa, I = 10,667 mm⁴. Use `δ = P L³ / (3 E I)`. Does it meet R4 (under 5 mm)?",
          answer: 3.83,
          tolerance: 0.04,
          unit: "mm",
          hints: [
            "L³ = 500³ = 125,000,000 mm³. Top: 2.94 × 125,000,000 = 367,500,000.",
            "Bottom: 3 × 3,000 × 10,667 = 96,000,000. Divide.",
          ],
          solution: "δ = 2.94 × 1.25 × 10⁸ / (3 × 3,000 × 10,667) = 3.675 × 10⁸ / 9.6 × 10⁷ = 3.83 mm. Under 5 mm, so R4 is met on paper.",
        },
      },
      { say: "Then strength. The root stress at limit is 2.76 MPa. The top face is in compression, so by lesson two's plate formula it buckles near 4.34 MPa." },
      { say: "At ultimate, 450 g, the root stress is 4.14 MPa. The margin is 4.34 ÷ 4.14 − 1, about 0.05. Thin, like a real wing. The test will tell." },
      { say: "Write these numbers down now, and do not change them after the test. A prediction changed afterward is no longer a prediction." },
      {
        check: {
          ask: "Your prediction says the top face buckles at about 4.34 MPa. At what tip load would that happen?",
          replies: ["About 300 g", "About 470 g", "About 1 kg", "About 150 g"],
          right: 1,
          why: "Stress grows with load. 4.34 ÷ 2.76 = 1.57 times the 300 g load, about 470 g. That is just above the 450 g ultimate requirement.",
        },
      },
      {
        say: "The test plan, short and safe. Load in steps, read the tip each step, and log everything, even the bad readings.",
        board: {
          title: "The test plan",
          lines: [
            "clamp 100 mm of root under heavy books, edge flush",
            "ruler upright at the tip; read the zero first",
            "load in 100 g steps (coins in a bag, weighed)",
            "read the tip each step; unload, check it returns",
            "weights low over the floor; feet clear",
          ],
        },
      },
      { say: "Safety is part of the plan. Cut on a board, away from your fingers. When it breaks the weight drops, so keep your feet clear." },
      {
        code: {
          title: "Your requirements and prediction",
          kind: "write",
          prompt: "Write the project statement: what you will build, two of its requirements with numbers, and your prediction of tip deflection with the reason.",
          starter: "I will make a strong spar out of card.",
          tests: [
            { name: "Between 40 and 110 words", words: [40, 110] },
            { name: "Names a load in grams", uses: "\\d+ ?g\\b" },
            { name: "Gives a deflection in millimeters", uses: "\\d+(\\.\\d+)? ?mm" },
            { name: "Makes a prediction", uses: "predict|expect", flags: "i" },
            { name: "Gives a reason", uses: "because|since|from", flags: "i" },
            { name: "Three to six sentences", sentences: [3, 6] },
          ],
          hints: [
            "What you will build: a 500 mm card box spar, 20 by 40 mm, held at its root.",
            "Then two requirements (300 g limit with under 5 mm deflection; 450 g ultimate held 3 seconds), and the 3.8 mm prediction from δ = PL³/(3EI).",
          ],
          solution: "I will build a 500 mm cantilever spar from a box of 0.4 mm card, 20 mm wide and 40 mm tall. It must carry a 300 g limit load at the tip with under 5 mm of deflection, and hold 450 g for 3 seconds without failing. I predict a tip deflection of about 3.8 mm at 300 g, from beam theory with E of 3,000 MPa. I expect the top face near the root to buckle at about 470 g.",
          review: "A good statement names the build, gives measurable requirements with numbers, and states a prediction with the theory behind it.",
          after: "A clear statement with numbers you can test. Engineers would call that a requirements and predictions page.",
        },
      },
      {
        note: {
          prompt: "Draw your test log: the columns you will fill for each load step.",
          example: "Load (g) | Load (N) | tip reading (mm) | deflection (mm) | notes",
        },
      },
      { pause: PAUSE },
      { say: "Next time we build and measure. Gather a cereal box, scissors, a ruler, glue, tape, a bag, coins and a kitchen scale." },
    ],
    recap: [
      "Requirements have numbers and a test: 300 g limit with under 5 mm deflection, 450 g ultimate held 3 seconds.",
      "The 20 × 40 mm card box has I ≈ 10,667 mm⁴. The faces far from the axis do most of the work.",
      "Predictions before building: tip deflection 3.83 mm at limit, top-face buckling near 470 g, a margin of about 0.05.",
      "The test plan loads in steps, reads a zero first, logs everything and keeps feet clear of falling weights.",
    ],
    words: [
      { term: "requirement", means: "a statement of what the design must do, with a number you can test" },
      { term: "cantilever", means: "a beam held at one end and free at the other, like a wing" },
      { term: "tip deflection", means: "how far the free end of a cantilever moves under load" },
      { term: "prediction", means: "the result you expect, worked out and written down before the test" },
      { term: "test log", means: "the written record of every reading and observation in a test" },
    ],
    homework: {
      deed: "Project step 1: write your card spar requirements and predictions",
      how: "1. On one page write the five requirements (R1–R5). 2. Sketch the box section with its sizes. 3. Work out I, the tip deflection at 300 g and the root stress, showing each step. 4. Work out the buckling stress of the top face and the load it predicts. 5. Draw your empty test log and add a safety line. Keep the page.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "aero302-14",
    title: "Your project: measure the card and build the spar",
    minutes: 14,
    goals: [
      "Measure the stiffness of your card with a strip test",
      "Build the box spar so it matches the drawing",
      "Update your prediction with the measured value",
    ],
    steps: [
      {
        say: "Today you build. But first, a lesson every test lab learns: never trust a handbook value for the material in your hands. Measure it.",
        board: {
          title: "AERO 302 · Lesson 14: Measure and build",
          lines: [
            "The strip test: E of your own card",
            "Which way the fibers run",
            "Building the box",
            "Updating the prediction",
          ],
        },
      },
      { say: "Card is paper fibers pressed together, and most of them lie one way, the way the paper ran through the machine. Sound familiar?" },
      { say: "It is anisotropic, like the composites of lesson four. So you will measure it both ways, and build the spar with the stiff way along the span." },
      { say: "This is the bottom of the building block pyramid from lesson ten: a coupon test of your own material." },
      {
        say: "The strip test: a strip of card held flat off a table edge, a coin on its tip. The droop gives E, by the same cantilever formula turned round.",
        board: {
          title: "The strip test",
          lines: [
            "strip 30 mm wide, 50 mm out from the edge",
            "I_strip = w t³ / 12",
            "read the droop with no coin, then with one",
            "δ = droop with coin − droop without",
            "E = P L³ / (3 δ I_strip)",
          ],
        },
      },
      {
        lab: {
          title: "The strip test, done together",
          at: 0,
          intro: "Come to the demonstration table. Two strips cut from one cereal box are taped to the edge under a steel bar, and a ruler stands by each tip.",
          steps: [
            {
              do: "Read each strip's droop with no coin",
              see: "Strip A, cut along the box's height, droops 0.4 mm under its own weight. Strip B, cut across, droops 0.7 mm.",
            },
            {
              do: "Set a 5 g coin on each tip",
              see: "Strip A reads 4.7 mm and strip B reads 7.5 mm.",
            },
            {
              do: "Find the deflection from the coin alone",
              ask: "What is strip A's deflection from the coin?",
              replies: ["4.7 mm", "4.3 mm", "5.1 mm"],
              right: 1,
              why: "Take the zero away: 4.7 − 0.4 = 4.3 mm. Forgetting the zero reading is the commonest slip in any test.",
            },
            {
              do: "Compare the two strips",
              ask: "Strip B deflected 6.8 mm. Which way should the spar's length run?",
              replies: ["Along strip A's direction", "Along strip B's direction", "It makes no difference"],
              right: 0,
              why: "A bent less under the same coin, so it is stiffer that way: about 3,000 MPa against about 1,900. Run the spar's length that way.",
            },
          ],
          record: "Log both strips: the droop with and without the coin, and the deflection you worked out.",
          after: "Now you know your material, not a handbook's guess. That is what coupon tests are for.",
        },
      },
      {
        solve: {
          title: "E of your card",
          prompt: "Strip A: 30 mm wide, 0.4 mm thick, 50 mm out from the edge. A 5 g coin (0.049 N) deflects its tip 4.3 mm. What is E? Use `I = w t³ / 12` and `E = P L³ / (3 δ I)`.",
          answer: 2967,
          tolerance: 30,
          unit: "MPa",
          hints: [
            "I = 30 × 0.4³ ÷ 12 = 30 × 0.064 ÷ 12 = 0.16 mm⁴. L³ = 125,000 mm³.",
            "E = 0.049 × 125,000 ÷ (3 × 4.3 × 0.16) = 6,125 ÷ 2.064.",
          ],
          solution: "I = 30 × 0.064 / 12 = 0.16 mm⁴. E = 0.049 × 125,000 / (3 × 4.3 × 0.16) = 6,125 / 2.064 = 2,967 MPa, about 3 GPa.",
          after: "Very close to the 3,000 MPa the plan assumed. If yours differs, use your own number from here on.",
        },
      },
      {
        check: {
          ask: "Measuring thickness: one sheet of card is too thin to read on a ruler. What is the best way to measure it?",
          replies: [
            "Guess 1 mm",
            "Stack ten pieces, measure the stack and divide by ten",
            "Measure one piece very hard",
            "Leave it out of the formula",
          ],
          right: 1,
          why: "A stack of ten turns a 0.4 mm reading into 4 mm, which a ruler can read. And t is cubed in I_strip, so a small error in t becomes a big error in E.",
        },
      },
      {
        say: "Now build. Mark a flat pattern: the four walls side by side, plus a 10 mm glue tab. Score the fold lines lightly, fold, glue the tab.",
        board: {
          title: "Building the box",
          lines: [
            "flat pattern: 20 + 40 + 20 + 40 mm, + 10 mm tab",
            "length 600 mm: 500 out + 100 under the books",
            "the card's stiff way along the length",
            "score, fold, glue the tab; let it dry fully",
            "weigh it; measure it; photograph it",
          ],
        },
      },
      { say: "Put the glue tab on a side wall, not a top or bottom face. The faces carry the bending stress, and a seam there is a weak spot." },
      {
        check: {
          ask: "Where should the glue tab of the box go?",
          replies: ["On the top face", "On the bottom face", "On a side wall", "Anywhere: glue is strong"],
          right: 2,
          why: "The top and bottom faces carry the bending stress, and the top face can buckle. A seam there makes a weak, uneven spot. The side walls carry far less, so the seam belongs there.",
        },
      },
      { say: "If a cereal box is shorter than 600 mm, join two lengths with an inside sleeve of card 60 mm long, glued, well away from the root." },
      { say: "When it is dry, check it against the drawing: the width, the height, any twist. A real part is inspected against its drawing before it is tested." },
      {
        say: "Before you load anything, log the article itself, as a test lab does. Measured numbers, not the drawing's.",
        board: {
          title: "Logging the test article",
          lines: [
            "measured width, height and wall thickness",
            "mass on the kitchen scale",
            "E of the card, both ways",
            "any flaw: a dent, a loose seam, a twist",
            "a photo, with a ruler in it for scale",
          ],
        },
      },
      { say: "A flaw logged now explains a surprise later. A flaw found only after the test is just a guess." },
      {
        solve: {
          title: "The margin at ultimate load",
          prompt: "With E = 2,967 MPa the top face buckles at 4.29 MPa. At ultimate load (450 g, 4.41 N) the root stress is 4.14 MPa. What is the margin of safety? Use `MS = σ_cr / σ − 1`.",
          answer: 0.036,
          tolerance: 0.004,
          hints: [
            "4.29 ÷ 4.14 = 1.036.",
            "Take away 1.",
          ],
          solution: "MS = 4.29 / 4.14 − 1 = 1.036 − 1 = 0.036. Still positive, but only just: about 4%.",
          after: "Tiny. Any flaw at the root could eat that. Next lesson the test decides.",
        },
      },
      { say: "Your measured E also updates the deflection prediction. With 2,967 MPa it is 3.83 × 3,000 ÷ 2,967, about 3.87 mm. Write the new number in your log." },
      {
        explain: {
          ask: "In your own words: why measure your own card instead of using a value from a table?",
          look: ["measure", "direction", "stiffness", "prediction"],
          model: "Card varies from box to box and is stiffer one way than the other, so a table value could be far off. Measuring my own card gives a real E for the direction I build in, and the prediction is only as good as that number.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "The strip test gives E from E = PL³/(3δI): read the zero first, and measure thickness from a stack.",
      "Card is anisotropic. Build the spar with its stiff direction along the span.",
      "Glue seams go on a side wall, not on a face that carries bending stress. Inspect the part against the drawing.",
      "Update the prediction with your measured E, and log the new number before you test.",
    ],
    words: [
      { term: "strip test", means: "a simple cantilever test of a strip of material to find its E" },
      { term: "zero reading", means: "the reading before the load, taken away from every reading after" },
      { term: "machine direction", means: "the way paper ran through the mill; it is stiffer along it" },
      { term: "flat pattern", means: "a part's shape drawn flat, before it is folded" },
      { term: "inspection", means: "checking a built part against its drawing before it is used" },
    ],
    homework: {
      deed: "Project step 2: measure your card and build your box spar",
      how: "1. Cut two strips from your card, one each way, and run the strip test with a 5 g coin, logging the zero and coin readings. 2. Work out E both ways. 3. Build the 20 × 40 mm box, 600 mm long, stiff way along it, glue tab on a side. 4. Let it dry overnight, weigh it on a kitchen scale and photograph it. 5. Update your prediction with your E. Cut away from your fingers.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "aero302-15",
    title: "Your project: test, compare and improve",
    minutes: 14,
    goals: [
      "Run the load test and compare the results with your predictions",
      "Find the likely causes of the difference",
      "Make one improvement and test it again",
    ],
    steps: [
      {
        say: "Test day. You have a prediction, a part and a log. Now the spar tells you whether you were right, and where you were not.",
        board: {
          title: "AERO 302 · Lesson 15: Test and improve",
          lines: [
            "The stiffness test: 100, 200, 300 g",
            "Prediction against test",
            "Loading on to failure",
            "One improvement, tested again",
          ],
        },
      },
      { say: "Clamp it: 100 mm under a stack of heavy books, the root edge flush with the table. Stand the ruler at the tip and read the zero." },
      {
        say: "Here is a typical test log, like the one you will get. Read it the way a test engineer would: first, is it a straight line?",
        board: {
          title: "A test log",
          lines: [
            "0 g: 0 mm (zero reading taken away)",
            "100 g: 1.5 mm · 200 g: 3.1 mm · 300 g: 4.6 mm",
            "unloaded from 300 g: back to 0.1 mm",
            "prediction at 300 g: 3.87 mm",
          ],
        },
      },
      { say: "It is close to a straight line, and it came back nearly to zero. So the spar is elastic at limit load: R2 is met. And 4.6 mm is under 5: R4 is met." },
      {
        solve: {
          title: "How far off was the prediction?",
          prompt: "The spar deflected 4.6 mm at 300 g. Your prediction was 3.87 mm. By what percent did the test exceed the prediction? Use `(test − predicted) / predicted × 100`.",
          answer: 18.9,
          tolerance: 0.5,
          unit: "%",
          hints: [
            "4.6 − 3.87 = 0.73 mm.",
            "0.73 ÷ 3.87 × 100.",
          ],
          solution: "(4.6 − 3.87) / 3.87 × 100 = 0.73 / 3.87 × 100 = 18.9%. The spar is about a fifth softer than predicted.",
          after: "Nineteen percent. Real tests of real structures often land within ten. So something is going on. Let's find it.",
        },
      },
      {
        check: {
          ask: "The spar is softer than beam theory predicts. Which cause is most likely in a card spar under books?",
          replies: [
            "Gravity is weaker at your table",
            "The root is not truly fixed: it rotates a little under the books",
            "The ruler stretched",
            "The coins weigh more than they should",
          ],
          right: 1,
          why: "Beam theory assumes a perfectly fixed root. Card under books squashes and the root turns a little, which adds tip deflection. Glue seams and the corners add some too.",
        },
      },
      { say: "Every real test has this step. Engineers call it correlation: matching the model to the test, and explaining each gap with a cause you can check." },
      { say: "One way to check the root: put a pen mark on the spar at the book's edge and watch it as you load. If it moves, the root is turning." },
      {
        say: "Here are the usual suspects when a test and a prediction disagree. Go down the list before you blame the theory.",
        board: {
          title: "When test and prediction disagree",
          lines: [
            "boundary: is the root really fixed?",
            "material: is E the one you measured, that way?",
            "geometry: are the sizes the drawing's?",
            "joints: seams and glue add give",
            "reading: zero taken, ruler read square?",
          ],
        },
      },
      {
        say: "Then load on past ultimate. Add 25 g at a time. Watch the top face near the root. Hold each step for 3 seconds and log it.",
        board: {
          title: "Loading to failure",
          lines: [
            "450 g (ultimate): held 3 s — R3 met",
            "475 g: a small wrinkle in the top face at the root",
            "500 g: the wrinkle grows; it creaks",
            "525 g: the top face folds at the book's edge",
          ],
        },
      },
      { say: "It held the ultimate load: R3 is met. It failed at 525 g, a little above the 470 g prediction, by the top face buckling at the root, as forecast." },
      {
        check: {
          ask: "The failure began right at the edge of the books. Why there?",
          replies: [
            "The bending moment is largest at the root, and the book's edge adds a local pinch",
            "The tip is weakest",
            "The glue was only there",
            "Books make card weaker everywhere",
          ],
          right: 0,
          why: "The moment PL is greatest at the root, and the hard edge of the books presses into the card there. A real wing root has heavy fittings for the same reason.",
        },
      },
      { say: "Now improve, one change at a time. The obvious one: a root doubler. Glue a second layer of card on the top and bottom faces for the first 150 mm." },
      { say: "Doubling t on the top face raises its buckling stress four times, since σ_cr goes as t². And a 2 mm card pad under the book's edge stops the pinch." },
      {
        solve: {
          title: "What the doubler costs and buys",
          prompt: "The spar weighed 19.5 g. The doubler adds two strips 150 mm × 20 mm of the same card, which weighs 0.25 g per 1,000 mm² (0.00025 g/mm²). How much does the doubler weigh, in grams?",
          answer: 1.5,
          tolerance: 0.02,
          unit: "g",
          hints: [
            "Area of one strip: 150 × 20 = 3,000 mm². Two strips: 6,000 mm².",
            "6,000 × 0.00025 g/mm².",
          ],
          solution: "Area = 2 × 150 × 20 = 6,000 mm². Mass = 6,000 × 0.00025 = 1.5 g. About 8% more weight on a 19.5 g spar.",
          after: "Weigh that against what it buys. In the retest the spar failed at 700 g, outboard of the doubler: about a third more strength for 8% more weight.",
        },
      },
      { say: "Notice it now failed outboard of the doubler. The weak spot moved. That is normal: fix one weak point and the next one shows." },
      {
        note: {
          prompt: "Write your test result in three lines: predicted against measured, the likely cause of the gap, and what your improvement changed.",
          example: "Predicted 3.87 mm, measured 4.6 mm (+19%). Root turned under the books. Doubler: failure 525 g → 700 g for 1.5 g.",
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      "Load in steps, read a zero first, and check the spar returns when unloaded: that is the limit-load test.",
      "Correlation: compare test with prediction, and explain each gap with a cause you can check, such as a turning root.",
      "Failure came where predicted, at the root's top face. A doubler raised it at a small cost in weight.",
      "Change one thing at a time and retest. When one weak spot is fixed, the next one shows.",
    ],
    words: [
      { term: "correlation", means: "matching a model's predictions to a test and explaining the differences" },
      { term: "boundary condition", means: "how a structure is held, such as a fixed or a free end" },
      { term: "percent error", means: "the difference between test and prediction, divided by the prediction, times 100" },
      { term: "root doubler", means: "an extra layer of material at a root, where the bending moment is highest" },
      { term: "failure mode", means: "the way a part actually fails, such as buckling, tearing or crushing" },
    ],
    homework: {
      deed: "Project step 3: load-test your spar, then improve it and retest",
      how: "1. Clamp the spar under heavy books with the ruler at the tip and take the zero. 2. Load 100, 200 and 300 g, reading each, then unload. 3. Load on in 25 g steps, holding 3 seconds, until it fails; log where and how. 4. Work out the percent error. 5. Build a second spar with a root doubler and test it the same way. Keep feet clear of the weights.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "aero302-16",
    title: "Your project: the test report and what comes next",
    minutes: 13,
    goals: [
      "Write a one-page test report of your spar",
      "Describe the project in a résumé line and a short spoken story",
      "Choose your next step in aerospace structures",
    ],
    steps: [
      {
        say: "Last lesson. The spar is built, tested and improved. Today you finish it the way a professional does: written up, shown, and kept.",
        board: {
          title: "AERO 302 · Lesson 16: Finish and show",
          lines: [
            "The one-page test report",
            "One number that sums it up",
            "The résumé line and the spoken story",
            "What to learn next",
          ],
        },
      },
      { say: "A test that is not written up did not happen, as far as anyone else knows. The report is the product." },
      {
        say: "Every test report has the same parts. Keep it to one page: anyone should be able to read it in two minutes.",
        board: {
          title: "The one-page test report",
          lines: [
            "objective and requirements (R1–R5)",
            "the article: drawing, material, mass, photo",
            "method: how it was held, loaded and read",
            "results: chart of load against deflection",
            "conclusions: requirements met? gaps? next step",
          ],
        },
      },
      { say: "The chart is the heart of it: load across, deflection up, your test points as dots and your prediction as a straight line." },
      {
        check: {
          ask: "Your chart shows test points that sit above the prediction line but still in a straight line. What does that tell a reader?",
          replies: [
            "The spar was elastic but softer than predicted",
            "The spar failed",
            "The test was not valid",
            "The spar was stiffer than predicted",
          ],
          right: 0,
          why: "A straight line means the spar stayed elastic. Points above the prediction mean more deflection for the same load: softer than the model said.",
        },
      },
      { say: "Put the limitations in plainly: one spar of each kind, a ruler read to half a millimeter, a root held by books. Honesty makes a report trusted." },
      {
        say: "Engineers love one number that sums up a structure: how many times its own weight it carries. Work out your improved spar's.",
      },
      {
        solve: {
          title: "Load carried per weight",
          prompt: "The improved spar weighs 21 g and failed at a 700 g tip load. How many times its own weight did it carry?",
          answer: 33.3,
          tolerance: 0.2,
          unit: "times",
          hints: [
            "Divide the failure load by the spar's mass, both in grams.",
            "700 ÷ 21.",
          ],
          solution: "700 / 21 = 33.3. The spar carried about 33 times its own weight at its tip, half a meter out.",
          after: "Thirty-three times its weight, from a cereal box. That is what thin-walled design buys you.",
        },
      },
      {
        check: {
          ask: "Which conclusion is best for the report?",
          replies: [
            "The spar was awesome and worked",
            "All five requirements met; it was 19% softer than predicted, likely from root rotation",
            "Beam theory is wrong",
            "The test proves card is as good as aluminum",
          ],
          right: 1,
          why: "A good conclusion says which requirements were met, gives the main gap with a number, and names its likely cause. It claims no more than one test can show.",
        },
      },
      {
        say: "Now say it to the world. A résumé line names the action, the method and a result with a number.",
        board: {
          title: "Showing your work",
          lines: [
            "résumé: verb + what + how + a number",
            "portfolio: the report, the chart, a photo",
            "interview: the story in about sixty seconds",
            "  goal → prediction → test → what you changed",
          ],
        },
      },
      {
        code: {
          title: "Your résumé line",
          kind: "write",
          prompt: "Write one or two résumé bullets for the project. Start with a strong verb, name the methods, and give at least one number.",
          starter: "Made a cardboard thing for a class.",
          tests: [
            { name: "Between 20 and 60 words", words: [20, 60] },
            { name: "Starts with a strong verb", uses: "^(Designed|Built|Tested|Analyzed|Developed|Sized|Predicted)" },
            { name: "Gives a number", uses: "\\d" },
            { name: "Names a method", uses: "beam theory|buckling|load test|deflection|test", flags: "i" },
            { name: "Leaves out the class", lacks: "for a class|homework", flags: "i" },
          ],
          hints: [
            "Start with Designed, Built or Tested, then say what: a thin-walled cantilever spar.",
            "Add how (beam theory, a buckling check, a stepped load test) and a number: within 19%, 33 times its weight.",
          ],
          solution: "Designed, built and load-tested a 500 mm thin-walled cantilever spar, predicting deflection and buckling with beam theory to within 19% of test. Added a root doubler that raised failure load by a third for 8% more mass; the spar carried 33 times its own weight.",
          review: "A strong bullet opens with an action verb, names the methods (beam theory, buckling, load testing) and gives concrete numbers, without mentioning that it was homework.",
          after: "That line holds up in an interview, because every number in it came from your own log.",
        },
      },
      { say: "Where next? Learn finite element analysis. FreeCAD's FEM workbench with CalculiX is free: model your spar and see if it matches your test." },
      { say: "Join a team that builds real things: SAE Aero Design or AIAA's Design/Build/Fly let students design, build and fly aircraft every year." },
      { say: "And study what this class touched: a full course in fracture mechanics, composites design, and the FAA's own advisory circulars on structures." },
      {
        say: "Jobs that use this class carry names worth knowing, so you can search for them.",
        board: {
          title: "Where this class leads",
          lines: [
            "stress engineer · loads engineer",
            "structural test engineer",
            "damage tolerance engineer",
            "composites engineer · airline structures engineer",
            "skills: hand calcs, FEA, test, clear reports",
          ],
        },
      },
      {
        explain: {
          ask: "In your own words: tell the sixty-second story of your spar project, as you would in an interview.",
          look: ["requirement", "prediction", "test", "improve"],
          model: "I set requirements for a card cantilever spar: carry 300 g with under 5 mm of deflection and hold 450 g. I predicted 3.9 mm with beam theory and a buckling load near 470 g. The test gave 4.6 mm, softer because the root turned, and it buckled at the root at 525 g. A root doubler raised that to 700 g for 1.5 g more card.",
        },
      },
      { pause: PAUSE },
      { say: "You began this class with a flight envelope. You end it with a structure you designed, predicted, tested and improved. That is the whole job." },
    ],
    recap: [
      "A one-page test report: objective, the article, method, a results chart and honest conclusions with limits.",
      "Load carried per weight sums up a structure: here, about 33 times its own weight.",
      "A résumé line is a verb, what, how and a number; the interview story runs goal, prediction, test, change.",
      "Next: FEA (FreeCAD with CalculiX is free), a student build team, and deeper courses in fracture and composites.",
    ],
    words: [
      { term: "test report", means: "the written record of a test: its aim, method, results and conclusions" },
      { term: "limitations", means: "what a test could not show, stated plainly in its report" },
      { term: "portfolio", means: "a collection of your work, such as reports, charts and photos, to show others" },
      { term: "structural efficiency", means: "how much load a structure carries for its weight" },
      { term: "advisory circular", means: "an FAA document explaining an accepted way to meet a rule" },
    ],
    homework: {
      deed: "Project step 4: finish your spar test report and share it",
      how: "1. Write the one-page report: objective and requirements, the spar with a photo, method, a chart of load against deflection with your prediction, and conclusions with limits. 2. Add your résumé bullet. 3. Practise the sixty-second story aloud and record it on your phone. 4. Save the report as a PDF with your log. 5. Show it to one person and ask for one comment.",
      link: "https://www.freecad.org",
    },
  },
];

export const EXAM = [
  {
    ask: "A steady level turn at 60° of bank is flown by a plane that weighs 8,000 N. How much lift must the wings make?",
    replies: ["8,000 N", "11,300 N", "16,000 N", "4,000 N"],
    right: 2,
    why: "n = 1/cos 60° = 2, so the lift is 2 × 8,000 = 16,000 N. Only half of the tilted lift's push is vertical.",
  },
  {
    ask: "A structure has a limit load factor of 4 g. What must it carry without breaking?",
    replies: ["6 g", "4 g", "2.7 g", "8 g"],
    right: 0,
    why: "Ultimate load is 1.5 × limit: 1.5 × 4 g = 6 g. Dividing by 1.5, giving 2.7 g, is the wrong direction.",
  },
  {
    ask: "A plane stalls at 30 m/s and has a limit load factor of 4. At what speed does a full pull-up first reach the limit?",
    replies: ["15 m/s", "34 m/s", "120 m/s", "60 m/s"],
    right: 3,
    why: "V_A = V_S × √n = 30 × 2 = 60 m/s. Below that speed, a full pull stalls the wing before it can overload the structure.",
  },
  {
    ask: "A beam has two flanges of 100 mm² each, 40 mm above and below the neutral axis (web ignored). It carries 2,000 N·m. What is the flange stress?",
    replies: ["125 MPa", "250 MPa", "500 MPa", "62.5 MPa"],
    right: 1,
    why: "I = 2 × 100 × 40² = 320,000 mm⁴. σ = M·y/I = 2,000,000 × 40 / 320,000 = 250 MPa.",
  },
  {
    ask: "A closed single-cell box has a mid-line area of 0.05 m² and a wall 3 mm thick. It carries a torque of 9,000 N·m. What is the shear stress in the wall?",
    replies: ["60 MPa", "15 MPa", "30 MPa", "90 MPa"],
    right: 2,
    why: "q = T/(2A) = 9,000 / 0.1 = 90,000 N/m = 90 N/mm. τ = q/t = 90 / 3 = 30 MPa.",
  },
  {
    ask: "Skin between stringers buckles at 20 MPa. The stringers are moved to one third of the spacing, with the same skin. What is the new buckling stress?",
    replies: ["180 MPa", "60 MPa", "6.7 MPa", "40 MPa"],
    right: 0,
    why: "σ_cr varies as (t/b)². One third of the spacing makes (3)² = 9 times the stress: 9 × 20 = 180 MPa.",
  },
  {
    ask: "A part sees 10,000 cycles at a stress where it would last 40,000, then 6,000 cycles at a stress where it would last 12,000. By Miner's rule, how much life remains?",
    replies: ["75%", "50%", "40%", "25%"],
    right: 3,
    why: "Damage = 10,000/40,000 + 6,000/12,000 = 0.25 + 0.50 = 0.75. So 75% is used and 25% remains.",
  },
  {
    ask: "A plate carries 200 MPa and has a 5 mm crack. Using K = σ√(πa) with Y = 1, about what is K?",
    replies: ["10 MPa√m", "25 MPa√m", "100 MPa√m", "0.13 MPa√m"],
    right: 1,
    why: "K = 200 × √(π × 0.005) = 200 × 0.1253 = 25 MPa√m. Use the crack length in meters, which is 0.005.",
  },
  {
    ask: "A laminate is made with 50% carbon fibers of E = 200 GPa and 50% resin of E = 4 GPa. What is its stiffness along the fibers by the rule of mixtures?",
    replies: ["102 GPa", "204 GPa", "52 GPa", "800 GPa"],
    right: 0,
    why: "E₁ = 0.5 × 200 + 0.5 × 4 = 100 + 2 = 102 GPa. The resin adds almost nothing to stiffness along the fibers.",
  },
  {
    ask: "Why are airliner windows rounded and reinforced, rather than square-cornered?",
    replies: [
      "Round glass is cheaper to make",
      "Round windows give a better view",
      "Sharp corners concentrate stress and start fatigue cracks",
      "Round windows keep out radio noise",
    ],
    right: 2,
    why: "A sharp corner multiplies the stress there, and pressurization cycles grow fatigue cracks from it. Fatigue cracks at cutout corners were found in the Comet accidents.",
  },
  {
    ask: "Two planes fly through the same gust at the same speed. Plane B has twice the wing loading W/S of plane A. How does B's extra load factor Δn compare?",
    replies: ["Twice A's", "The same as A's", "About half of A's", "Four times A's"],
    right: 2,
    why: "In Δn = K_g ρ₀ U V a / (2 W/S), wing loading sits on the bottom. Double it and Δn roughly halves, which is why heavy airliners ride rough air better.",
  },
  {
    ask: "A spar has a 300 mm² cap at y = 150 mm and a 150 mm² cap at y = 0. Where is its neutral axis?",
    replies: ["y = 100 mm", "y = 75 mm", "y = 50 mm", "y = 150 mm"],
    right: 0,
    why: "ȳ = ΣAy / ΣA = (300 × 150 + 150 × 0) / 450 = 100 mm. The axis moves toward the bigger cap, so measure every y from 100 mm.",
  },
  {
    ask: "A crack grows by the Paris law with m = 4. The stress range rises by 20%. About what happens to its crack-growth life?",
    replies: ["It falls by 20%", "It is unchanged", "It rises by 20%", "It roughly halves"],
    right: 3,
    why: "Life goes as 1/Δσ⁴, and 1.2⁴ ≈ 2.07. So a 20% higher stress range cuts the life to about half. Fatigue punishes small stress increases.",
  },
  {
    ask: "A crack takes 60,000 cycles to grow from the smallest size inspection can find to its critical size. With a scatter factor of 2, how often should it be inspected?",
    replies: ["Every 30,000 cycles", "Every 60,000 cycles", "Every 120,000 cycles", "Every 6,000 cycles"],
    right: 0,
    why: "Interval = 60,000 ÷ 2 = 30,000 cycles. A crack missed at one inspection then gets a second chance to be found before it is critical.",
  },
  {
    ask: "A composite laminate has E = 50 GPa, a design strain of 0.004 and a hot-wet knockdown of 0.8. What is its allowable stress?",
    replies: ["200 MPa", "250 MPa", "160 MPa", "40 MPa"],
    right: 2,
    why: "σ_allow = E × ε × knockdown = 50,000 MPa × 0.004 × 0.8 = 160 MPa. Leaving out the knockdown gives 200 MPa, which overstates the margin.",
  },
  {
    ask: "A lug's margins of safety are 1.2 in net tension, 0.9 in bearing and 0.4 in shear-out. What does the stress report name as governing?",
    replies: ["Net tension, at 1.2", "Shear-out, at 0.4", "Bearing, at 0.9", "The average margin, 0.83"],
    right: 1,
    why: "The lowest margin governs, because the part fails by its weakest mode first. Shear-out at 0.4 is the one to name and to watch if the loads grow.",
  },
  {
    ask: "In aircraft design values, what is a B-basis value?",
    replies: [
      "The average of all the coupons tested",
      "The value 99% of the material exceeds, with 95% confidence",
      "The highest value any coupon reached",
      "The value 90% of the material exceeds, with 95% confidence",
    ],
    right: 3,
    why: "B-basis: 90% of the population exceeds it, with 95% confidence. A-basis is the stricter 99%, required where a single load path has no backup.",
  },
  {
    ask: "A mechanic must check for a small crack under the paint around a fastener hole in aluminum skin. Which inspection method is the usual choice?",
    replies: ["A tap test", "Thermography", "Eddy current", "Weighing the panel"],
    right: 2,
    why: "Eddy current finds surface and near-surface cracks in metal, even through paint, and is the usual tool at fastener holes. A tap test suits composite disbonds.",
  },
  {
    ask: "After a design change, a part's margin of safety comes out at −0.02. The schedule is tight. What should the engineer do?",
    replies: [
      "Report it plainly, with options to fix it",
      "Round it to zero and sign it off",
      "Leave it for the checker to find",
      "Lower the factor of safety to 1.4",
    ],
    right: 0,
    why: "A negative margin means the part does not meet its requirement. It must be reported as it is, with options such as a thicker part, a stronger material or a lower load.",
  },
  {
    ask: "A card cantilever spar deflects 4.6 mm in test against a predicted 3.87 mm, and its root sits clamped under books. What is the most likely main cause?",
    replies: [
      "Beam theory does not work for card",
      "The root rotates a little, so it is not truly fixed",
      "The weights were lighter than marked",
      "The spar was too stiff",
    ],
    right: 1,
    why: "Beam theory assumes a perfectly fixed root. Card under books squashes and turns a little, adding tip deflection. Correlation means finding and checking such causes.",
  },
];
