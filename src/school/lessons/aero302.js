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
];
