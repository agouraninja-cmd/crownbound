// EP 301 — Thermal & Statistical Physics. Professor Ravi Anantharam, the Prism Room (the Beacon
// Hall, Ironhold). Thermodynamics from counting: microstates and entropy, the Boltzmann factor,
// Fermi and Bose gases (electrons in a metal, light in a hot oven), then heat, work, heat
// capacities and phase changes. Algebra, logs and exponentials, a little calculus. SI units, with
// the electron-volt for atomic energies. Its stations: 0 the demonstration table, 1 the optical
// table, 2 the laser bench. The shape of a lesson is in ./index.js.

const PAUSE = "Any questions so far? Ask me anything. Hold V to talk, or type it.";

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: "ep301-1",
    title: "Microstates, entropy and temperature",
    minutes: 14,
    goals: [
      "Count the microstates behind a macrostate",
      "Use S = k ln Ω and say why entropy adds",
      "Explain why heat flows from hot to cold by counting",
    ],
    steps: [
      {
        say: "Welcome to Thermal and Statistical Physics. Thermodynamics tells you what heat does. This class tells you why, and the answer is counting.",
        board: {
          title: "EP 301 · Lesson 1: Microstates and entropy",
          lines: [
            "Microstates and macrostates",
            "Entropy: S = k ln Ω",
            "A toy solid that trades energy",
            "Temperature: 1/T = dS/dU",
          ],
        },
      },
      { say: "Flip four coins. The result HHTT is one exact arrangement. 'Two heads' is a looser description that fits several arrangements. That gap is the idea." },
      {
        say: "The exact arrangement is a microstate. What you could measure, like the count of heads, is a macrostate. Ω counts the microstates behind one.",
        board: {
          title: "Four coins: counting arrangements",
          lines: [
            "heads   0   1   2   3   4",
            "Ω       1   4   6   4   1     (16 in all)",
            "Two heads can happen 6 ways, four heads only 1 way.",
            "Each exact arrangement is equally likely.",
          ],
        },
      },
      { say: "With 100 coins, exactly 50 heads can happen in about 1.0 × 10²⁹ ways. All heads, in one way. Nothing forbids it. It is just absurdly unlikely." },
      {
        lab: {
          title: "A tray of one hundred coins",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a glass tray of 100 coins, a lid, and a tally sheet. We will see what chance really does.",
          steps: [
            { do: "Shake the tray and count the heads", see: "You count 52 heads. The coins land in no pattern you could predict, but the total is close to half." },
            { do: "Shake nine more times and tally each count", see: "Counts like 47, 55, 50, 44, 51, 49, 53, 46, 50. They crowd around 50. Almost every shake lands between 40 and 60 heads." },
            {
              do: "Estimate the odds of all 100 heads",
              ask: "Of all 2¹⁰⁰ equally likely arrangements, how many are exactly all heads?",
              replies: ["Exactly one, about 1 in 10³⁰", "About 1 in 100", "About 1 in 2"],
              right: 0,
              why: "Only HHH…H is all heads, out of 2¹⁰⁰ ≈ 1.3 × 10³⁰ arrangements. You would wait longer than the age of the universe to see it.",
            },
            {
              do: "Count the ways to get 3 heads with 5 coins",
              ask: "Pick the number of arrangements of 5 coins with exactly 3 heads.",
              replies: ["5", "10", "15"],
              right: 1,
              why: "Choose which 3 of the 5 coins are heads: 5!/(3! 2!) = 10. That is the binomial count, and it is the whole machinery behind Ω for coins.",
            },
          ],
          record: "In your own words: why did the tray never show 0 or 100 heads, though those are allowed?",
          after: "Chance is not mysterious. Count the ways, and the most common macrostate is the one with the most microstates.",
        },
      },
      {
        say: "Boltzmann gave entropy a definition. It is the logarithm of the number of microstates, times a constant. That constant, k, is named for him.",
        board: {
          title: "Boltzmann's entropy",
          lines: [
            "S = k ln Ω",
            "k = 1.381 × 10⁻²³ J/K   (Boltzmann's constant)",
            "Independent systems: Ω = Ω₁ Ω₂, so S = S₁ + S₂",
            "More microstates means more entropy",
          ],
        },
      },
      { say: "Why a logarithm? Two separate systems have Ω₁ times Ω₂ ways together. Logs turn products into sums, so entropy adds, just as energy and volume do." },
      {
        check: {
          ask: "System A has 6 microstates and a separate system B has 5. How many microstates does the pair have together?",
          replies: ["11", "30", "1.2", "6⁵"],
          right: 1,
          why: "Every state of A can pair with every state of B, so you multiply: 6 × 5 = 30. The entropies add, because ln 30 = ln 6 + ln 5.",
        },
      },
      { say: "Now the second law, as counting. An isolated system wanders among its microstates, and it ends in the macrostate with the most of them." },
      {
        say: "Let us test it on a toy solid. Einstein's has N oscillators sharing q equal lumps of energy. Counting the ways to share them gives Ω.",
        board: {
          title: "Einstein's toy solid",
          lines: [
            "N oscillators share q lumps of energy",
            "Ω(N, q) = (q + N − 1)! / ( q! (N − 1)! )",
            "N = 3, q = 2:  Ω = 4!/(2! 2!) = 6",
            "Count: 6 ways to hand out two lumps to three oscillators",
          ],
        },
      },
      { say: "Put two such solids in contact, A and B, three oscillators each, six lumps in total. How many lumps does A hold? Count the ways for each split." },
      {
        say: "The table shows the product of each solid's own Ω. The 462 total is Ω(6, 6). The split with the most ways is the even one: 100 of 462.",
        board: {
          title: "Six lumps shared by two solids",
          lines: [
            "A holds  Ω_A × Ω_B   = ways",
            "0        1 × 28       = 28",
            "1        3 × 21       = 63",
            "2        6 × 15       = 90",
            "3        10 × 10      = 100   (4, 5, 6 mirror 2, 1, 0)",
          ],
        },
      },
      {
        check: {
          ask: "In that table, what is the chance that all six lumps end up in B, so A holds none?",
          replies: ["28 out of 462, about 6%", "1 in 7, about 14%", "1 in 2", "28%"],
          right: 0,
          why: "A holds none in 28 of the 462 equally likely arrangements: 28 ÷ 462 = 6.1%. Rare for a tiny solid. For 10²³ oscillators, it is hopeless.",
        },
      },
      {
        say: "Here is the link to temperature. Add a unit of energy to a cold system and its entropy climbs a lot. Add it to a hot one and it climbs little.",
        board: {
          title: "Temperature from counting",
          lines: [
            "1/T = dS/dU   (at fixed volume and particle number)",
            "Cold: S climbs steeply with U (big 1/T)",
            "Hot: S climbs slowly with U (small 1/T)",
            "Energy moves until total S is as large as it can be",
          ],
        },
      },
      {
        check: {
          ask: "Moving one unit of energy into block A raises S_A by 5 units and lowers S_B by 2 units. Does it happen on its own?",
          replies: ["No, total S would fall by 3", "Yes, total S rises by 3", "Only if A is already hotter", "No, energy cannot move between blocks"],
          right: 1,
          why: "Total entropy rises by 5 − 2 = 3, so the move is overwhelmingly likely. A gains more entropy per unit of energy, so A is the colder block. Heat flows hot to cold.",
        },
      },
      { say: "With 10²³ particles the peak of Ω is incredibly sharp, with fluctuations near one part in 10¹². The second law feels like a rule, not a chance." },
      {
        solve: {
          title: "Entropy of doubling the states",
          prompt: "A system's number of microstates doubles, Ω → 2Ω. Use S = k ln Ω with k = 1.381 × 10⁻²³ J/K. Find the entropy change ΔS, in units of 10⁻²⁴ J/K.",
          answer: 9.57,
          tolerance: 0.03,
          unit: "× 10⁻²⁴ J/K",
          hints: [
            "ΔS = k ln(2Ω) − k ln Ω = k ln 2. The Ω drops out of the difference.",
            "ln 2 = 0.6931, and 1.381 × 10⁻²³ × 0.6931 = 9.57 × 10⁻²⁴ J/K.",
          ],
          solution: "ΔS = k ln(2Ω) − k ln Ω = k ln 2 = (1.381 × 10⁻²³ J/K)(0.693) = 9.57 × 10⁻²⁴ J/K. Doubling the states always adds k ln 2. That is one bit of information.",
          after: "k ln 2 is the entropy of one bit. Erasing one bit must dump at least kT ln 2 of heat into the surroundings.",
        },
      },
      {
        solve: {
          title: "Count a toy solid",
          prompt: "An Einstein solid has N = 4 oscillators and q = 3 lumps of energy. Use Ω = (q + N − 1)! / (q! (N − 1)!). How many microstates?",
          answer: 20,
          unit: "microstates",
          hints: [
            "q + N − 1 = 3 + 4 − 1 = 6, and N − 1 = 3.",
            "Ω = 6! / (3! 3!) = 720 / 36.",
          ],
          solution: "Ω = (3 + 4 − 1)! / (3! 3!) = 6!/(3! 3!) = 720 / 36 = 20. Equivalently, choose which 3 of 6 slots are lumps rather than dividers: C(6, 3) = 20.",
          after: "Twenty ways, so S = k ln 20. Add more lumps or oscillators and the count explodes.",
        },
      },
      {
        explain: {
          ask: "In your own words: why does heat flow from a hot object to a cold one? Use microstates in your answer.",
          look: ["microstates", "entropy", "energy", "cold", "more"],
          model: "Energy moves to where it adds the most microstates. A cold object gains more entropy per unit of energy than a hot one loses, so total entropy rises when heat flows hot to cold.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we put a small system in contact with a huge heat bath. The counting gives one of the most useful formulas in all of physics." },
    ],
    recap: [
      "A microstate is an exact arrangement. A macrostate is what you measure. Ω counts the microstates behind a macrostate.",
      "Entropy is S = k ln Ω. Independent systems multiply their Ω, so their entropies add.",
      "An isolated system ends in the macrostate with the most microstates. That is the second law, as counting.",
      "Temperature is defined by 1/T = dS/dU. Heat flows hot to cold because that raises total entropy.",
    ],
    words: [
      { term: "microstate", means: "one exact arrangement of every particle's state" },
      { term: "macrostate", means: "a description by measurable totals, like energy or number of heads" },
      { term: "multiplicity", means: "Ω, the number of microstates behind one macrostate" },
      { term: "entropy", means: "S = k ln Ω, a measure of how many microstates a macrostate has" },
      { term: "Boltzmann's constant", means: "k = 1.381 × 10⁻²³ J/K, the link between temperature and energy" },
      { term: "Einstein solid", means: "a toy model: oscillators sharing equal lumps of energy" },
    ],
    homework: {
      deed: "Flip 20 coins, 50 times, and compare with the counted odds",
      how: "Flip 20 coins (or use a free coin-flip app) and record the number of heads. Do it 50 times and make a tally. Then compute the odds for exactly 10 heads: C(20,10) / 2²⁰ = 184,756 / 1,048,576, about 17.6%. About 9 of your 50 rounds should land on exactly 10. Write three sentences on how your tally compares and why a bigger tray would crowd closer to half.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: "ep301-2",
    title: "The Boltzmann distribution",
    minutes: 14,
    goals: [
      "Use P ∝ e^(−E/kT) to compare the populations of two states",
      "Say why a reaction's rate rises steeply with temperature",
      "Use equipartition to find a gas atom's average energy and speed",
    ],
    steps: [
      {
        say: "Last time an isolated system took its most probable state. Now put a small system in touch with a huge bath, like a room. What does the small one do?",
        board: {
          title: "EP 301 · Lesson 2: The Boltzmann distribution",
          lines: [
            "A small system in contact with a heat bath",
            "P ∝ e^(−E/kT)",
            "Two-level systems and reaction rates",
            "Average energy: equipartition",
          ],
        },
      },
      { say: "The bath is huge, with an enormous number of microstates. Each joule the small system borrows costs the bath some of them. Cheap states win." },
      {
        say: "Make it exact. If the small system is in a state of energy E, the bath has energy U − E. The bath's entropy drops by about E/T, using 1/T = dS/dU.",
        board: {
          title: "The Boltzmann factor",
          lines: [
            "Ω_bath(U − E) ∝ e^(S/k) ∝ e^(−E/kT)",
            "P(E_i) = e^(−E_i/kT) / Z",
            "Z = Σ e^(−E_i/kT)   (the partition function)",
            "At 300 K:  kT = 0.0259 eV = 4.14 × 10⁻²¹ J",
          ],
        },
      },
      { say: "Think of kT as the thermal budget. At room temperature it is about 1/39 of an electron-volt. A state many kT up is rarely visited." },
      {
        check: {
          ask: "Two states differ in energy by 2kT. How does the upper state's probability compare with the lower one's?",
          replies: ["0.37 times as likely", "0.50 times as likely", "0.018 times as likely", "0.135 times as likely"],
          right: 3,
          why: "The ratio is e^(−ΔE/kT) = e^(−2) = 0.135, about 1 in 7. If the gap were kT, it would be e^(−1) = 0.37.",
        },
      },
      { say: "A quick scale to keep in your head: e⁻¹ is 0.37, e⁻² is 0.14, e⁻³ is 0.05, e⁻⁵ is 0.007. Each extra kT cuts the odds a lot." },
      {
        lab: {
          title: "Glow sticks in hot and cold water",
          at: 0,
          intro: "Come to the demonstration table. Ellis has three identical glow sticks, a beaker of ice water, one at room temperature, and one of hot tap water.",
          steps: [
            { do: "Snap the three sticks and drop one in each beaker", see: "All three start to glow. The one in hot water is clearly brightest, and the one in ice water is dim." },
            { do: "Come back after several hours", see: "The hot stick has gone dark: it burned through its chemicals fast. The ice-water stick is still glowing, dimly. Ellis says it will last through the night." },
            {
              do: "Predict the speed-up",
              ask: "The reaction needs about 0.5 eV to get going, so rate ∝ e^(−0.5 eV/kT). Going from 280 K to 310 K speeds it up by about:",
              replies: ["1.1 times", "7 times", "100 times"],
              right: 1,
              why: "The exponent is (0.5 eV/k)(1/280 − 1/310) = 5802 K × 0.000346 K⁻¹ = 2.0, and e² ≈ 7.4. A 30 K warm-up multiplies the rate by about 7.",
            },
          ],
          record: "In your own words: why does a small rise in temperature change the reaction rate so much?",
          after: "That is the Boltzmann factor at work in a chemical reaction. Only molecules with enough energy get over the barrier.",
        },
      },
      {
        say: "Chemists call this the Arrhenius law. A barrier of height E_a is crossed with chance about e^(−E_a/kT), so rates climb steeply with temperature.",
        board: {
          title: "Thermal activation",
          lines: [
            "rate ∝ e^(−E_a/kT)",
            "E_a/k = 0.5 eV / (8.617 × 10⁻⁵ eV/K) = 5800 K",
            "Doubling T does far more than double the rate",
            "Food spoils, batteries age, silicon leaks: same law",
          ],
        },
      },
      {
        say: "The simplest case has two levels: a ground state at zero and an excited state at ε. The Boltzmann factor gives both populations at once.",
        board: {
          title: "A two-level system",
          lines: [
            "P(upper) / P(lower) = e^(−ε/kT)",
            "P(upper) = e^(−ε/kT) / (1 + e^(−ε/kT))",
            "ε = 0.1 eV at 300 K: ratio 0.021, P(upper) ≈ 2%",
            "Hot limit: both levels half full, never more",
          ],
        },
      },
      {
        check: {
          ask: "A two-level system has a gap of 0.1 eV at 300 K, where kT = 0.026 eV. About what fraction of the systems sit in the upper level?",
          replies: ["About 50%", "About 2%", "About 0.02%", "About 10%"],
          right: 1,
          why: "The ratio is e^(−0.1/0.026) = e^(−3.9) ≈ 0.02. The upper fraction is 0.02 ÷ 1.02, about 2%. A gap of 4kT leaves a small but real population.",
        },
      },
      { say: "Notice the limit. Heating can only make the two levels equally full. Getting more in the upper level takes pumping, which is how lasers do it." },
      {
        solve: {
          title: "A population ratio",
          prompt: "A two-level system has an energy gap of 0.050 eV, at 300 K where kT = 0.02585 eV. Find the ratio P(upper) / P(lower), to three decimal places.",
          answer: 0.145,
          tolerance: 0.003,
          hints: [
            "The ratio is e^(−ΔE/kT). First compute ΔE/kT = 0.050 / 0.02585.",
            "0.050 / 0.02585 = 1.934, and e^(−1.934) = 0.145.",
          ],
          solution: "ΔE/kT = 0.050 / 0.02585 = 1.934. The ratio is e^(−1.934) = 0.145. About 13% of the systems are in the upper level, since 0.145 ÷ 1.145 = 12.7%.",
          after: "A gap of about 2kT leaves one system in eight excited. That is typical of a thermal world.",
        },
      },
      {
        say: "Now average over it. Each independent way a gas stores energy as a square, like ½mv² along one axis, holds ½kT on average. That is equipartition.",
        board: {
          title: "Equipartition",
          lines: [
            "Each quadratic term in the energy holds ½ kT",
            "Monatomic gas: 3 terms: ⟨KE⟩ = (3/2) kT",
            "Diatomic gas at room T: 5 terms (3 motion + 2 rotation)",
            "v_rms = √(3kT / m)",
          ],
        },
      },
      { say: "Equipartition fails when kT is small compared with the spacing of energy levels. Then that mode is frozen out and holds almost nothing." },
      { say: "Nitrogen's vibration needs about 0.29 eV, eleven times kT at room temperature. So it is frozen: nitrogen has five active terms, not seven." },
      {
        solve: {
          title: "Speed of a nitrogen molecule",
          prompt: "Find v_rms of N₂ at 300 K. Use v_rms = √(3kT/m), with k = 1.381 × 10⁻²³ J/K and m = 4.65 × 10⁻²⁶ kg (28.0 u).",
          answer: 517,
          tolerance: 5,
          unit: "m/s",
          hints: [
            "3kT = 3 × 1.381 × 10⁻²³ × 300 = 1.243 × 10⁻²⁰ J.",
            "Divide by m: 1.243 × 10⁻²⁰ / 4.65 × 10⁻²⁶ = 2.67 × 10⁵ m²/s². Take the square root.",
          ],
          solution: "v_rms = √(3 × 1.381e-23 × 300 / 4.65e-26) = √(2.67 × 10⁵) = 517 m/s. That is about 1,160 mph, faster than sound in air at 343 m/s. Sound is carried by these molecules, so the two speeds are close cousins.",
          after: "Every molecule you breathe moves at about half a kilometer a second. Collisions keep it from going anywhere fast.",
        },
      },
      {
        check: {
          ask: "Helium and argon gas sit in one room at the same temperature. Which has the larger average kinetic energy per atom?",
          replies: ["Helium, since it is lighter", "Argon, since it is heavier", "They are the same: (3/2) kT", "It depends on the pressure"],
          right: 2,
          why: "Average translational kinetic energy is (3/2) kT, whatever the mass. Helium atoms are faster to make up for being lighter, but their energy is no larger.",
        },
      },
      {
        explain: {
          ask: "In your own words: why are low-energy states more common than high-energy ones, yet high-energy states still show up?",
          look: ["bath", "microstates", "temperature", "kT", "probability"],
          model: "A state's chance falls as e^(−E/kT): the bath loses microstates when it pays for energy E. So low states win, but states within a few kT of the bottom are still visited.",
        },
      },
      { pause: PAUSE },
      { say: "Next we leave classical gases. Electrons and light follow different counting rules, and they explain metals and glowing ovens." },
    ],
    recap: [
      "A system in contact with a bath is in state i with probability e^(−E_i/kT) / Z. The bath's lost microstates make low energies likelier.",
      "kT is the thermal energy scale, 0.0259 eV at 300 K. A gap of a few kT is rarely crossed, so reaction rates change sharply with temperature.",
      "A two-level system has P(upper)/P(lower) = e^(−ε/kT). At high temperature both levels approach half full, never more.",
      "Equipartition gives each quadratic term ½kT. A mode with spacing much larger than kT is frozen out.",
    ],
    words: [
      { term: "Boltzmann factor", means: "e^(−E/kT), the relative probability of a state of energy E" },
      { term: "partition function", means: "Z, the sum of the Boltzmann factors; it normalizes the probabilities" },
      { term: "thermal energy", means: "kT, the energy scale set by temperature" },
      { term: "activation energy", means: "the energy barrier a reaction must cross; sets the Arrhenius rate" },
      { term: "equipartition", means: "each quadratic energy term holds ½kT on average, when it is not frozen out" },
      { term: "frozen out", means: "a mode whose level spacing is far above kT, so it stores almost no heat" },
    ],
    homework: {
      deed: "Test the Arrhenius law with two cups and a thermometer",
      how: "Drop one effervescent antacid tablet in a cup of cold tap water and another in a cup of warm water (use a thermometer; try about 10 °C and 40 °C). Time how long each takes to stop fizzing. Convert the temperatures to kelvin and compute the ratio of times, cold ÷ warm. Compare with e^((E_a/k)(1/T_cold − 1/T_warm)) for E_a around 0.5 eV (E_a/k = 5800 K). Then solve for the E_a your own times imply, and write two sentences on how close you were.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: "ep301-3",
    title: "Quantum gases: electrons and photons",
    minutes: 14,
    goals: [
      "Say how fermions and bosons are counted differently",
      "Estimate the Fermi energy of a metal and why electrons add little heat",
      "Use Wien's law and the Stefan–Boltzmann law for thermal light",
    ],
    steps: [
      {
        say: "So far the particles had labels. Real electrons and photons are identical, and that changes the counting. Two families follow two different rules.",
        board: {
          title: "EP 301 · Lesson 3: Quantum gases",
          lines: [
            "Fermions and bosons",
            "Electrons in a metal: the Fermi energy",
            "Light in a hot oven: Planck's spectrum",
            "Wien's law and T⁴",
          ],
        },
      },
      { say: "Electrons, protons and neutrons are fermions. No two can share one quantum state: the Pauli exclusion principle. That is why atoms have shells." },
      { say: "Photons and helium-4 atoms are bosons. Any number can crowd into one state. Lasers and superfluid helium both come from that." },
      {
        say: "Each family has its own average occupation of a state of energy E. Look at what the minus and plus signs do. Fermions can never exceed one per state.",
        board: {
          title: "Quantum occupation",
          lines: [
            "Fermions: f(E) = 1 / (e^((E−μ)/kT) + 1),  never above 1",
            "Bosons:   n(E) = 1 / (e^((E−μ)/kT) − 1)",
            "Photons: μ = 0 (their number is not fixed)",
            "Far above μ both become the Boltzmann factor",
          ],
        },
      },
      { say: "Now electrons in copper. Fill the lowest states two at a time, spin up and spin down, until the electrons run out. The top level is the Fermi energy." },
      {
        say: "Copper's electron density gives a Fermi energy near 7 eV, hundreds of times kT. The electrons are packed hard, even at absolute zero.",
        board: {
          title: "Electrons in copper",
          lines: [
            "n = 8.5 × 10²⁸ electrons/m³",
            "E_F = (ħ²/2m)(3π² n)^(2/3) ≈ 7.0 eV",
            "T_F = E_F / k ≈ 81,000 K",
            "At 300 K only about T/T_F ≈ 0.4% can change state",
          ],
        },
      },
      {
        check: {
          ask: "In a metal at room temperature, which electrons can absorb a bit of thermal energy?",
          replies: ["All of them, equally", "Only those within a few kT of the Fermi energy", "Only those at the bottom of the band", "None, since they are all frozen"],
          right: 1,
          why: "An electron deep in the sea has all the nearby levels filled, so it cannot move up. Only electrons within about kT of the top find empty states to move to.",
        },
      },
      { say: "An old puzzle: if every electron took (3/2)kT, they would add half again to copper's heat capacity. In fact they add less than one percent." },
      {
        solve: {
          title: "The Fermi temperature",
          prompt: "Copper's Fermi energy is 7.0 eV. Use k = 8.617 × 10⁻⁵ eV/K. What is the Fermi temperature T_F = E_F / k?",
          answer: 81200,
          tolerance: 300,
          unit: "K",
          hints: [
            "T_F = E_F / k, with both in electron-volts.",
            "7.0 / 8.617 × 10⁻⁵ = 81,200 K.",
          ],
          solution: "T_F = 7.0 eV / (8.617 × 10⁻⁵ eV/K) = 81,200 K. Room temperature is 300 K, so T/T_F = 0.0037. The electron gas is far colder than its Fermi temperature: it is 'degenerate'.",
          after: "Copper's electrons are about 80,000 K hot in energy and 300 K in temperature. That gap is quantum physics.",
        },
      },
      {
        say: "Heat capacity follows. Only a fraction T/T_F of the electrons take part, so the electron heat capacity is small and grows in proportion to T.",
        board: {
          title: "Electrons' share of heat capacity",
          lines: [
            "C_el = (π²/2) N k (T / T_F)",
            "Classical guess: (3/2) N k",
            "Ratio = (π²/3)(T/T_F) = 3.29 × 0.0037 ≈ 1.2%",
            "Only below a few kelvin does C_el beat the lattice",
          ],
        },
      },
      { say: "Now the other gas. Light in a hot, closed oven is a gas of photons in equilibrium with the walls. Bosons, with μ = 0. Your eye sees its glow." },
      {
        lab: {
          title: "A filament and a spectrometer",
          at: 1,
          intro: "Come to the optical table. Priya has set up a small tungsten lamp on a dimmer and a diffraction-grating spectrometer. Never look at the lamp directly.",
          steps: [
            { do: "Turn the dimmer low", see: "The filament glows dull red. The spectrometer shows light only at the long-wavelength end. Most of its output is invisible infrared." },
            { do: "Raise the dimmer to half", see: "The filament turns orange-yellow. The brightness has risen by far more than the temperature has. New colors appear at the short-wavelength end." },
            { do: "Run it at full power", see: "Near-white. The peak of the spectrum has slid toward shorter wavelengths, around 1 μm for 2,800 K. That is still in the infrared. Most of the lamp's output is heat." },
            {
              do: "Compare with the sun",
              ask: "Wien's law is λ_max T = 2.898 × 10⁻³ m·K. The sun's surface is 5,770 K. Where does its spectrum peak?",
              replies: ["About 500 nm, in green light", "About 1,000 nm, in the infrared", "About 50 nm, in the ultraviolet"],
              right: 0,
              why: "λ_max = 2.898e-3 / 5770 = 5.02 × 10⁻⁷ m = 502 nm. A hotter source peaks at shorter wavelength, so the sun peaks near the middle of what our eyes see.",
            },
          ],
          record: "In your own words: why does an incandescent bulb waste most of its power as heat?",
          after: "Planck's formula describes both the filament and the sun. Temperature alone sets the spectrum.",
        },
      },
      {
        say: "Two results come from Planck's spectrum. One gives the color. The other gives the total power, which grows as the fourth power of temperature.",
        board: {
          title: "Thermal radiation",
          lines: [
            "Planck: occupation 1/(e^(hf/kT) − 1) per mode",
            "Wien: λ_max T = 2.898 × 10⁻³ m·K",
            "Stefan–Boltzmann: P = σ A T⁴",
            "σ = 5.670 × 10⁻⁸ W/(m² K⁴), for a perfect emitter",
          ],
        },
      },
      { say: "A body at 300 K peaks near 10 micrometers, deep in the infrared, which is why thermal cameras work. The 2.725 K cosmic background peaks near 1 mm." },
      {
        check: {
          ask: "A hot oven's wall temperature doubles, from 500 K to 1,000 K. By what factor does the power radiated per square meter change?",
          replies: ["2 times", "4 times", "8 times", "16 times"],
          right: 3,
          why: "Power goes as T⁴, and 2⁴ = 16. Doubling the temperature multiplies radiated power by 16. This is why a red-hot stove glows so much more than a warm one.",
        },
      },
      {
        solve: {
          title: "Radiation from a warm wall",
          prompt: "A perfect emitter of area 1.00 m² sits at 300 K. Use P = σAT⁴ with σ = 5.670 × 10⁻⁸ W/(m² K⁴). How much power does it radiate, in watts?",
          answer: 459,
          tolerance: 3,
          unit: "W",
          hints: [
            "300⁴ = 8.1 × 10⁹ K⁴.",
            "P = 5.670 × 10⁻⁸ × 1.00 × 8.1 × 10⁹ = 459 W.",
          ],
          solution: "P = σAT⁴ = (5.670 × 10⁻⁸)(1.00)(300⁴) = 5.670e-8 × 8.1e9 = 459 W. A person's skin radiates about twice this in all, but room walls send back nearly as much, so the net loss is only near 100 W.",
          after: "A square meter at room temperature radiates about 460 W. The surroundings send nearly the same back, so you do not freeze.",
        },
      },
      {
        explain: {
          ask: "In your own words: why do the electrons in a metal add so little to its heat capacity, compared with a classical guess?",
          look: ["Fermi", "exclusion", "near", "fraction", "states"],
          model: "Pauli exclusion fills the lowest states, so only electrons within about kT of the Fermi energy can absorb heat. That is a fraction T/T_F, about 0.4% in copper.",
        },
      },
      { pause: PAUSE },
      { say: "Last lesson ties it together: heat, work and what happens when a substance melts or boils." },
    ],
    recap: [
      "Fermions obey exclusion, so f(E) ≤ 1. Bosons have no limit. Both match the Boltzmann factor at high energy.",
      "A metal's Fermi energy is a few eV, about 7 eV for copper (T_F ≈ 81,000 K). Only electrons within about kT of it respond to heat.",
      "So the electrons' share of heat capacity is small: (π²/3)(T/T_F), about 1% of the classical guess at room temperature.",
      "Light in an oven follows Planck's law. The peak is λ_max T = 2.898 × 10⁻³ m·K, and the total power per area is σT⁴.",
    ],
    words: [
      { term: "fermion", means: "a particle with half-integer spin, such as an electron; obeys exclusion" },
      { term: "boson", means: "a particle with integer spin, such as a photon; any number can share a state" },
      { term: "Fermi energy", means: "the top filled energy of an electron gas at absolute zero" },
      { term: "degenerate gas", means: "a gas with T far below T_F, where quantum rules rule" },
      { term: "black body", means: "an ideal absorber and emitter; its light depends only on temperature" },
      { term: "Stefan–Boltzmann law", means: "radiated power per area is σT⁴" },
    ],
    homework: {
      deed: "Estimate the peak color and power of three hot things",
      how: "Pick three objects with a known temperature: you (about 310 K), a stove burner or toaster element (about 900 K, use a guess in the 800–1,100 K range), and the sun (5,770 K). For each, compute the Wien peak λ_max = 2.898 × 10⁻³ / T and the power per square meter σT⁴. Make a three-row table and write one sentence on what part of the spectrum each peaks in.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: "ep301-4",
    title: "Heat, work and phase changes",
    minutes: 14,
    goals: [
      "Apply the first law to an isothermal or adiabatic gas",
      "Compute a Carnot limit and the entropy change of a heat flow",
      "Explain latent heat and why solids have a heat capacity of about 3R",
    ],
    steps: [
      {
        say: "Now we bring the statistics back to the machine room. Heat, work, engines and melting ice: all of it follows from counting microstates.",
        board: {
          title: "EP 301 · Lesson 4: Heat, work, phase changes",
          lines: [
            "First law: ΔU = Q − W",
            "Isothermal and adiabatic gas",
            "Entropy of heat flow and engines",
            "Latent heat and heat capacity of solids",
          ],
        },
      },
      {
        say: "The first law is energy bookkeeping. A system's internal energy changes by the heat put in, minus the work it does on its surroundings.",
        board: {
          title: "The first law and the ideal gas",
          lines: [
            "ΔU = Q − W   (W = work done BY the gas)",
            "Ideal gas: PV = nRT,  R = 8.314 J/(mol K)",
            "Monatomic: C_V = (3/2) R · diatomic: (5/2) R",
            "C_P = C_V + R;  γ = C_P / C_V  (5/3 or 7/5)",
          ],
        },
      },
      { say: "For a gas, work is pressure times change in volume. Expanding against the outside does positive work, and compressing does negative work." },
      { say: "Isothermal means constant temperature. For an ideal gas U depends only on T, so ΔU is zero. All heat that goes in comes out as work." },
      { say: "Adiabatic means no heat in or out, as in a quick compression. Then ΔU = −W: work done on the gas heats it. T V^(γ−1) stays constant." },
      {
        lab: {
          title: "The fire piston",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a fire piston: a clear tube closed at one end, a tight plunger, and a pinch of char cloth in its tip.",
          steps: [
            { do: "Push the plunger in slowly and let go", see: "Nothing happens. The plunger bounces back out. The air warms a little, but the tube's wall carries the heat away as fast as you make it." },
            { do: "Slam the plunger down hard", see: "A flash of orange blooms in the tube. The char cloth glows. Pulled out and blown on, it lights a wisp of dry tinder." },
            {
              do: "Why does only the fast push work?",
              ask: "Pick the best explanation.",
              replies: ["A quick push leaves no time for heat to escape, so the work heats the air", "Friction on the plunger lights the cloth", "A quick push squeezes in extra air"],
              right: 0,
              why: "Nearly adiabatic: Q ≈ 0 so ΔU = −W. All the work you do goes into the air's internal energy, which means a big temperature rise. Slowly, heat leaks out first.",
            },
            {
              do: "Estimate the temperature",
              ask: "The air starts at 293 K and is squeezed to 1/20 of its volume (γ = 1.4). Ideal estimate of its final temperature:",
              replies: ["About 970 K, roughly 700 °C", "About 590 K", "About 313 K"],
              right: 0,
              why: "T₂ = T₁ (V₁/V₂)^(γ−1) = 293 × 20^0.4 = 293 × 3.31 ≈ 970 K. Real tubes lose some heat to the walls, but a few hundred degrees is enough to light char cloth.",
            },
          ],
          record: "In your own words: where did the energy come from that lit the cloth?",
          after: "No flame, no spark. Compressing a gas quickly is enough. A diesel engine ignites its fuel the same way.",
        },
      },
      {
        solve: {
          title: "Work in an isothermal expansion",
          prompt: "One mole of ideal gas at 300 K expands slowly at constant temperature until its volume doubles. W = nRT ln(V₂/V₁), R = 8.314 J/(mol K). How much work does it do?",
          answer: 1729,
          tolerance: 10,
          unit: "J",
          hints: [
            "V₂/V₁ = 2, so ln 2 = 0.693.",
            "nRT = 1 × 8.314 × 300 = 2494 J. Multiply by 0.693.",
          ],
          solution: "W = nRT ln 2 = 8.314 × 300 × 0.6931 = 1,729 J. The temperature is constant, so ΔU = 0 and the gas takes in Q = 1,729 J of heat from its surroundings.",
          after: "The gas turns 1,729 J of heat entirely into work. That is allowed because the gas is not left the same: its volume has doubled, and its entropy rose.",
        },
      },
      { say: "Heat is energy moved by a temperature difference, and work is energy moved by a push. Entropy stops an engine in a cycle turning all heat into work." },
      {
        say: "The second law limits an engine. Heat taken from a hot source at T_h can become work only in part; the rest must go to a cold sink at T_c.",
        board: {
          title: "Carnot's limit and entropy flow",
          lines: [
            "Heat Q from hot to cold: ΔS = Q/T_c − Q/T_h > 0",
            "Best possible engine: η = 1 − T_c/T_h",
            "T_h = 600 K, T_c = 300 K: η = 50% at most",
            "Real engines do less; temperatures in kelvin",
          ],
        },
      },
      {
        check: {
          ask: "A power plant runs between steam at 600 K and a river at 300 K. What is the most efficient any engine could be?",
          replies: ["100%", "25%", "50%", "300%"],
          right: 2,
          why: "η = 1 − T_c/T_h = 1 − 300/600 = 0.50. Real plants do worse. Only a cold sink at absolute zero would allow 100%, and nothing can reach it.",
        },
      },
      {
        solve: {
          title: "Entropy made by a heat flow",
          prompt: "1,000 J of heat flows from a 400 K block into a 300 K block, directly. Using ΔS = Q/T_c − Q/T_h, how much total entropy is created, in J/K?",
          answer: 0.83,
          tolerance: 0.01,
          unit: "J/K",
          hints: [
            "The cold block gains Q/T_c = 1000/300 = 3.33 J/K. The hot block loses Q/T_h = 1000/400.",
            "3.333 − 2.500 = 0.833 J/K.",
          ],
          solution: "The cold block gains 1000/300 = 3.333 J/K and the hot block loses 1000/400 = 2.500 J/K. The total change is +0.833 J/K. Positive, as the second law demands, so the flow is irreversible.",
          after: "This is Lesson 1's rule in numbers: energy moves toward where it adds the most entropy.",
        },
      },
      {
        say: "Phase changes. Heat ice at 0 °C and it melts at constant temperature. The heat frees molecules instead of raising T. That is the latent heat.",
        board: {
          title: "Latent heat and entropy",
          lines: [
            "Melting at T_m: ΔS = L / T_m  (L = heat absorbed)",
            "Ice: L_f = 334 kJ/kg = 6.01 kJ/mol at 273.15 K",
            "ΔS = 6010 / 273.15 = 22 J/(mol K)",
            "Water boiling: 40.7 kJ/mol, ΔS = 109 J/(mol K)",
          ],
        },
      },
      {
        check: {
          ask: "You add heat steadily to a mixed cup of ice and water at 0 °C, stirring well. What does the temperature do until all the ice is gone?",
          replies: ["It rises steadily", "It stays at 0 °C", "It first falls, then rises", "It rises, then holds"],
          right: 1,
          why: "While ice and water coexist, the heat all goes into melting (the latent heat). The temperature stays at the melting point until the last of the ice has melted.",
        },
      },
      { say: "Heat capacity of solids. Each atom is a 3D oscillator: six quadratic terms, so ½kT × 6 = 3kT per atom. That makes 3R per mole, about 24.9 J/(mol K)." },
      { say: "That is the Dulong–Petit rule. Copper's 24.4 is close, but diamond at room temperature gives only 6.1. Its stiff bonds are frozen out." },
      { say: "At low temperature every solid freezes out. The lattice's heat capacity falls as T³, so a metal's electrons, linear in T, win below a few kelvin." },
      {
        check: {
          ask: "Predict the molar heat capacity C_V of nitrogen gas at room temperature, using equipartition.",
          replies: ["(3/2)R, about 12.5 J/(mol K)", "(5/2)R, about 20.8 J/(mol K)", "(7/2)R, about 29.1 J/(mol K)", "3R, about 24.9 J/(mol K)"],
          right: 1,
          why: "Three ways to move and two ways to rotate make five quadratic terms, each ½R per mole: (5/2)R = 20.8 J/(mol K). The 0.29 eV vibration is frozen out.",
        },
      },
      {
        explain: {
          ask: "In your own words: why can heat spontaneously flow only from hot to cold, yet a refrigerator moves it the other way?",
          look: ["work", "entropy", "total", "cold", "hot"],
          model: "A refrigerator uses work to push heat uphill, and dumps even more heat into the room. The total entropy of everything still rises, so the second law holds.",
        },
      },
      { pause: PAUSE },
      { say: "That is the course in one idea: count the microstates, and let temperature, work and phases fall out of the count." },
    ],
    recap: [
      "First law: ΔU = Q − W. Isothermal ideal gas: ΔU = 0 and W = nRT ln(V₂/V₁). Adiabatic: Q = 0, and compression heats the gas.",
      "Heat flowing Q from T_h to T_c makes entropy Q/T_c − Q/T_h > 0. The best engine has efficiency 1 − T_c/T_h, temperatures in kelvin.",
      "A phase change at constant T absorbs latent heat L, with entropy change L/T. Ice melts with ΔS = 22 J/(mol K).",
      "A solid's heat capacity is 3R at high temperature (Dulong–Petit), and falls toward zero as T³ when the modes freeze out.",
    ],
    words: [
      { term: "first law", means: "ΔU = Q − W: energy is conserved when heat and work are counted" },
      { term: "adiabatic", means: "with no heat flowing in or out of the system" },
      { term: "isothermal", means: "at constant temperature" },
      { term: "Carnot efficiency", means: "1 − T_c/T_h, the most work any engine can get from a heat flow" },
      { term: "latent heat", means: "heat absorbed at constant temperature during a phase change" },
      { term: "Dulong–Petit law", means: "a solid's molar heat capacity is about 3R at high temperature" },
    ],
    homework: {
      deed: "Measure the latent heat of melting ice at home",
      how: "Put about 100 g of ice at 0 °C into about 300 g of warm tap water in a foam cup. Stir, and record the water's start and final temperatures with a kitchen thermometer. The water lost m c ΔT, with c = 4.18 J/(g K). Subtract the heat needed to warm the melted ice from 0 °C to the final temperature. The rest melted the ice: divide by the ice mass. Compare with 334 J/g and explain any gap.",
    },
  },
];

export const EXAM = [
  {
    ask: "Two coins are flipped and four dice are rolled in separate boxes. A coin has 2 outcomes and a die has 6. How does the entropy of the whole thing relate to the parts?",
    replies: ["It is the sum of the parts' entropies", "It is the product of the parts' entropies", "It is the larger of the two", "It is zero, since they are independent"],
    right: 0,
    why: "Microstate counts multiply, and S = k ln Ω, so entropies add: S = S₁ + S₂ + … That additivity is the reason entropy is defined with a logarithm.",
  },
  {
    ask: "Moving a small amount of energy from block A into block B would raise S_B by 3 units and lower S_A by 5 units. Will it happen on its own?",
    replies: ["Yes, since B gains entropy", "Yes, since energy is conserved", "Only if B is the colder block", "No, since the total entropy would fall"],
    right: 3,
    why: "Total entropy would fall by 2 units, which is overwhelmingly unlikely. A loses more entropy per unit of energy than B gains, so A is the colder block: heat will not flow cold to hot by itself.",
  },
  {
    ask: "In a system with energy levels 0 and ε, the temperature is raised to a very high value. What do the populations approach?",
    replies: ["All in the lower level", "All in the upper level", "More in the upper than the lower", "Half in each level"],
    right: 3,
    why: "As kT grows far larger than ε, e^(−ε/kT) → 1, so P(upper)/P(lower) → 1 and each level holds about half. Heating can equalize populations but never invert them.",
  },
  {
    ask: "A chemical reaction has an activation energy of 0.60 eV. At 300 K, kT is 0.026 eV. Why is the rate so sensitive to a small rise in temperature?",
    replies: ["The barrier gets lower with temperature", "The rate depends on e^(−E_a/kT), and E_a/kT is large", "The rate is proportional to T", "More molecules means a bigger barrier"],
    right: 1,
    why: "E_a/kT is about 23, so the Boltzmann factor is tiny and changes steeply: a 3% rise in T changes the exponent by about 0.7, a factor of two in rate. The barrier itself stays fixed.",
  },
  {
    ask: "Neon and krypton gases sit in one container at the same temperature. Comparing their atoms, what is true?",
    replies: ["Krypton atoms have more kinetic energy", "Neon atoms have more kinetic energy", "Neon atoms are faster on average, but energies match", "Their speeds match and krypton has more energy"],
    right: 2,
    why: "Mean translational energy is (3/2)kT for both. Since KE = ½mv², the lighter neon atoms must move faster to carry the same energy.",
  },
  {
    ask: "A copper wire is cooled from 300 K to 3 K. Why does the electrons' contribution to its heat capacity matter more as it cools?",
    replies: ["The electrons' share falls only as T, while the lattice's falls as T³", "Electrons absorb more heat when it is cold", "The lattice stops vibrating at once", "The Fermi energy drops to zero"],
    right: 0,
    why: "At 300 K the lattice dominates. As the wire cools, the lattice's heat capacity drops as T³ but the electrons' only as T, so below a few kelvin the electrons win.",
  },
  {
    ask: "Why do electrons in a metal at 300 K carry far less heat than the classical (3/2)kT per electron would suggest?",
    replies: ["There are too few electrons", "Electrons do not have kinetic energy", "Only electrons within about kT of the Fermi energy have empty states to move into", "Metals reflect heat away"],
    right: 2,
    why: "Pauli exclusion fills the levels below E_F. An electron deep in the sea has no empty state nearby, so only about T/T_F of the electrons can absorb heat.",
  },
  {
    ask: "A black body glows at 1,450 K. A second one is heated to 2,900 K. By what factor does its Wien peak wavelength change, and by what factor the power per area?",
    replies: ["Wavelength × 2, power × 2", "Wavelength × ½, power × 16", "Wavelength × ½, power × 4", "Wavelength × 4, power × ¼"],
    right: 1,
    why: "Wien's law: λ_max ∝ 1/T, so doubling T halves the peak wavelength. Stefan–Boltzmann: power ∝ T⁴, so it rises 2⁴ = 16 times.",
  },
  {
    ask: "A gas in a cylinder is compressed very quickly, with no time for heat to leave. What happens to its temperature, and why?",
    replies: ["It falls, since the gas is squeezed", "It stays the same, since Q = 0", "It rises, since the work done on it goes into its internal energy", "It rises only if the gas is diatomic"],
    right: 2,
    why: "With Q = 0 the first law gives ΔU = −W. Work done on the gas is negative W, so ΔU is positive and T rises, as in a fire piston. The result holds for any gas.",
  },
  {
    ask: "A heat engine takes heat from a 500 K source and rejects it to a 300 K sink. What is the Carnot limit on its efficiency, and what does a lower real efficiency mean?",
    replies: ["60%, and real engines make extra entropy", "40%, and real engines make extra entropy", "40%, and real engines break the second law", "60%, and real engines use less heat"],
    right: 1,
    why: "η = 1 − 300/500 = 0.40. A real engine with less than 40% produces extra entropy, through friction, heat leaks and fast flows. Doing better than the limit would break the second law.",
  },
];
