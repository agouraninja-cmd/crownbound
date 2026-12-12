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
  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: "ep301-5",
    title: "Practice: counting with huge numbers",
    minutes: 13,
    goals: [
      "Use Stirling's approximation to take the log of a huge factorial",
      "Find the entropy change of a free expansion and of mixing two gases",
      "Catch the common slips: log₁₀ for ln, k for R, and mixing identical gases",
    ],
    steps: [
      {
        say: "Unit 2 is practice. You know S = k ln Ω. Now we use it on real amounts of matter, where Ω has more digits than there are atoms in the room.",
        board: {
          title: "EP 301 · Lesson 5: Counting with huge numbers",
          lines: [
            "Stirling: ln N! ≈ N ln N − N",
            "A two-state system: Ω = C(N, n)",
            "Free expansion: ΔS = nR ln(V₂/V₁)",
            "Mixing two different gases",
          ],
        },
      },
      { say: "No calculator holds 10²³ factorial. But you never need Ω itself, only its logarithm. Stirling's approximation hands you that directly." },
      { say: "Remember too: Ω for a mole is like 10 to the power 10²³. Its log is merely about 10²³. Logs tame numbers that nothing else can." },
      {
        say: "Here is a worked example. For N = 100, the exact ln 100! is 363.74. Stirling gives 100 ln 100 − 100 = 360.52, already within 1%.",
        board: {
          title: "Stirling's approximation",
          lines: [
            "ln N! ≈ N ln N − N",
            "Better: add ½ ln(2πN)",
            "N = 100: exact 363.74, simple 360.52, better 363.74",
            "For N = 10²³ the error is far below one part in 10²⁰",
          ],
        },
      },
      { say: "Now a two-state system: N spins, each up or down, like 100 coins. Ω = N!/(n! (N − n)!). Take logs and Stirling turns it into a smooth curve." },
      { say: "With 100 spins, half up: ln Ω = 66.78. The most it could ever be is N ln 2 = 69.31. The half-and-half state holds almost all of the entropy." },
      {
        say: "Here is how sharp the peak is. Compare the half-and-half state with a 60-to-40 split, for 100 spins and for a mole.",
        board: {
          title: "How sharp the peak is",
          lines: [
            "100 spins: Ω(60 up) / Ω(50 up) ≈ 0.14",
            "10⁴ spins: a 60-40 split is about e⁻²⁰⁰ as likely",
            "A mole: never, in the age of the universe",
            "Big N turns 'most likely' into 'certain'",
          ],
        },
      },
      {
        check: {
          ask: "You need ln Ω for Ω = C(100, 50) and your calculator overflows. What should you compute instead?",
          replies: ["Ω itself, then the log of it", "Sums of logs, or Stirling on each factorial", "log₁₀ of 100, then divide", "Nothing, entropy is just N"],
          right: 1,
          why: "ln Ω = ln 100! − 2 ln 50!. Add the logs, or use Stirling on each term. Never build the giant number first: it overflows, and you only wanted its log.",
        },
      },
      {
        say: "Next, a real gas. Open a valve and let a gas rush into an empty tank of equal size. No heat, no work, U fixed. But each molecule has twice the room.",
        board: {
          title: "Free expansion",
          lines: [
            "Each molecule's position states: × (V₂/V₁)",
            "Ω grows by (V₂/V₁)^N",
            "ΔS = N k ln(V₂/V₁) = nR ln(V₂/V₁)",
            "1 mol doubling its volume: ΔS = R ln 2 = 5.76 J/K",
          ],
        },
      },
      {
        solve: {
          title: "A gas that triples its room",
          prompt: "0.50 mol of an ideal gas expands freely into a vacuum until its volume is three times larger. R = 8.314 J/(mol K). Find the entropy change ΔS.",
          answer: 4.567,
          tolerance: 0.02,
          unit: "J/K",
          hints: [
            "ΔS = nR ln(V₂/V₁), and V₂/V₁ = 3.",
            "ln 3 = 1.0986. Multiply 0.50 × 8.314 × 1.0986.",
          ],
          solution: "ΔS = nR ln 3 = 0.50 × 8.314 × 1.0986 = 4.57 J/K. No heat flowed, but entropy rose anyway: the expansion is irreversible. Q/T is not the whole story when a process is not reversible.",
          after: "Right. A common slip is to write ΔS = Q/T = 0 here. That rule needs a reversible path.",
        },
      },
      { say: "Mixing is the same idea twice. Pull out the wall between nitrogen and oxygen. Each gas expands into the whole box, so each gains n R ln 2." },
      { say: "So for two gases, one mole each, the total is 2R ln 2. Try it now on your own." },
      {
        lab: {
          title: "A drop of dye in still water",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a tall glass of still water and a dropper of blue food dye. Watch what entropy looks like.",
          steps: [
            { do: "Let one drop fall into the water", see: "A dark blue plume sinks and curls. Over a minute it spreads into a cloud, its edges fading softly." },
            { do: "Come back after ten minutes", see: "The lower half of the glass is an even pale blue. The cloud has no edge left at all." },
            {
              do: "Wait to see it gather back",
              ask: "Will the dye ever gather itself back into a single drop?",
              replies: ["Yes, within an hour", "Allowed, but so unlikely you will never see it", "No, a law of motion forbids it"],
              right: 1,
              why: "Each dye molecule's motion could reverse. But the spread-out macrostate has vastly more microstates than the drop, so the chance of return is effectively zero.",
            },
            { do: "Warm a second glass and repeat", see: "In warm water the cloud spreads clearly faster. Faster molecules random-walk farther each second, so mixing speeds up." },
          ],
          record: "In your own words: what makes mixing one-way, if each molecule's motion could run backward?",
          after: "That is the second law you can watch. No force pushes the dye apart. It is just counting.",
        },
      },
      {
        solve: {
          title: "Entropy of mixing",
          prompt: "A box holds 1.0 mol of nitrogen on one side and 1.0 mol of oxygen on the other, same T and pressure. The wall is removed and they mix. Find the total entropy change. R = 8.314 J/(mol K).",
          answer: 11.53,
          tolerance: 0.05,
          unit: "J/K",
          hints: [
            "Each gas doubles its volume, so each gains nR ln 2.",
            "Total = 2 × 8.314 × 0.6931.",
          ],
          solution: "Each gas expands from V to 2V: ΔS = R ln 2 = 5.763 J/K per gas. Total ΔS = 2 R ln 2 = 11.53 J/K.",
        },
      },
      {
        check: {
          ask: "Now both sides hold the same gas, nitrogen, at the same T and pressure. You remove the wall. What is the entropy change?",
          replies: ["11.5 J/K, as before", "5.8 J/K, half as much", "Zero, nothing measurable has changed", "Negative, the gas is now uniform"],
          right: 2,
          why: "Identical molecules cannot be told apart, so swapping them is not a new microstate. Put the wall back and you have the same state as before. This is the Gibbs paradox.",
        },
      },
      { say: "Three slips I see on every exam. One: log₁₀ where you need ln. Two: k with moles or R with molecules. Three: entropy of mixing for identical gases." },
      { say: "How to check yourself: units first. k goes with a count of particles, R goes with moles. And ΔS for one mole should be a few J/K, not 10⁻²³." },
      {
        note: {
          prompt: "Write your own checklist for an entropy problem: which log, which constant, and how you will check the size of your answer.",
          example: "ln, not log. k with N, R with n. One mole: a few J/K.",
        },
      },
      { pause: PAUSE },
      { say: "Next time, practice with the Boltzmann factor on real systems: a two-level molecule, a hot star, and the air thinning as you climb a mountain." },
    ],
    recap: [
      "Work with ln Ω, never Ω. Stirling: ln N! ≈ N ln N − N, which is extremely accurate for large N.",
      "A free expansion has no heat, yet ΔS = nR ln(V₂/V₁) > 0. Q/T only gives ΔS along a reversible path.",
      "Mixing two different ideal gases at equal T and P gives each nR ln(V_final/V_own). Mixing identical gases gives zero.",
      "Check the units: k with particle counts, R with moles. One mole's ΔS is a few J/K.",
    ],
    words: [
      { term: "Stirling's approximation", means: "ln N! ≈ N ln N − N, accurate when N is large" },
      { term: "two-state system", means: "particles that can each be in one of two states, like spins up or down" },
      { term: "free expansion", means: "a gas rushing into a vacuum with no heat and no work" },
      { term: "entropy of mixing", means: "the entropy gained when different gases spread through each other" },
      { term: "Gibbs paradox", means: "mixing identical gases makes no entropy, since identical particles cannot be told apart" },
      { term: "irreversible", means: "a process that makes entropy and will not run backward on its own" },
    ],
    homework: {
      deed: "Compute ln C(N, N/2) three ways in a spreadsheet and compare",
      how: "In a free spreadsheet (Google Sheets or LibreOffice), make a column of N = 10, 20, 50, 100, 200, 1000. In the next columns compute ln C(N, N/2) three ways: exactly with GAMMALN (=GAMMALN(N+1) − 2*GAMMALN(N/2+1)), with simple Stirling, and as N ln 2. Add a column for the percent error of each. Write two sentences: which approximation is good enough for 10²³ particles, and why.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: "ep301-6",
    title: "Practice: partition functions and populations",
    minutes: 14,
    goals: [
      "Write the partition function of a two-level system and find its average energy",
      "Include degeneracy when you compare the populations of two levels",
      "Use the Boltzmann factor to find how air thins with height",
    ],
    steps: [
      {
        say: "Today, Boltzmann factors on real systems. The tool that ties them together is the partition function, Z. Get Z and the averages follow.",
        board: {
          title: "EP 301 · Lesson 6: Partition functions",
          lines: [
            "Z = Σ g_i e^(−E_i/kT)",
            "P_i = g_i e^(−E_i/kT) / Z",
            "A two-level system, worked",
            "Degeneracy, stars and mountains",
          ],
        },
      },
      { say: "Z is a sum over states. Each counts e^(−E/kT). If a level has g states at the same energy, it counts g times. That g is its degeneracy." },
      { say: "Why bother with Z? Because once you have it, every average is a short step away. It is the bookkeeping of the whole distribution." },
      {
        say: "A worked example. A molecule has two states, 0 and ε = 0.050 eV. At 300 K, kT = 0.02585 eV, so ε/kT = 1.934 and e^(1.934) = 6.92.",
        board: {
          title: "Two levels, worked",
          lines: [
            "Z = 1 + e^(−ε/kT) = 1 + 0.1445 = 1.1445",
            "P_upper = 0.1445 / 1.1445 = 0.126",
            "⟨E⟩ = ε P_upper = ε / (e^(ε/kT) + 1)",
            "⟨E⟩ = 0.050 × 0.126 = 0.0063 eV",
          ],
        },
      },
      { say: "Check the limits, every time. Very cold: ⟨E⟩ goes to 0, everyone sits in the ground state. Very hot: P_upper goes to ½, never past it." },
      { say: "Plot ⟨E⟩ against T and you see a smooth rise that levels off. Its slope, the heat capacity, has a bump near kT ≈ ε/2.4, called a Schottky anomaly." },
      {
        check: {
          ask: "A two-level system is heated to a very high temperature, kT much larger than ε. What fraction ends up in the upper level?",
          replies: ["All of it", "About one half", "About e⁻¹, 37%", "None of it"],
          right: 1,
          why: "As kT ≫ ε, e^(−ε/kT) → 1, so both states have equal weight: ½ each. Heating alone never puts more in the upper state. That takes a laser's pumping.",
        },
      },
      {
        say: "Now your turn, with degeneracy. Hydrogen's n = 2 level has 8 states, the ground level 2. The gap is 10.2 eV. Look at a star's surface.",
        board: {
          title: "Hydrogen at 5,800 K",
          lines: [
            "N₂/N₁ = (g₂/g₁) e^(−ΔE/kT)",
            "g₁ = 2, g₂ = 8, ΔE = 10.2 eV",
            "kT = 8.617 × 10⁻⁵ eV/K × 5800 K",
            "Forget g and you are off by a factor of 4",
          ],
        },
      },
      { say: "Work it on paper first. Find kT in eV, then the exponent, then multiply by the ratio of degeneracies. Then type your answer." },
      {
        solve: {
          title: "Excited hydrogen in a sunlike star",
          prompt: "At T = 5,800 K, find N₂/N₁ for hydrogen, with g₁ = 2, g₂ = 8, ΔE = 10.2 eV and k = 8.617 × 10⁻⁵ eV/K. Give it in units of 10⁻⁹.",
          answer: 5.48,
          tolerance: 0.15,
          unit: "× 10⁻⁹",
          hints: [
            "kT = 8.617 × 10⁻⁵ × 5800 = 0.4998 eV, so ΔE/kT = 10.2 / 0.4998 = 20.41.",
            "e^(−20.41) = 1.37 × 10⁻⁹. Multiply by g₂/g₁ = 4.",
          ],
          solution: "kT = 0.4998 eV. ΔE/kT = 20.41, and e^(−20.41) = 1.37 × 10⁻⁹. N₂/N₁ = 4 × 1.37 × 10⁻⁹ = 5.48 × 10⁻⁹. Only a few atoms in a billion are ready to absorb the Balmer lines.",
          after: "That tiny fraction is why the Balmer lines peak in stars near 10,000 K, not in the hottest ones, where hydrogen is ionized.",
        },
      },
      {
        lab: {
          title: "Salt in a flame and a spectroscope",
          at: 1,
          intro: "Come to the optical table. Ellis has a small gas burner, a wire loop dipped in table salt, and a handheld diffraction spectroscope.",
          steps: [
            { do: "Hold the salty loop in the flame", see: "The flame flares a bright, pure yellow-orange. It is the same color as old sodium street lamps." },
            { do: "Look through the spectroscope", see: "A single bright yellow line near 589 nm stands on a dark background. It is sodium's doublet, too close to split by eye." },
            {
              do: "Estimate the excited fraction",
              ask: "The flame is about 2,000 K. Sodium's 589 nm level is 2.1 eV up, with g₂/g₁ = 3. Roughly what fraction of atoms is excited?",
              replies: ["About 1 in 65,000 (1.5 × 10⁻⁵)", "About 1 in 3", "About 1 in 10"],
              right: 0,
              why: "kT = 0.172 eV, so ΔE/kT = 12.2 and e^(−12.2) = 5.1 × 10⁻⁶. Times 3 gives 1.5 × 10⁻⁵. A tiny fraction, but a flame has so many atoms that it glows brightly.",
            },
          ],
          record: "In your own words: why does a hotter flame make the yellow line brighter?",
          after: "Flame tests and stellar spectra both read the Boltzmann factor. This is how astronomers take a star's temperature.",
        },
      },
      {
        say: "Last, the mountain. A molecule at height h has extra energy mgh. So the density falls as e^(−mgh/kT). The height scale is H = kT/(mg).",
        board: {
          title: "The barometric formula",
          lines: [
            "n(h) = n(0) e^(−h/H),   H = kT/(mg)",
            "N₂: m = 28 × 1.661 × 10⁻²⁷ kg = 4.65 × 10⁻²⁶ kg",
            "At 288 K: H ≈ 8.7 km",
            "Real air is not one temperature: this is a model",
          ],
        },
      },
      {
        solve: {
          title: "How thin is the air at 3,000 m?",
          prompt: "Model the air as nitrogen at 288 K, with scale height H = 8.72 km. Using n(h)/n(0) = e^(−h/H), what fraction of sea-level density is left at h = 3,000 m?",
          answer: 0.709,
          tolerance: 0.01,
          hints: [
            "h/H = 3.0 / 8.72 = 0.344.",
            "e^(−0.344) is about 0.71.",
          ],
          solution: "h/H = 3.0/8.72 = 0.344, and e^(−0.344) = 0.709. About 71% of sea-level density. Real air at 3,000 m is about 70% of sea-level pressure, so the model does well.",
        },
      },
      {
        check: {
          ask: "Why does the air thin faster with height on a very cold day than on a hot one?",
          replies: ["Cold air is wetter", "kT is smaller, so H = kT/mg is shorter", "Gravity is stronger in the cold", "It does not; H depends only on mass"],
          right: 1,
          why: "H = kT/(mg) is proportional to T. A colder column has less thermal energy to fight gravity, so its density falls off over a shorter height.",
        },
      },
      { say: "The slips here: kT in joules with E in eV. Forgetting g. And using a level's energy above zero when only the gap between two levels matters." },
      { say: "A quick unit check: kT at 300 K is 0.0259 eV or 4.14 × 10⁻²¹ J. If your exponent is near 10²⁰ or 10⁻²⁰, you mixed them." },
      {
        explain: {
          ask: "In your own words: what does the partition function Z tell you, and why do you divide by it?",
          look: ["sum", "states", "weight", "probability", "normalize"],
          model: "Z adds up the Boltzmann weight of every state. Dividing each state's weight by Z turns the weights into probabilities that add up to one.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we practice with quantum gases and light: how hot the Sun is, how much heat your body radiates, and electrons near the Fermi edge." },
    ],
    recap: [
      "Z = Σ g e^(−E/kT). A state's probability is its weight over Z. Averages come from those probabilities.",
      "A two-level system has ⟨E⟩ = ε/(e^(ε/kT) + 1). Heating alone never fills the upper level past one half.",
      "Population ratios need degeneracy: N₂/N₁ = (g₂/g₁) e^(−ΔE/kT).",
      "The barometric formula n ∝ e^(−h/H), with H = kT/(mg) ≈ 8.7 km for air, is the Boltzmann factor for gravity.",
    ],
    words: [
      { term: "partition function", means: "Z, the sum of the Boltzmann weights of all states" },
      { term: "degeneracy", means: "g, the number of distinct states that share one energy" },
      { term: "two-level system", means: "a system with only two energy states, like a spin in a field" },
      { term: "scale height", means: "H = kT/(mg), the height over which density falls by a factor of e" },
      { term: "barometric formula", means: "density falls with height as e^(−mgh/kT) in an isothermal atmosphere" },
      { term: "flame test", means: "identifying an element by the color its excited atoms give off in a flame" },
    ],
    homework: {
      deed: "Check the barometric formula with your phone's barometer or real data",
      how: "Use a free barometer app if your phone has a pressure sensor, or look up the published pressure at several altitudes (a standard-atmosphere table). Record pressure at three or more heights, such as the ground floor and top floor of a tall building, or three towns at different elevations. Plot ln(P) against height in a spreadsheet. The slope is −1/H. Compare your H with 8.7 km and write two sentences on the difference.",
      link: "https://www.engineeringtoolbox.com/standard-atmosphere-d_604.html",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: "ep301-7",
    title: "Practice: hot bodies, light and the Fermi edge",
    minutes: 14,
    goals: [
      "Use Wien's law to find the peak wavelength of a hot object",
      "Find the net heat a warm body radiates to cooler surroundings",
      "Use the Fermi–Dirac function to find occupation near the Fermi edge",
    ],
    steps: [
      {
        say: "Lesson 3 met photons and electrons. Today we put numbers through those formulas until they feel ordinary, and we hunt the classic slips.",
        board: {
          title: "EP 301 · Lesson 7: Light and the Fermi edge",
          lines: [
            "Wien: λ_max = 2898 µm·K / T",
            "Stefan–Boltzmann: P = ε σ A T⁴",
            "Net loss: ε σ A (T⁴ − T_s⁴)",
            "Fermi–Dirac: f = 1 / (e^((E − E_F)/kT) + 1)",
          ],
        },
      },
      { say: "Wien's law first. The Sun's surface is about 5,772 K. 2,898 divided by 5,772 gives 0.502 µm, or 502 nm: green-blue light." },
      { say: "Your skin is about 307 K, so it peaks near 9.4 µm. That is deep infrared, which is why a thermal camera sees you in the dark." },
      { say: "A red-hot stove ring, near 900 K, peaks at 3.2 µm. Most of its light is still infrared. You see only the short tail that reaches red." },
      {
        check: {
          ask: "A worker reads a furnace at 1,200 °C and uses T = 1,200 in Wien's law. What is wrong?",
          replies: ["Nothing, Wien uses Celsius", "T must be in kelvin: 1,473 K", "T must be in °F", "Wien only works for stars"],
          right: 1,
          why: "Every formula in this class uses absolute temperature. 1,200 °C is 1,473 K, giving a peak near 1.97 µm. With 1,200 you would get 2.42 µm, a 23% error.",
        },
      },
      {
        say: "Now a worked example of heat loss. Everything radiates, and everything absorbs from its surroundings. What you lose is the difference.",
        board: {
          title: "A person in a room",
          lines: [
            "Skin 307 K, walls 293 K, area 1.8 m², ε = 0.97",
            "σ = 5.67 × 10⁻⁸ W/(m² K⁴)",
            "P = ε σ A (T⁴ − T_s⁴)",
            "307⁴ = 8.88 × 10⁹,  293⁴ = 7.37 × 10⁹",
          ],
        },
      },
      {
        solve: {
          title: "How much heat you radiate",
          prompt: "Skin at 307 K, room walls at 293 K, body area 1.8 m², emissivity 0.97, σ = 5.67 × 10⁻⁸ W/(m² K⁴). Find the net power radiated, P = ε σ A (T⁴ − T_s⁴).",
          answer: 150,
          tolerance: 4,
          unit: "W",
          hints: [
            "T⁴ − T_s⁴ = 8.883 × 10⁹ − 7.370 × 10⁹ = 1.513 × 10⁹ K⁴.",
            "0.97 × 5.67 × 10⁻⁸ × 1.8 × 1.513 × 10⁹ ≈ 150.",
          ],
          solution: "307⁴ − 293⁴ = 1.513 × 10⁹ K⁴. P = 0.97 × 5.67 × 10⁻⁸ × 1.8 × 1.513 × 10⁹ = 150 W. Clothing cuts this a lot. A resting body makes about 100 W, which is why a bare person feels cold in a 20 °C room.",
          after: "Notice: radiating to 0 K you would lose 880 W. Forgetting the surroundings is the biggest slip in this formula.",
        },
      },
      {
        lab: {
          title: "An infrared thermometer meets a shiny pan",
          at: 0,
          intro: "Come to the demonstration table. Ellis has an infrared thermometer, a matte black mug and a shiny steel cup, both full of the same hot water.",
          steps: [
            { do: "Read the black mug with the thermometer", see: "It reads 62 °C. A probe in the water reads 64 °C. Close enough: the matte surface has an emissivity near 0.95." },
            { do: "Read the shiny steel cup", see: "It reads 29 °C, though the water inside is just as hot. The thermometer is fooled." },
            {
              do: "Why does the shiny cup read so low?",
              ask: "Pick the best reason.",
              replies: ["Steel cools much faster", "Shiny metal has a low emissivity and mostly reflects the cool room", "The thermometer is broken"],
              right: 1,
              why: "Polished steel has ε near 0.1. It emits little of its own and reflects the room around it. A radiation thermometer set to ε = 0.95 reads it far too low.",
            },
            { do: "Stick black tape on the steel and read the tape", see: "After a minute the tape reads 61 °C. A patch of high-emissivity tape is the standard trick for measuring shiny surfaces." },
          ],
          record: "In your own words: why must you know the emissivity before you trust an infrared reading?",
          after: "Remember this. In Unit 3 a plant will ask you to trust a reading just like this one.",
        },
      },
      {
        say: "Now electrons. At room temperature the Fermi function is a step that is blurred over a few kT. Only electrons within that blur can move.",
        board: {
          title: "Near the Fermi edge",
          lines: [
            "f(E) = 1 / (e^((E − E_F)/kT) + 1)",
            "At E = E_F: f = ½, always",
            "kT at 300 K = 0.02585 eV",
            "Sodium: E_F = 3.24 eV, T_F = E_F/k ≈ 37,600 K",
          ],
        },
      },
      { say: "Below E_F almost every state is full. Far above it almost every state is empty. The edge is about 4kT wide, about 0.1 eV at room temperature." },
      {
        solve: {
          title: "A state above the Fermi level",
          prompt: "In a metal at 300 K (kT = 0.02585 eV), what is the chance that a state 0.10 eV above the Fermi energy holds an electron? Use f = 1/(e^((E − E_F)/kT) + 1).",
          answer: 0.0205,
          tolerance: 0.0006,
          hints: [
            "(E − E_F)/kT = 0.10 / 0.02585 = 3.868.",
            "e^3.868 = 47.8. f = 1 / 48.8.",
          ],
          solution: "x = 0.10/0.02585 = 3.868. e^x = 47.8, so f = 1/(47.8 + 1) = 0.0205, about 2%. The same distance below E_F, a state is empty with that same 2% chance.",
        },
      },
      {
        check: {
          ask: "A metal's Fermi temperature is about 37,600 K. Why do its electrons add so little to heat capacity at room temperature?",
          replies: ["Electrons have no kinetic energy", "Only electrons within a few kT of E_F can take up heat", "The electrons are frozen into the atoms", "Metals have very few free electrons"],
          right: 1,
          why: "Deep electrons have nowhere to go: every nearby state is full. Only a fraction near kT/E_F ≈ 1% can be excited, so their heat capacity is about 1% of the classical guess.",
        },
      },
      {
        say: "This matters at work. A chip at room temperature has electrons near the Fermi edge doing all the conducting, and all the heating.",
        board: {
          title: "Why the edge matters",
          lines: [
            "Conduction: only electrons near E_F can respond",
            "Heat capacity of electrons: ∝ T, small",
            "Semiconductors: E_F sits in the band gap",
            "A diode's current grows as e^(qV/kT)",
          ],
        },
      },
      { say: "Self-check habit: estimate first. A room-temperature body radiates a few hundred W/m². The Sun peaks in visible light. f is ½ at E_F." },
      { say: "One more check for radiation: doubling the temperature in kelvin multiplies the power by sixteen. If yours only doubled, you forgot the fourth power." },
      { say: "Those habits catch most errors before anyone else sees them. A professional is just someone who checks the size of an answer before sending it." },
      {
        note: {
          prompt: "Write the three slips from today in your own words, and one quick check that would catch each.",
          example: "Celsius in T⁴ → convert to kelvin first. No surroundings → subtract T_s⁴.",
        },
      },
      { pause: PAUSE },
      { say: "Next time: engines, refrigerators, heat pumps and boiling water on a mountain. Practice with the second law where it pays the bills." },
    ],
    recap: [
      "Wien: λ_max = 2898 µm·K / T. The Sun peaks near 500 nm; people near 9.4 µm.",
      "Net radiation is ε σ A (T⁴ − T_s⁴). Always use kelvin, and always subtract what the surroundings send back.",
      "A radiation thermometer must know the emissivity. Shiny metal reads far too low unless you correct for it.",
      "At E = E_F the Fermi function is ½. Only electrons within a few kT of the edge can take up heat.",
    ],
    words: [
      { term: "emissivity", means: "ε, how well a surface radiates compared with a perfect blackbody, from 0 to 1" },
      { term: "Wien's displacement law", means: "λ_max T = 2898 µm·K, the peak wavelength of thermal light" },
      { term: "net radiation", means: "the power a body emits minus what it absorbs from its surroundings" },
      { term: "Fermi level", means: "the energy at which an electron state is occupied half the time" },
      { term: "Fermi temperature", means: "T_F = E_F/k, tens of thousands of kelvin for a metal" },
      { term: "infrared thermometer", means: "a tool that reads temperature from the thermal light a surface gives off" },
    ],
    homework: {
      deed: "Compute the peak wavelength and net radiated power of three things at home",
      how: "Pick three warm or hot things you can measure safely without touching: a mug of hot tea, a radiator, and your own forehead (a kitchen or fever thermometer is fine). Record each temperature in kelvin. For each, compute Wien's peak wavelength and the net radiated power per square meter to a 293 K room, using ε = 0.95. Put the results in a small table and write one sentence on which slip you nearly made.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: "ep301-8",
    title: "Practice: engines, heat pumps and boiling points",
    minutes: 14,
    goals: [
      "Find the best possible coefficient of performance for a heat pump or refrigerator",
      "Use the Clausius–Clapeyron relation to find a boiling point at altitude",
      "Check an answer against the second law before you trust it",
    ],
    steps: [
      {
        say: "Lesson 4 gave you the Carnot limit for an engine. Run an engine backward and you have a refrigerator or a heat pump. Same law, new numbers.",
        board: {
          title: "EP 301 · Lesson 8: Heat pumps and boiling points",
          lines: [
            "Heat pump: COP_heat = Q_h / W ≤ T_h / (T_h − T_c)",
            "Fridge: COP_cool = Q_c / W ≤ T_c / (T_h − T_c)",
            "Clausius–Clapeyron: boiling at altitude",
            "Always: total entropy must not fall",
          ],
        },
      },
      { say: "A heat pump moves heat from the cold outdoors into a warm house. It delivers the heat it moved plus the work you paid for. So COP can exceed 1." },
      { say: "A refrigerator is the same machine aimed the other way. What you want is the heat pulled from inside, so its COP counts Q_c, not Q_h." },
      {
        say: "Worked example. The house is 293 K, the outdoors 273 K, a freezing day. Carnot's best is 293 / 20 = 14.7 units of heat per unit of electricity.",
        board: {
          title: "A heat pump on a freezing day",
          lines: [
            "T_h = 293 K (20 °C), T_c = 273 K (0 °C)",
            "COP_max = 293 / (293 − 273) = 14.7",
            "Real air-source heat pumps: about 2.5 to 4",
            "A resistance heater: COP = 1, exactly",
          ],
        },
      },
      { say: "Real machines get perhaps a quarter of Carnot. Still, three units of heat per unit of electricity beats any heater that just burns the energy." },
      { say: "Notice the gap in the formula. The closer the two temperatures, the better the COP. A heat pump works best on a mild day." },
      {
        solve: {
          title: "The best a fridge can do",
          prompt: "A refrigerator holds its inside at 277 K (4 °C) in a kitchen at 298 K (25 °C). What is the Carnot limit on its coefficient of performance for cooling, T_c / (T_h − T_c)?",
          answer: 13.19,
          tolerance: 0.08,
          hints: [
            "T_h − T_c = 298 − 277 = 21 K.",
            "COP = 277 / 21.",
          ],
          solution: "COP_max = 277 / (298 − 277) = 277 / 21 = 13.2. Each joule of work could at best pull 13.2 J out of the food. Real fridges manage about 2 to 3, because their coils run much colder and hotter than the food and the room.",
        },
      },
      {
        check: {
          ask: "A salesman says his heat pump gives a COP of 20 when it is 0 °C outside and 20 °C inside. What do you say?",
          replies: ["Plausible for a new model", "Impossible: it beats the Carnot limit of 14.7", "Impossible: COP can never exceed 1", "Plausible, if it runs on gas"],
          right: 1,
          why: "No machine can beat T_h/(T_h − T_c) = 293/20 = 14.7. A claimed 20 would destroy entropy. Checking a claim against Carnot takes ten seconds and saves real money.",
        },
      },
      {
        lab: {
          title: "Boiling warm water in a syringe",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a large plastic syringe with a cap, and a cup of water at about 50 °C, warm but not scalding.",
          steps: [
            { do: "Draw in 10 mL of warm water and cap the tip", see: "The water sits quietly. A thermometer in the cup still reads about 50 °C." },
            { do: "Pull the plunger back hard and hold it", see: "Bubbles burst from all through the water. It boils at 50 °C, with no flame at all." },
            {
              do: "Explain the bubbles",
              ask: "Why does the water boil now?",
              replies: ["Pulling the plunger heats the water", "The pressure has dropped to water's vapor pressure at 50 °C", "Air is being sucked in through the plastic"],
              right: 1,
              why: "Water boils when its vapor pressure equals the pressure on it. At 50 °C that is about 12 kPa. Lower the pressure that far and it boils, warm or not.",
            },
            { do: "Let the plunger go", see: "The bubbles collapse at once. The water is still about 50 °C, a little cooler from the vapor it gave off." },
          ],
          record: "In your own words: what decides the temperature at which water boils?",
          after: "Pressure and temperature are tied along the boiling curve. Clausius and Clapeyron tell us how.",
        },
      },
      {
        say: "The Clausius–Clapeyron relation gives the slope of that curve. Integrate it, treating L as constant, and you can find any boiling point.",
        board: {
          title: "Clausius–Clapeyron",
          lines: [
            "ln(P₂/P₁) = −(L/R) (1/T₂ − 1/T₁)",
            "Water: L = 40.66 kJ/mol, boils at 373.15 K at 101.3 kPa",
            "Solve: 1/T₂ = 1/T₁ − (R/L) ln(P₂/P₁)",
            "Lower pressure gives a lower boiling point",
          ],
        },
      },
      { say: "Watch the units. L is in joules per mole and R in J/(mol K). Pressures can be in any unit, because only their ratio appears." },
      {
        solve: {
          title: "Boiling point on a high mountain",
          prompt: "The air pressure is 70.0 kPa, about 3,000 m up. Water boils at 373.15 K at 101.3 kPa, with L = 40.66 kJ/mol and R = 8.314 J/(mol K). Find the boiling point in kelvin.",
          answer: 362.9,
          tolerance: 0.6,
          unit: "K",
          hints: [
            "ln(70.0/101.3) = −0.370. R/L = 8.314 / 40,660 = 2.045 × 10⁻⁴.",
            "1/T₂ = 1/373.15 + 2.045 × 10⁻⁴ × 0.370 = 0.002680 + 0.0000756 = 0.002756.",
          ],
          solution: "1/T₂ = 1/373.15 − (8.314/40,660) ln(70.0/101.3) = 0.0026799 + 0.0000756 = 0.0027555, so T₂ = 362.9 K, about 89.8 °C. That is why pasta takes longer to cook high in the mountains.",
          after: "About 90 °C. Real tables agree within a degree. That is why cooks use pressure cookers at altitude.",
        },
      },
      {
        check: {
          ask: "Your boiling-point answer for a mountain came out at 395 K. What most likely went wrong?",
          replies: ["Nothing, high places boil hotter", "A sign error: lower pressure must give a lower boiling point", "You used kelvin instead of Celsius", "L should be in kJ"],
          right: 1,
          why: "Lower pressure means a lower boiling point, so a mountain answer must come out under 373 K. A sign check catches it at once. A units slip (kJ with J/(mol K)) gives a wild answer too.",
        },
      },
      { say: "So the check list for this kind of problem: is it under Carnot? Is it in kelvin? Did the boiling point move the way the pressure did?" },
      {
        say: "One more real use. Freeze-dryers lower the pressure below water's triple point, so ice turns straight to vapor.",
        board: {
          title: "Phase changes at work",
          lines: [
            "Pressure cooker: ~200 kPa, water boils near 120 °C",
            "Mountain: ~70 kPa, water boils near 90 °C",
            "Freeze-dryer: below 0.61 kPa, ice sublimes",
            "All read off one phase diagram",
          ],
        },
      },
      { say: "Pressure cookers run the other way: about 200 kPa absolute lifts the boiling point near 120 °C, so food cooks much faster." },
      {
        explain: {
          ask: "In your own words: how can a heat pump deliver more heat than the electricity it uses without breaking energy conservation?",
          look: ["moves", "outside", "work", "heat", "conservation"],
          model: "It does not make heat from electricity. It uses the electricity as work to move heat that already exists outside into the house. The delivered heat is the moved heat plus the work.",
        },
      },
      { pause: PAUSE },
      { say: "That ends practice. In Unit 3 you meet these same ideas at work: a noisy sensor, a hot chip, a tank of liquid nitrogen and a glowing furnace." },
    ],
    recap: [
      "Heat pump COP ≤ T_h/(T_h − T_c); fridge COP ≤ T_c/(T_h − T_c). A COP above 1 is not free energy: the heat is moved, not made.",
      "Real heat pumps reach about a quarter to a third of the Carnot limit. Any claim above Carnot is false.",
      "Clausius–Clapeyron: ln(P₂/P₁) = −(L/R)(1/T₂ − 1/T₁). At 70 kPa water boils near 90 °C.",
      "Check every answer: under Carnot, in kelvin, and moving the right way.",
    ],
    words: [
      { term: "heat pump", means: "a machine that uses work to move heat from a cold place to a warm one" },
      { term: "coefficient of performance", means: "COP, the heat delivered or removed per unit of work put in" },
      { term: "vapor pressure", means: "the pressure of a liquid's own vapor in balance with it at a given temperature" },
      { term: "Clausius–Clapeyron relation", means: "the slope of a phase boundary, ln P vs 1/T, set by the latent heat" },
      { term: "boiling point", means: "the temperature where the vapor pressure equals the pressure on the liquid" },
    ],
    homework: {
      deed: "Look up a real heat pump or fridge and compare it with the Carnot limit",
      how: "Find the spec sheet or the yellow EnergyGuide label for a real heat pump, air conditioner or refrigerator (your own, or one sold online). Note its rated efficiency: a COP, or a SEER2 or HSPF2 rating (HSPF2 ÷ 3.412 gives a seasonal COP). Write down the test temperatures. Compute the Carnot COP at those temperatures and the fraction of it the machine achieves. Write three sentences: is the claim believable, and why?",
      link: "https://www.energystar.gov/products/heat_pumps_air_source",
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: "ep301-9",
    title: "On the job: the noise floor of a sensor",
    minutes: 14,
    goals: [
      "Compute the Johnson–Nyquist noise of a resistor and the kT/C noise of a capacitor",
      "Name the three ways to lower thermal noise: cool it, shrink the bandwidth, lower the resistance",
      "Report a noise floor to a manager in a short, honest email",
    ],
    steps: [
      {
        say: "Unit 3 is the work itself. Here is the case. You are the physicist at a small company that makes a strain sensor for bridges.",
        board: {
          title: "EP 301 · Lesson 9: The noise floor of a sensor",
          lines: [
            "The case: a bridge strain sensor, a 10 kΩ gauge",
            "The ask: 'Why can't we see signals under 2 µV?'",
            "Johnson–Nyquist noise: v = √(4kTRB)",
            "kT/C noise and what to do about both",
          ],
        },
      },
      { say: "Your manager writes: the signals we need are under 2 microvolts, and the readout is a fuzzy mess. Is it the electronics, or is it physics?" },
      { say: "Before you answer, list the suspects: the amplifier, pickup from power lines, a loose cable, and the gauge itself. Rule them out one by one." },
      { say: "Some of it is physics you already know. Every resistor's electrons jiggle with thermal energy kT. That motion makes a random voltage across it." },
      {
        say: "Johnson and Nyquist worked it out at Bell Labs in 1928. The noise is set by temperature, resistance and the bandwidth you listen over.",
        board: {
          title: "Johnson–Nyquist noise",
          lines: [
            "v_rms = √(4 k T R B)",
            "k = 1.381 × 10⁻²³ J/K, T in kelvin",
            "R in ohms, B = bandwidth in hertz",
            "It is white: the same at every frequency",
          ],
        },
      },
      {
        solve: {
          title: "The gauge's own noise",
          prompt: "The strain gauge is a 10.0 kΩ resistor at 300 K, read over a 10.0 kHz bandwidth. Find its Johnson noise, v_rms = √(4kTRB), in microvolts.",
          answer: 1.29,
          tolerance: 0.02,
          unit: "µV",
          hints: [
            "4kTRB = 4 × 1.381 × 10⁻²³ × 300 × 10⁴ × 10⁴ = 1.657 × 10⁻¹² V².",
            "Take the square root: about 1.29 × 10⁻⁶ V.",
          ],
          solution: "4kTRB = 4 × 1.381 × 10⁻²³ × 300 × 1.00 × 10⁴ × 1.00 × 10⁴ = 1.657 × 10⁻¹² V². v_rms = 1.29 × 10⁻⁶ V = 1.29 µV. That alone is most of the 2 µV the team is stuck at.",
          after: "So the answer to your manager is: it is physics. No better amplifier will get below the gauge's own 1.29 µV.",
        },
      },
      { say: "That is a result worth having. It tells the team to stop shopping for quieter amplifiers and change the measurement instead." },
      { say: "Notice the habit: you computed the physical limit before blaming any part. That one number decides where the team spends its next month." },
      {
        say: "There are three knobs, all in the formula. Cool the resistor. Narrow the bandwidth. Or lower the resistance. Each has a price.",
        board: {
          title: "Three ways down",
          lines: [
            "Narrow B: 10 kHz → 100 Hz cuts noise 10×; slower readings",
            "Lower R: 10 kΩ → 1 kΩ cuts noise 3.2×; less signal too",
            "Cool T: 300 K → 77 K cuts noise 2×; costly cryogenics",
            "Average N readings: noise falls as 1/√N",
          ],
        },
      },
      {
        check: {
          ask: "A bridge flexes slowly, a few times a second. Which change gives the cheapest big cut in the gauge's thermal noise?",
          replies: ["Cool the gauge in liquid nitrogen", "Cut the bandwidth from 10 kHz to about 100 Hz", "Raise the gauge's resistance", "Buy a faster amplifier"],
          right: 1,
          why: "The signal is slow, so 100 Hz of bandwidth loses nothing. Noise goes as √B, so it falls √100 = 10 times, to about 0.13 µV. A filter costs a few cents.",
        },
      },
      {
        lab: {
          title: "Hearing a resistor's thermal noise",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a resistor in a shielded box, a low-noise amplifier, a spectrum analyzer, and a flask of liquid nitrogen.",
          steps: [
            { do: "Read the noise spectrum at room temperature", see: "A flat line across the screen: white noise. The analyzer reports about 12.9 nV per root hertz, close to √(4kTR) for 10 kΩ." },
            { do: "Narrow the analyzer's bandwidth", see: "The total noise shown drops, though the flat noise density per root hertz stays the same. You hear less because you listen to less." },
            {
              do: "Ellis dips the resistor's box in liquid nitrogen",
              ask: "At 77 K instead of 300 K, what should the noise voltage become?",
              replies: ["About half: √(77/300) ≈ 0.51", "About a quarter: 77/300", "Zero, the resistor is frozen"],
              right: 0,
              why: "Noise voltage goes as √T, so it falls by √(77/300) = 0.51. In practice R changes a little with cold too, which is why the team checks R on a meter.",
            },
            { do: "Read the spectrum again", see: "The flat line sits about half as high. Ellis lifts the box out with cryo gloves and sets it on a cork pad to warm." },
          ],
          record: "In your own words: what does this experiment say about where the sensor's noise comes from?",
          after: "Engineers call that limit the noise floor. Knowing it stops a team wasting months.",
        },
      },
      { say: "One more noise you will meet in every camera and chip: kT/C noise. A capacitor reset through a switch keeps a random charge, √(kT/C) in voltage." },
      {
        check: {
          ask: "A chip samples a voltage onto a 1 pF capacitor at 300 K. Its kT/C noise is √(kT/C). Roughly how big is it?",
          replies: ["About 64 µV", "About 0.64 nV", "About 6.4 V", "About 64 mV"],
          right: 0,
          why: "kT = 4.14 × 10⁻²¹ J. Divided by 10⁻¹² F gives 4.14 × 10⁻⁹ V², and its root is 64 µV. Cameras use bigger capacitors or correlated double sampling to beat it.",
        },
      },
      {
        say: "Now tell the result. A good engineering email leads with the answer, gives the number, says what it means, and offers the choices.",
        board: {
          title: "The email to your manager",
          lines: [
            "Answer first: it is thermal noise, not a fault",
            "The number: 1.29 µV rms over 10 kHz",
            "What it means: no amplifier can beat it",
            "The fix: filter to 100 Hz → about 0.13 µV",
          ],
        },
      },
      { say: "And be honest about what you do not know. If you have not measured it yet, say 'calculated'. Overclaiming a spec is how products fail in the field." },
      {
        code: {
          title: "Email: the noise floor",
          kind: "write",
          prompt: "Write a short email to your manager explaining why the sensor cannot see signals under 2 µV, and what to do. Give the noise figure and the fix.",
          starter: "",
          tests: [
            { name: "60 to 160 words", words: [60, 160] },
            { name: "Names it as thermal or Johnson noise", uses: "thermal noise|johnson", flags: "i" },
            { name: "Gives the noise figure in microvolts", uses: "1\\.29\\s*(µV|uV|microvolt)", flags: "i" },
            { name: "Says what to change (bandwidth or filter)", uses: "bandwidth|filter", flags: "i" },
            { name: "Says whether it is calculated or measured", uses: "calculat|measur|estimat", flags: "i" },
          ],
          hints: [
            "Start with the answer in one sentence: the limit is the gauge's own thermal noise.",
            "Then the number (1.29 µV rms over 10 kHz), the fix (filter to about 100 Hz) and how sure you are (calculated, to be measured).",
          ],
          solution: "Hi Dana,\n\nShort answer: the 2 µV limit is physics, not a faulty part. The 10 kΩ gauge makes its own thermal (Johnson) noise of about 1.29 µV rms over our 10 kHz bandwidth, calculated from √(4kTRB) at room temperature. No quieter amplifier can get below it.\n\nThe bridge only flexes a few times a second, so I suggest we filter the readout to about 100 Hz. That should cut the noise about ten times, to near 0.13 µV. I will measure it on the bench this week to confirm.\n\nBest,\nSam",
          review: "Answer first, the right number with units, a clear fix, and honesty about whether the figure is calculated or measured.",
          after: "That is the kind of email that gets a decision made the same day.",
        },
      },
      {
        explain: {
          ask: "In your own words: why can't any amplifier, however good, remove the gauge's thermal noise?",
          look: ["temperature", "electrons", "resistor", "itself", "bandwidth"],
          model: "The noise comes from the resistor's own electrons jiggling with thermal energy. It is part of the signal source, so an amplifier just copies it. Only temperature, resistance or bandwidth can change it.",
        },
      },
      { pause: PAUSE },
      { say: "Next time, a different job: a chip that runs hot. Heat capacity, heat flow and the Boltzmann factor decide how long it will live." },
    ],
    recap: [
      "Johnson–Nyquist noise is v_rms = √(4kTRB). A 10 kΩ resistor at 300 K over 10 kHz makes 1.29 µV.",
      "Thermal noise falls with lower temperature, narrower bandwidth or lower resistance; averaging N readings cuts it by √N.",
      "A capacitor keeps kT/C noise: about 64 µV on 1 pF at room temperature.",
      "Tell the result answer first, with the number, its meaning, the fix, and whether it is calculated or measured.",
    ],
    words: [
      { term: "Johnson–Nyquist noise", means: "the random voltage across any resistor caused by the thermal motion of its electrons" },
      { term: "bandwidth", means: "the range of frequencies a measurement listens to, in hertz" },
      { term: "noise floor", means: "the smallest signal a system can detect, set by its own noise" },
      { term: "kT/C noise", means: "the random voltage left on a capacitor after it is reset, √(kT/C)" },
      { term: "white noise", means: "noise with the same strength at every frequency" },
      { term: "spectrum analyzer", means: "an instrument that shows how a signal's power is spread over frequency" },
    ],
    homework: {
      deed: "Compute the noise floor of a real sensor from its datasheet",
      how: "Pick a real sensor or microphone with a free datasheet online (a MEMS microphone, a thermistor, a photodiode). Find its resistance or noise figures and the bandwidth it is used at. Compute √(4kTRB) at 300 K and compare it with the datasheet's noise spec. Write a five-sentence email to an imagined manager: the number, what limits it, and one way to lower it. Save it as a document.",
      link: "https://en.wikipedia.org/wiki/Johnson%E2%80%93Nyquist_noise",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: "ep301-10",
    title: "On the job: keeping a processor cool",
    minutes: 14,
    goals: [
      "Size a heat sink from a chip's power and its temperature limit",
      "Estimate how fast a part heats from its heat capacity",
      "Use the Arrhenius factor to explain an accelerated life test",
    ],
    steps: [
      {
        say: "New case. You join the hardware team at a company building a small server. The processor's datasheet says 120 W, and its die must stay under 100 °C.",
        board: {
          title: "EP 301 · Lesson 10: Keeping a processor cool",
          lines: [
            "The case: a 120 W processor, die limit 100 °C",
            "Air inside the box: up to 35 °C",
            "Thermal resistance: ΔT = P × θ",
            "Heat capacity and Arrhenius life",
          ],
        },
      },
      { say: "Heat flowing through a path is like current through a resistor. Push P watts through a thermal resistance θ, in kelvin per watt, and you get ΔT = P θ." },
      { say: "The datasheet is your first document. It gives the power, the maximum die temperature and θ_jc. Everything else you choose or measure." },
      {
        say: "The heat goes die to case, case through the paste, paste to the heat sink, sink to the air. The resistances add in series.",
        board: {
          title: "The thermal path",
          lines: [
            "θ_total = θ_jc + θ_cs + θ_sa",
            "θ_jc: die to case (datasheet): 0.20 K/W",
            "θ_cs: case to sink, the paste: 0.10 K/W",
            "θ_sa: sink to air: the part you choose",
          ],
        },
      },
      { say: "The budget is set by the limit. 100 °C minus 35 °C is 65 K of room. Divide by 120 W and the whole path may be at most 0.54 K/W." },
      {
        solve: {
          title: "Size the heat sink",
          prompt: "Die limit 100 °C, air 35 °C, power 120 W. The die-to-case resistance is 0.20 K/W and the paste adds 0.10 K/W. What is the largest heat-sink-to-air resistance θ_sa allowed, in K/W?",
          answer: 0.242,
          tolerance: 0.004,
          unit: "K/W",
          hints: [
            "θ_total ≤ (100 − 35) / 120 = 0.542 K/W.",
            "Subtract the two you know: 0.542 − 0.20 − 0.10.",
          ],
          solution: "θ_total ≤ 65 K / 120 W = 0.542 K/W. θ_sa ≤ 0.542 − 0.20 − 0.10 = 0.242 K/W. Engineers then add margin: choose a sink rated near 0.20 K/W at the planned airflow.",
          after: "Good. Now you can pick a real part from a catalog instead of guessing.",
        },
      },
      {
        check: {
          ask: "The team wants to skip the thermal paste to save assembly time. The bare joint is 0.40 K/W instead of 0.10. What happens at full power?",
          replies: ["Nothing; paste is cosmetic", "The die runs about 36 K hotter and passes its limit", "The die runs cooler", "The chip uses less power"],
          right: 1,
          why: "An extra 0.30 K/W times 120 W is 36 K. With the 0.24 K/W sink the die would reach about 35 + 120 × 0.84 = 136 °C. The chip would throttle or fail.",
        },
      },
      { say: "Steady state is only half the story. When load jumps, the die heats before the sink can respond. Heat capacity sets how fast." },
      {
        check: {
          ask: "A 50 g copper spreader (c = 0.385 J/(g K)) takes 100 W with no time to shed it. About how fast does it warm?",
          replies: ["About 0.5 K per second","About 5 K per second","About 50 K per second","It does not warm at all"],
          right: 1,
          why: "m c = 50 × 0.385 = 19.3 J/K. 100 W ÷ 19.3 J/K = 5.2 K per second. A spreader buys a few seconds, which is why chips can boost briefly.",
        },
      },
      {
        say: "Heat capacity is what Lesson 4 counted: about 3R per mole for a solid. For engineering we use the specific heat per gram.",
        board: {
          title: "How fast it warms",
          lines: [
            "ΔT = Q / (m c),   Q = P × t",
            "Copper: c = 0.385 J/(g K); aluminum: 0.897",
            "A 50 g copper spreader soaks 19 J per kelvin",
            "At 100 W it rises 10 K in about 2 s",
          ],
        },
      },
      {
        lab: {
          title: "A hot block with and without a heat sink",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a 50 W heater bonded to a copper block, two thermocouples, a finned heat sink and a small fan.",
          steps: [
            { do: "Switch on the heater with no heat sink", see: "The block climbs fast: about 2.5 K a second at first, slowing as it heats the air around it. Ellis cuts power at 80 °C." },
            { do: "Clamp on the heat sink with paste and switch on again", see: "The climb is slower and levels off near 70 °C. The fins are warm to the back of a hand held near them." },
            { do: "Start the fan", see: "The block falls and settles near 45 °C. Moving air carries heat off the fins far faster than still air." },
            {
              do: "Work out the sink's resistance with the fan on",
              ask: "Room is 22 °C and the block settles at 45 °C at 50 W. What is the total thermal resistance from block to air?",
              replies: ["0.46 K/W", "2.2 K/W", "0.9 K/W"],
              right: 0,
              why: "θ = ΔT / P = (45 − 22) / 50 = 0.46 K/W. That is the number a heat-sink catalog lists, at a stated airflow.",
            },
          ],
          record: "In your own words: what did the fan change in the thermal path?",
          after: "A thermocouple, a power supply and a stopwatch: that is how most thermal tests start.",
        },
      },
      { say: "Why does 100 °C matter so much? Chip failures, such as atoms drifting in thin wires, are activated processes. Lesson 2's Boltzmann factor rules them." },
      {
        say: "Reliability engineers use the Arrhenius model. A stress test at high temperature ages parts faster by a known factor, so months become weeks.",
        board: {
          title: "Accelerated life testing",
          lines: [
            "AF = exp[ (E_a/k)(1/T_use − 1/T_test) ]",
            "E_a: activation energy, often 0.5–1.0 eV",
            "k = 8.617 × 10⁻⁵ eV/K; T in kelvin",
            "Standard: JEDEC JESD22-A108 high-temperature tests",
          ],
        },
      },
      {
        solve: {
          title: "How much faster does the test age it?",
          prompt: "Parts are used at 85 °C and tested at 125 °C. Assume E_a = 0.70 eV, k = 8.617 × 10⁻⁵ eV/K. Find the acceleration factor AF = exp[(E_a/k)(1/T_use − 1/T_test)].",
          answer: 9.76,
          tolerance: 0.15,
          hints: [
            "T_use = 358.15 K and T_test = 398.15 K. 1/358.15 − 1/398.15 = 2.805 × 10⁻⁴ K⁻¹.",
            "E_a/k = 8,123 K. The exponent is 8,123 × 2.805 × 10⁻⁴ = 2.279. e^2.279 ≈ 9.8.",
          ],
          solution: "E_a/k = 0.70/8.617 × 10⁻⁵ = 8,123 K. 1/358.15 − 1/398.15 = 2.805 × 10⁻⁴. Exponent = 2.279, so AF = e^2.279 = 9.76. A 1,000-hour test stands in for about 9,800 hours of use, if the model and E_a are right.",
          after: "Always state the E_a you assumed. The whole result hangs on it.",
        },
      },
      { say: "That 'if' is the ethics of the job. Choosing an optimistic E_a to make a product look long-lived is a real temptation. Report the assumption plainly." },
      { say: "Then measure. Thermocouples on the case and a thermal camera on the board under a full load test tell you if the paper design holds." },
      {
        note: {
          prompt: "Write the three numbers you would put in a one-paragraph thermal design note for this server, with their units.",
          example: "Sink θ_sa ≤ 0.24 K/W. Die at full load ~95 °C. Test AF ≈ 10 at E_a = 0.7 eV.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we go cold. A lab orders a tank of liquid nitrogen, and your job is to keep it full and keep the people near it safe." },
    ],
    recap: [
      "Heat through a path obeys ΔT = P θ. Series resistances add, and the budget is (T_max − T_air)/P.",
      "A part's warm-up is set by its heat capacity: ΔT = P t/(m c). Copper's c is 0.385 J/(g K).",
      "Wear-out in chips is an activated process. The Arrhenius factor lets a hot test stand in for years of use.",
      "Always state the assumptions, like E_a, behind a life estimate. The result depends on them.",
    ],
    words: [
      { term: "thermal resistance", means: "θ, the temperature rise per watt of heat flowing through a path, in K/W" },
      { term: "junction temperature", means: "the temperature of the working silicon inside a chip" },
      { term: "thermal interface material", means: "paste or pad that fills air gaps between a chip and its heat sink" },
      { term: "specific heat", means: "c, the heat needed to warm one gram by one kelvin" },
      { term: "acceleration factor", means: "how many times faster a hot test ages a part than normal use" },
      { term: "activation energy", means: "E_a, the energy barrier that sets how fast a process speeds up with heat" },
    ],
    homework: {
      deed: "Find a real chip's thermal numbers and size a heat sink for it",
      how: "Look up the datasheet or spec page of a real processor or power part (a laptop CPU, a Raspberry Pi chip, a voltage regulator). Note its power (TDP), its maximum temperature, and any thermal resistance it lists. Choose an air temperature inside its case. Compute the total allowed θ and the θ_sa a heat sink must meet. Write a three-line design note with your assumptions. Do not open a running computer to measure anything.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: "ep301-11",
    title: "On the job: liquid nitrogen, boil-off and safety",
    minutes: 14,
    goals: [
      "Estimate a cryogen's boil-off from its heat leak and latent heat",
      "Estimate the oxygen left in a room after a spill",
      "Write the safety rules for working with liquid nitrogen",
    ],
    steps: [
      {
        say: "New case. A university lab is installing a cryostat. The lab manager asks you two things: how much liquid nitrogen will it use, and is the room safe?",
        board: {
          title: "EP 301 · Lesson 11: Liquid nitrogen",
          lines: [
            "Boils at 77 K (−196 °C) at 1 atm",
            "Latent heat: 199 kJ/kg; density 0.807 kg/L",
            "1 L of liquid → about 694 L of gas at room T",
            "Two hazards: cold burns and too little oxygen",
          ],
        },
      },
      { say: "Liquid nitrogen sits at its boiling point. Every watt that leaks in through the walls boils some of it away. That is Lesson 4's latent heat at work." },
      { say: "Write the lab manager's two questions at the top of your notes. Every number you work out today should answer one of them." },
      { say: "A dewar is a vacuum flask: a vacuum stops conduction and convection, and shiny walls stop radiation. Still, a little heat always gets in." },
      {
        say: "So boil-off is just the heat leak divided by the latent heat. A good dewar leaks a watt or two. Watch the units: watts are joules per second.",
        board: {
          title: "Boil-off",
          lines: [
            "mass per second = P_leak / L",
            "1 day = 86,400 s",
            "volume = mass / density",
            "Radiation leak ∝ T_h⁴ − T_c⁴: shields help",
          ],
        },
      },
      {
        solve: {
          title: "How much does the dewar lose a day?",
          prompt: "A dewar has a heat leak of 1.5 W. Liquid nitrogen's latent heat is 199 kJ/kg and its density 0.807 kg/L. How many liters boil away per day?",
          answer: 0.807,
          tolerance: 0.01,
          unit: "L per day",
          hints: [
            "Heat per day = 1.5 W × 86,400 s = 129,600 J. Divide by 199,000 J/kg.",
            "0.651 kg per day ÷ 0.807 kg/L.",
          ],
          solution: "Q = 1.5 × 86,400 = 129,600 J per day. m = 129,600 / 199,000 = 0.651 kg. V = 0.651 / 0.807 = 0.807 L per day. A 50 L dewar would last about two months from the leak alone.",
          after: "That number goes straight into the lab's ordering plan.",
        },
      },
      { say: "Now the hazard nobody sees. Nitrogen is not poisonous, but its gas pushes out the air. Low oxygen gives no warning: no smell, no breathlessness." },
      { say: "People have died going into a room or pit to help someone who collapsed. Low oxygen takes the rescuer too. Raise the alarm; do not rush in." },
      {
        say: "In the U.S., OSHA calls air with less than 19.5% oxygen oxygen-deficient. Normal air is 20.9%. Below about 10% people can pass out within moments.",
        board: {
          title: "Oxygen after a spill (simple estimate)",
          lines: [
            "V_gas = V_liquid × 694",
            "O₂% ≈ 20.9 × (V_room − V_gas) / V_room",
            "Assumes the gas mixes evenly and none escapes",
            "Alarm: below 19.5% O₂ (OSHA, in the U.S.)",
          ],
        },
      },
      {
        solve: {
          title: "A dewar tips over in a small room",
          prompt: "A 10 L dewar spills in a closed 30 m³ room. Each liter makes 694 L of gas. Estimate the oxygen percentage with O₂% ≈ 20.9 × (V_room − V_gas)/V_room.",
          answer: 16.1,
          tolerance: 0.2,
          unit: "% O₂",
          hints: [
            "V_gas = 10 × 694 = 6,940 L = 6.94 m³.",
            "20.9 × (30 − 6.94)/30 = 20.9 × 0.769.",
          ],
          solution: "V_gas = 6.94 m³. O₂% ≈ 20.9 × 23.06/30 = 16.1%. Well below 19.5%: a real hazard. This is why such rooms get oxygen monitors and ventilation.",
          after: "The estimate is rough. Cold gas pools near the floor, so the low spots can be worse.",
        },
      },
      {
        check: {
          ask: "Why must liquid nitrogen never be put in a sealed bottle?",
          replies: ["It will freeze the bottle solid", "It boils to about 700 times its volume and the bottle can burst", "It reacts with plastic", "It becomes poisonous when sealed"],
          right: 1,
          why: "Every liter becomes about 694 L of gas. Sealed, the pressure climbs until the container bursts like a bomb. Dewars always have a loose lid or a pressure relief valve.",
        },
      },
      {
        lab: {
          title: "Liquid nitrogen at the demonstration table",
          at: 0,
          intro: "Come to the demonstration table, but stay behind the line. Ellis wears a face shield, cryo gloves and closed shoes, and has a small open dewar.",
          steps: [
            { do: "Ellis pours a little onto the steel tray", see: "It skitters across the tray in beads on a cushion of its own vapor. That is the Leidenfrost effect." },
            { do: "Ellis lowers a blown-up balloon into the dewar", see: "The balloon shrinks to a wrinkled fraction of its size. Lifted out, it swells back as it warms." },
            {
              do: "Predict the shrink",
              ask: "Treating the air as an ideal gas at constant pressure, about what fraction of its volume is left at 77 K, starting from 293 K?",
              replies: ["About 0.26", "About 0.77", "About 0.05"],
              right: 0,
              why: "At constant pressure V ∝ T, so V falls to 77/293 = 0.26. In fact some oxygen even condenses, so it shrinks a little more.",
            },
            { do: "Ellis checks the wall monitor", see: "The oxygen monitor reads 20.8%. The room's exhaust fan runs whenever the cryogen is out, and the dewar's lid is left loose." },
          ],
          record: "In your own words: list the protective gear Ellis wore, and what each one protects against.",
          after: "Never handle liquid nitrogen without training and the right gear. Watching is how you start.",
        },
      },
      {
        say: "Safety work is real paperwork. You read the safety data sheet, write a standard operating procedure, and train everyone before they touch it.",
        board: {
          title: "The rules, in short",
          lines: [
            "Face shield, cryo gloves, long sleeves, closed shoes",
            "Never seal it; use vented dewars only",
            "Ventilate; oxygen monitor where it is stored",
            "Never ride in a lift with a large dewar",
          ],
        },
      },
      { say: "This is also where you say what a physicist does not decide. The building's safety officer signs off the room, not you." },
      { say: "Then answer the manager in writing: the boil-off rate for ordering, the spill estimate for the room, and the gear and monitor you recommend." },
      {
        check: {
          ask: "A colleague plans to take a 200 L dewar up to the fourth floor in the passenger lift with him. What do you say?",
          replies: ["Fine, if he holds the lid shut", "Send it up alone, and have someone meet it on the fourth floor", "Fine, if the trip is short", "Carry it up the stairs instead"],
          right: 1,
          why: "If the lift stalls, boil-off can drop the oxygen in that small box to a deadly level. The standard rule is: the dewar rides alone, someone keeps people off, and someone meets it.",
        },
      },
      {
        explain: {
          ask: "In your own words: why is nitrogen gas dangerous though it is not toxic, and how does a lab guard against it?",
          look: ["oxygen", "displaces", "monitor", "ventilation", "warning"],
          model: "It displaces the oxygen in the air, and low oxygen gives no warning before you collapse. Labs use ventilation, oxygen monitors with alarms, vented dewars and training.",
        },
      },
      { pause: PAUSE },
      { say: "Next time we turn hot again: measuring the temperature of a glowing furnace by its light, and getting the emissivity right." },
    ],
    recap: [
      "Boil-off = heat leak ÷ latent heat. A 1.5 W leak boils about 0.8 L of liquid nitrogen a day.",
      "One liter of liquid nitrogen makes about 694 L of gas. Never seal it.",
      "Nitrogen displaces oxygen with no warning. In the U.S., air under 19.5% oxygen is oxygen-deficient.",
      "The rules: face shield and cryo gloves, vented dewars, ventilation and oxygen monitors, dewars ride lifts alone.",
    ],
    words: [
      { term: "cryogen", means: "a very cold liquefied gas, such as liquid nitrogen or helium" },
      { term: "dewar", means: "a vacuum-insulated flask for storing cryogens" },
      { term: "boil-off", means: "the cryogen lost each day as leaking heat boils it away" },
      { term: "oxygen deficiency", means: "air with too little oxygen to breathe safely; under 19.5% in the U.S." },
      { term: "Leidenfrost effect", means: "a liquid gliding on a cushion of its own vapor over a much hotter surface" },
      { term: "safety data sheet", means: "SDS, the standard document of a chemical's hazards and safe handling" },
      { term: "standard operating procedure", means: "SOP, a written step-by-step method everyone follows for a task" },
    ],
    homework: {
      deed: "Read a liquid nitrogen safety data sheet and write a one-page checklist",
      how: "Find a free safety data sheet (SDS) for liquid nitrogen from a gas supplier's website. Read sections 2 (hazards), 7 (handling and storage) and 8 (protection). Write a one-page checklist a new lab worker could follow: gear, storage, ventilation, spills and first aid. Note one thing that surprised you. Do not buy or handle liquid nitrogen yourself; this is a reading and writing task.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: "ep301-12",
    title: "On the job: reading a furnace by its light",
    minutes: 14,
    goals: [
      "Correct a radiation thermometer's reading for emissivity",
      "Explain why a two-color pyrometer is less fooled by emissivity",
      "Report a temperature with its uncertainty and its calibration",
    ],
    steps: [
      {
        say: "Last case. A steel plant's heat-treating furnace makes parts that come out too soft. Its pyrometer says 1,000 K. The quality team doubts it.",
        board: {
          title: "EP 301 · Lesson 12: Reading a furnace by its light",
          lines: [
            "The case: soft parts from a heat-treat furnace",
            "The pyrometer reads 1,000 K, set to ε = 1.00",
            "The steel's real emissivity: about 0.80",
            "Two-color pyrometers and calibration",
          ],
        },
      },
      { say: "You cannot push a thermometer into a glowing part on a moving belt. So plants read its light, using Planck, Wien and Stefan from Lesson 3." },
      { say: "A total-radiation pyrometer measures the power coming off a surface and works backward through σT⁴. It must assume an emissivity." },
      { say: "Many plant pyrometers actually read one narrow band of infrared, not the total power. The idea is the same; the correction formula changes." },
      {
        say: "If the instrument assumes ε = 1 but the steel has ε = 0.80, the steel sends less power than a blackbody at its real temperature. The reading is low.",
        board: {
          title: "The emissivity correction",
          lines: [
            "Measured power: ε σ T_true⁴ = σ T_read⁴",
            "T_true = T_read / ε^(1/4)",
            "Ignores light reflected from the hot walls",
            "Small ε errors become real kelvin errors",
          ],
        },
      },
      {
        solve: {
          title: "The furnace's true temperature",
          prompt: "A total-radiation pyrometer set to ε = 1.00 reads 1,000 K. The steel's real emissivity is 0.80. Using T_true = T_read / ε^(1/4), what is the true temperature in kelvin?",
          answer: 1057,
          tolerance: 3,
          unit: "K",
          hints: [
            "0.80^(1/4) = 0.9457.",
            "1,000 / 0.9457.",
          ],
          solution: "ε^(1/4) = 0.80^0.25 = 0.9457, so T_true = 1,000 / 0.9457 = 1,057 K. The parts are actually about 57 K hotter than the screen says.",
          after: "Now you can see the danger. Someone may have raised the setpoint to 'fix' the reading. Find out what was changed before changing anything.",
        },
      },
      {
        check: {
          ask: "The parts come out too soft. The pyrometer, set to ε = 1.00, has been reading 57 K low. What is the most likely story?",
          replies: ["The furnace is too cold, so raise the setpoint", "The furnace is hotter than shown, so the heat treatment ran wrong", "The emissivity does not matter here", "The pyrometer is broken beyond repair"],
          right: 1,
          why: "The steel is hotter than the screen says. Too hot a temper can leave steel too soft. Raising the setpoint would make it worse. Correct the emissivity setting first.",
        },
      },
      {
        say: "A clever fix: the two-color, or ratio, pyrometer. It measures the light at two nearby wavelengths and takes their ratio.",
        board: {
          title: "The two-color pyrometer",
          lines: [
            "Measures intensity at two wavelengths, λ₁ and λ₂",
            "If ε is the same at both (a 'gray' body), it cancels",
            "Less fooled by dirty windows and steam",
            "Fooled when ε changes with wavelength",
          ],
        },
      },
      {
        check: {
          ask: "A two-color pyrometer looks through a furnace window that has gone smoky, dimming both colors equally. What happens to its reading?",
          replies: ["It reads far too low","It stays about right, since the ratio is unchanged","It reads far too high","It stops working"],
          right: 1,
          why: "Dimming both wavelengths by the same factor leaves their ratio unchanged. That is the big advantage of ratio pyrometers in dusty, steamy plants.",
        },
      },
      {
        lab: {
          title: "A lamp, a blackbody and a spectrometer",
          at: 1,
          intro: "Come to the optical table. Ellis has a small blackbody calibration source, a tungsten lamp on a dimmer, and a fiber spectrometer.",
          steps: [
            { do: "Point the spectrometer at the blackbody set to 1,500 K", see: "A smooth hump rises through the red into the near infrared and runs off the edge of the sensor near 1.1 µm." },
            {
              do: "Find the peak",
              ask: "Where should Wien's law put the peak of a 1,500 K blackbody?",
              replies: ["About 1.93 µm, beyond this sensor's range", "About 580 nm, in the yellow", "About 9.7 µm"],
              right: 0,
              why: "λ_max = 2,898 µm·K / 1,500 K = 1.93 µm. The silicon sensor only reaches about 1.1 µm, so we see the rising side of the hump, not the top.",
            },
            { do: "Turn the lamp up and watch its spectrum", see: "As the dimmer rises the curve grows taller and its blue end climbs fastest. The ratio of two colors tracks the temperature." },
            { do: "Compare the lamp with the calibration source", see: "Ellis uses the blackbody's known curve to correct the spectrometer's response, then fits the lamp's curve. Its color temperature comes out near 2,800 K." },
          ],
          record: "In your own words: why does a calibration source with a known temperature matter?",
          after: "Every trustworthy thermometer traces back to a standard like that one.",
        },
      },
      { say: "Calibration is the professional's word for honesty. In the U.S., labs trace their temperatures to NIST, which realizes the international scale ITS-90." },
      { say: "So the plant's pyrometer should be checked against a calibrated blackbody source on a schedule, and its emissivity setting written in the procedure." },
      { say: "And do not stop at the instrument. Ask which parts were made while the reading was wrong, and whether they need testing before they ship." },
      { say: "Two more checks a careful engineer adds: a hardness test on sample parts after the fix, and a written change record so the next shift knows." },
      {
        say: "Then report it. A plant manager needs the cause, the fix and how sure you are. A temperature without its uncertainty is half a number.",
        board: {
          title: "The report to the plant",
          lines: [
            "Finding: emissivity set to 1.00; steel is about 0.80",
            "True temperature ~1,057 K, not 1,000 K",
            "Fix: set ε = 0.80, or use a two-color pyrometer",
            "Check: calibrate yearly against a blackbody source",
          ],
        },
      },
      {
        solve: {
          title: "How far does an emissivity error reach?",
          prompt: "Suppose the steel's emissivity is really 0.75, not 0.80. With the same 1,000 K reading at ε = 1.00, what is the true temperature, T_true = 1,000 / ε^(1/4), in kelvin?",
          answer: 1074,
          tolerance: 3,
          unit: "K",
          hints: [
            "0.75^(1/4) = 0.9306.",
            "1,000 / 0.9306 ≈ 1,074.6.",
          ],
          solution: "0.75^0.25 = 0.9306, so T_true = 1,000/0.9306 = 1,075 K. A 0.05 change in ε moves the answer about 17 K. That spread belongs in your uncertainty.",
          after: "This is how you put an honest error bar on the answer: try the plausible range of each input.",
        },
      },
      {
        note: {
          prompt: "Write the four-line report you would send the plant manager, with the true temperature and its uncertainty.",
          example: "Cause: ε set to 1.00. True T ≈ 1,057 ± 20 K. Fix: ε = 0.80, then recheck the parts. Calibrate yearly.",
        },
      },
      { pause: PAUSE },
      { say: "That closes Unit 3. In Unit 4 you run a real thermal project of your own, from plan to finished report, at your kitchen table." },
    ],
    recap: [
      "A radiation thermometer must assume an emissivity. T_true = T_read / ε^(1/4) when it was set to 1.",
      "Reading a 0.80-emissivity surface as a blackbody makes 1,057 K look like 1,000 K.",
      "A two-color pyrometer cancels emissivity when it is the same at both wavelengths.",
      "Trustworthy temperatures trace to a calibration standard and come with an uncertainty.",
    ],
    words: [
      { term: "pyrometer", means: "an instrument that measures a hot object's temperature from the light it gives off" },
      { term: "two-color pyrometer", means: "a pyrometer that uses the ratio of light at two wavelengths, so gray emissivity cancels" },
      { term: "gray body", means: "a surface whose emissivity is the same at every wavelength" },
      { term: "calibration", means: "checking an instrument against a standard of known value" },
      { term: "traceability", means: "an unbroken chain of calibrations linking a reading to a national standard" },
      { term: "ITS-90", means: "the International Temperature Scale of 1990, the official practical temperature scale" },
    ],
    homework: {
      deed: "Write a one-page uncertainty note for a temperature you measure",
      how: "Measure a temperature at home two ways: for example a pan of warm water with a kitchen probe and with a phone-paired or infrared thermometer if you have one, or your oven's dial against an oven thermometer read through the window. Keep any water below scalding and use oven mitts near the oven. Record both readings three times. Write a one-page note: the best value, the spread, which instrument you trust more and why, and how you would calibrate it (an ice-water bath at 0 °C is a simple standard).",
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: "ep301-13",
    title: "Your project: planning a cooling experiment",
    minutes: 13,
    goals: [
      "Turn a kitchen question into a testable physics question",
      "Predict a cooling time constant from mass, heat capacity and heat loss",
      "Write a safe plan with what you change, what you keep the same and what you record",
    ],
    steps: [
      {
        say: "Unit 4 is your own project, four lessons long, done at home. You will measure how a mug of hot water loses heat, and what a lid is worth.",
        board: {
          title: "EP 301 · Lesson 13: Plan the project",
          lines: [
            "Question: how fast does a hot mug cool, and does a lid help?",
            "13 plan · 14 measure · 15 check · 16 report",
            "Tools: a mug, a kitchen thermometer, a timer, a sheet",
            "Physics: heat capacity, heat loss, entropy",
          ],
        },
      },
      { say: "It sounds small. It is a real thermal measurement, the same kind engineers run on a battery pack or a building. And you will finish it." },
      { say: "You need nothing special: a mug, a kitchen thermometer, a phone timer, a kitchen scale if you have one, and a free spreadsheet." },
      {
        say: "The model is Newton's law of cooling. The hotter the mug is above the room, the faster it loses heat. That gives an exponential fall.",
        board: {
          title: "Newton's law of cooling",
          lines: [
            "m c dT/dt = −hA (T − T_room)",
            "T − T_room = (T₀ − T_room) e^(−t/τ)",
            "τ = m c / (hA)   (the time constant)",
            "hA lumps convection, radiation and evaporation",
          ],
        },
      },
      { say: "The time constant τ is the one number your project measures. After τ, the mug has lost 63% of its temperature gap to the room." },
      { say: "hA is the heat lost per second for each kelvin above the room. It bundles three things you know: convection, radiation, and evaporation off the top." },
      {
        solve: {
          title: "Predict the time constant",
          prompt: "Your mug holds 300 g of water, c = 4.18 J/(g K). Guess its total heat loss coefficient at hA = 0.60 W/K. Predict τ = m c / (hA), in minutes.",
          answer: 34.8,
          tolerance: 0.3,
          unit: "minutes",
          hints: [
            "m c = 300 × 4.18 = 1,254 J/K.",
            "τ = 1,254 / 0.60 = 2,090 s. Divide by 60.",
          ],
          solution: "m c = 1,254 J/K. τ = 1,254 / 0.60 = 2,090 s = 34.8 minutes. Your data will tell you if 0.60 W/K was a good guess. Writing the prediction down first keeps you honest.",
          after: "Good. Write that prediction at the top of your plan, before you take any data.",
        },
      },
      {
        say: "A good plan names three kinds of variable. What you change on purpose, what you keep the same, and what you record.",
        board: {
          title: "Your variables",
          lines: [
            "Change: lid on, or lid off",
            "Keep the same: mug, 300 g of water, start near 70 °C, spot",
            "Record: water temperature every 2 minutes for 40 minutes",
            "Also record: room temperature, start and end",
          ],
        },
      },
      {
        check: {
          ask: "For a fair test of the lid, which of these must you keep the same between the two runs?",
          replies: ["The color of your notebook", "The amount of water and its starting temperature", "Which hand holds the timer", "The day of the week"],
          right: 1,
          why: "Mass and starting temperature change τ and the gap to the room. If they differ between runs, you cannot tell the lid's effect from theirs.",
        },
      },
      { say: "Safety is part of the plan, not an afterthought. Water at 70 °C can scald. Never use boiling water for this, and never carry a full mug over a person." },
      { say: "Put the mug where nobody will knock it, keep children and pets away, and use mitts to pour. A burn is never worth a data point." },
      {
        lab: {
          title: "A two-minute pilot run",
          at: 0,
          intro: "Come to the demonstration table. Ellis has a mug of water near 70 °C, a digital kitchen probe and a phone timer. Before any real run, test the method.",
          steps: [
            { do: "Dip the probe and read it at once", see: "The display climbs: 41, 58, 66, 69 °C, then holds. The probe needs about ten seconds to catch up with the water." },
            { do: "Read it at the top and at the bottom without stirring", see: "The top reads about 1 °C warmer than the bottom. Warm water rises, so the mug is not quite one temperature." },
            {
              do: "Decide on the method",
              ask: "What should your plan say about each reading?",
              replies: ["Stir gently, put the probe mid-depth, wait 10 s, then read", "Read the instant the probe touches", "Read only the top of the water"],
              right: 0,
              why: "Stirring evens out the layers, a fixed depth makes the readings comparable, and waiting lets the probe settle. A pilot run finds problems like this cheaply.",
            },
          ],
          record: "Write down one problem the pilot run found and how your plan fixes it.",
          after: "Every real experiment starts with a pilot. It costs two minutes and saves the whole run.",
        },
      },
      { say: "Last, uncertainty. A kitchen probe is often good to about ±1 °C. Write that in the plan, and plan to check it in ice water, which sits at 0 °C." },
      { say: "If it reads 1 °C in ice water, subtract 1 °C from every reading. That is a calibration, the same idea the furnace needed in Lesson 12." },
      {
        say: "Your plan fits on one page. Write it like the plans you met in Unit 3: question, prediction, method, safety, and what you will report.",
        board: {
          title: "The one-page plan",
          lines: [
            "Question and prediction (τ ≈ 35 min with no lid)",
            "Equipment and method, with the pilot's fixes",
            "Safety: below 75 °C, mitts, steady table",
            "Data sheet: time, T, notes; room T",
          ],
        },
      },
      {
        check: {
          ask: "Why write your predicted τ down before you measure anything?",
          replies: ["So you can change it later to match", "So the data can truly test it, without hindsight bending it", "Because the thermometer needs it", "It does not matter when you write it"],
          right: 1,
          why: "A prediction written first is a real test. One written afterward always seems to fit. Scientists preregister studies for exactly this reason.",
        },
      },
      {
        note: {
          prompt: "Write your project question in one sentence, and your predicted time constant with the numbers you used.",
          example: "Does a lid slow the cooling of 300 g of water? Prediction: τ ≈ 35 min without, longer with.",
        },
      },
      { pause: PAUSE },
      { say: "For homework, write the plan and run the ice-water check. Next lesson you take the real data." },
    ],
    recap: [
      "Newton's law of cooling: T − T_room falls as e^(−t/τ), with τ = m c/(hA).",
      "A fair test changes one thing (the lid) and keeps mass, start temperature, mug and place the same.",
      "Write the prediction before the data, and run a short pilot to find problems with the method.",
      "Safety belongs in the plan: water below 75 °C, mitts, a steady table, no boiling water.",
    ],
    words: [
      { term: "Newton's law of cooling", means: "heat loss proportional to the temperature gap, giving an exponential fall" },
      { term: "time constant", means: "τ, the time for a gap to shrink to 1/e, about 37%, of its start" },
      { term: "heat loss coefficient", means: "hA, the heat lost per second for each kelvin above the room, in W/K" },
      { term: "pilot run", means: "a short trial to test a method before the real experiment" },
      { term: "control variable", means: "something kept the same so it cannot explain the result" },
    ],
    homework: {
      deed: "Write your one-page cooling plan and check your thermometer in ice water",
      how: "Write a one-page plan: the question, your predicted τ (with m, c and hA), the method with the pilot's fixes, the safety rules and a blank data table (time, temperature, notes). Then fill a glass with ice and a little cold water, stir for a minute, and read your thermometer: it should read 0 °C. Note the offset. Use tap-hot or kettle water cooled below 75 °C later, never boiling.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: "ep301-14",
    title: "Your project: taking the cooling data",
    minutes: 13,
    goals: [
      "Run the two trials and record clean data",
      "Find τ from a straight-line plot of ln(T − T_room) against time",
      "Use your τ to predict a later temperature",
    ],
    steps: [
      {
        say: "Today you do it. Two runs, lid off and lid on, forty minutes each. Then the spreadsheet turns forty readings into one number.",
        board: {
          title: "EP 301 · Lesson 14: Take the data",
          lines: [
            "Run 1: no lid · Run 2: lid on, same everything else",
            "Read every 2 minutes for 40 minutes",
            "Plot ln(T − T_room) against t",
            "Slope = −1/τ",
          ],
        },
      },
      { say: "Start the timer when the first reading is taken, not when you pour. Write the room temperature first and last. Note anything odd as it happens." },
      { say: "Stir, wait ten seconds, read, write. The same steps every time. A steady routine is what makes forty readings comparable." },
      { say: "If you miss a reading, leave the gap. Never guess a number to fill it in. An honest gap costs nothing; a made-up point can ruin the fit." },
      {
        say: "Set up the spreadsheet before you pour, so you can type as you go.",
        board: {
          title: "The spreadsheet",
          lines: [
            "A: time (min) · B: T (°C) · C: notes",
            "D: gap = B − T_room",
            "E: =LN(D2), filled down",
            "Slope of E against A: =SLOPE(E2:E22, A2:A22)",
          ],
        },
      },
      {
        lab: {
          title: "Ellis's no-lid run",
          at: 0,
          intro: "Come to the demonstration table. Ellis started a no-lid run twenty minutes ago, room at 20 °C. Read the next points off the probe with me.",
          steps: [
            { do: "Read the first entries on the sheet", see: "t = 0: 70.0 °C. t = 10 min: 58.7 °C. t = 20 min: 50.0 °C. Each ten minutes the drop gets a little smaller." },
            { do: "Take the 30-minute reading", see: "After stirring and waiting ten seconds, the probe reads 43.3 °C. Ellis writes it down with the time." },
            {
              do: "Find the gap to the room",
              ask: "At t = 20 min the water is 50.0 °C and the room 20 °C. What is ln(T − T_room)?",
              replies: ["ln 30 = 3.40", "ln 50 = 3.91", "ln 20 = 3.00"],
              right: 0,
              why: "The gap is 50 − 20 = 30 K, and ln 30 = 3.40. Plot the log of the gap, not the log of the temperature itself.",
            },
          ],
          record: "Copy Ellis's four readings into your notebook and compute ln(T − T_room) for each.",
          after: "Real data, real gaps between points. Now let the straight line find τ.",
        },
      },
      {
        say: "Why a log plot? Take the log of the cooling law and the exponential becomes a straight line. A straight line is easy to fit and easy to judge.",
        board: {
          title: "Straightening the curve",
          lines: [
            "ln(T − T_room) = ln(T₀ − T_room) − t/τ",
            "y = ln(gap),  x = t,  slope = −1/τ",
            "Spreadsheet: =SLOPE(y range, x range)",
            "τ = −1 / slope",
          ],
        },
      },
      {
        check: {
          ask: "Your log plot is a straight line with slope −0.025 per minute. What is τ?",
          replies: ["0.025 minutes", "40 minutes", "25 minutes", "−40 minutes"],
          right: 1,
          why: "τ = −1/slope = −1/(−0.025 per min) = 40 minutes. Keep the units: the slope is per minute, so τ comes out in minutes.",
        },
      },
      {
        solve: {
          title: "τ from two readings",
          prompt: "Room 20 °C. At t = 0 the water is 70 °C (gap 50 K). At t = 20 min it is 50 °C (gap 30 K). From gap = gap₀ e^(−t/τ), find τ in minutes.",
          answer: 39.15,
          tolerance: 0.2,
          unit: "minutes",
          hints: [
            "e^(−20/τ) = 30/50, so 20/τ = ln(50/30).",
            "ln(50/30) = 0.5108. τ = 20 / 0.5108.",
          ],
          solution: "30/50 = e^(−20/τ), so τ = 20/ln(5/3) = 20/0.5108 = 39.2 minutes. Longer than the 35-minute prediction, so the real hA is smaller: 1,254 J/K ÷ 2,349 s = 0.53 W/K.",
          after: "Two points give a τ. All your points, fitted, give a better one with a spread you can quote.",
        },
      },
      { say: "Notice what that did: the data corrected your guess. hA came out 0.53 W/K, not 0.60. That is the point of measuring." },
      { say: "That is not a failure of the prediction. It is the prediction doing its job: it gave you something to be wrong about, and now you know more." },
      {
        solve: {
          title: "Predict a later reading",
          prompt: "With τ = 39.15 min, room 20 °C and a start of 70 °C, predict the temperature at t = 30 min using T = T_room + (T₀ − T_room) e^(−t/τ).",
          answer: 43.2,
          tolerance: 0.2,
          unit: "°C",
          hints: [
            "t/τ = 30/39.15 = 0.766, and e^(−0.766) = 0.465.",
            "T = 20 + 50 × 0.465.",
          ],
          solution: "e^(−30/39.15) = e^(−0.766) = 0.465. T = 20 + 50 × 0.465 = 43.2 °C. Ellis read 43.3 °C at 30 minutes. A prediction that lands within the thermometer's error is a model that works.",
        },
      },
      {
        say: "Now the lid run. Same mug, same 300 g, same start near 70 °C, same spot. Only the lid changes. Then fit it the same way.",
        board: {
          title: "Compare the runs",
          lines: [
            "No lid: τ ≈ 39 min → hA ≈ 0.53 W/K",
            "Lid on: fit your own τ, find your own hA",
            "Lid's effect: 1 − hA_lid / hA_open",
            "Keep both sheets; you will check them next time",
          ],
        },
      },
      {
        check: {
          ask: "With the lid on, your τ comes out 55 minutes instead of 39. By about how much did the lid cut the heat loss coefficient hA?",
          replies: ["About 10%", "About 29%", "About 55%", "About 71%"],
          right: 1,
          why: "hA = m c / τ, so hA scales as 1/τ. 1 − 39/55 = 0.29. The lid cut the heat loss by about 29%, mostly by stopping evaporation from the surface.",
        },
      },
      { say: "Back up your sheet and your photos of the thermometer. A result you cannot show is a story, not data." },
      { say: "If the lid run starts warmer or colder than 70 °C, that is fine. τ does not depend on the starting temperature, only the gap's rate of shrinking." },
      {
        explain: {
          ask: "In your own words: why does plotting ln(T − T_room) against time give a straight line, and what does its slope tell you?",
          look: ["exponential", "log", "straight", "slope", "time constant"],
          model: "The gap falls exponentially, and the log of an exponential is a straight line in time. The slope is −1/τ, so a steeper line means faster cooling.",
        },
      },
      { pause: PAUSE },
      { say: "Your homework is both runs, in real life. Next time we check the result hard and make it better." },
    ],
    recap: [
      "Record every reading with its time, the room temperature first and last, and leave missed points blank.",
      "ln(T − T_room) against t is a straight line with slope −1/τ. In a spreadsheet, =SLOPE gives it.",
      "From τ you get hA = m c/τ and can predict any later temperature.",
      "Compare the two runs by hA: the lid's effect is 1 − hA_lid / hA_open.",
    ],
    words: [
      { term: "linearize", means: "transform data, such as by taking a log, so a curve becomes a straight line" },
      { term: "slope", means: "how much y changes per unit of x on a line; here −1/τ" },
      { term: "data sheet", means: "the table where every reading is written as it is taken" },
      { term: "fit", means: "the best line or curve through a set of data points" },
    ],
    homework: {
      deed: "Run both cooling trials and fit τ for each in a spreadsheet",
      how: "Pour 300 g of hot water (below 75 °C, never boiling, using mitts) into your mug on a steady table. Record the temperature every 2 minutes for 40 minutes, stirring and waiting 10 s each time. Repeat with the lid on, starting at the same temperature. In a free spreadsheet, add a column for ln(T − T_room), use =SLOPE to get each slope, and compute τ and hA = m c/τ. Save the sheet and a photo of your setup.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: "ep301-15",
    title: "Your project: checking and improving the result",
    minutes: 13,
    goals: [
      "Read the residuals of a fit to see where the simple model fails",
      "Split the heat loss into radiation and the rest, with Stefan–Boltzmann",
      "Put an honest uncertainty on τ and fix one weakness in the method",
    ],
    steps: [
      {
        say: "You have a τ. Now try to break it. A result that has survived honest checking is worth far more than one that was never questioned.",
        board: {
          title: "EP 301 · Lesson 15: Check and improve",
          lines: [
            "Residuals: data minus fit",
            "How much is radiation? 4εσT³A",
            "Uncertainty: repeat runs and the spread",
            "Fix one weakness, then run again",
          ],
        },
      },
      { say: "First check: the residuals. For each point, subtract the line's value from your data. Plot them against time. They should scatter, not curve." },
      { say: "A good habit: plot the residuals before you trust any fit. A pattern in them is the data telling you what your model left out." },
      {
        say: "If the early residuals sit above the line and the middle ones below, the cooling is not quite one exponential. That is real physics showing.",
        board: {
          title: "Why the curve bends",
          lines: [
            "Evaporation grows fast with temperature",
            "Radiation goes as T⁴, not linearly",
            "So hA is larger when the water is hottest",
            "The lid removes most of the evaporation",
          ],
        },
      },
      {
        check: {
          ask: "Your no-lid residuals curve: the fit is too slow at first and too fast later. What is the most likely cause?",
          replies: ["The thermometer is broken", "Evaporation is strongest when the water is hottest", "The room got colder", "The mug's mass changed"],
          right: 1,
          why: "Evaporation's rate climbs steeply with water temperature, so the hot start loses heat faster than a single τ allows. If the lid run fits better, that confirms it.",
        },
      },
      {
        say: "Second check: compare with physics you can compute. For a small gap, radiation acts like a heat loss coefficient of 4εσT³ per square meter.",
        board: {
          title: "Radiation's share",
          lines: [
            "h_rad ≈ 4 ε σ T_mean³",
            "T_mean ≈ 310 K, between water and room; ε ≈ 0.95",
            "h_rad ≈ 6.4 W/(m² K)",
            "Mug's surface ≈ 0.030 m² → 0.19 W/K",
          ],
        },
      },
      {
        solve: {
          title: "How much of the loss is radiation?",
          prompt: "Your measured no-lid hA is 0.534 W/K. Radiation alone gives 4εσT³A = 0.193 W/K. What percentage of the total heat loss coefficient is radiation?",
          answer: 36.1,
          tolerance: 0.6,
          unit: "%",
          hints: [
            "Divide the radiation part by the total.",
            "0.193 / 0.534 = 0.361.",
          ],
          solution: "0.193 / 0.534 = 0.361, so radiation is about 36% of the loss. The other 64% is convection to the air and evaporation from the open surface. A shiny, low-emissivity mug would cut the radiation part.",
          after: "That is a physics check on a kitchen result, and it holds together. Now you understand your number, not just measure it.",
        },
      },
      {
        lab: {
          title: "A thermal camera on two mugs",
          at: 0,
          intro: "Come to the demonstration table. Ellis has two mugs of 70 °C water, one with a lid and one without, and a small thermal camera.",
          steps: [
            { do: "Look at the open mug through the camera", see: "The water's surface glows brightest. Hold the back of your hand above it: warm, damp air is rising, carrying heat away." },
            { do: "Look at the lidded mug", see: "The lid is warm but dimmer than the open water. Above it, your hand feels no damp air. The mug's sides look about the same as the open one's." },
            {
              do: "Explain the difference",
              ask: "What does the camera suggest the lid mostly stops?",
              replies: ["Evaporation and the warm, moist air rising off the water", "Radiation from the mug's sides", "Heat flowing into the table"],
              right: 0,
              why: "The sides are the same in both, so their radiation and convection match. The difference is the open surface: evaporation and the plume of warm air above it.",
            },
          ],
          record: "In your own words: which part of the heat loss did the lid remove, and what is your evidence?",
          after: "Your fit and this picture tell the same story. Two kinds of evidence agreeing is what makes a result strong.",
        },
      },
      { say: "Third check: uncertainty. One run gives one τ. Run the no-lid trial again on another day and you will get a slightly different one." },
      { say: "That difference is not a mistake. It is the honest size of your measurement's wobble, and it belongs in your result." },
      {
        solve: {
          title: "The heat lost at the start",
          prompt: "With m c = 1,254 J/K and τ = 2,349 s, how much power is the mug losing when it is 50 K above the room? Use P = m c × gap / τ.",
          answer: 26.7,
          tolerance: 0.3,
          unit: "W",
          hints: [
            "P = hA × gap, and hA = m c / τ = 1,254 / 2,349 = 0.534 W/K.",
            "0.534 × 50.",
          ],
          solution: "hA = 1,254/2,349 = 0.534 W/K. P = 0.534 × 50 = 26.7 W. About the power of a small light bulb, lost from one mug at the start, falling as it cools.",
        },
      },
      {
        say: "With two or three runs, quote the mean and the spread. If the runs differ by more than the lid's effect, you cannot yet claim the lid works.",
        board: {
          title: "Honest uncertainty",
          lines: [
            "Repeat the run: e.g. 39.2, 41.0, 38.5 min",
            "Mean 39.6 min; spread about ±1.3 min",
            "Lid effect (55 vs 39.6 min) ≫ spread: real",
            "Write down what you changed, and why",
          ],
        },
      },
      {
        check: {
          ask: "Your three no-lid runs gave τ = 39, 47 and 33 minutes, and the lid run gave 44 minutes. What can you honestly conclude?",
          replies: ["The lid clearly helps", "The spread is too big to tell; tighten the method and repeat", "The lid makes it cool faster", "Newton's law is wrong"],
          right: 1,
          why: "A ±7 minute spread swamps the difference. Find the cause, such as a draft, a different start temperature or a different water mass, fix it, and run again.",
        },
      },
      { say: "Then improve one thing. Weigh the water on a kitchen scale instead of guessing. Shield the mug from a draft. Then run it again and compare." },
      { say: "Keep your old runs too. Showing the result before and after a fix is better evidence than the fixed run alone." },
      { say: "Change one thing at a time. Change three at once and you will never know which one helped. This is the rule in every lab and every codebase." },
      {
        note: {
          prompt: "Write the one weakness you found in your method, how you fixed it, and how much your τ changed after the fix.",
          example: "Draft from a window: moved the mug. τ went from 36 to 39 min and the runs agreed within 1 min.",
        },
      },
      { pause: PAUSE },
      { say: "Next time you finish: the entropy your mug made, a one-page report, and how to tell people about the work." },
    ],
    recap: [
      "Residuals that curve show where the model is too simple: here evaporation and radiation grow faster than linearly.",
      "Radiation acts like 4εσT³A ≈ 0.19 W/K for a mug, about 36% of the measured 0.53 W/K.",
      "Repeat runs give a mean and a spread. A difference smaller than the spread is not yet a result.",
      "Fix one weakness at a time, rerun, and write down what changed and why.",
    ],
    words: [
      { term: "residual", means: "the difference between a data point and the fitted model" },
      { term: "systematic error", means: "an error that pushes every reading the same way, like a draft or an offset" },
      { term: "random error", means: "scatter that changes from reading to reading" },
      { term: "thermal camera", means: "a camera that images infrared light to show surface temperatures" },
      { term: "repeatability", means: "how closely the same measurement agrees when it is done again" },
    ],
    homework: {
      deed: "Repeat one cooling run, find the spread and fix one flaw in the method",
      how: "Look at your two runs' residuals in the spreadsheet (data minus the fitted line) and write what you see. Repeat the no-lid run with one improvement: weigh the water on a kitchen scale, move away from drafts, or keep the probe depth fixed. Compute the mean τ and the spread of your no-lid runs. Write three sentences: is the lid's effect bigger than the spread? Keep the water below 75 °C.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: "ep301-16",
    title: "Your project: the report, the entropy and what is next",
    minutes: 14,
    goals: [
      "Compute the total entropy your cooling mug produced",
      "Write a short project summary a stranger can trust",
      "Name the project on a résumé and in an interview, and choose what to learn next",
    ],
    steps: [
      {
        say: "Last lesson. You finish the project and show it. First, one more piece of physics: the entropy your mug made while it cooled.",
        board: {
          title: "EP 301 · Lesson 16: Finish and show",
          lines: [
            "The entropy your mug made",
            "A one-page report",
            "A résumé line and an interview answer",
            "What to learn next",
          ],
        },
      },
      { say: "This ties the course together. Lesson 1 said heat flows hot to cold because total entropy rises. Your mug did exactly that. Now count it." },
      {
        say: "The water's entropy falls as it cools: m c ln(T₂/T₁), in kelvin. The room takes in the heat Q at its own temperature and gains Q/T_room.",
        board: {
          title: "Entropy of a cooling mug",
          lines: [
            "ΔS_water = m c ln(T₂/T₁)   (negative)",
            "Q = m c (T₁ − T₂),  ΔS_room = Q / T_room",
            "ΔS_total = ΔS_water + ΔS_room > 0",
            "70 °C → 30 °C, room 20 °C, m c = 1,254 J/K",
          ],
        },
      },
      {
        solve: {
          title: "Entropy produced by your mug",
          prompt: "300 g of water (m c = 1,254 J/K) cools from 70 °C (343.15 K) to 30 °C (303.15 K) in a 20 °C (293.15 K) room. Find the total entropy produced, ΔS_water + ΔS_room, in J/K.",
          answer: 15.7,
          tolerance: 0.2,
          unit: "J/K",
          hints: [
            "ΔS_water = 1,254 × ln(303.15/343.15) = 1,254 × (−0.1239) = −155.4 J/K.",
            "Q = 1,254 × 40 = 50,160 J. ΔS_room = 50,160/293.15 = 171.1 J/K. Add them.",
          ],
          solution: "ΔS_water = 1,254 ln(303.15/343.15) = −155.4 J/K. Q = 50,160 J, so ΔS_room = 50,160/293.15 = +171.1 J/K. Total = +15.7 J/K. Positive, as the second law demands: the cooling cannot run backward.",
          after: "That is the second law, measured at your own kitchen table. 15.7 J/K of entropy that will never come back.",
        },
      },
      {
        check: {
          ask: "The water's entropy fell by 155 J/K. Why doesn't that break the second law?",
          replies: ["Because water is special", "The room gained more, 171 J/K, so the total rose", "The second law only applies to gases", "Because the lid was off"],
          right: 1,
          why: "The second law is about the total. A system's entropy can fall if its surroundings gain more. Heat leaving a hot object always adds more entropy to the colder room than it takes away.",
        },
      },
      {
        say: "Now the report. One page, in this order. A stranger should be able to repeat your work from it and judge how far to trust it.",
        board: {
          title: "The one-page report",
          lines: [
            "Question · Method (with the pilot's fixes)",
            "Result: τ with its spread; hA; the lid's effect",
            "Checks: residuals, radiation's share, repeats",
            "Meaning, limits, and the entropy produced",
          ],
        },
      },
      { say: "Lead the summary with the result, the way your Unit 3 emails did. The detail goes below it for anyone who wants it." },
      { say: "And say the limits plainly: a kitchen thermometer, one mug, one room. Limits stated up front make readers trust the rest more, not less." },
      {
        code: {
          title: "Project summary",
          kind: "write",
          prompt: "Write a short summary of your cooling project for the top of your report: the question, the method, the main result with its uncertainty, and what it means.",
          starter: "",
          tests: [
            { name: "80 to 180 words", words: [80, 180] },
            { name: "Two or more paragraphs", paragraphs: [2, null] },
            { name: "Gives the time constant in minutes", uses: "\\d+(\\.\\d+)?\\s*(±|\\+/-|plus or minus)?\\s*\\d*(\\.\\d+)?\\s*min", flags: "i" },
            { name: "Gives an uncertainty or spread", uses: "±|\\+/-|plus or minus|spread|uncertain", flags: "i" },
            { name: "Says what the lid did", uses: "lid", flags: "i" },
            { name: "Mentions heat loss or entropy", uses: "heat loss|entropy|hA", flags: "i" },
          ],
          hints: [
            "First paragraph: the question and what you found, with numbers: τ with its spread, and the lid's effect.",
            "Second paragraph: how you measured it in one or two sentences, one check you made, and one limit of the result.",
          ],
          solution: "I measured how quickly a mug of hot water cools and how much a lid slows it. Without a lid, 300 g of water had a cooling time constant of 39.6 ± 1.3 min, a heat loss coefficient of 0.53 W/K. With a lid, τ rose to 55 min: the lid cut heat loss by about 29%, mostly by stopping evaporation.\n\nI recorded the temperature every 2 minutes for 40 minutes in three no-lid runs and one lid run, and fitted ln(T − T_room) against time. Radiation explains about 36% of the open mug's loss. Cooling from 70 °C to 30 °C produced about 16 J/K of entropy. The main limits are a ±1 °C thermometer and drafts in the room.",
          review: "The result first, with numbers and an uncertainty; then a brief method, a check and an honest limit.",
          after: "That is a summary a stranger could trust. Clear, numbered, and honest about its limits.",
        },
      },
      {
        say: "On a résumé, name what you did, the skills, and a number. In an interview, tell it as a story: the question, what you did, what you found.",
        board: {
          title: "Telling people about it",
          lines: [
            "Résumé: 'Measured heat loss of a mug by fitting cooling",
            "  data (τ = 39.6 ± 1.3 min); a lid cut loss 29%'",
            "Interview: the question, the method, a problem you fixed",
            "Share: the report and the spreadsheet as a link",
          ],
        },
      },
      { say: "Put the report and the spreadsheet in one shared folder. A link to real data is a portfolio piece. Few applicants can show one." },
      {
        check: {
          ask: "An interviewer asks about a project. Which answer shows the most skill?",
          replies: ["'I did a cooling experiment once'", "'My first runs disagreed, I found a draft, fixed it, and the spread fell to ±1.3 minutes'", "'I used a thermometer'", "'It was a class assignment'"],
          right: 1,
          why: "It names a real problem, what you did about it and a measured result. Interviewers look for how you handle things that go wrong, not just that you followed steps.",
        },
      },
      { say: "Where next? EP 302 gives you the math for heat flow in space and time. EP 303 is measurement itself, which you just practiced." },
      { say: "To read: Daniel Schroeder's An Introduction to Thermal Physics is the clearest book for this course. MIT OpenCourseWare's 8.044 is free." },
      { say: "And keep measuring. A battery charging, a cold drink warming, a room after the heat goes off: every one is the same physics." },
      {
        explain: {
          ask: "In your own words: what did this whole class teach you about why heat flows, and how did your mug show it?",
          look: ["microstates", "entropy", "hot", "cold", "total"],
          model: "Heat flows from hot to cold because that raises the total number of microstates, the total entropy. My mug lost entropy, but the room gained more, about 16 J/K overall.",
        },
      },
      { pause: PAUSE },
      { say: "That is EP 301. You counted microstates, used the Boltzmann factor at work, and measured the second law at home. Well done. It is yours to keep." },
    ],
    recap: [
      "Cooling 300 g of water from 70 °C to 30 °C in a 20 °C room produces about 16 J/K of entropy: the second law, measured.",
      "A report leads with the result and its uncertainty, then gives the method, the checks and the limits.",
      "On a résumé, name the skill and a number; in an interview, tell the problem you hit and how you fixed it.",
      "Next: EP 302 for the math, EP 303 for measurement, and Schroeder's An Introduction to Thermal Physics.",
    ],
    words: [
      { term: "entropy produced", means: "the total entropy rise of a system and its surroundings in an irreversible process" },
      { term: "project summary", means: "a short paragraph at the top of a report giving the result first" },
      { term: "uncertainty", means: "the range around a result within which the true value likely lies" },
      { term: "portfolio", means: "a collection of finished work you can show others" },
    ],
    homework: {
      deed: "Finish your one-page cooling report, résumé line and spoken answer",
      how: "Write your one-page report: question, method, result with spread, the lid's effect, your checks, the entropy produced and the limits. Put the summary paragraph at the top. Add one résumé line with a number in it. Then record yourself (a phone voice memo is fine) answering 'Tell me about a project' in under one minute. Share the report and spreadsheet with one person and ask them one question about it.",
      link: "https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/",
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
  {
    ask: "One mole of ideal gas expands freely into a vacuum until its volume doubles. No heat flows. What is its entropy change?",
    replies: ["Zero, since Q = 0", "Negative, since it did no work", "R ln 2 ≈ 5.76 J/K", "k ln 2 ≈ 9.6 × 10⁻²⁴ J/K"],
    right: 2,
    why: "ΔS = nR ln(V₂/V₁) = R ln 2 = 5.76 J/K for one mole. Q/T gives ΔS only along a reversible path; a free expansion is irreversible. k ln 2 would be for a single molecule.",
  },
  {
    ask: "Hydrogen's n = 2 level has 8 states and its ground level has 2. A student finds N₂/N₁ from e^(−ΔE/kT) alone and leaves out the degeneracies. What is wrong?",
    replies: ["The answer is four times too small", "The answer is four times too large", "Nothing; degeneracy cancels in a ratio", "The exponent should be e^(+ΔE/kT)"],
    right: 0,
    why: "N₂/N₁ = (g₂/g₁) e^(−ΔE/kT), and g₂/g₁ = 8/2 = 4. Dropping that factor leaves the ratio four times too small.",
  },
  {
    ask: "A furnace reads 1,200 °C. A student puts T = 1,200 into Wien's law and Stefan–Boltzmann. What is the error?",
    replies: ["None; both laws use Celsius", "Wien needs Fahrenheit", "Only Stefan–Boltzmann needs kelvin", "Both need kelvin: T = 1,473 K"],
    right: 3,
    why: "Every thermal-physics formula uses absolute temperature. 1,200 °C is 1,473 K. Using 1,200 puts the peak 23% too long and the T⁴ power far too low.",
  },
  {
    ask: "A heat pump maker claims a COP of 18 heating a 20 °C house when it is 0 °C outside. What is the best response?",
    replies: ["Plausible for a modern unit", "Impossible: the Carnot limit is 293/20 ≈ 14.7", "Impossible: a COP above 1 breaks energy conservation", "Plausible if the house is well insulated"],
    right: 1,
    why: "No heat pump can beat T_h/(T_h − T_c) = 293/20 = 14.7. A COP above 1 is fine, since heat is moved, not made; above Carnot would destroy entropy.",
  },
  {
    ask: "A 10 kΩ sensor resistor at 300 K is read over a 10 kHz bandwidth and shows about 1.3 µV of noise. Which change cuts that noise ten times?",
    replies: ["A more expensive amplifier", "Doubling the resistance", "Cooling the resistor to 150 K", "Narrowing the bandwidth to 100 Hz"],
    right: 3,
    why: "Johnson noise is √(4kTRB). Cutting B by 100 cuts the noise by √100 = 10. Halving T only cuts it by √2, raising R makes it worse, and no amplifier removes the resistor's own noise.",
  },
  {
    ask: "A chip makes 120 W and must stay under 100 °C with 35 °C air. Die-to-case is 0.20 K/W and the paste 0.10 K/W. What heat-sink resistance is needed at most?",
    replies: ["About 0.24 K/W", "About 0.54 K/W", "About 0.83 K/W", "About 0.10 K/W"],
    right: 0,
    why: "The whole path may be (100 − 35)/120 = 0.54 K/W. Subtract 0.20 + 0.10 and the sink must be 0.24 K/W or better.",
  },
  {
    ask: "Why does a lab that stores liquid nitrogen install an oxygen monitor with an alarm?",
    replies: ["Nitrogen gas is toxic to breathe", "Liquid nitrogen burns when it meets oxygen", "Its gas displaces oxygen, and low oxygen gives no warning", "The monitor measures how much liquid is left"],
    right: 2,
    why: "One liter of liquid makes about 694 L of gas, which pushes out the air. People feel no breathlessness before they collapse, so an alarm below 19.5% oxygen is the guard.",
  },
  {
    ask: "A total-radiation pyrometer set to ε = 1.00 reads 1,000 K on steel whose real emissivity is 0.80. What is the steel's true temperature, roughly?",
    replies: ["About 800 K", "About 1,057 K", "About 1,250 K", "Exactly 1,000 K"],
    right: 1,
    why: "ε σ T_true⁴ = σ T_read⁴, so T_true = 1,000 / 0.80^(1/4) = 1,000 / 0.946 ≈ 1,057 K. A low emissivity makes a surface read too cold.",
  },
  {
    ask: "A mug's temperature gap to the room falls from 50 K to 30 K in 20 minutes. Under Newton's law of cooling, what is its time constant τ?",
    replies: ["About 20 minutes", "About 50 minutes", "About 12 minutes", "About 39 minutes"],
    right: 3,
    why: "The gap falls as e^(−t/τ), so τ = 20 / ln(50/30) = 20 / 0.511 ≈ 39 minutes. A plot of ln(gap) against time has slope −1/τ.",
  },
  {
    ask: "Water cools in a room from 70 °C to 30 °C. Its own entropy falls by about 155 J/K. Why is the second law not broken?",
    replies: ["The room gains more entropy, about 171 J/K, so the total rises", "Water is exempt from the second law", "Entropy only applies to gases", "The water's entropy actually rises"],
    right: 0,
    why: "The heat Q enters a colder room and adds Q/T_room = 171 J/K. The total rises by about 16 J/K. A part's entropy may fall as long as the total does not.",
  },
];
