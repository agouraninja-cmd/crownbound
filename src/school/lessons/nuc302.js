// NUC 302 — Reactor Physics. Professor Anselm Vukovich, the Reactor Room
// (the Crucible Hall, Ironhold). Fission, cross sections and the chain
// reaction; moderation and criticality; kinetics and control rods; fuel cycles
// and burnup. Its stations: 0 the demonstration table (the mousetrap chain,
// billiard collisions, the approach to critical, a fuel assembly model, a
// desktop training simulator). The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nuc302-1',
    title: 'Fission, cross sections and the chain reaction',
    minutes: 13,
    goals: [
      'Describe what happens in a fission and where the energy goes',
      'Use a cross section to say how likely a neutron is to react',
      'Explain what makes a chain reaction grow, hold or die',
    ],
    steps: [
      {
        say: 'Welcome back to the Reactor Room. Last class was the nucleus. This one is the machine that runs on it: how a chain reaction starts, holds and stops.',
        board: {
          title: 'NUC 302 · Lesson 1: Fission and the chain',
          lines: [
            'Fission: a heavy nucleus splits',
            'Cross section: the odds a neutron reacts',
            'The chain: neutrons make neutrons',
            'Today: how much energy, and how it can run away',
          ],
        },
      },
      { say: 'In 1938 Hahn and Strassmann found barium after bombarding uranium with neutrons. Meitner and Frisch explained it: the nucleus had split.' },
      {
        say: 'Here is a typical fission. A slow neutron is absorbed by U-235. The U-236 that results is shaken up, stretches like a drop of liquid and splits.',
        board: {
          title: 'A fission of uranium-235',
          lines: [
            'n + U-235 → U-236* → Ba-141 + Kr-92 + 3 n',
            'Check A: 1 + 235 = 141 + 92 + 3 = 236',
            'Many pairs of fragments are possible, not just one',
            'Average neutrons per fission, ν: about 2.4',
            'Energy per fission: about 200 MeV',
          ],
        },
      },
      { say: 'Most of those 200 MeV is the fragments’ kinetic energy. They slam into nearby atoms within a hair’s breadth and become heat inside the fuel.' },
      { say: 'The rest is carried by the new neutrons, gamma rays, and the later decay of the fragments. That last part does not stop when the reactor does.' },
      {
        check: {
          ask: 'U-235 plus a neutron splits into Kr-92, another fragment and 3 neutrons. What is the other fragment’s mass number?',
          replies: ['141', '142', '144', '236'],
          right: 0,
          why: 'Nucleon count: 1 + 235 = 236 before, so 92 + A + 3 = 236, giving A = 141. Mass number is always conserved, even as the neutrons come out.',
        },
      },
      {
        say: 'Not every heavy nucleus splits on a slow neutron. Words matter here. Fissile means it fissions with neutrons of any energy, even slow ones.',
        board: {
          title: 'Fissile, fissionable, fertile',
          lines: [
            'Fissile: splits on slow neutrons. U-235, Pu-239, U-233',
            'Fast-fissionable: splits only on fast neutrons. U-238',
            'Fertile: makes fissile fuel when it absorbs a neutron',
            'U-238 + n → U-239 → Np-239 → Pu-239',
            'Natural uranium is only 0.72% U-235',
          ],
        },
      },
      {
        say: 'Now odds. A neutron can miss everything or hit a nucleus and react. The cross section σ is a nucleus’s effective target size for a given reaction.',
        board: {
          title: 'Cross sections',
          lines: [
            'σ in barns: 1 barn = 10⁻²⁴ cm², about a nucleus’s area',
            'Macroscopic Σ = N × σ, in 1/cm (N atoms per cm³)',
            'Mean free path = 1 / Σ',
            'U-235 slow-neutron fission: about 580 barns',
            'U-238 slow capture: about 2.7 barns',
          ],
        },
      },
      { say: 'The barn is wartime slang. To a physicist, a target that size is as easy to hit as the side of a barn.' },
      { say: 'Cross sections depend on neutron energy. For U-235, slower neutrons are much more likely to fission it. That fact shapes every reactor ever built.' },
      {
        solve: {
          title: 'A macroscopic cross section',
          prompt: 'A material holds 1.0 × 10²² atoms per cm³ of a nuclide that has σ = 50 barns for capture. What is Σ in 1/cm? (1 barn = 10⁻²⁴ cm².)',
          answer: 0.5,
          tolerance: 0.01,
          unit: '1/cm',
          hints: [
            'Σ = N × σ. First turn 50 barns into cm²: 50 × 10⁻²⁴ cm².',
            'N σ = 1.0 × 10²² × 50 × 10⁻²⁴ = 50 × 10⁻² = 0.5.',
          ],
          solution: 'σ = 50 × 10⁻²⁴ cm². Σ = Nσ = (1.0 × 10²²)(50 × 10⁻²⁴) = 0.5 per cm. The mean free path is 1 ÷ 0.5 = 2 cm: a neutron travels about 2 cm before it is captured.',
          after: 'A mean free path of 2 cm means a few centimeters of this material would stop most of the neutrons.',
        },
      },
      {
        say: 'Now the chain. One fission releases about 2.4 neutrons. If on average one of them causes another fission, the reaction sustains itself.',
        board: {
          title: 'The multiplication factor k',
          lines: [
            'k = neutrons in one generation ÷ neutrons in the last',
            'k < 1: subcritical. The chain dies out',
            'k = 1: critical. It holds steady (a reactor at power)',
            'k > 1: supercritical. Power grows',
            'k = 1.02 means 2% more each generation',
          ],
        },
      },
      {
        check: {
          ask: 'In a reactor each generation has 1,000 neutrons and the next generation has 990. What is the state?',
          replies: ['Supercritical, k = 1.01', 'Critical, k = 1', 'Subcritical, k = 0.99', 'Subcritical, k = 1.01'],
          right: 2,
          why: 'k = 990 ÷ 1,000 = 0.99. Below 1, each generation is smaller, so the chain slowly dies out. Above 1 it would grow.',
        },
      },
      {
        lab: {
          title: 'A chain reaction in mousetraps',
          intro: 'Come to the demonstration table. Marguerite has a tray of 64 set mousetraps, each with two ping-pong balls on it. This is a model of a chain reaction.',
          steps: [
            {
              do: 'Drop one ball into the tray',
              see: 'A trap snaps and throws its two balls up. They land on other traps, and in a second the whole tray is a storm of snapping and flying balls.',
            },
            {
              do: 'Count the balls per trap',
              ask: 'Each trap releases 2 balls. If both reliably set off another trap, what is k?',
              replies: ['k = 1', 'k = 2', 'k = 0.5'],
              right: 1,
              why: 'k is balls that cause another snap per snap. Two balls each cause one, so k = 2: each generation doubles and the tray runs away in a few steps.',
            },
            {
              do: 'Reset with only one ball per trap',
              see: 'This time one ball goes up per trap. A single snap sets off one more, then one more, a slow, steady trail across the tray. Nothing grows, nothing dies.',
            },
            {
              do: 'Now take every other trap out',
              ask: 'With half the traps gone, many balls land on empty floor. What happens to k and the chain?',
              replies: ['k falls below 1 and the chain dies out', 'k rises above 1', 'Nothing changes'],
              right: 0,
              why: 'Fewer neutrons find a target, so k falls under 1. Each generation is smaller and the chain stops. Removing material or letting neutrons escape does the same in a reactor.',
            },
            {
              do: 'Compare with a real reactor',
              see: 'Marguerite points out that in a reactor most neutrons are lost or absorbed, and the average of 2.4 is brought down to exactly 1 by design.',
            },
          ],
          record: 'In your own words: what would you need to change in the trap tray to go from k = 2 to k = 1?',
          after: 'Run it again at home with dominoes. A reactor operator’s whole job is to hold k at one.',
        },
      },
      { say: 'In a bomb, k is far above 1 and the chain runs in microseconds. A power reactor is designed so that it cannot behave like one.' },
      {
        solve: {
          title: 'Energy in a gram of U-235',
          prompt: 'Every nucleus in 1.00 g of U-235 fissions, at 200 MeV each. How much energy is that in gigajoules? (1 MeV = 1.602 × 10⁻¹³ J. Avogadro: 6.022 × 10²³ per mol; molar mass 235 g/mol.)',
          answer: 82,
          tolerance: 1,
          unit: 'GJ',
          hints: [
            'Count the atoms: (1.00 g ÷ 235 g/mol) × 6.022 × 10²³ = 2.56 × 10²¹ atoms.',
            'Multiply by 200 MeV, then by 1.602 × 10⁻¹³ J per MeV. About 8.2 × 10¹⁰ J.',
          ],
          solution: 'Atoms = (1.00 ÷ 235) × 6.022 × 10²³ = 2.563 × 10²¹. Energy = 2.563 × 10²¹ × 200 MeV × 1.602 × 10⁻¹³ J/MeV = 8.2 × 10¹⁰ J = 82 GJ. That is about the heat of burning three tons of coal.',
          after: 'A gram, about a paper clip’s worth, holds about as much energy as twenty tons of TNT. No chemical fuel comes close.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what must happen to the 2.4 neutrons from a fission for a reactor to hold steady?',
          look: ['one', 'k', 'absorbed', 'escape', 'critical'],
          model: 'On average, exactly one of the neutrons must go on to cause another fission, so k = 1. The other 1.4 or so are absorbed without fission or leak out, and control keeps it that way.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: fission is 200 MeV and about 2.4 neutrons, a cross section sets the odds, and k decides whether the chain grows, holds or dies.' },
    ],
    recap: [
      'A fission of U-235 splits it into two fragments and releases about 2.4 neutrons and about 200 MeV, mostly as heat in the fuel.',
      'Fissile nuclei (U-235, Pu-239) split on slow neutrons. Fertile U-238 becomes Pu-239 when it absorbs one.',
      'A cross section σ in barns gives the odds of a reaction. Σ = Nσ, and the mean free path is 1/Σ.',
      'k is neutrons per generation: below 1 the chain dies, at 1 it holds steady, above 1 it grows.',
    ],
    words: [
      { term: 'fission', means: 'the splitting of a heavy nucleus into two lighter ones, with neutrons and energy released' },
      { term: 'fissile', means: 'able to fission when it absorbs a neutron of any energy, even a slow one' },
      { term: 'fertile', means: 'able to turn into fissile fuel after absorbing a neutron, like U-238' },
      { term: 'cross section', means: 'the effective target area of a nucleus for a reaction, in barns' },
      { term: 'multiplication factor (k)', means: 'the ratio of neutrons in one generation to the generation before' },
      { term: 'critical', means: 'a chain reaction that exactly sustains itself, with k equal to 1' },
    ],
    homework: {
      deed: 'Balance three fission equations and work out the energy',
      how: 'Write three different fission reactions of U-235 with different fragment pairs and 2 or 3 neutrons, and check that A and Z balance in each. Then repeat the gram-of-U-235 calculation with your own numbers. For a reality check, look up how many tons of coal 82 GJ equals (coal gives about 24 GJ per ton).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nuc302-2',
    title: 'Neutron moderation and criticality',
    minutes: 13,
    goals: [
      'Say why fission neutrons must be slowed and which materials do it',
      'Compute the collisions needed to slow a neutron',
      'Use the four-factor formula to estimate k',
    ],
    steps: [
      {
        say: 'Slow neutrons fission U-235 far better than fast ones, yet fission makes fast ones. Today: how we slow them, and what it takes to reach k = 1.',
        board: {
          title: 'NUC 302 · Lesson 2: Moderation and criticality',
          lines: [
            'Born fast: about 2 MeV on average',
            'Needed slow: thermal, about 0.025 eV',
            'The moderator does the slowing',
            'The four-factor formula gives k',
          ],
        },
      },
      { say: 'A fission neutron starts near 2 MeV. Thermal means in step with the atoms around it at room temperature: about 0.025 eV, eighty million times less.' },
      { say: 'The cross section of U-235 at thermal energies is hundreds of times its value at 1 MeV. So we slow the neutrons, using collisions.' },
      { say: 'Slowing happens by elastic scattering: the neutron bounces off a nucleus and hands over some of its energy, as a billiard ball would.' },
      {
        say: 'Think of billiard balls. A ball hitting one of equal mass can stop dead, giving up all its energy. Hit a bowling ball and it bounces back unchanged.',
        board: {
          title: 'Energy lost per collision',
          lines: [
            'Nucleus of mass number A, elastic scatter',
            'Smallest energy kept: α = ((A − 1)/(A + 1))²',
            'Hydrogen (A = 1): α = 0, it can lose everything',
            'Carbon (A = 12): α = (11/13)² = 0.72',
            'Average log energy loss per hit: ξ (H 1.00, D 0.725, C 0.158)',
          ],
        },
      },
      { say: 'Light nuclei are the best moderators. But a good moderator must also be a poor absorber, or it will eat the neutrons it is meant to save.' },
      {
        say: 'Ordinary water’s hydrogen slows neutrons superbly but absorbs a few. Heavy water, with deuterium, absorbs almost none. Graphite is cheap and gentle.',
        board: {
          title: 'Moderators compared',
          lines: [
            'Light water: slows fast, absorbs some',
            'Needs enriched fuel (about 3 to 5% U-235)',
            'Heavy water (D₂O): slows well, barely absorbs',
            'Runs on natural uranium (CANDU)',
            'Graphite: needs the most collisions, low absorption',
          ],
        },
      },
      {
        check: {
          ask: 'Which moderator needs the fewest collisions to slow a neutron down?',
          replies: ['Hydrogen in water', 'Carbon in graphite', 'Lead', 'Uranium-238'],
          right: 0,
          why: 'Hydrogen is as light as the neutron, so a collision can take away nearly all its energy. Carbon takes over a hundred hits. Lead and uranium barely slow it at all.',
        },
      },
      { say: 'The number of hits: n = ln(E₀ / E) ÷ ξ. From 2 MeV to 0.025 eV is a ratio of 8 × 10⁷, and the natural log of that is 18.2.' },
      {
        solve: {
          title: 'Collisions to slow a neutron in graphite',
          prompt: 'For graphite, ξ = 0.158. About how many collisions slow a neutron from 2 MeV to 0.025 eV? Use ln(8 × 10⁷) = 18.2.',
          answer: 115,
          tolerance: 3,
          unit: 'collisions',
          hints: [
            'Use n = ln(E₀/E) ÷ ξ. The ratio is 2,000,000 ÷ 0.025 = 8 × 10⁷, and the problem gives you its logarithm: 18.2.',
            'Divide 18.2 by 0.158. For hydrogen (ξ = 1) the same job takes only 18 collisions.',
          ],
          solution: 'n = ln(E₀/E) ÷ ξ = 18.2 ÷ 0.158 = 115 collisions. Hydrogen, with ξ = 1.00, needs about 18, and deuterium, with ξ = 0.725, about 25. That is why graphite reactors are physically large.',
          after: 'More collisions mean more distance. A graphite core has to be big, because the neutron wanders far while slowing.',
        },
      },
      {
        lab: {
          title: 'Colliding balls: which target takes the energy?',
          intro: 'Come to the demonstration table. Marguerite has a cue ball and three targets: a marble, a ball the same size and a bowling ball.',
          steps: [
            {
              do: 'Roll the cue ball at a marble',
              see: 'The cue ball plows through and keeps most of its speed. The marble skitters off. The cue ball lost very little energy.',
            },
            {
              do: 'Roll the cue ball at an equal ball',
              see: 'The cue ball stops almost dead, and the target takes off at nearly the original speed. Nearly all the energy moved.',
            },
            {
              do: 'Roll it at a bowling ball',
              see: 'The cue ball bounces straight back at almost the same speed. The bowling ball barely moves.',
            },
            {
              do: 'Choose the moderator',
              ask: 'A neutron is about the mass of a hydrogen nucleus. Which nucleus slows it in the fewest hits?',
              replies: ['Hydrogen', 'Carbon', 'Lead'],
              right: 0,
              why: 'Equal masses exchange the most energy per collision, just like the equal balls. Lead is the bowling ball: the neutron bounces off with almost all its energy.',
            },
            {
              do: 'Think about absorption too',
              ask: 'Hydrogen also absorbs some neutrons. Which fuel works with light-water moderator?',
              replies: ['Fuel enriched to a few percent U-235', 'Natural uranium at 0.72%', 'Pure U-238'],
              right: 0,
              why: 'Light water absorbs enough neutrons that natural uranium cannot keep k at 1. Enriching to 3–5% U-235 makes up for the loss. Heavy water absorbs much less, so CANDU burns natural uranium.',
            },
          ],
          record: 'In your own words: why is a light nucleus a better moderator than a heavy one?',
          after: 'Same physics as a pool table. The moderator’s job is to take the energy, and take it fast.',
        },
      },
      { say: 'The materials around the fuel decide the rest. Coolant, structure and moderator all take neutrons, and each loss is a factor.' },
      { say: 'Now k. We track a generation of neutrons through four stages, and each stage has a factor. Multiply them and you have k for an infinite reactor.' },
      {
        say: 'Start with a thermal neutron absorbed in the core. Follow its offspring around the loop.',
        board: {
          title: 'The four-factor formula',
          lines: [
            'η: neutrons per absorption in fuel (about 1.65 in LEU)',
            'f: thermal utilization, share of absorptions in fuel',
            'p: resonance escape, share that survive slowing',
            'ε: fast fission factor, a small bonus from U-238',
            'k∞ = η × f × p × ε',
          ],
        },
      },
      { say: 'No real reactor is infinite. Neutrons leak out, so k_eff = k∞ × the chance of not leaking. Bigger cores leak less, so size matters.' },
      {
        solve: {
          title: 'The four-factor formula',
          prompt: 'A core has η = 1.65, f = 0.71, p = 0.87 and ε = 1.02. What is k∞? Give it to three digits.',
          answer: 1.04,
          tolerance: 0.005,
          hints: [
            'Multiply all four factors together. Start with η × f = 1.65 × 0.71.',
            '1.65 × 0.71 = 1.1715. Then × 0.87 = 1.0192. Then × 1.02.',
          ],
          solution: 'k∞ = 1.65 × 0.71 × 0.87 × 1.02 = 1.1715 × 0.87 × 1.02 = 1.0192 × 1.02 = 1.040. About 4% more neutrons per generation in an infinite core. Leakage then pulls k_eff down toward 1.',
          after: 'A designer wants k∞ a little above 1 so that leakage and later fuel use still leave room. Control rods and boron take up the excess.',
        },
      },
      {
        check: {
          ask: 'A reactor’s k∞ is 1.04. Leakage lets 3% of neutrons escape, so k_eff = 1.04 × 0.97 = 1.009. What is the state?',
          replies: ['Slightly supercritical', 'Exactly critical', 'Slightly subcritical', 'Impossible'],
          right: 0,
          why: 'k_eff is above 1, so the power grows slowly. An operator then adds a little control, such as rods or boron, to bring k_eff to exactly 1 and hold it there.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a reactor using ordinary water need enriched uranium, while a heavy-water one can run on natural uranium?',
          look: ['absorb', 'hydrogen', 'neutrons', 'deuterium', 'enriched'],
          model: 'Ordinary hydrogen absorbs some of the neutrons, which lowers k. Natural uranium has too little U-235 to make up for that, so the fuel is enriched. Deuterium absorbs far fewer neutrons, so the natural U-235 is enough.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: the moderator makes fast neutrons slow, and a handful of factors multiplied together tell you whether the core can reach k = 1.' },
    ],
    recap: [
      'Fission neutrons are born at about 2 MeV and must slow to about 0.025 eV to fission U-235 efficiently.',
      'A moderator should be light and a poor absorber. Hydrogen needs about 18 hits, graphite about 115.',
      'Light-water reactors need enriched fuel because water absorbs neutrons. Heavy water and graphite can use natural uranium.',
      'k∞ = η f p ε. Leakage lowers it to k_eff. Critical means k_eff = 1.',
    ],
    words: [
      { term: 'moderator', means: 'a material, light and a poor absorber, that slows fast neutrons by collisions' },
      { term: 'thermal neutron', means: 'a neutron slowed to about the energy of its surroundings, near 0.025 eV' },
      { term: 'enrichment', means: 'raising the share of U-235 in uranium above the natural 0.72%' },
      { term: 'resonance escape probability', means: 'the chance a neutron slows past U-238’s absorbing peaks without being captured' },
      { term: 'thermal utilization', means: 'the fraction of thermal neutrons absorbed in the fuel, not in other materials' },
      { term: 'k-effective', means: 'the real multiplication factor of a finite core, including leakage' },
    ],
    homework: {
      deed: 'Work out collisions for three moderators and write a comparison',
      how: 'Use n = ln(E₀/E) ÷ ξ with the same 18.2 for hydrogen (ξ = 1.00), deuterium (0.725) and graphite (0.158). Then write one paragraph on why a designer would pick each, using absorption and size. Look up where a CANDU reactor and a graphite one operate in the world.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nuc302-3',
    title: 'Reactor kinetics and control rods',
    minutes: 14,
    goals: [
      'Say why delayed neutrons make a reactor controllable',
      'Convert k into reactivity and find a reactor period',
      'Describe how control rods, boron and feedback hold a core steady',
    ],
    steps: [
      {
        say: 'A critical reactor is a knife edge: k = 1 exactly. A hair higher and power grows. How can anyone steer that? Nature gives us a gift.',
        board: {
          title: 'NUC 302 · Lesson 3: Kinetics and control',
          lines: [
            'Reactivity: how far k is from 1',
            'Delayed neutrons: the gift that makes it steerable',
            'Period: how fast power changes',
            'Control: rods, boron and built-in feedback',
          ],
        },
      },
      { say: 'Prompt neutrons come out of a fission almost instantly. If all were prompt, a generation would last about a ten-thousandth of a second.' },
      { say: 'At that pace, k = 1.001 means power grows tenfold in about a quarter of a second, and about 20,000-fold in one second. No one could react.' },
      {
        say: 'But about 0.65% of fission neutrons are delayed. They come from fragments that decay first and then emit one, from 0.2 to 55 seconds later.',
        board: {
          title: 'Delayed neutrons',
          lines: [
            'Fraction of delayed neutrons: β ≈ 0.0065 for U-235',
            'They appear from 0.2 to 55 seconds after the fission',
            'Average generation time with them: about 0.1 second',
            'Reactivity ρ = (k − 1) / k',
            'Measured in pcm (1 pcm = 10⁻⁵) or dollars ($ = ρ / β)',
          ],
        },
      },
      { say: 'With delayed neutrons the average generation takes about a tenth of a second, enough time for rods and operators to act.' },
      { say: 'The danger line is one dollar: ρ = β. Past it, prompt neutrons alone sustain the chain and delayed ones no longer set the pace. Stay far away.' },
      {
        check: {
          ask: 'Why would a reactor with no delayed neutrons be almost impossible to control?',
          replies: [
            'Each generation would last a fraction of a millisecond, so power would grow far too fast',
            'Its k would always be below 1',
            'It would produce no heat',
            'Its fuel would not need moderation',
          ],
          right: 0,
          why: 'Without delayed neutrons the generation time is a fraction of a millisecond, so even a tiny rise in k grows power too fast for any rod or human. Delayed neutrons slow the pace to seconds.',
        },
      },
      {
        solve: {
          title: 'Reactivity from k',
          prompt: 'A core has k = 1.002. What is its reactivity ρ = (k − 1)/k in pcm? (1 pcm = 10⁻⁵.)',
          answer: 200,
          tolerance: 1,
          unit: 'pcm',
          hints: [
            'ρ = (k − 1) ÷ k = 0.002 ÷ 1.002.',
            '0.002 ÷ 1.002 = 0.001996. Multiply by 100,000 to get pcm.',
          ],
          solution: 'ρ = 0.002 ÷ 1.002 = 0.001996 = 199.6 pcm, about 200 pcm. In dollars, 0.001996 ÷ 0.0065 = 0.31, so about 31 cents. Well short of the one-dollar line.',
          after: 'Operators work in tens and hundreds of pcm. Even 200 pcm is a noticeable step.',
        },
      },
      {
        say: 'Once the chain is critical plus a little, power rises exponentially. We describe that by the period T, the time for power to grow by a factor of e.',
        board: {
          title: 'Power over time',
          lines: [
            'P(t) = P₀ × e^(t / T)',
            'T is the reactor period, in seconds',
            'Doubling time = T × ln 2 = 0.693 × T',
            'A short period means fast growth',
            'Operators watch the startup rate in decades per minute',
          ],
        },
      },
      {
        solve: {
          title: 'Doubling the power',
          prompt: 'A reactor’s power is rising on a steady period of 100 seconds. How many seconds does it take for the power to double?',
          answer: 69.3,
          tolerance: 0.5,
          unit: 'seconds',
          hints: [
            'Doubling time = T × ln 2, and ln 2 = 0.693.',
            '100 × 0.693 = 69.3 seconds.',
          ],
          solution: 'P = P₀ e^(t/T). Doubling means e^(t/T) = 2, so t = T ln 2 = 100 × 0.693 = 69.3 s. A 100 s period is a slow, gentle rise, like one an operator would plan for.',
          after: 'Seventy seconds to double is slow enough to watch and steer. That is the delayed neutrons’ gift.',
        },
      },
      { say: 'Steering is done with absorbers. Control rods slide in and out of the core. In a PWR they hang from magnets, so cutting power drops them by gravity.' },
      { say: 'Rod materials soak up neutrons: boron carbide, hafnium, silver-indium-cadmium. Dropping them in costs k at once.' },
      {
        say: 'Rods are not the only control. Boric acid in a PWR’s coolant adjusts k slowly over months, and gadolinium, a burnable poison, goes into fresh fuel.',
        board: {
          title: 'Ways to control k',
          lines: [
            'Control rods: fast, for steering and for scram',
            'Dissolved boron (PWR): slow, to offset fuel burnup',
            'Burnable poison (Gd): evens out a fresh core',
            'Feedback: the core helps hold itself steady',
            'Scram: all rods in at once, within seconds',
          ],
        },
      },
      {
        lab: {
          title: 'Approach to critical',
          intro: 'Come to the demonstration table. Marguerite has a subcritical assembly with a neutron source and a counter. We bring it up as operators do.',
          steps: [
            {
              do: 'Read the counter with the rods fully in',
              see: 'The counter shows 100 counts a minute. The source’s neutrons are multiplied only a little by the fuel.',
            },
            {
              do: 'Withdraw the rods a small step and wait',
              see: 'The count settles at 125 per minute. Marguerite writes down 1 over the count: it fell from 0.0100 to 0.0080.',
            },
            {
              do: 'Withdraw another step and wait',
              ask: 'The count is 167 per minute now. What is 1/count, and where is the plot heading?',
              replies: ['0.0060, toward zero as k nears 1', '0.0060, away from zero', '0.06, toward zero'],
              right: 0,
              why: '1 ÷ 167 = 0.0060. The inverse count falls toward zero as the core nears critical, because the count heads toward infinity at k = 1. Extending the line gives where critical lies.',
            },
            {
              do: 'Extend the line to zero before the next step',
              ask: 'The line, falling 0.0020 a step, points to critical three steps further out. Why not withdraw the rods all at once to get there?',
              replies: [
                'A big step could overshoot critical and raise power too fast',
                'The rods would melt in the open air',
                'The counter would run out of paper',
              ],
              right: 0,
              why: 'The estimate is only a prediction, and a big step could carry the core past critical before the instruments could react. So you step in small, slow, checked moves.',
            },
            {
              do: 'Reach critical in small steps',
              see: 'At the last step the count stops settling and creeps upward on its own: the chain now holds itself. Marguerite stops, adjusts slightly and holds the power flat.',
            },
          ],
          record: 'In your own words: what does a falling 1/count tell an operator, and why go in small steps?',
          after: 'Real startups follow this plan. Every reactor ever started has used the approach to critical.',
        },
      },
      { say: 'The best control is the one built into physics. If power rises, fuel gets hotter, and in most designs k falls on its own. That is negative feedback.' },
      { say: 'One kind is the Doppler effect. Hot U-238 absorbs more neutrons in its resonances, so k drops almost at once. It works in the fuel itself, instantly.' },
      {
        check: {
          ask: 'In a light-water reactor, extra power makes the water hotter and less dense. Less dense water moderates less. What does that do to k?',
          replies: ['It lowers k and helps hold the power', 'It raises k and the power runs away', 'It does nothing', 'It makes the core critical'],
          right: 0,
          why: 'Less moderation means fewer thermal neutrons, so k falls. This negative coefficient, like the Doppler effect, is why a well-designed reactor steadies itself instead of running away.',
        },
      },
      { say: 'One more trap. After a shutdown, iodine-135 keeps decaying into xenon-135, which absorbs neutrons at 2.6 million barns. A restart may wait a day.' },
      {
        explain: {
          ask: 'In your own words: how do delayed neutrons and negative feedback together make a reactor safe to steer?',
          look: ['delayed', 'seconds', 'feedback', 'rods', 'k'],
          model: 'Delayed neutrons stretch the response from fractions of a millisecond to seconds, so rods can act in time. Negative feedback, like the Doppler effect, lowers k by itself when the core heats up, so power steadies on its own.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'About 0.65% of fission neutrons are delayed, by seconds. They slow the reactor’s response so people and rods can control it.',
      'Reactivity ρ = (k − 1)/k. One dollar is ρ = β, the point where prompt neutrons alone sustain the chain.',
      'Power grows as e^(t/T). The doubling time is 0.693 × T.',
      'Rods, dissolved boron and burnable poisons control k, and negative feedback such as the Doppler effect steadies it.',
    ],
    words: [
      { term: 'delayed neutron', means: 'a neutron emitted seconds after a fission by a decaying fragment' },
      { term: 'reactivity', means: 'how far a core is from critical: (k − 1) divided by k' },
      { term: 'reactor period', means: 'the time for reactor power to change by a factor of e' },
      { term: 'control rod', means: 'a rod of neutron-absorbing material that moves in the core to adjust k' },
      { term: 'scram', means: 'an emergency shutdown by inserting all the control rods at once' },
      { term: 'Doppler feedback', means: 'the drop in k as hotter fuel absorbs more neutrons in its resonances' },
    ],
    homework: {
      deed: 'Plot an approach to critical from a table of counts',
      how: 'Make up counts of 100, 125, 167, 250 and 500 per minute for five successive rod steps. Compute 1/count for each, plot them on graph paper against step number, and extend a straight line to zero. Write down at which step the core would reach critical, and why you would stop early.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nuc302-4',
    title: 'Fuel cycles and burnup',
    minutes: 14,
    goals: [
      'Describe enrichment and compute the feed needed for a product',
      'Compute burnup in GWd per tonne from power and time',
      'Explain how plutonium builds up and why fuel is replaced',
    ],
    steps: [
      {
        say: 'A reactor does not run on fuel forever. Today we follow a fuel assembly: from the mine, through enrichment and the core, to its end.',
        board: {
          title: 'NUC 302 · Lesson 4: Fuel cycles and burnup',
          lines: [
            'Mining, conversion and enrichment',
            'Fuel in the core: what changes',
            'Burnup: energy taken per tonne',
            'Once-through or recycling',
          ],
        },
      },
      { say: 'Uranium ore is mined, milled into a powder, and turned into a gas, uranium hexafluoride. Only as a gas can it be enriched.' },
      { say: 'Natural uranium is 99.3% U-238 and 0.72% U-235 by atoms, 0.711% by weight. A centrifuge spins the gas, and the lighter U-235 drifts inward.' },
      {
        say: 'Each centrifuge stage gives a tiny change, so thousands are linked in cascades. The leftover, with less U-235 than nature, is called tails.',
        board: {
          title: 'Enrichment levels',
          lines: [
            'Natural uranium: 0.72% U-235',
            'Power reactors (LEU): about 3 to 5%',
            'HALEU: above 5%, below 20%, for newer designs',
            'Tails: leftover, about 0.25% U-235',
            'Weapons-grade is above 90%: no power reactor needs it',
          ],
        },
      },
      {
        check: {
          ask: 'A newer reactor design needs fuel at 15% U-235. Which category is it?',
          replies: ['Natural uranium', 'Ordinary power-reactor LEU, 3 to 5%', 'HALEU, high-assay low-enriched', 'Weapons-grade'],
          right: 2,
          why: 'HALEU is uranium enriched above 5% and below 20%. Ordinary power-reactor fuel is below 5%, and weapons-grade is above 90%.',
        },
      },
      { say: 'Mass balance tells how much feed we need. The U-235 in the product plus the U-235 in the tails must equal the U-235 in the feed.' },
      {
        say: 'Call the fractions x for feed, product and tails. Balances on total mass and on U-235 give one formula for feed per kilogram of product.',
        board: {
          title: 'The feed for a product',
          lines: [
            'x_f feed, x_p product, x_t tails (as fractions)',
            'F = P × (x_p − x_t) / (x_f − x_t)',
            'Example: product 4.0%, tails 0.25%, feed 0.711%',
            'F/P = (4.0 − 0.25) / (0.711 − 0.25)',
            'F/P = 3.75 / 0.461 = 8.1 kg per kg',
          ],
        },
      },
      {
        solve: {
          title: 'Feed for a kilogram of fuel',
          prompt: 'How many kilograms of natural uranium (0.711% U-235) make 1 kg of product at 3.0% U-235, with tails at 0.25%? Use F/P = (x_p − x_t)/(x_f − x_t).',
          answer: 5.97,
          tolerance: 0.05,
          unit: 'kg',
          hints: [
            'Numerator: x_p − x_t = 3.0 − 0.25 = 2.75.',
            'Denominator: x_f − x_t = 0.711 − 0.25 = 0.461. Divide 2.75 by 0.461.',
          ],
          solution: 'F/P = (3.0 − 0.25) / (0.711 − 0.25) = 2.75 / 0.461 = 5.97. So about 6.0 kg of natural uranium go in for every kg of 3% fuel. The leftover mass, about 5 kg, is tails.',
          after: 'Most of the mass goes to tails. That is why enrichment is measured in separative work, not just kilograms.',
        },
      },
      {
        say: 'The fuel is a ceramic, uranium dioxide, pressed into pellets about a centimeter across, stacked in zirconium alloy tubes and bundled into assemblies.',
        board: {
          title: 'A PWR fuel assembly',
          lines: [
            'UO₂ pellets: ceramic, melts near 2,850 °C, holds products',
            'Cladding: zirconium alloy tube, about 4 m long',
            'A 17 × 17 grid: 264 fuel rods, 25 tubes for rods and detectors',
            'Zirconium is chosen because it absorbs few neutrons',
            'About 190 assemblies fill a large PWR core',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a fuel assembly model',
          intro: 'Come to the demonstration table. Marguerite has a cutaway model of a fuel assembly, with a single pellet and a length of cladding beside it.',
          steps: [
            {
              do: 'Hold the pellet and the rod',
              see: 'The pellet is a dark gray ceramic cylinder about a centimeter wide and tall. Hundreds of them stack inside the thin zirconium tube, with a small gap and a spring at the top.',
            },
            {
              do: 'Think about why a ceramic',
              ask: 'Why is the fuel a ceramic oxide and not uranium metal?',
              replies: [
                'It melts at a much higher temperature and keeps fission products in',
                'It conducts heat better than any metal',
                'It is much cheaper to mine',
              ],
              right: 0,
              why: 'UO₂ melts near 2,850 °C, far above metallic uranium’s 1,130 °C, and its crystal holds most fission products in place. It conducts heat poorly, though, which we deal with in NUC 303.',
            },
            {
              do: 'Look at the guide tubes in the grid',
              see: 'Of the 289 positions in the 17 × 17 grid, 264 hold fuel rods. The other 25 are open tubes: 24 guide tubes where control rods slide in, and 1 for an in-core detector.',
            },
            {
              do: 'Check the cladding material',
              ask: 'Why is the cladding zirconium and not steel?',
              replies: [
                'Zirconium absorbs far fewer neutrons',
                'Zirconium is heavier and so shields better',
                'Zirconium does not corrode at all',
              ],
              right: 0,
              why: 'Every neutron the cladding absorbs is one the chain loses. Zirconium alloys absorb few and still hold up in hot water, so they cost the core less than steel would.',
            },
          ],
          record: 'In your own words: describe the path of heat from a fission in a pellet out to the water.',
          after: 'Four meters of tube, hundreds of pellets, a spring: this is the first barrier between the fission and the world.',
        },
      },
      {
        say: 'Now the core. Fuel is fissioned, but also changed. Fission products build up and absorb neutrons, and U-238 captures neutrons and becomes plutonium.',
        board: {
          title: 'Fuel changes in the core',
          lines: [
            'U-235 slowly falls from 4% to under 1%',
            'U-238 + n → U-239 → Np-239 → Pu-239',
            'Pu-239 fissions too: it supplies much of the late power',
            'Fission products absorb neutrons: they poison the core',
            'Reactivity falls until the fuel must be replaced',
          ],
        },
      },
      { say: 'Burnup measures energy taken from the fuel, in gigawatt-days of heat per metric tonne of uranium. A modern light-water reactor reaches about 45 to 60.' },
      {
        say: 'From lesson one: a gram fissioned gives about 0.95 megawatt-days. So 50 GWd per tonne means roughly 5% of the heavy atoms have fissioned.',
        board: {
          title: 'Burnup',
          lines: [
            'Burnup = thermal power × days ÷ tonnes of heavy metal',
            'Unit: GWd/t or MWd/t (1 GWd = 1,000 MWd)',
            '1 gram fissioned ≈ 0.95 MWd',
            '50 GWd/t = 50,000 MWd per 10⁶ g ≈ 5% fissioned',
            'Cores replace about a third of the fuel every 12 to 24 months',
          ],
        },
      },
      {
        solve: {
          title: 'Burnup in one cycle',
          prompt: 'A core holds 100 tonnes of uranium and runs at 3,000 MW of heat for 450 full-power days. What burnup, in GWd per tonne, does the average fuel get from this one cycle?',
          answer: 13.5,
          tolerance: 0.1,
          unit: 'GWd/t',
          hints: [
            'Energy: 3,000 MW × 450 days = 1,350,000 MWd.',
            'Divide by 100 tonnes: 13,500 MWd per tonne. That is 13.5 GWd per tonne.',
          ],
          solution: '3,000 MW × 450 d = 1,350,000 MWd. Per tonne: 1,350,000 ÷ 100 = 13,500 MWd/t = 13.5 GWd/t. A batch stays about three cycles, so it ends near 40 GWd/t.',
          after: 'Fuel is shuffled so that each batch spends about three cycles in different places in the core.',
        },
      },
      { say: 'When a batch is spent, it leaves the core. Once-through means the spent fuel is stored and, eventually, disposed of. The U.S. does this.' },
      { say: 'Recycling separates the plutonium and leftover uranium chemically and makes new fuel, called MOX. France does this. NUC 303 takes up the waste.' },
      {
        check: {
          ask: 'Why does fuel have to be replaced while it still holds much of its U-235?',
          replies: [
            'Fission products absorb neutrons until k can no longer be held at 1',
            'The uranium simply evaporates',
            'The pellets run out of room',
            'The cladding is used up as fuel',
          ],
          right: 0,
          why: 'Fission products absorb neutrons and U-235 falls, so k_eff sinks until, even with rods out and boron gone, the core cannot stay critical. Spent fuel still holds under 1% U-235 and some plutonium.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a U-238 nucleus end up as plutonium, and why does that plutonium help the core?',
          look: ['neutron', 'U-239', 'Pu-239', 'fission', 'power'],
          model: 'U-238 absorbs a neutron to make U-239, which decays twice by beta to Np-239 and then Pu-239. Pu-239 is fissile, so it fissions in the core and supplies a growing share of the power late in the fuel’s life.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now follow a fuel assembly from the mine to its discharge. NUC 303 builds the plant around it.' },
    ],
    recap: [
      'Natural uranium is 0.72% U-235. Power reactors use fuel enriched to about 3 to 5%. HALEU is between 5% and 20%.',
      'The feed for a product is F/P = (x_p − x_t)/(x_f − x_t). Most of the mass leaves as tails.',
      'Burnup is thermal energy per tonne of uranium. About 50 GWd/t means roughly 5% of the atoms have fissioned.',
      'In the core, U-238 becomes Pu-239 and fission products build up, until k can no longer be held and the fuel is replaced.',
    ],
    words: [
      { term: 'enrichment', means: 'raising the share of U-235 in uranium above its natural 0.72%' },
      { term: 'tails', means: 'the uranium left over from enrichment, with less U-235 than nature' },
      { term: 'burnup', means: 'the thermal energy taken from fuel, in GWd per tonne of heavy metal' },
      { term: 'cladding', means: 'the sealed metal tube, usually zirconium alloy, that holds the fuel pellets' },
      { term: 'MOX', means: 'mixed-oxide fuel made with recycled plutonium and uranium' },
      { term: 'once-through cycle', means: 'fuel is used once and then stored for disposal, with no recycling' },
    ],
    homework: {
      deed: 'Find the enrichment and the burnup of a real plant',
      how: 'Pick a U.S. nuclear plant. Look up its reactor type, its thermal power in MW, and how often it refuels. Use the burnup formula with an assumed 90 tonnes of uranium and one refueling cycle to estimate GWd/t. Compare with the 45 to 60 GWd/t we discussed.',
      link: 'https://www.nrc.gov/reactors/operating/list-power-reactor-units.html',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nuc302-5',
    title: 'Practice: the full neutron balance',
    minutes: 13,
    goals: [
      'Compute thermal utilization from macroscopic absorption cross sections',
      'Add leakage to the four factors and find k-effective',
      'Catch the unit slips people really make with barns and percents',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. You know the four factors. Now we use them on numbers like a real core’s, and learn to catch our own mistakes.',
        board: {
          title: 'NUC 302 · Lesson 5: The full neutron balance',
          lines: [
            'f from real cross sections',
            'Six factors: the four plus two for leakage',
            'A worked example, then yours',
            'The slips that cost people points and plants money',
          ],
        },
      },
      { say: 'Start with thermal utilization, f. Thermal neutrons are absorbed somewhere: in the fuel, the water, the cladding, the boron. Only the fuel ones count.' },
      {
        say: 'So f is a share. Take the fuel’s macroscopic absorption cross section and divide by the total of every material in the cell.',
        board: {
          title: 'Thermal utilization',
          lines: [
            'f = Σa(fuel) ÷ [Σa(fuel) + Σa(moderator) + Σa(other)]',
            'Use macroscopic Σ, in 1/cm, not microscopic σ',
            'Volume-weight each Σ if the regions differ in size',
            'Add boron to the water and f goes down',
          ],
        },
      },
      { say: 'Worked example. Fuel Σa is 0.30 per cm, water 0.09, cladding and the rest 0.03. The total is 0.42, so f = 0.30 ÷ 0.42 = 0.714.' },
      {
        check: {
          ask: 'An operator adds boron to the coolant, raising the water’s Σa. What happens to f, and so to k?',
          replies: ['f falls, so k falls', 'f rises, so k rises', 'f is unchanged; only p changes', 'f falls, but k rises'],
          right: 0,
          why: 'More absorption in the water means a smaller share of thermal neutrons reaches the fuel. f falls, and k falls with it. That is exactly how soluble boron controls a PWR.',
        },
      },
      {
        solve: {
          title: 'Thermal utilization in a fuel cell',
          prompt: 'In a fuel cell, the fuel’s Σa is 0.25 per cm, the water’s is 0.08 per cm and the cladding and other materials together 0.02 per cm. What is f? Give three decimals.',
          answer: 0.714,
          tolerance: 0.002,
          hints: [
            'Add every absorber: 0.25 + 0.08 + 0.02.',
            'f = 0.25 ÷ 0.35.',
          ],
          solution: 'Total Σa = 0.25 + 0.08 + 0.02 = 0.35 per cm. f = 0.25 ÷ 0.35 = 0.714. About 71% of thermal absorptions happen in the fuel; the rest are lost to water and metal.',
          after: 'Good. Notice the answer has no unit. A share of absorptions is a pure number, and a unit left over would be a warning sign.',
        },
      },
      { say: 'Now leakage. Lesson 2 said k_eff = k∞ times the chance of not leaking. We split that chance in two: one for fast neutrons, one for thermal.' },
      {
        say: 'Fast neutrons wander far while they slow down, so they leak more. Thermal ones travel a shorter way before they are absorbed.',
        board: {
          title: 'The six-factor formula',
          lines: [
            'k_eff = η × f × p × ε × P_FNL × P_TNL',
            'P_FNL: fast non-leakage probability',
            'P_TNL: thermal non-leakage probability',
            'Big cores: both near 1. Small cores: well below',
            'Each factor is a share or a ratio: no units',
          ],
        },
      },
      { say: 'Worked example from lesson 2: k∞ = 1.040. With P_FNL = 0.97 and P_TNL = 0.99, k_eff = 1.040 × 0.97 × 0.99 = 0.999. Just short of critical.' },
      {
        solve: {
          title: 'k-effective with leakage',
          prompt: 'A core has η = 1.65, f = 0.714, p = 0.87, ε = 1.03, P_FNL = 0.97 and P_TNL = 0.99. What is k_eff? Give three decimals.',
          answer: 1.014,
          tolerance: 0.003,
          hints: [
            'Do the four factors first: 1.65 × 0.714 × 0.87 × 1.03 = 1.056.',
            'Then multiply by the two non-leakage factors: 1.056 × 0.97 × 0.99.',
          ],
          solution: 'k∞ = 1.65 × 0.714 × 0.87 × 1.03 = 1.0557. k_eff = 1.0557 × 0.97 × 0.99 = 1.014. About 1.4% supercritical: ρ = 0.014 ÷ 1.014, some 1,360 pcm, that rods or boron must hold down.',
          after: 'Now check it: is it near 1? Every factor below 1 except η and ε? Then it is believable.',
        },
      },
      {
        say: 'Now the mistakes. These are the ones graders and engineers see again and again. Learn to spot them in your own work before anyone else does.',
        board: {
          title: 'The common slips',
          lines: [
            'Barns left as barns: multiply by 10⁻²⁴ to get cm²',
            'σ used where Σ is needed (forgot the N)',
            'Percents multiplied as whole numbers: 97, not 0.97',
            'k and ρ mixed up: k = 1.01 is ρ ≈ 0.0099, not 1.01',
            'A k of 15 or 0.002: impossible, so look again',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds Σ = 5 × 10²³ per cm for a nuclide with 2 × 10²² atoms/cm³ and σ = 25 barns. What went wrong?',
          replies: [
            'The barns were never turned into cm²',
            'The atoms were counted per liter',
            'Nothing; Σ is often that large',
            'He should have divided N by σ',
          ],
          right: 0,
          why: '2 × 10²² × 25 = 5 × 10²³: the 10⁻²⁴ is missing. The right Σ is 0.5 per cm. A Σ far above a few per cm should always make you stop and look.',
        },
      },
      { say: 'The best habit is a rough check before you trust a number. Every factor sits between about 0.5 and 2, and k for a real core sits near 1.' },
      { say: 'Write each step with its unit beside it. Most slips are visible the moment a unit is written down, because the units stop matching.' },
      { say: 'And if you can, do it a second way. Compute k∞ first and then the leakage, or the other way round. Two routes to one answer is a strong check.' },
      {
        note: {
          prompt: 'Write your own checklist of three checks you will run on any k calculation before you trust it.',
          example: '1. Units: barns turned into cm². 2. Every factor is a share or ratio near 1. 3. The final k is between about 0.9 and 1.2.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: f is a share of absorptions, leakage adds two more factors, and a quick sanity check catches most mistakes before they spread.' },
    ],
    recap: [
      'Thermal utilization f is the fuel’s share of thermal absorptions: Σa(fuel) over the sum of every material’s Σa.',
      'k_eff = η f p ε × P_FNL × P_TNL. Fast neutrons leak more than thermal ones, and small cores leak more than big ones.',
      'Common slips: barns not turned into cm², σ used for Σ, percents left as whole numbers, k mixed up with ρ.',
      'Write the unit at every step and check that each factor and the final k are believable.',
    ],
    words: [
      { term: 'six-factor formula', means: 'k_eff written as η f p ε times the fast and thermal non-leakage probabilities' },
      { term: 'non-leakage probability', means: 'the chance a neutron stays in the core instead of escaping, fast or thermal' },
      { term: 'macroscopic absorption cross section', means: 'Σa = Nσa, the chance per cm of travel that a neutron is absorbed in a material' },
      { term: 'soluble boron', means: 'boric acid dissolved in a PWR’s coolant to absorb neutrons and control k' },
      { term: 'sanity check', means: 'a quick test of whether an answer is believable before you trust it' },
    ],
    homework: {
      deed: 'Work a six-factor balance three ways and keep a checklist',
      how: 'On paper, take the core from today’s problem. 1. Raise the water’s Σa from 0.08 to 0.10 (more boron) and recompute f and k_eff. 2. Then make the core smaller so P_FNL drops to 0.93 and recompute. 3. Write a short line for each on why k moved the way it did. 4. Copy your three-point checklist on top of the page and tick each item for every answer. Keep the page in your notebook.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nuc302-6',
    title: 'Practice: buckling and the size of a critical core',
    minutes: 14,
    goals: [
      'Write the geometric buckling of a bare sphere, slab and cylinder',
      'Find the critical radius of a bare core from k∞ and migration area',
      'Find k_eff of a core of a given size and judge if it is believable',
    ],
    steps: [
      {
        say: 'Last time leakage was just a number handed to you. Today you work it out from the size and shape of the core, with one-group diffusion theory.',
        board: {
          title: 'NUC 302 · Lesson 6: Buckling and critical size',
          lines: [
            'Leakage depends on size and shape',
            'Buckling B²: how curved the neutron flux must be',
            'Migration area M²: how far a neutron roams',
            'k_eff = k∞ ÷ (1 + M²B²)',
          ],
        },
      },
      { say: 'Picture the neutron flux in a bare core. It peaks in the middle and falls to near zero at the edge. A small core forces a sharp curve.' },
      { say: 'A sharper curve means more neutrons crowd toward the edge and leak out. The measure of that curvature is the geometric buckling, B².' },
      {
        say: 'For simple shapes, B² comes from the size alone. We ignore the small extrapolation distance at the edge today; it adds a couple of centimeters.',
        board: {
          title: 'Geometric buckling of bare cores',
          lines: [
            'Sphere of radius R: B² = (π / R)²',
            'Slab of thickness a: B² = (π / a)²',
            'Cylinder, radius R, height H: (2.405/R)² + (π/H)²',
            'Bigger core → smaller B² → less leakage',
            'Units: 1/cm²',
          ],
        },
      },
      {
        say: 'The other piece is the migration area, M². It is about one sixth of the mean square distance a neutron travels from birth to absorption.',
        board: {
          title: 'One-group criticality',
          lines: [
            'M² = L² + τ (thermal diffusion area + Fermi age)',
            'A light-water core: M² ≈ 50 to 60 cm²',
            'k_eff = k∞ / (1 + M²B²)',
            'Critical: B² = (k∞ − 1) / M²',
            'Then solve B² for the size',
          ],
        },
      },
      { say: 'Worked example. A bare sphere has k∞ = 1.10 and M² = 60 cm². Critical needs B² = 0.10 ÷ 60 = 0.001667 per cm², so B = 0.0408 per cm.' },
      { say: 'Then R = π ÷ B = 3.1416 ÷ 0.0408 = 77 cm. Any bigger and it is supercritical; any smaller and it leaks too much to hold a chain.' },
      {
        check: {
          ask: 'You double the radius of a bare sphere. What happens to its geometric buckling?',
          replies: ['It falls to a quarter', 'It halves', 'It doubles', 'It stays the same'],
          right: 0,
          why: 'B² = (π/R)². Double R and B² falls by 2², to a quarter. Leakage drops sharply as a core grows, which is why power reactors are big.',
        },
      },
      {
        solve: {
          title: 'k_eff of a bare sphere',
          prompt: 'A bare sphere of radius 100 cm has k∞ = 1.10 and M² = 60 cm². What is k_eff? Give three decimals.',
          answer: 1.039,
          tolerance: 0.002,
          hints: [
            'B² = (π / 100)² = 0.000987 per cm². Then M²B² = 60 × 0.000987.',
            'M²B² = 0.0592. k_eff = 1.10 ÷ 1.0592.',
          ],
          solution: 'B² = (3.1416 ÷ 100)² = 9.87 × 10⁻⁴ per cm². M²B² = 60 × 9.87 × 10⁻⁴ = 0.0592. k_eff = 1.10 ÷ 1.0592 = 1.039. The sphere is bigger than the 77 cm critical radius, so k_eff above 1 makes sense.',
          after: 'Always ask: is it bigger or smaller than critical? Then k_eff must land on the matching side of 1.',
        },
      },
      {
        solve: {
          title: 'The critical radius',
          prompt: 'A bare sphere has k∞ = 1.05 and M² = 55 cm². What radius, in cm, makes it exactly critical? Ignore the extrapolation distance.',
          answer: 104.2,
          tolerance: 0.6,
          unit: 'cm',
          hints: [
            'Critical: B² = (k∞ − 1) ÷ M² = 0.05 ÷ 55.',
            'B² = 9.09 × 10⁻⁴, so B = 0.03015 per cm. R = π ÷ B.',
          ],
          solution: 'B² = 0.05 ÷ 55 = 9.09 × 10⁻⁴ per cm². B = 0.03015 per cm. R = 3.1416 ÷ 0.03015 = 104.2 cm. A smaller excess k∞ than the worked example’s 1.10, so a bigger core than 77 cm: believable.',
          after: 'A smaller excess in k∞ needs a bigger core to hold the chain. Halve k∞ − 1 and the radius grows by √2.',
        },
      },
      {
        say: 'Now the slips. The biggest is forgetting to square, or to take the square root, at the right moment. Write B² and B as two separate lines.',
        board: {
          title: 'Buckling slips to catch',
          lines: [
            'B² and B on separate lines, each with its unit',
            'Radius, not diameter, in the sphere formula',
            'A cylinder’s H is its full height',
            'Bigger than critical size → k_eff above 1',
          ],
        },
      },
      { say: 'The second is mixing diameter and radius. The sphere formula wants the radius. A cylinder’s height H is the full height, not half.' },
      {
        check: {
          ask: 'A friend finds a critical radius of 0.04 cm for a power-reactor-like sphere. What most likely happened?',
          replies: [
            'He stopped at B and never computed R = π ÷ B',
            'He used a migration area that is too large',
            'Nothing is wrong; cores can be tiny',
            'He used a cylinder formula for a sphere',
          ],
          right: 0,
          why: '0.04 per cm is B, not R. The radius is π ÷ 0.04, about 78 cm. A core the size of a grain of sand is not believable, and that alone should trigger a second look.',
        },
      },
      { say: 'Real cores are not bare. A water reflector bounces neutrons back and shrinks the critical size by several centimeters, the reflector savings.' },
      { say: 'Designers use computer codes for this. But a one-group hand estimate tells you if a code’s answer is in the right ballpark, and that is worth a lot.' },
      {
        explain: {
          ask: 'In your own words: why does a bigger core leak a smaller share of its neutrons?',
          look: ['surface', 'volume', 'buckling', 'leak', 'curve'],
          model: 'Neutrons are made throughout the volume but escape only at the surface. As a core grows, its volume grows faster than its surface, and its flux curve flattens, so B² falls and a smaller share leaks out.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: buckling comes from shape and size, migration area from the materials, and together they tell you how big a core must be.' },
    ],
    recap: [
      'Geometric buckling: sphere (π/R)², slab (π/a)², cylinder (2.405/R)² + (π/H)². Bigger cores have smaller B².',
      'One-group: k_eff = k∞ ÷ (1 + M²B²). A light-water core has M² of about 50 to 60 cm².',
      'Critical size: set B² = (k∞ − 1)/M², then solve for R. A reflector makes the critical size smaller.',
      'Watch for B used as R, diameter used as radius, and a missing square or square root.',
    ],
    words: [
      { term: 'geometric buckling', means: 'B², a measure of how sharply the flux must curve in a core of a given size and shape' },
      { term: 'migration area', means: 'M² = L² + τ, about one sixth of the mean square distance a neutron travels from birth to absorption' },
      { term: 'Fermi age', means: 'τ, the slowing-down part of the migration area' },
      { term: 'critical radius', means: 'the radius at which a bare core of given materials has k_eff = 1' },
      { term: 'reflector', means: 'material around the core that scatters escaping neutrons back in' },
    ],
    homework: {
      deed: 'Tabulate k_eff against core radius and find where it crosses 1',
      how: 'In a spreadsheet (Google Sheets or Excel), make a column of radii from 50 to 150 cm in steps of 10. Next to it compute B² = (PI()/R)^2 and k_eff = 1.10 / (1 + 60 × B²). Chart k_eff against R and mark where it crosses 1. Check that it crosses near 77 cm. Save the file and add one line under the chart saying what the curve shows.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nuc302-7',
    title: 'Practice: reactivity, period and the prompt jump',
    minutes: 14,
    goals: [
      'Estimate a reactor period and startup rate from a step of reactivity',
      'Use the prompt jump to predict the first, fast change in power',
      'Read a simulated startup and say if what you see matches the math',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you reactivity and the period. Today you predict what a core will do, then watch a simulator to see if you were right.',
        board: {
          title: 'NUC 302 · Lesson 7: Period and prompt jump',
          lines: [
            'Add up reactivity from rods, boron and feedback',
            'Predict the period from ρ',
            'Predict the prompt jump or drop',
            'Then test it on the simulator',
          ],
        },
      },
      {
        say: 'Reactivities add. If rods add +250 pcm and a temperature rise takes −150 pcm, the core holds +100 pcm. Keep a running sum with signs.',
        board: {
          title: 'Adding reactivity',
          lines: [
            'Rods withdrawn: +250 pcm',
            'Fuel and water heat up: −150 pcm',
            'Net: +100 pcm = 0.001',
            'Write pcm as a decimal before you divide',
          ],
        },
      },
      { say: 'In dollars that +100 pcm is 0.001 ÷ 0.0065 = $0.15, fifteen cents. Operators keep every step far below one dollar, usually tens of cents at most.' },
      {
        say: 'For a small step of reactivity, one group of delayed neutrons gives a good estimate of the stable period.',
        board: {
          title: 'The stable period, one delayed group',
          lines: [
            'T ≈ (β − ρ) ÷ (λ × ρ)',
            'β ≈ 0.0065 for U-235',
            'λ ≈ 0.08 per second for a small positive step',
            'Startup rate (decades per minute) = 26.06 ÷ T',
            'Works for ρ well below β; fails near one dollar',
          ],
        },
      },
      { say: 'Worked example: ρ = +100 pcm, which is 0.001. T = (0.0065 − 0.001) ÷ (0.08 × 0.001) = 0.0055 ÷ 0.00008 = 69 seconds.' },
      { say: 'The 26.06 comes from turning e-foldings per second into tenfolds per minute: 60 ÷ ln 10. A 69-second period is about 0.38 decades per minute.' },
      {
        solve: {
          title: 'Period for a bigger step',
          prompt: 'A core at low power gets a step of ρ = +300 pcm. With β = 0.0065 and λ = 0.08 per second, what is the stable period T in seconds?',
          answer: 14.6,
          tolerance: 0.2,
          unit: 'seconds',
          hints: [
            'ρ = 300 pcm = 0.003. Then β − ρ = 0.0035.',
            'T = 0.0035 ÷ (0.08 × 0.003) = 0.0035 ÷ 0.00024.',
          ],
          solution: 'ρ = 0.003. T = (0.0065 − 0.003) ÷ (0.08 × 0.003) = 0.0035 ÷ 0.00024 = 14.6 s. Three times the reactivity gave a period nearly five times shorter, because β − ρ shrinks too.',
          after: 'A 15-second period is fast, and one group runs long for big steps: six groups give nearer 7 s. Startups stop well before that.',
        },
      },
      {
        say: 'Before the stable period sets in, there is a quick step called the prompt jump. Prompt neutrons react within a fraction of a second.',
        board: {
          title: 'The prompt jump (or drop)',
          lines: [
            'P₁ ÷ P₀ ≈ β ÷ (β − ρ)',
            '+100 pcm: 0.0065 ÷ 0.0055 = 1.18, an 18% jump',
            'A scram, ρ = −5,000 pcm: 0.0065 ÷ 0.0565 = 0.115',
            'After a scram: power falls on about an 80 s period',
            'The 80 s comes from the longest delayed group, 55 s half-life',
          ],
        },
      },
      {
        check: {
          ask: 'Right after a scram, fission power drops to about 12% at once, then falls slowly. Why not all the way to zero at once?',
          replies: [
            'Delayed neutrons keep arriving for about a minute',
            'The control rods take an hour to fall',
            'Boron adds reactivity after a scram',
            'The coolant keeps fissions going',
          ],
          right: 0,
          why: 'The prompt neutrons vanish at once, but the precursors already made keep emitting delayed neutrons. The longest-lived group, about 55 s half-life, sets the final −80 s period.',
        },
      },
      {
        lab: {
          title: 'A startup on the training simulator',
          intro: 'Come to the demonstration table. Marguerite has a desktop reactor simulator running a core at low power, with a period meter and a power trace.',
          steps: [
            {
              do: 'Withdraw a rod bank to add +100 pcm',
              see: 'Power steps up about 18% in under a second, then climbs smoothly. After a minute or two the period meter settles near 55 seconds.',
            },
            {
              do: 'Read the startup rate meter',
              ask: 'The period meter reads 55 s. What should the startup rate meter read, in decades per minute?',
              replies: ['About 0.47', 'About 2.1', 'About 0.05'],
              right: 0,
              why: 'SUR = 26.06 ÷ T = 26.06 ÷ 55 = 0.47 decades per minute. The two meters always agree, because one is computed from the other.',
            },
            {
              do: 'Insert the bank back to the start',
              see: 'Power dips quickly, then falls slowly. The period meter reads about −130 seconds. A falling period is never shorter than about −80 s.',
            },
            {
              do: 'Compare the meter with your hand estimate',
              ask: 'Your one-group estimate for +100 pcm was 69 s. The simulator, with six delayed groups, settles at 55 s. What do you conclude?',
              replies: ['The estimate is rough but in the right range', 'The simulator is broken', 'Delayed neutrons do not matter'],
              right: 0,
              why: 'One group with λ = 0.08 averages six real groups, and it runs long, more so for bigger steps. It tells you what to expect; plants use six groups and codes for real numbers.',
            },
            {
              do: 'Scram the simulator',
              see: 'All rods drop. Power falls to about a tenth in a moment, then slides down on a steady −80 second period. The decay heat line stays at a few percent.',
            },
          ],
          record: 'In your own words: what did the first second of each step show, and what did the next minute show?',
          after: 'Predict, then watch, then compare. That is how operators learn a core, and how you should check every calculation.',
        },
      },
      { say: 'Notice the decay heat line. Fission stops, but the fission products keep decaying. Right after a scram that is still about 6 to 7% of full power.' },
      { say: 'That is why cooling must go on for days after shutdown. NUC 303 takes it up. For now, keep fission power and decay heat apart in your mind.' },
      {
        solve: {
          title: 'Startup rate from a period',
          prompt: 'A startup is held on a steady period of 52 seconds. What is the startup rate in decades per minute? Use SUR = 26.06 ÷ T.',
          answer: 0.5,
          tolerance: 0.01,
          unit: 'decades per minute',
          hints: [
            'Divide 26.06 by the period in seconds.',
            '26.06 ÷ 52 = 0.501.',
          ],
          solution: 'SUR = 26.06 ÷ 52 = 0.50 decades per minute. At that rate power rises tenfold every two minutes, a common, controlled pace for a startup.',
          after: 'Half a decade a minute is a sensible pace. Always know how long tenfold will take before you pull a rod.',
        },
      },
      { say: 'Real plants also set limits on the period. A startup that gets too fast is stopped, and a very short period trips the reactor on its own.' },
      { say: 'The common slip here is using pcm as if it were a plain number. 100 pcm is 0.001, not 100 and not 0.1. Write it as a decimal before you divide.' },
      {
        check: {
          ask: 'A student uses ρ = 0.01 for a 100 pcm step and gets a period of about −4 seconds. What is the error?',
          replies: [
            'He turned 100 pcm into 0.01 instead of 0.001',
            'He used the wrong value of λ',
            'Nothing; negative periods are normal',
            'He should have used the prompt jump',
          ],
          right: 0,
          why: '1 pcm is 10⁻⁵, so 100 pcm is 0.001. At 0.01 the step is above β, past prompt critical, where the formula fails and gives nonsense like a negative period for a positive step.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a step of reactivity first cause a fast jump in power and then a slow, steady rise?',
          look: ['prompt', 'delayed', 'jump', 'period', 'precursors'],
          model: 'Prompt neutrons respond at once, so power jumps by β ÷ (β − ρ). After that, the growth is paced by the delayed neutrons from precursors, so power rises on a steady period of about a minute for small steps.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: reactivities add, a small step gives a period of (β − ρ) ÷ (λρ), and the prompt jump comes first. Predict before you pull.' },
    ],
    recap: [
      'Reactivities add with signs. Keep a running total in pcm and turn it into a decimal (1 pcm = 0.00001) before you compute.',
      'For a small step, T ≈ (β − ρ)/(λρ) with λ ≈ 0.08 per second. The startup rate is 26.06 ÷ T decades per minute.',
      'A step first gives a prompt jump of β ÷ (β − ρ). After a scram, power falls on about a −80 s period.',
      'Decay heat, about 6 to 7% right after shutdown, is not fission power and does not stop with a scram.',
    ],
    words: [
      { term: 'stable period', means: 'the steady period a core settles on after a step of reactivity, once transients die away' },
      { term: 'startup rate', means: 'how fast power rises, in decades (tenfolds) per minute: 26.06 divided by the period' },
      { term: 'prompt jump', means: 'the fast change in power, by β ÷ (β − ρ), right after a step of reactivity' },
      { term: 'decay heat', means: 'heat from the decay of fission products, which continues after the chain reaction stops' },
      { term: 'precursor', means: 'a fission fragment that later decays and gives off a delayed neutron' },
    ],
    homework: {
      deed: 'Build a table of period and startup rate for six reactivity steps',
      how: 'On paper or in a spreadsheet, compute the stable period T = (0.0065 − ρ) ÷ (0.08 × ρ) and SUR = 26.06 ÷ T for steps of 25, 50, 100, 200, 300 and 400 pcm. Add the prompt jump β ÷ (β − ρ) for each. Mark which steps give a period shorter than 30 seconds. Write two sentences on why the period shrinks so fast as ρ grows.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nuc302-8',
    title: 'Practice: xenon, boron and a reactivity budget',
    minutes: 14,
    goals: [
      'Explain how xenon-135 builds up, peaks after a shutdown and burns out',
      'Convert between boron concentration and reactivity',
      'Balance a simple reactivity budget and check it two ways',
    ],
    steps: [
      {
        say: 'Last practice lesson of the unit. We put the pieces together into a reactivity budget, the kind a reactor engineer keeps for a real core.',
        board: {
          title: 'NUC 302 · Lesson 8: Xenon, boron, budget',
          lines: [
            'Xenon-135: the poison that moves',
            'Boron: worth per ppm',
            'A budget: every pcm accounted for',
            'Two ways to check it',
          ],
        },
      },
      { say: 'Lesson 3 met xenon-135 briefly. Its thermal absorption cross section is about 2.6 million barns, the largest of any common fission product.' },
      {
        say: 'Most xenon-135 is not made directly. It comes from iodine-135, a fission product that decays into it, with a half-life of 6.6 hours.',
        board: {
          title: 'The xenon chain',
          lines: [
            'Fission → I-135 (half-life 6.6 h) → Xe-135',
            'Xe-135 half-life: 9.1 hours',
            'Removed two ways: decay, and burnout by neutrons',
            'At full power, a PWR holds about 2,500 to 3,000 pcm of xenon',
            'Equilibrium takes about 40 to 50 hours at steady power',
          ],
        },
      },
      { say: 'At power, neutrons burn xenon off as fast as most of it forms. After a shutdown, burnout stops, but the iodine keeps decaying into xenon.' },
      {
        say: 'So xenon rises after a trip, peaks about 10 hours later, then decays away over two to three days. A restart may be hard near that peak.',
        board: {
          title: 'Xenon after a shutdown from full power',
          lines: [
            'Hours 0 to about 10: xenon rises (negative reactivity)',
            'Peak: roughly 10 hours after the trip',
            'Then: it decays away over 2 to 3 days',
            'Late in a cycle the core may lack the margin to restart',
            'After a power rise: a brief dip, then a higher level',
          ],
        },
      },
      {
        check: {
          ask: 'A core trips from full power. Four hours later, what is the xenon doing?',
          replies: [
            'Still rising, because iodine decays into it and nothing burns it',
            'Falling, because the core is shut down',
            'Gone, because xenon decays in minutes',
            'Steady, exactly at its full-power level',
          ],
          right: 0,
          why: 'With no neutrons, burnout stops, but the iodine already made keeps feeding xenon. It rises for about 10 hours before decay wins and it falls.',
        },
      },
      {
        solve: {
          title: 'Xenon decay alone',
          prompt: 'Ignore the iodine. A sample of Xe-135 (half-life 9.1 h) decays for 27.3 hours. What percent of it is left?',
          answer: 12.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            '27.3 hours is how many half-lives? 27.3 ÷ 9.1.',
            'Three half-lives: (1/2)³ = 1/8.',
          ],
          solution: '27.3 ÷ 9.1 = 3 half-lives. (1/2)³ = 0.125 = 12.5%. In a real core the iodine keeps feeding it, so actual xenon falls more slowly at first.',
          after: 'Three half-lives, an eighth. Days, not hours, before the poison is truly gone.',
        },
      },
      { say: 'Now boron. In a PWR, operators trim reactivity with boric acid. Each part per million of boron is worth roughly −7 to −10 pcm, varying with the core.' },
      { say: 'The core’s own boron worth is in its core data book. It changes over the cycle, so you always use the current number, never a remembered one.' },
      {
        solve: {
          title: 'Boron to offset xenon',
          prompt: 'After a power rise, xenon will add −1,500 pcm over a day. The boron worth is −10 pcm per ppm. By how many ppm must the boron be lowered to make up for it?',
          answer: 150,
          unit: 'ppm',
          hints: [
            'Xenon takes away 1,500 pcm. Lowering boron gives it back at 10 pcm per ppm.',
            '1,500 ÷ 10 = 150 ppm.',
          ],
          solution: 'The xenon removes 1,500 pcm. Each ppm of boron removed adds 10 pcm back. 1,500 ÷ 10 = 150 ppm lower. Operators do this slowly by dilution, adding pure water and letting the boron fall.',
          after: 'Signs first, then size. Xenon takes reactivity away, so boron must come out, not go in.',
        },
      },
      {
        say: 'A budget lists every piece of reactivity and its sign. If the core is critical, the pieces must add to zero. That is your first check.',
        board: {
          title: 'A reactivity budget, critical at power',
          lines: [
            'Excess in the fuel: +10,000 pcm',
            'Xenon and samarium: −3,500 pcm',
            'Power defect (hot fuel and water): −1,500 pcm',
            'Boron at 500 ppm × −10: −5,000 pcm',
            'Sum: 0, so critical. It checks.',
          ],
        },
      },
      { say: 'The second check: compute it another way. If boron comes from the sum, boron = (10,000 − 3,500 − 1,500) ÷ 10 = 500 ppm. Same answer.' },
      { say: 'Samarium-149 is the other poison worth a line. It is stable, so after a shutdown it builds up and stays until the core runs again and burns it.' },
      { say: 'The slip people make most often is a lost sign. Xenon and power defect are negative; removing them adds reactivity. Say the sign out loud.' },
      {
        check: {
          ask: 'The core in the budget drops from full power to zero power with rods fixed. The power defect of −1,500 pcm goes away. What must the operator do?',
          replies: ['Add boron, about 150 ppm, to stay critical', 'Remove boron, about 150 ppm', 'Nothing; the core stays critical', 'Add 1,500 ppm of boron'],
          right: 0,
          why: 'Losing the −1,500 pcm power defect adds +1,500 pcm. To hold it at critical the boron must rise by 1,500 ÷ 10 = 150 ppm. Forgetting the sign would send it the wrong way.',
        },
      },
      {
        note: {
          prompt: 'Write down the two checks you will run on any reactivity budget, in your own words.',
          example: 'One: the signed pieces must add to zero if the core is critical. Two: solve for one piece another way and get the same number.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: xenon rises after a trip and peaks near 10 hours, boron trades at about 10 pcm per ppm, and a budget must sum to zero.' },
    ],
    recap: [
      'Xe-135 comes mostly from I-135 decay. After a shutdown it rises for about 10 hours, then decays away over 2 to 3 days.',
      'At full power a PWR holds about 2,500 to 3,000 pcm of xenon. Samarium-149 is a smaller, stable poison.',
      'Boron is worth roughly −7 to −10 pcm per ppm; use the core’s current value. Removing boron adds reactivity.',
      'A critical core’s reactivity budget sums to zero. Check signs, then check by solving for one piece a second way.',
    ],
    words: [
      { term: 'xenon-135', means: 'a fission product with a huge neutron absorption cross section, made mostly by iodine-135 decay' },
      { term: 'xenon peak', means: 'the rise of xenon to a maximum about 10 hours after a shutdown from high power' },
      { term: 'boron worth', means: 'the reactivity change per ppm of dissolved boron, about −7 to −10 pcm per ppm' },
      { term: 'power defect', means: 'the negative reactivity a core picks up as it goes from zero to full power and heats up' },
      { term: 'reactivity budget', means: 'a signed list of every contribution to a core’s reactivity' },
      { term: 'dilution', means: 'lowering boron by adding pure water to the coolant' },
    ],
    homework: {
      deed: 'Draw a xenon curve after a trip and balance a reactivity budget',
      how: '1. In a spreadsheet, use the one-line rule “Xe left = (1/2)^(hours ÷ 9.1)” to chart pure xenon decay over 72 hours, then sketch by hand on top of it how real xenon first rises for about 10 hours. 2. Make your own reactivity budget with five pieces and a boron line, and check it sums to zero. 3. Solve for the boron a second way. Save the file and a photo of the sketch.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nuc302-9',
    title: 'On the job: the estimated critical position',
    minutes: 14,
    goals: [
      'Build an estimated critical position from a reactivity balance',
      'Say what the operators do when the core goes critical early or late',
      'Write the hand-off to the shift manager in a short, clear email',
    ],
    steps: [
      {
        say: 'Welcome to the job. For four lessons you are a reactor engineer at a pressurized water reactor. Here is today’s request from the shift manager.',
        board: {
          title: 'NUC 302 · Lesson 9: The estimated critical position',
          lines: [
            'The case: the plant tripped this morning',
            'Restart planned 10 hours after the trip',
            '“I need the ECP by 2 p.m.”',
            'Your tools: the core data book, a spreadsheet, the procedure',
          ],
        },
      },
      { say: 'The ECP, the estimated critical position, is your prediction of where the core will go critical.' },
      { say: 'It is given as a rod height at a set boron, or as a boron at a set rod height. Today we work it as a boron, with the rods where they were.' },
      { say: 'The operators bring the core up slowly toward it, as in the approach to critical from lesson 3. Your number tells them where to expect it.' },
      {
        say: 'You build it from a reactivity balance. Start from the last time you know the core was critical, and add up everything that has changed since.',
        board: {
          title: 'ECP: what changed since the last critical state',
          lines: [
            'Power defect: full power → hot zero power (gives back +)',
            'Xenon: from its value at the trip to its value at restart',
            'Samarium, and burnup since then (small for hours)',
            'Boron or rods: whatever is left to balance to zero',
            'Every number from the core data book, today’s values',
          ],
        },
      },
      { say: 'Your data: critical at full power at 900 ppm, rods nearly out. Power defect 1,500 pcm. Xenon: −2,700 pcm at the trip, −3,400 pcm at restart.' },
      {
        check: {
          ask: 'Going from full power to hot zero power, the power defect “comes back.” Is that positive or negative reactivity?',
          replies: ['Positive: the core gains reactivity as it cools to zero power', 'Negative: the core loses reactivity', 'Zero: it does not matter at restart', 'It depends only on the xenon'],
          right: 0,
          why: 'At power, hot fuel and water cost about 1,500 pcm. At zero power that cost is gone, so the core gains +1,500 pcm. Getting this sign wrong is the classic ECP mistake.',
        },
      },
      {
        solve: {
          title: 'Estimated critical boron',
          prompt: 'Critical at full power with 900 ppm. At restart (hot zero power, same rods): power defect +1,500 pcm; xenon goes from −2,700 to −3,400 pcm. Boron worth −10 pcm/ppm. What boron, in ppm, makes it just critical?',
          answer: 980,
          unit: 'ppm',
          hints: [
            'Net change: +1,500 from the power defect, −700 from xenon (3,400 − 2,700). That is +800 pcm.',
            'Boron must take away 800 pcm: 800 ÷ 10 = 80 ppm more. 900 + 80.',
          ],
          solution: 'Power defect: +1,500 pcm. Xenon: −3,400 − (−2,700) = −700 pcm. Net: +800 pcm. To cancel it, boron must add −800 pcm: 800 ÷ 10 = 80 ppm. ECP boron = 900 + 80 = 980 ppm with rods at the same height.',
          after: 'Now check it a second way: list all four pieces with signs and make sure they sum to zero at 980 ppm.',
        },
      },
      {
        say: 'The procedure also asks for the shutdown margin: how far below critical the core would be with every rod in except the single highest-worth one.',
        board: {
          title: 'Standards you work to',
          lines: [
            'Shutdown margin: a minimum set in the plant’s tech specs',
            'Often about 1.3% Δk/k for a PWR (check the plant’s own)',
            'Critical must fall inside the procedure’s band around the ECP',
            'Outside the band: stop, insert rods, and evaluate',
            'Every calculation independently checked by a second engineer',
          ],
        },
      },
      { say: 'If the core goes critical well before the ECP, something is adding reactivity you did not expect. The operators stop and drive rods in.' },
      { say: 'In the U.S. only licensed operators move the rods. The NRC licenses Reactor Operators and Senior Reactor Operators under 10 CFR Part 55.' },
      { say: 'You advise; they operate. A good engineer knows exactly where that line is and never steps over it.' },
      {
        check: {
          ask: 'During the startup the core goes critical 900 pcm before your ECP. The band is ±500 pcm. What is the right next step?',
          replies: [
            'Insert rods, stop the startup and find the cause',
            'Keep pulling rods, the ECP was just rough',
            'Raise power quickly to check',
            'Quietly change the ECP to match',
          ],
          right: 0,
          why: 'Critical outside the band means the core is not behaving as predicted. The safe act is to stop, insert rods, and find out why. Changing the number to fit the result is never acceptable.',
        },
      },
      { say: 'Your last job is the hand-off. The shift manager reads dozens of messages a shift. Lead with the number, then the basis, then who checked it.' },
      {
        say: 'A good ECP email fits on a phone screen. Subject line with the number. No jargon the reader does not share, and nothing left to guess.',
        board: {
          title: 'The hand-off email',
          lines: [
            'Subject: ECP for today’s restart: 980 ppm, rods at ___',
            'The number, the time it is good for, the rod height',
            'The basis: power defect, xenon, boron worth',
            'Checked by: a second engineer’s name',
            'What to do if critical is outside the band',
          ],
        },
      },
      {
        code: {
          title: 'Write the ECP email',
          kind: 'write',
          prompt: 'Write a short email to the shift manager giving the ECP of 980 ppm, its basis, who checked it, and what to do if criticality falls outside the band.',
          starter: 'Hi, the ECP is done, let me know if you have questions.',
          tests: [
            { name: 'Gives the number 980 ppm', uses: '980\\s*ppm' },
            { name: 'Names xenon in the basis', uses: 'xenon', flags: 'i' },
            { name: 'Names the power defect', uses: 'power defect', flags: 'i' },
            { name: 'Says who checked it', uses: 'check', flags: 'i' },
            { name: 'Says what to do outside the band', uses: 'band', flags: 'i' },
            { name: 'Between 50 and 140 words', words: [50, 140] },
          ],
          hints: [
            'Open with the number: “The ECP for the 6 p.m. restart is 980 ppm with rods at the pre-trip height.”',
            'Then one sentence on the basis (power defect +1,500 pcm, xenon −700 pcm), one on who checked it, and one on what to do if critical falls outside the ±500 pcm band.',
          ],
          solution: 'Subject: ECP for today’s restart: 980 ppm\n\nThe ECP for the 6 p.m. restart is 980 ppm boron with control rods at the pre-trip height. The basis is the return of the power defect, +1,500 pcm, and the rise in xenon, −700 pcm, with a boron worth of −10 pcm per ppm. Dana Ruiz independently checked the calculation. If criticality falls outside the ±500 pcm band, please stop the startup, insert rods and call me before going on.',
          review: 'The professor looks for: the number first, a basis a reader could check, the name of the checker, and a clear instruction for the out-of-band case.',
          after: 'That is a hand-off someone can act on at 6 p.m. without calling you. Good.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would check before you sent an ECP to the control room.',
          example: 'Signs of each piece (power defect +, xenon −). Today’s boron worth from the data book. A second engineer’s independent check.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: an ECP is a reactivity balance from the last critical state, checked twice, handed off clearly, with a plan if the core surprises you.' },
    ],
    recap: [
      'The ECP predicts where the core will go critical. It is a signed reactivity balance from the last known critical state.',
      'Going to zero power gives back the power defect (+). Xenon after a trip takes reactivity away (−) for about 10 hours.',
      'If critical falls outside the procedure’s band, the operators stop, insert rods and evaluate. Only licensed operators move rods.',
      'The hand-off leads with the number, gives the basis and the checker, and says what to do if the core surprises you.',
    ],
    words: [
      { term: 'estimated critical position (ECP)', means: 'the predicted rod height or boron at which a core will reach criticality' },
      { term: 'shutdown margin', means: 'how far below critical the core would be with all rods in except the single highest-worth rod' },
      { term: 'technical specifications', means: 'the legally binding limits and conditions in a plant’s operating license' },
      { term: 'hot zero power', means: 'a core at operating temperature but making almost no fission power' },
      { term: 'independent verification', means: 'a second qualified person checking a calculation or action separately' },
    ],
    homework: {
      deed: 'Build an ECP worksheet in a spreadsheet and send yourself the hand-off',
      how: '1. In a spreadsheet, make rows for: last critical boron, power defect, xenon at trip, xenon at restart, boron worth, and the ECP boron, with the formula linking them. 2. Test it with today’s numbers (it must give 980 ppm). 3. Change xenon at restart to −3,000 pcm and see the ECP change. 4. Email yourself the hand-off for the new case, under 140 words. Keep the file and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nuc302-10',
    title: 'On the job: the reload and the loading pattern',
    minutes: 13,
    goals: [
      'Describe how a reload core is designed and what limits it must meet',
      'Compute an average and a peak linear heat rate from plant data',
      'Explain why a low-leakage loading pattern is used and what it costs',
    ],
    steps: [
      {
        say: 'Today you join the core design team. The plant refuels in eight months. Your manager asks: will the proposed loading pattern meet its limits?',
        board: {
          title: 'NUC 302 · Lesson 10: The reload',
          lines: [
            'The case: design the next cycle’s core',
            'About a third of the assemblies are new',
            'Where each assembly goes: the loading pattern',
            'The limits: peaking factors and shutdown margin',
          ],
        },
      },
      { say: 'Lesson 4 said a batch stays about three cycles. At each refueling the spent third comes out, fresh fuel goes in, and the rest are shuffled.' },
      {
        say: 'Where fresh fuel goes matters. Old designs put it at the edge. Most PWRs today use a low-leakage pattern: fresh fuel inside, burned fuel outside.',
        board: {
          title: 'The low-leakage loading pattern',
          lines: [
            'Burned assemblies on the edge: fewer neutrons leak out',
            'Less leakage: longer cycles from the same fuel',
            'Less neutron dose to the reactor vessel',
            'Cost: fresh fuel inside raises local power peaks',
            'Burnable poisons (gadolinium, boron coatings) tame the peaks',
          ],
        },
      },
      {
        check: {
          ask: 'Why do designers put burned fuel at the core’s edge in a low-leakage pattern?',
          replies: [
            'Neutrons near the edge would leak anyway, so low-reactivity fuel there wastes fewer',
            'Burned fuel is cooler and protects the vessel from heat',
            'Fresh fuel cannot fit in edge positions',
            'Regulators forbid fresh fuel at the edge',
          ],
          right: 0,
          why: 'Fewer neutrons are born at the edge when the fuel there is burned, so fewer leak. The neutron economy improves and the vessel sees less fast-neutron dose, at the cost of higher peaks inside.',
        },
      },
      { say: 'The limits are on heat. A rod making too much power can damage its fuel or cladding. So we track peaking: how far the hottest spot is above average.' },
      {
        say: 'Two peaking factors matter most in a PWR. Their limits are in the plant’s Core Operating Limits Report, the COLR.',
        board: {
          title: 'Peaking factors',
          lines: [
            'F_Q: peak local heat flux ÷ core average',
            'F_ΔH: hottest rod’s total power ÷ average rod',
            'Typical limits: F_Q near 2.5, F_ΔH near 1.6 (plant-specific)',
            'Linear heat rate: power per length of fuel rod, kW/m',
            'Peak linear heat rate = average × F_Q',
          ],
        },
      },
      { say: 'Here is real-scale data for a large four-loop PWR: 3,411 MW of heat, 193 assemblies of 264 rods each, and 3.66 m of fuel in each rod.' },
      {
        solve: {
          title: 'Average linear heat rate',
          prompt: 'A core makes 3,411 MW of heat in 193 assemblies, each of 264 fuel rods with 3.66 m of active fuel. Assuming all heat is made in the fuel, what is the average linear heat rate in kW/m?',
          answer: 18.3,
          tolerance: 0.1,
          unit: 'kW/m',
          hints: [
            'Total fuel length: 193 × 264 × 3.66 m = 186,484 m.',
            '3,411,000 kW ÷ 186,484 m.',
          ],
          solution: 'Rods: 193 × 264 = 50,952. Length: 50,952 × 3.66 = 186,484 m. Average: 3,411,000 kW ÷ 186,484 m = 18.3 kW/m. The real figure is a little lower, since a few percent of the heat is deposited in the water.',
          after: 'About 18 kW in every meter of a pencil-thin rod. That is why peaks matter so much.',
        },
      },
      {
        solve: {
          title: 'Peak linear heat rate',
          prompt: 'The proposed pattern has F_Q = 2.45. Using the 18.3 kW/m average, what is the peak linear heat rate in kW/m? In this example the limit is 48 kW/m.',
          answer: 44.8,
          tolerance: 0.2,
          unit: 'kW/m',
          hints: [
            'Peak = average × F_Q.',
            '18.3 × 2.45 = 44.8.',
          ],
          solution: 'Peak = 18.3 × 2.45 = 44.8 kW/m. The example limit is 48 kW/m, so the margin is 3.2 kW/m, about 7%. The pattern passes this check, and the design report says so with the margin.',
          after: 'Always give the margin, not just “pass.” A manager needs to know how close it is.',
        },
      },
      { say: 'Teams do this with computer codes: a lattice code for each assembly type, then a three-dimensional core simulator that follows the whole cycle.' },
      { say: 'Common commercial codes include Studsvik’s CASMO and SIMULATE, and the vendors’ own suites, such as Westinghouse’s.' },
      { say: 'For research and teaching, the free, open-source OpenMC Monte Carlo code is widely used. Your hand numbers check all of them.' },
      {
        say: 'The reload is then checked against the plant’s safety analysis. Every key result goes into a report that another engineer reviews.',
        board: {
          title: 'The reload paper trail',
          lines: [
            'Reload design report: the pattern and its predictions',
            'Check against the safety analysis limits',
            'U.S.: changes screened under 10 CFR 50.59',
            'Some changes need NRC approval before they are made',
            'Independent review of every key number',
          ],
        },
      },
      { say: 'A U.S. plant screens each change under 10 CFR 50.59. The screen decides if the plant can make the change itself or needs NRC approval first.' },
      {
        check: {
          ask: 'Your code says F_Q is 2.62 against a limit of 2.50 for one proposed pattern. What do you report?',
          replies: [
            'That it fails, by how much, and options such as moving fresh fuel or adding poison',
            'That it passes, because the limit is conservative anyway',
            'Nothing until you find a code setting that gives 2.50',
            'That the limit should be raised',
          ],
          right: 0,
          why: 'A limit is a limit. Report the failure, the size of it (about 5% over), and what could fix it. Tuning inputs to get a pass, or arguing the limit away, is a serious ethical breach.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a low-leakage loading pattern gain, and what does it cost?',
          look: ['leakage', 'edge', 'peaking', 'vessel', 'poison'],
          model: 'Putting burned fuel at the edge means fewer neutrons leak, so the cycle lasts longer and the vessel gets less dose. The cost is that fresh fuel sits inside, raising power peaks, which burnable poisons must flatten.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: the reload team places every assembly, checks peaking against the COLR, and reports the margin honestly, pass or fail.' },
    ],
    recap: [
      'At each refueling about a third of the fuel is replaced and the rest is shuffled. A low-leakage pattern puts burned fuel at the edge.',
      'F_Q and F_ΔH measure how far the hottest spot or rod is above average. Their limits are in the plant’s COLR.',
      'Average linear heat rate = power ÷ total fuel length (about 18 kW/m in a large PWR). Peak = average × F_Q.',
      'Report the margin, pass or fail. In the U.S., plant changes are screened under 10 CFR 50.59.',
    ],
    words: [
      { term: 'loading pattern', means: 'the map of which fuel assembly goes in which position of the core' },
      { term: 'low-leakage loading pattern', means: 'a pattern with burned fuel at the edge and fresh fuel inside, to cut leakage' },
      { term: 'peaking factor', means: 'the ratio of the hottest local or rod power to the core average' },
      { term: 'linear heat rate', means: 'the heat made per unit length of fuel rod, in kW/m or kW/ft' },
      { term: 'COLR', means: 'Core Operating Limits Report: the cycle-specific limits for a plant’s core' },
      { term: 'burnable poison', means: 'an absorber in fresh fuel, such as gadolinium, that burns away over the cycle' },
    ],
    homework: {
      deed: 'Work out average and peak linear heat rate for a real U.S. plant',
      how: '1. Pick a U.S. PWR from the NRC list (link) and note its licensed thermal power in MW. 2. Assume 193 assemblies of 264 rods and 3.66 m of fuel unless you find its real numbers (a smaller plant may have 157 or 121 assemblies). 3. Compute the average linear heat rate and the peak for F_Q = 2.5. 4. Write a three-line memo to your “manager” giving both numbers and the margin to a 48 kW/m example limit. Keep the memo.',
      link: 'https://www.nrc.gov/reactors/operating/list-power-reactor-units.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nuc302-11',
    title: 'On the job: startup physics tests',
    minutes: 14,
    goals: [
      'Name the low-power physics tests run after each refueling and why',
      'Separate the moderator temperature coefficient from a measured isothermal one',
      'Judge a measured value against its prediction and acceptance criteria',
    ],
    steps: [
      {
        say: 'The new core from last lesson is loaded. Before it goes to power, you must prove it behaves as the design predicted: low-power physics testing.',
        board: {
          title: 'NUC 302 · Lesson 11: Startup physics tests',
          lines: [
            'The case: the first startup after refueling',
            'Prove the core matches its design',
            'Measure, compare with prediction, accept or stop',
            'Today: critical boron, temperature coefficient, rod worth',
          ],
        },
      },
      { say: 'The tests are done at very low power, below the point where fission heats the core. That way temperature does not muddle the readings.' },
      { say: 'First, the all-rods-out critical boron. Dilute slowly until the core is just critical with every rod out.' },
      { say: 'That one number checks the whole core’s reactivity at once. If it is off, everything after it is suspect.' },
      { say: 'The key instrument is the reactivity computer. It reads the neutron flux and solves the kinetics equations backward to show reactivity in pcm.' },
      {
        say: 'Each test has a predicted value from the design codes and an acceptance criterion: how far off the measurement may be.',
        board: {
          title: 'The usual low-power tests (a PWR)',
          lines: [
            'All-rods-out critical boron',
            'Isothermal temperature coefficient (ITC)',
            'Control bank worths',
            'Each with a prediction and an acceptance band',
            'Bands are the plant’s own, from its test program',
          ],
        },
      },
      {
        say: 'The temperature test warms fuel and water together, giving the isothermal coefficient. For the moderator part, take off the predicted Doppler part.',
        board: {
          title: 'From ITC to MTC',
          lines: [
            'ITC = measured Δρ ÷ ΔT (fuel and water together)',
            'MTC = ITC − Doppler (fuel temperature) coefficient',
            'Units: pcm per °F in most U.S. plants',
            'MTC must be negative at power',
            'Near zero or slightly positive is possible at zero power',
          ],
        },
      },
      {
        solve: {
          title: 'The moderator temperature coefficient',
          prompt: 'Warming the core by 4 °F changes reactivity by −40 pcm. The predicted Doppler coefficient is −1.7 pcm/°F. What is the moderator temperature coefficient in pcm/°F? Give the sign.',
          answer: -8.3,
          tolerance: 0.05,
          unit: 'pcm/°F',
          hints: [
            'ITC = −40 ÷ 4 = −10 pcm/°F.',
            'MTC = ITC − Doppler = −10 − (−1.7).',
          ],
          solution: 'ITC = −40 pcm ÷ 4 °F = −10 pcm/°F. MTC = −10 − (−1.7) = −8.3 pcm/°F. Negative, so the water steadies the core as it warms.',
          after: 'Watch the double negative. Subtracting a negative Doppler coefficient makes the MTC less negative than the ITC.',
        },
      },
      {
        lab: {
          title: 'Low-power physics tests on the simulator',
          intro: 'Come to the demonstration table. Marguerite has the simulator loaded with a fresh core at hot zero power and a reactivity computer on the screen.',
          steps: [
            {
              do: 'Dilute to critical with all rods out',
              see: 'Boron falls slowly as pure water is added. The core goes critical, all rods out, at 1,262 ppm. The design predicted 1,250 ppm.',
            },
            {
              do: 'Judge the critical boron',
              ask: 'The example acceptance band is ±50 ppm of the prediction. Does 1,262 ppm pass?',
              replies: ['Yes, it is 12 ppm off', 'No, any difference fails', 'Only if the xenon is high'],
              right: 0,
              why: '1,262 − 1,250 = 12 ppm, well inside ±50. A fresh core after refueling has no xenon yet, which is one reason these tests are done right at startup.',
            },
            {
              do: 'Warm the coolant 4 °F and watch',
              see: 'The reactivity trace slides down as the water warms and settles 40 pcm lower. That is your −10 pcm/°F isothermal coefficient.',
            },
            {
              do: 'Measure control bank D by dilution',
              see: 'Marguerite inserts the bank in steps while diluting to stay near critical. The reactivity computer adds up the steps: 990 pcm in all.',
            },
            {
              do: 'Judge the bank worth',
              ask: 'Predicted 1,050 pcm, measured 990 pcm. The example band is ±10%. Does it pass?',
              replies: ['Yes, it is about 5.7% low', 'No, it is 60 pcm off', 'Cannot tell without a second test'],
              right: 0,
              why: '(990 − 1,050) ÷ 1,050 = −5.7%, inside ±10%. Record the percent, not just “pass,” so a trend over many cycles can be seen.',
            },
          ],
          record: 'In your own words: why are these tests done at very low power, before the core makes real heat?',
          after: 'That is the test program every PWR runs after refueling. Your predictions met the measurements, and the core may go to power.',
        },
      },
      {
        solve: {
          title: 'How far off is the bank worth?',
          prompt: 'A control bank was predicted to be worth 1,050 pcm and measured at 990 pcm. By what percent is the measurement below the prediction?',
          answer: 5.7,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'The difference is 1,050 − 990 = 60 pcm.',
            '60 ÷ 1,050 × 100.',
          ],
          solution: 'Difference: 60 pcm. 60 ÷ 1,050 = 0.0571 = 5.7%. Measured below predicted by 5.7%, inside an example band of ±10%.',
          after: 'Always divide by the prediction, the value you are testing against. Dividing by the measurement gives 6.1%, a small but real slip.',
        },
      },
      {
        check: {
          ask: 'A measured bank worth is 25% below its prediction, outside a ±10% band. What should happen?',
          replies: [
            'Stop and evaluate before going to power: the core may not match its design',
            'Average it with the prediction and go on',
            'Repeat the test until it passes',
            'Raise power and test again later',
          ],
          right: 0,
          why: 'A failed criterion means the core, the model or the test is wrong. Until the cause is found, the safety analysis may not hold. Retesting until it passes hides the problem.',
        },
      },
      { say: 'Why does this matter? Every accident analysis assumes the rods are worth what the design says, and that the core cools itself as it heats.' },
      { say: 'The tests turn those assumptions into measurements. A test engineer’s honesty is the last link between the code’s numbers and the real core.' },
      {
        say: 'The results go into a startup test report, signed and reviewed. Plants also compare cycle to cycle to catch slow drifts in their models.',
        board: {
          title: 'The startup test report',
          lines: [
            'Each test: predicted, measured, difference, band',
            'Difference as a percent of the prediction',
            'Signed by the test engineer, reviewed by another',
            'Kept and compared cycle to cycle',
          ],
        },
      },
      { say: 'In the U.S. the plant’s test program and its tech specs set these tests. The NRC inspects that they were run and that failures were handled.' },
      {
        check: {
          ask: 'Why do you subtract the Doppler coefficient from the ITC to get the MTC?',
          replies: [
            'The ITC includes both fuel and water heating, and the MTC is only the water part',
            'The Doppler effect only happens at full power',
            'The reactivity computer counts the Doppler twice',
          ],
          right: 0,
          why: 'In the isothermal test, fuel and water warm together, so the measured change includes both effects. The MTC is the water part, so the predicted fuel part is taken off.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a startup physics test, and why does it end in “accept” or “stop”?',
          look: ['predicted', 'measured', 'band', 'design', 'safety'],
          model: 'It compares a measured value, like critical boron or a bank worth, with the design prediction. If it is inside the band, the core matches its design and the safety analysis holds. If not, you stop and find out why.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: low-power tests check critical boron, temperature coefficients and rod worths against prediction, and a miss means stop.' },
    ],
    recap: [
      'After refueling, a PWR runs low-power physics tests: all-rods-out critical boron, the temperature coefficient and control bank worths.',
      'A reactivity computer turns the flux signal into reactivity. Tests are done below the point of adding heat.',
      'MTC = ITC − Doppler coefficient. It must be negative at power.',
      'Compare each result with its prediction as a percent of the prediction. Outside the band: stop and evaluate.',
    ],
    words: [
      { term: 'low-power physics testing', means: 'measurements of a new core at very low power to confirm it matches its design' },
      { term: 'reactivity computer', means: 'an instrument that computes reactivity from the neutron flux using the kinetics equations' },
      { term: 'isothermal temperature coefficient', means: 'the change in reactivity per degree when fuel and water warm together' },
      { term: 'moderator temperature coefficient', means: 'the change in reactivity per degree of moderator temperature alone' },
      { term: 'acceptance criterion', means: 'how far a measured value may differ from its prediction and still pass' },
      { term: 'bank worth', means: 'the total reactivity a group of control rods holds, from fully out to fully in' },
    ],
    homework: {
      deed: 'Write a one-page startup physics test plan with acceptance bands',
      how: '1. In a document or spreadsheet, make a table with columns: test, what is measured, predicted value, acceptance band, measured value, pass or stop. 2. Fill rows for critical boron, ITC and MTC, and two control banks, using today’s numbers and your own made-up predictions. 3. Make one row fail on purpose and write, under the table, the three steps you would take. Save it as a PDF.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nuc302-12',
    title: 'On the job: an anomaly, a report and safety culture',
    minutes: 14,
    goals: [
      'Check a measured reactivity against its technical specification',
      'Write a clear, factual condition report',
      'Explain what SL-1 and Chernobyl teach about reactivity and culture',
    ],
    steps: [
      {
        say: 'Last case of the unit. Two months into the cycle, your daily check shows the critical boron is drifting away from the prediction. What do you do?',
        board: {
          title: 'NUC 302 · Lesson 12: Anomaly and report',
          lines: [
            'The case: measured boron 1,320 ppm, predicted 1,250',
            'The standard: the core reactivity tech spec',
            'The document: a condition report',
            'The lesson of history: never normalize a surprise',
          ],
        },
      },
      { say: 'Plants compare measured critical boron with the prediction all through the cycle. A gap means the core holds reactivity you did not expect.' },
      {
        say: 'The standard technical specifications for a Westinghouse PWR call this “core reactivity.” Measured and predicted must agree within ±1% Δk/k.',
        board: {
          title: 'The core reactivity check',
          lines: [
            'Gap in ppm × boron worth = gap in pcm',
            '1% Δk/k = 1,000 pcm',
            'Inside ±1%: within the limit, but watch the trend',
            'Outside: the tech spec’s required actions apply',
            'Always check your plant’s own tech specs',
          ],
        },
      },
      {
        solve: {
          title: 'Is the anomaly inside the limit?',
          prompt: 'Measured critical boron is 1,320 ppm; predicted 1,250 ppm. Boron worth is −8 pcm/ppm. How large is the gap in % Δk/k? (1% Δk/k = 1,000 pcm.)',
          answer: 0.56,
          tolerance: 0.005,
          unit: '% Δk/k',
          hints: [
            'Gap in ppm: 1,320 − 1,250 = 70 ppm. In pcm: 70 × 8.',
            '560 pcm ÷ 1,000 = 0.56% Δk/k.',
          ],
          solution: '70 ppm × 8 pcm/ppm = 560 pcm. 560 ÷ 1,000 = 0.56% Δk/k. That is inside ±1%, but more than halfway to the limit. The core holds more reactivity than predicted, since it needs more boron to stay critical.',
          after: 'Inside the limit, yes. But halfway there and growing is exactly the kind of thing a good engineer writes up now.',
        },
      },
      { say: 'Inside the limit is not the same as fine. A drift that grows each week means something in the model or the core is not what you think.' },
      { say: 'So you write a condition report. Every U.S. plant has a corrective action program, and anyone can and should write one when something looks wrong.' },
      {
        say: 'A condition report is short and factual. It says what you saw, not who to blame. Someone else may read it years from now, so leave nothing to guess.',
        board: {
          title: 'A good condition report',
          lines: [
            'What: the facts, with numbers and units',
            'When and where: date, cycle, instrument used',
            'Standard: which limit, and how close you are',
            'Done so far: what you checked or did at once',
            'Asked for: the evaluation you recommend',
          ],
        },
      },
      {
        code: {
          title: 'Write the condition report',
          kind: 'write',
          prompt: 'Write a short condition report on the boron gap: the facts, the limit and how close it is, what you checked, and what you recommend.',
          starter: 'Boron is off again. Probably the code. Someone should look at it.',
          tests: [
            { name: 'Gives both boron values', count: '1,?320|1,?250', min: 2 },
            { name: 'Gives the gap in pcm or Δk/k', uses: '560\\s*pcm|0\\.56' },
            { name: 'Names the limit', uses: '1\\s*%' },
            { name: 'Recommends an evaluation', uses: 'recommend', flags: 'i' },
            { name: 'No guessing at blame', lacks: 'probably|someone', flags: 'i' },
            { name: 'Between 50 and 150 words', words: [50, 150] },
          ],
          hints: [
            'Start with the facts: “On day 60 of cycle 24, measured critical boron was 1,320 ppm against a predicted 1,250 ppm.”',
            'Then the gap (560 pcm, 0.56% Δk/k) against the ±1% limit, what you checked (the boron sample, the instruments), and what you recommend (an evaluation of the core model).',
          ],
          solution: 'On day 60 of cycle 24, measured critical boron was 1,320 ppm against a predicted 1,250 ppm. With a boron worth of −8 pcm/ppm, the gap is 560 pcm, or 0.56% Δk/k, inside the ±1% Δk/k core reactivity limit but over half of it. The gap has grown by about 10 ppm a week for four weeks. The boron sample was repeated by chemistry and agreed within 5 ppm. I recommend an evaluation of the core model and the input data before the gap reaches 0.75% Δk/k.',
          review: 'The professor looks for: numbers with units, the limit and the margin, what was already checked, a clear recommendation, and no blame or guessing.',
          after: 'That report gives the next person everything they need. That is what a safety culture looks like on paper.',
        },
      },
      { say: 'Some events must also be reported to the NRC. Its rules, 10 CFR 50.72 and 50.73, set which events and how fast. Licensing staff handle those.' },
      { say: 'And 10 CFR 50.7 protects workers who raise safety concerns. Raising one is not disloyal. It is the job.' },
      {
        say: 'History shows why. Two accidents every reactor engineer studies were, at heart, about reactivity and about people.',
        board: {
          title: 'Two lessons from history',
          lines: [
            'SL-1, Idaho, 1961: a rod pulled out by hand too far',
            'Prompt critical in milliseconds; three men killed',
            'Chernobyl, 1986: RBMK with a positive void coefficient',
            'A test at low power with too few rods in the core',
            'Both: design weaknesses, and warnings not heeded',
          ],
        },
      },
      {
        check: {
          ask: 'What design feature made the Chernobyl RBMK reactor so dangerous at low power?',
          replies: [
            'A positive void coefficient: boiling added reactivity',
            'A negative Doppler coefficient',
            'Too much soluble boron in the coolant',
            'A heavy-water moderator',
          ],
          right: 0,
          why: 'In that RBMK, steam bubbles in the water raised k, so more power made more steam and more power. Light-water reactors licensed in the U.S. have a negative void coefficient by design.',
        },
      },
      { say: 'At SL-1, one rod held so much reactivity that pulling it too far made the core prompt critical.' },
      { say: 'Today, designs and the shutdown margin rules see that no single stuck or pulled rod can do that. Each rule has an accident behind it.' },
      {
        check: {
          ask: 'Your gap is inside the limit. A coworker says, “It always drifts a bit; no need to write it up.” What is the right response?',
          replies: [
            'Write the report anyway; a growing drift is worth evaluating',
            'Agree, since it is inside the limit',
            'Wait until it is outside the limit',
            'Quietly adjust the prediction to match',
          ],
          right: 0,
          why: 'Treating a surprise as normal because nothing bad has happened yet is how accidents grow. A report costs little; an unexplained drift can mean a wrong model or a real problem.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does a strong safety culture look like for a reactor engineer on an ordinary day?',
          look: ['report', 'question', 'limit', 'honest', 'stop'],
          model: 'You question results that surprise you, report them in plain facts even when they are inside the limit, never adjust numbers to fit, and stop or ask when you are not sure. Raising a concern is part of the job.',
        },
      },
      { pause: PAUSE },
      { say: 'In short: check against the limit, report the trend early and honestly, and remember that history’s worst accidents began with surprises left alone.' },
    ],
    recap: [
      'The gap in ppm times the boron worth gives the gap in pcm. A Westinghouse-type limit is ±1% Δk/k (1,000 pcm) between measured and predicted.',
      'A condition report gives facts with numbers, the limit and margin, what was checked, and a recommendation, never blame.',
      'NRC rules 10 CFR 50.72 and 50.73 cover event reports, and 10 CFR 50.7 protects workers who raise safety concerns.',
      'SL-1 (1961) and Chernobyl (1986) were reactivity accidents with design flaws and ignored warnings at their heart.',
    ],
    words: [
      { term: 'reactivity anomaly', means: 'a difference between a core’s measured and predicted reactivity' },
      { term: 'condition report', means: 'a written record of a problem or concern, entered into a plant’s corrective action program' },
      { term: 'corrective action program', means: 'a plant’s system for finding, evaluating and fixing problems' },
      { term: 'void coefficient', means: 'the change in reactivity as steam bubbles form in the coolant' },
      { term: 'prompt critical', means: 'a state where prompt neutrons alone sustain the chain, so power rises in milliseconds' },
      { term: 'safety culture', means: 'the shared habits and values that put safety first, such as questioning and reporting' },
    ],
    homework: {
      deed: 'Read one real NRC event report and summarize it in plain words',
      how: '1. Open the NRC event notification reports page (link) and pick one report from a power reactor. 2. In a document, write five lines: what happened, which system, what the operators did, whether reactivity or rods were involved, and what you would want to know next. 3. Add one line on what a condition report about it might recommend. Keep it factual: no guesses about blame. Save the page.',
      link: 'https://www.nrc.gov/reading-rm/doc-collections/event-status/event/index.html',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nuc302-13',
    title: 'Your project: plan a reactor kinetics model',
    minutes: 13,
    goals: [
      'State a project question your own model can answer, and what counts as done',
      'Write down the model, its constants and its starting values',
      'Plan four sittings, each with something to hand in',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you build one thing and keep it: a working model of a reactor’s power in a spreadsheet, with a report.',
        board: {
          title: 'NUC 302 · Lesson 13: Plan the project',
          lines: [
            'Build: a point-kinetics model in a spreadsheet',
            'Ask: how does power answer a step of reactivity?',
            'Check: against the prompt jump and period formulas',
            'Show: a chart and a one-page report',
            'Sittings: plan, build, check and improve, finish',
          ],
        },
      },
      { say: 'Why this? Because it is how reactor physicists really work: write the equations and step them forward on a computer.' },
      { say: 'Then they test the result against what they already know. A model nobody has checked is only a guess with decimals.' },
      { say: 'It needs only a free spreadsheet, Google Sheets or Excel, and the physics of lessons 3 and 7. Nothing in it touches anything dangerous.' },
      {
        say: 'Start with a question you can answer. “How do reactors work?” is too big. A good one names the input, the output and the check.',
        board: {
          title: 'A question you can answer',
          lines: [
            'Too big: “How does a reactor behave?”',
            'Good: “After a +100 pcm step, how does power change in 60 s?”',
            'Good: “Does my model match T = (β − ρ) ÷ (λρ)?”',
            'Test: could someone rerun my sheet and get my numbers?',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question can a spreadsheet model really answer?',
          replies: [
            'Is nuclear power safe?',
            'How long does my model take to double power after a +100 pcm step?',
            'How do I design a reactor?',
            'Why did Chernobyl happen?',
          ],
          right: 1,
          why: 'Only the second has a number your model makes and a formula can check. The others are far bigger than one spreadsheet and need much more than point kinetics.',
        },
      },
      { say: 'The model is point kinetics with one group of delayed neutrons. It treats the whole core as a single point.' },
      { say: 'It tracks two numbers over time: the power n, and C, the delayed-neutron precursors waiting to decay.' },
      {
        say: 'Here are the two equations. Each says how fast a number changes. Your sheet will step them forward a small time dt at a time.',
        board: {
          title: 'One-group point kinetics',
          lines: [
            'dn/dt = ((ρ − β) ÷ Λ) × n + λ × C',
            'dC/dt = (β ÷ Λ) × n − λ × C',
            'β = 0.0065 · λ = 0.08 per s · Λ = 0.0001 s',
            'Λ: the prompt neutron generation time',
            'Start: n = 1 (relative power), C at its steady value',
          ],
        },
      },
      { say: 'The starting C must hold the core steady before the step. Set dn/dt to zero with ρ = 0 and solve: C₀ = β × n₀ ÷ (λ × Λ).' },
      {
        solve: {
          title: 'The starting precursors',
          prompt: 'With β = 0.0065, λ = 0.08 per second, Λ = 0.0001 s and n₀ = 1, what is the steady starting value C₀ = β n₀ ÷ (λ Λ)?',
          answer: 812.5,
          tolerance: 0.5,
          hints: [
            'The bottom: λ × Λ = 0.08 × 0.0001 = 0.000008.',
            '0.0065 ÷ 0.000008 = 812.5.',
          ],
          solution: 'λΛ = 0.08 × 0.0001 = 8 × 10⁻⁶. C₀ = 0.0065 × 1 ÷ 8 × 10⁻⁶ = 812.5. Check: with ρ = 0, dn/dt = (−0.0065 ÷ 0.0001) × 1 + 0.08 × 812.5 = −65 + 65 = 0. Steady.',
          after: 'Always prove the starting point is steady. If power drifts with ρ = 0, the model is wrong before it begins.',
        },
      },
      {
        say: 'The time step matters. Too big a step makes this kind of model blow up. We will use dt = 0.01 s, and test that choice in lesson 15.',
        board: {
          title: 'Size of the sheet',
          lines: [
            'dt = 0.01 s, run for 60 s',
            'Rows = 60 ÷ 0.01 = 6,000 (plus a header)',
            'Columns: time, n, C, and ρ',
            'Constants in their own cells, named, not typed into formulas',
          ],
        },
      },
      {
        solve: {
          title: 'Predict before you build',
          prompt: 'For a +100 pcm step, lesson 7 gave a prompt jump of 1.18 and a period of 68.75 s. Predict n at 60 s using n ≈ 1.18 × e^(60 ÷ 68.75). Give two decimals.',
          answer: 2.83,
          tolerance: 0.02,
          hints: [
            '60 ÷ 68.75 = 0.873. e^0.873 = 2.39.',
            '1.18 × 2.39 = 2.83.',
          ],
          solution: '60 ÷ 68.75 = 0.8727. e^0.8727 = 2.393. n ≈ 1.18 × 2.393 = 2.83. Write this prediction in your plan now, before you build, so the check in lesson 15 is honest.',
          after: 'A prediction written down first is the strongest test of a model. You cannot fool yourself after the fact.',
        },
      },
      { say: 'Keep it honest and safe. This is a teaching model, not a design tool. Never present it as a way to run or judge a real reactor.' },
      {
        check: {
          ask: 'Why write your prediction of 2.83 into the plan before you build the model?',
          replies: [
            'So the later comparison is a real test you cannot bend after the fact',
            'Because the spreadsheet needs it as an input',
            'So you can skip building the model',
            'Because the NRC requires it',
          ],
          right: 0,
          why: 'A prediction made first can fail, and that is what makes it a test. One written after seeing the result will always agree, and so proves nothing.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In three to six sentences, state your project question, name the model and its constants, give your prediction, and say when you will finish.',
          starter: 'I will make a reactor spreadsheet.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names point kinetics', uses: 'point kinetics', flags: 'i' },
            { name: 'Gives the reactivity step in pcm', uses: '\\d+\\s*pcm' },
            { name: 'Gives a prediction', uses: '2\\.8|predict', flags: 'i' },
          ],
          hints: [
            'Start with the question: “After a +100 pcm step, how does power change over 60 seconds?”',
            'Then name one-group point kinetics with β, λ and Λ, give your 2.83 prediction, and a finish date.',
          ],
          solution: 'My project asks how reactor power changes in the 60 seconds after a +100 pcm step of reactivity. I will build a one-group point kinetics model in Google Sheets with β = 0.0065, λ = 0.08 per second and Λ = 0.0001 s, stepped every 0.01 s. I predict a prompt jump to about 1.18 and a power near 2.83 times the start at 60 seconds. I will finish the chart and a one-page report by the end of next week.',
          review: 'The professor looks for: an answerable question, the model and constants named, a written prediction, and a real finish date.',
          after: 'That plan is clear enough for anyone to rebuild your model. Put it on the first tab of your sheet.',
        },
      },
      {
        note: {
          prompt: 'Write what “done” means for your project in two or three lines, so you will know when to stop.',
          example: 'Done = a sheet that runs 60 s, passes three checks, a chart of power, and a one-page report a classmate understood.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: one question, one model with named constants, a prediction written first, and four sittings each ending in something to hand in.' },
    ],
    recap: [
      'The project: a one-group point-kinetics model in a spreadsheet, a chart, and a one-page report.',
      'The equations: dn/dt = ((ρ − β)/Λ) n + λC and dC/dt = (β/Λ) n − λC, with β = 0.0065, λ = 0.08/s, Λ = 0.0001 s.',
      'Start steady: n₀ = 1 and C₀ = β n₀ ÷ (λΛ) = 812.5. Step by dt = 0.01 s for 60 s.',
      'Write the prediction (about 2.83 at 60 s) before building, and keep it a teaching model, not a design tool.',
    ],
    words: [
      { term: 'point kinetics', means: 'a model of reactor power over time that treats the whole core as one point' },
      { term: 'prompt neutron generation time', means: 'Λ, the average time between one generation of prompt neutrons and the next' },
      { term: 'time step', means: 'dt, the small amount of time a model moves forward in one row or one step' },
      { term: 'initial condition', means: 'the starting values of a model, here n₀ = 1 and C₀ at its steady value' },
      { term: 'done criteria', means: 'the plain test of whether a piece of work is finished' },
    ],
    homework: {
      deed: 'Write your project plan and set up the constants in a spreadsheet',
      how: '1. In Google Sheets or Excel, make a first tab called Plan and paste your project question, the two equations, your prediction (about 2.83 at 60 s) and your finish date. 2. On a second tab, put β, λ, Λ, ρ and dt in their own labeled cells. 3. Add a cell that computes C₀ and check it shows 812.5. 4. Write your done criteria under the plan. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nuc302-14',
    title: 'Your project: build and run the model',
    minutes: 14,
    goals: [
      'Turn the two equations into spreadsheet formulas, one row per step',
      'Work the first step by hand to prove the formulas are right',
      'Run the model for 60 seconds and chart the power',
    ],
    steps: [
      {
        say: 'Today you build. By the end your sheet should run 60 seconds of reactor time and draw a chart. Open your file from last time.',
        board: {
          title: 'NUC 302 · Lesson 14: Build and run',
          lines: [
            'Turn each equation into one formula',
            'Work row 1 by hand, then compare',
            'Fill down 6,000 rows',
            'Chart power against time',
          ],
        },
      },
      { say: 'The method is called Euler stepping. The new value is the old value, plus the rate of change times the time step. Nothing more.' },
      {
        say: 'Put the constants in named cells, so every formula reads like the physics. In Google Sheets: Data, Named ranges. In Excel: Formulas, Define Name.',
        board: {
          title: 'The formulas (row 3, from row 2)',
          lines: [
            'A3 (time): =A2 + dt',
            'B3 (n): =B2 + dt*((rho-beta)/Lam*B2 + lam*C2)',
            'C3 (C): =C2 + dt*(beta/Lam*B2 - lam*C2)',
            'Row 2: time 0, n = 1, C = 812.5',
            'Then fill rows 3 onward down to time 60',
          ],
        },
      },
      { say: 'Refer to constants by name, or by an absolute address like $F$2. A plain F2 shifts as you fill down, and every row after it is wrong.' },
      { say: 'Note that both new values use the old row’s n and C. If you mix in the new row’s n by mistake, the model is no longer the one you planned.' },
      {
        solve: {
          title: 'The first step by hand',
          prompt: 'With ρ = 0.001, β = 0.0065, Λ = 0.0001 s, λ = 0.08/s, dt = 0.01 s, n = 1 and C = 812.5, what is n after one step? n₁ = n + dt × ((ρ − β)/Λ × n + λC).',
          answer: 1.1,
          tolerance: 0.002,
          hints: [
            '(ρ − β)/Λ = −0.0055 ÷ 0.0001 = −55. And λC = 0.08 × 812.5 = 65.',
            'Rate = −55 + 65 = 10 per second. n₁ = 1 + 0.01 × 10.',
          ],
          solution: '(0.001 − 0.0065) ÷ 0.0001 = −55. λC = 0.08 × 812.5 = 65. Rate = −55 × 1 + 65 = 10 per second. n₁ = 1 + 0.01 × 10 = 1.10. Your sheet’s B3 must show 1.1.',
          after: 'If B3 shows 1.1, your formula is right. If not, fix it now, before 6,000 rows copy the mistake.',
        },
      },
      {
        solve: {
          title: 'The precursors after one step',
          prompt: 'Same values. What is C after one step? C₁ = C + dt × (β/Λ × n − λC).',
          answer: 812.5,
          tolerance: 0.05,
          hints: [
            'β/Λ × n = 0.0065 ÷ 0.0001 × 1 = 65. λC = 65 too.',
            'The rate is 65 − 65 = 0, so C does not change on the first step.',
          ],
          solution: 'β/Λ × n = 65, λC = 65, rate = 0. C₁ = 812.5 + 0.01 × 0 = 812.5. The precursors only start to grow once n has risen, which is why the delayed part lags.',
          after: 'Right. The jump in n comes first; C catches up later. That is the prompt jump and the delayed rise, in two cells.',
        },
      },
      {
        check: {
          ask: 'Your B3 shows 0.45 instead of 1.1. What is the most likely slip?',
          replies: [
            'The λ × C term is missing, or C₀ was left at zero',
            'The chart is the wrong type',
            'Google Sheets cannot do this',
            'The time step is too small',
          ],
          right: 0,
          why: 'Without the +65 from λC, the rate is −55 alone, so n = 1 − 0.01 × 55 = 0.45. Check that C2 holds 812.5 and that the n formula adds lam*C2.',
        },
      },
      { say: 'Now fill down. Select row 3, then drag or double-click the fill handle until time reaches 60. That is 6,000 rows, and the sheet handles it fine.' },
      { say: 'Check a few rows as you go. At time 0.1 s, n should be near 1.18: the prompt jump. At 10 s, about 1.37. At 60 s, near 2.82.' },
      {
        say: 'Then chart it. Select the time and n columns and insert a line chart. Label both axes with units. A chart without labels is not finished.',
        board: {
          title: 'What your chart should show',
          lines: [
            'A quick rise to about 1.18 in a tenth of a second',
            'Then a smooth, steady exponential climb',
            'About 1.83 at 30 s and 2.82 at 60 s',
            'Axes: time (s) and relative power (n ÷ n₀)',
            'Title: the step size and the constants used',
          ],
        },
      },
      {
        check: {
          ask: 'Your chart shows power at 60 s of 2.82, and your plan predicted 2.83. What do you write in your log?',
          replies: [
            'Model 2.82 vs prediction 2.83: agree within 0.4%',
            'Model is wrong because it is not exactly 2.83',
            'Nothing yet, since it is close',
            'Change the prediction to 2.82',
          ],
          right: 0,
          why: 'Record both numbers and the difference. A 0.4% gap is what a one-step method and a rounded formula should give. Changing the prediction afterward would make the check worthless.',
        },
      },
      { say: 'Six thousand rows sounds like a lot, but each one is the same simple rule. That is the beauty of a stepping model: simple steps, rich behavior.' },
      { say: 'Keep a log tab. Each time you change something, write the date, what you changed and what happened. That log is part of what you hand in.' },
      { say: 'If you are stuck, the fix is almost always one of three things: a cell reference that did not shift, a missing bracket, or a constant typed wrong.' },
      {
        say: 'Last, save a copy now, before any changes in lesson 15. A working version you can return to is cheap insurance.',
        board: {
          title: 'Before you close the file',
          lines: [
            'Row 3 by hand matches the sheet (1.1 and 812.5)',
            'Spot checks at 0.1 s, 10 s and 60 s',
            'A labeled chart',
            'A log entry and a saved copy',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why does n jump fast at the start but C stays put on the first step?',
          look: ['prompt', 'delayed', 'precursors', 'rate', 'lag'],
          model: 'The step in ρ changes the rate of n at once, because prompt neutrons react immediately. C changes only as n changes, since precursors are made from fissions and decay slowly, so they lag and then drive the slow rise.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Euler stepping: new value = old value + rate × dt, using only the old row’s values.',
      'With named constants: n₁ = n + dt((ρ − β)/Λ n + λC) and C₁ = C + dt(β/Λ n − λC).',
      'Check row 1 by hand (1.1 and 812.5), then spot-check about 1.18 at 0.1 s and about 2.82 at 60 s.',
      'Chart with labeled axes, keep a log of every change, and save a working copy.',
    ],
    words: [
      { term: 'Euler method', means: 'a way to step equations forward: new value = old value + rate × time step' },
      { term: 'named range', means: 'a spreadsheet cell or range given a name, so formulas can use it by name' },
      { term: 'fill down', means: 'copying a formula down a column so each row refers to the row above' },
      { term: 'spot check', means: 'comparing a few values from a model with numbers known by another route' },
      { term: 'relative power', means: 'power divided by its starting value, n ÷ n₀' },
    ],
    homework: {
      deed: 'Build the model, run 60 seconds and chart the power',
      how: '1. In your project sheet, enter the time, n and C formulas in row 3 and fill down to 60 s. 2. Check that row 3 shows n = 1.1 and C = 812.5. 3. Spot-check n near 1.18 at 0.1 s, 1.37 at 10 s and 2.82 at 60 s. 4. Insert a labeled line chart of n against time. 5. Start a Log tab with today’s entry. Save the file and a copy called “v1 working.”',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nuc302-15',
    title: 'Your project: check the model and improve it',
    minutes: 14,
    goals: [
      'Run four checks on your model and record each result',
      'Find the largest time step the model can take, and why',
      'Add temperature feedback and predict where power settles',
    ],
    steps: [
      {
        say: 'Your model runs and draws a curve. Today you find out whether to believe it, then make it a little more like a real core.',
        board: {
          title: 'NUC 302 · Lesson 15: Check and improve',
          lines: [
            'Check 1: no step, no change',
            'Check 2: the prompt jump',
            'Check 3: the period',
            'Check 4: the time step',
            'Improve: add feedback',
          ],
        },
      },
      { say: 'Check 1 is the zero test. Set ρ to 0 and run. Power must stay at exactly 1 for all 60 seconds. Any drift means the starting C or a formula is wrong.' },
      { say: 'Check 2 is the prompt jump. At about 0.1 s your sheet should show near 1.18, which is β ÷ (β − ρ) = 0.0065 ÷ 0.0055.' },
      {
        say: 'Check 3 is the period. Take power at two times on the smooth part of the curve, and the period falls out of a logarithm.',
        board: {
          title: 'The period from your own numbers',
          lines: [
            'T = (t₂ − t₁) ÷ ln(n₂ ÷ n₁)',
            'Use times well after the jump, such as 30 s and 60 s',
            'Compare with (β − ρ) ÷ (λρ) = 68.75 s',
            'Agreement within about 1% is a pass',
          ],
        },
      },
      {
        solve: {
          title: 'The period from the model',
          prompt: 'Your sheet shows n = 1.826 at 30 s and n = 2.823 at 60 s. What period T, in seconds, does that give? T = (t₂ − t₁) ÷ ln(n₂ ÷ n₁).',
          answer: 68.9,
          tolerance: 0.3,
          unit: 'seconds',
          hints: [
            'n₂ ÷ n₁ = 2.823 ÷ 1.826 = 1.546. ln(1.546) = 0.436.',
            'T = 30 ÷ 0.436.',
          ],
          solution: 'Ratio = 2.823 ÷ 1.826 = 1.546. ln 1.546 = 0.4357. T = 30 ÷ 0.4357 = 68.9 s. The formula gave 68.75 s. They agree within 0.2%: a pass.',
          after: 'Two routes, one answer. That agreement is the strongest evidence in your report.',
        },
      },
      {
        say: 'Check 4 is the time step. Halve dt to 0.005 s and run again. If n at 60 s barely changes, your step was small enough.',
        board: {
          title: 'The time step test',
          lines: [
            'dt = 0.01 s: n(60) = 2.823',
            'dt = 0.005 s: n(60) = 2.823 (the same to 3 decimals)',
            'dt = 0.04 s: the numbers swing wildly and blow up',
            'Limit for this method: dt < 2Λ ÷ (β − ρ)',
            'Write all three runs in your log',
          ],
        },
      },
      { say: 'Why does a big step blow up? The fast prompt part of the model changes on a scale of Λ ÷ (β − ρ), about two hundredths of a second.' },
      { say: 'Euler stepping cannot leap over a change that fast. Past the limit, each step overshoots more than the last, and the numbers explode.' },
      {
        solve: {
          title: 'The largest stable time step',
          prompt: 'For this method the step must be below 2Λ ÷ (β − ρ). With Λ = 0.0001 s, β = 0.0065 and ρ = 0.001, what is that limit in seconds?',
          answer: 0.036,
          tolerance: 0.0005,
          unit: 'seconds',
          hints: [
            'β − ρ = 0.0055. 2Λ = 0.0002.',
            '0.0002 ÷ 0.0055 = 0.0364.',
          ],
          solution: '2Λ ÷ (β − ρ) = 0.0002 ÷ 0.0055 = 0.036 s. So 0.01 s is safe, 0.04 s is past the limit, which is exactly what your sheet showed.',
          after: 'Now you know why it failed, not just that it did. That sentence belongs in your report.',
        },
      },
      {
        check: {
          ask: 'A classmate’s zero test shows power slowly drifting up to 1.02 over 60 s with ρ = 0. What is the likely cause?',
          replies: [
            'C₀ is not at its steady value of 812.5',
            'The time step is too small',
            'The chart’s axes are not labeled',
            'Point kinetics always drifts',
          ],
          right: 0,
          why: 'With ρ = 0 the only way n can change is if λC₀ does not cancel β/Λ × n₀. A C₀ of, say, 815 instead of 812.5 makes power creep. Fix the start, then rerun every check.',
        },
      },
      { say: 'Now improve it. A real core pushes back: as power rises, fuel and water heat, and k falls. Lesson 3 called it negative feedback.' },
      {
        say: 'Add one column for ρ. Make it the step minus a feedback term that grows with power. Then use that cell, not the fixed ρ, in the n formula.',
        board: {
          title: 'Adding feedback',
          lines: [
            'ρ = ρ_step − α × (n − 1)',
            'Try α = 0.001 (100 pcm per unit of extra power)',
            'Power settles where ρ = 0: n = 1 + ρ_step ÷ α',
            'For ρ_step = 0.001: n settles at 2',
            'A real core’s feedback is more complex: this shows the idea',
          ],
        },
      },
      {
        lab: {
          title: 'Your model beside the training simulator',
          intro: 'Bring your sheet to the demonstration table. Marguerite will run the same +100 pcm step on the simulator, which uses six delayed groups.',
          steps: [
            {
              do: 'Run the step with feedback off',
              see: 'The simulator rises to about 1.18 at once, then climbs on a period near 55 s. Your one-group sheet says 68.9 s.',
            },
            {
              do: 'Compare the two periods',
              ask: 'Your model says 68.9 s, the six-group simulator 55 s. What is the fairest conclusion?',
              replies: [
                'The gap is the one-group model’s known limit, worth reporting',
                'Your sheet has a bug',
                'The simulator is wrong',
              ],
              right: 0,
              why: 'One group with λ = 0.08 is a rough average of six real groups. Here it makes the period about a quarter too long. That is the model’s limit, not an error to hide.',
            },
            {
              do: 'Turn feedback on in both',
              see: 'Both curves now rise and then bend over. Both level off near 2.0, since the settled level depends only on the step and α. Neither runs away.',
            },
            {
              do: 'Predict the level with stronger feedback',
              ask: 'If α doubles to 0.002, where should power settle for the same 100 pcm step?',
              replies: ['n = 1.5', 'n = 2', 'n = 3'],
              right: 0,
              why: 'n = 1 + ρ_step ÷ α = 1 + 0.001 ÷ 0.002 = 1.5. Stronger feedback holds power closer to where it started. The simulator settles near 1.5 too.',
            },
          ],
          record: 'In your own words: where does your model agree with the simulator, where does it not, and why?',
          after: 'That comparison, with its honest gap, is what makes your project believable. Put it in your report.',
        },
      },
      {
        check: {
          ask: 'With feedback on, your power settles at 2.0 and stays there. What is the total reactivity at that point?',
          replies: ['Zero: feedback cancels the step', '+100 pcm, the step', '−100 pcm', 'It keeps growing'],
          right: 0,
          why: 'Power holds steady only when the core is exactly critical, so ρ = 0. The feedback term α(n − 1) = 0.001 × 1 has grown to cancel the +100 pcm step.',
        },
      },
      { say: 'Checking a model against its own equations is verification. Checking it against something else, like the simulator, is validation. You need both.' },
      { say: 'Write each check in your log as passed or failed, with the numbers. A failed check that you found and fixed is a strength in a report, not a weakness.' },
      {
        explain: {
          ask: 'In your own words: why does adding feedback make power level off instead of climbing forever?',
          look: ['feedback', 'reactivity', 'zero', 'power', 'heat'],
          model: 'As power rises, the feedback term takes reactivity away. When it cancels the step, total ρ is zero, the core is critical again, and power holds at the new, higher level.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: four checks, each with numbers in the log; a step-size limit you can explain; and feedback that makes the model behave like a real core.' },
    ],
    recap: [
      'The zero test (no change with ρ = 0) and the prompt jump (about 1.18 at 0.1 s) check the start and the fast part.',
      'The period from two points, T = Δt ÷ ln(n₂/n₁), should agree with (β − ρ)/(λρ), here 68.9 s against 68.75 s.',
      'Euler stepping is stable only for dt < 2Λ/(β − ρ), about 0.036 s here. Halve dt to prove the answer does not change.',
      'Feedback ρ = ρ_step − α(n − 1) makes power settle at n = 1 + ρ_step/α instead of rising forever.',
    ],
    words: [
      { term: 'verification', means: 'checking that a model solves its own equations correctly' },
      { term: 'validation', means: 'checking that a model matches the real thing, or a trusted reference' },
      { term: 'numerical stability', means: 'whether a stepping method keeps errors small or lets them grow without limit' },
      { term: 'feedback coefficient', means: 'α, how much reactivity is taken away per unit of extra power' },
      { term: 'convergence test', means: 'rerunning with a smaller step to show the answer no longer changes' },
    ],
    homework: {
      deed: 'Run four checks on your model, add feedback and log every result',
      how: '1. Zero test: set ρ = 0 and confirm n stays 1. 2. Prompt jump: read n near 0.1 s. 3. Period: compute T from n at 30 s and 60 s. 4. Step test: run dt = 0.005, 0.01 and 0.04 and record n at 60 s. 5. Add a ρ column with feedback (α = 0.001) and check power settles near 2. Log each check as passed or failed with its numbers. Save the file as “v2 checked.”',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nuc302-16',
    title: 'Your project: finish, show and name it',
    minutes: 13,
    goals: [
      'Finish a one-page report with a chart, the checks and the model’s limits',
      'Describe the project in a résumé line and a one-minute interview answer',
      'Choose what to learn next in reactor physics',
    ],
    steps: [
      {
        say: 'Last sitting. You have a working, checked model. Today you finish it into something another person can read, and you learn to talk about it.',
        board: {
          title: 'NUC 302 · Lesson 16: Finish and show',
          lines: [
            'A one-page report',
            'One clear chart',
            'Its limits, said plainly',
            'A résumé line and an interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report follows the shape of every technical report you will ever write. Short sections, numbers with units, and the answer first.',
        board: {
          title: 'The one-page report',
          lines: [
            'Question and answer, in two sentences at the top',
            'Method: the model, constants and time step',
            'Results: the chart and the key numbers',
            'Checks: the four tests and the simulator comparison',
            'Limits, and what you would do next',
          ],
        },
      },
      { say: 'Put the answer first. “After a +100 pcm step, power jumped 18% at once and then rose on a 69-second period, reaching 2.8 times at 60 s.”' },
      { say: 'Give one useful number a reader will remember. The doubling time is a good one: it turns a period into something anyone can picture.' },
      {
        solve: {
          title: 'The doubling time for your report',
          prompt: 'Your model’s period is 68.9 s. What is the doubling time in seconds? Doubling time = 0.693 × T.',
          answer: 47.7,
          tolerance: 0.2,
          unit: 'seconds',
          hints: [
            'Multiply the period by ln 2 = 0.693.',
            '68.9 × 0.693 = 47.7.',
          ],
          solution: '68.9 × 0.693 = 47.7 s. In your report: “Without feedback, power doubled about every 48 seconds.”',
          after: 'Forty-eight seconds is something a reader can feel. Numbers like that make a report stick.',
        },
      },
      {
        say: 'Then say the limits plainly. An honest limits section is what separates an engineer from a salesperson.',
        board: {
          title: 'Limits of your model',
          lines: [
            'One point: no shape of the flux in the core',
            'One delayed group, not six',
            'Simple feedback, not real fuel and water temperatures',
            'No decay heat, no xenon, no control systems',
            'A teaching model, not for any real reactor decision',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in your report’s limits section?',
          replies: [
            'With one delayed group, my period ran about 25% longer than a six-group simulator’s',
            'My model can be used to plan a real reactor startup',
            'My model has no limits because every check passed',
            'Limits are not needed in a short report',
          ],
          right: 0,
          why: 'A good limit is specific and measured. Passing checks shows the model solves its own equations, not that it can stand in for a real core.',
        },
      },
      { say: 'Now show it. Give it to one person, a classmate, a friend or a family member. Ask them to read only the top two sentences and tell you what they mean.' },
      { say: 'If they can say it back, your report works. If not, rewrite the top until they can. That is the last check, and the one most people skip.' },
      {
        say: 'Next, name it. On a résumé a project is one line: what you built, with what, and a number that shows it worked.',
        board: {
          title: 'Naming the project',
          lines: [
            'Résumé: “Built a point-kinetics reactor model in a spreadsheet;',
            '  verified against analytic period within 0.2%”',
            'Portfolio: the sheet, the chart and the one-page report',
            'Interview: the question, the method, the check, the limit',
            'Never claim it models a real plant',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line and interview answer',
          kind: 'write',
          prompt: 'Write a one-line résumé bullet for your project, then a short interview answer (three to five sentences) on what you built, how you checked it, and one limit.',
          starter: 'I did a reactor project.',
          tests: [
            { name: 'Names point kinetics', uses: 'point.kinetics', flags: 'i' },
            { name: 'Gives a number from your checks', uses: '\\d+(\\.\\d+)?\\s*(%|s\\b|seconds)' },
            { name: 'Names a check', uses: 'check|verif|compar', flags: 'i' },
            { name: 'Names a limit', uses: 'limit|one delayed group|not a design', flags: 'i' },
            { name: 'Between 4 and 7 sentences in all', sentences: [4, 7] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
          ],
          hints: [
            'Résumé bullet: “Built a one-group point kinetics reactor model in Google Sheets; verified its period within 0.2% of the analytic formula.”',
            'Interview: say the question, how you built it, the four checks with one number, and the one-group limit.',
          ],
          solution: 'Built a one-group point kinetics reactor model in Google Sheets and verified its period within 0.2% of the analytic formula.\n\nI wanted to know how reactor power responds to a small step of reactivity. I built a spreadsheet that steps the point kinetics equations forward every 0.01 seconds for 60 seconds. I checked it four ways, including a zero test and a step-size test, and its period of 68.9 s matched the formula’s 68.75 s. Its main limit is that it uses one delayed group, so its period ran about 25% longer than a six-group simulator’s. It is a teaching model, not a design tool.',
          review: 'The professor looks for: a specific résumé line with a number, an interview answer with question, method, check and limit, and no overclaiming.',
          after: 'That is a project you can talk about for two minutes in any interview, honestly. Keep it.',
        },
      },
      { say: 'In an interview, keep it to a minute: the question, how you built it, how you checked it, and one honest limit. Then stop and let them ask.' },
      { say: 'What next? NUC 303 builds the plant around the core: heat removal, reactor types, safety and regulation. Your model will feel at home there.' },
      {
        say: 'And there is more you can do on your own, all free.',
        board: {
          title: 'What to learn next',
          lines: [
            'Six delayed groups in your sheet: compare the period',
            'The free DOE Fundamentals Handbook on reactor theory',
            'OpenMC, a free Monte Carlo code, and its tutorials',
            'A student section of the American Nuclear Society',
            'Careers: reactor engineer, core designer, NRC inspector',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Could your model run a real reactor?” What is the best answer?',
          replies: [
            'No. It is a one-group teaching model; real cores use licensed codes and procedures',
            'Yes, since it passed every check',
            'Yes, with a few more rows',
            'I would rather not say',
          ],
          right: 0,
          why: 'Knowing exactly what your tool can and cannot do is the most valuable thing you can show. An honest no, with the reason, impresses far more than an overclaim.',
        },
      },
      {
        note: {
          prompt: 'Write the one thing you will learn next from this class, and the date you will start.',
          example: 'Add six delayed groups to my sheet and compare the period with the simulator’s 55 s. Start next Saturday.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class with a single fission. You end it with a model of a reactor that you built, checked and can explain. Well done.' },
    ],
    recap: [
      'A one-page report: question and answer first, then method, results with a chart, the checks, and limits.',
      'Turn the period into a doubling time (0.693 × T) so any reader can picture it.',
      'Name it on a résumé with a number that proves it worked, and never claim it models a real plant.',
      'Next: NUC 303, six delayed groups in your sheet, the DOE handbook, OpenMC, and the American Nuclear Society.',
    ],
    words: [
      { term: 'technical report', means: 'a short, structured write-up that gives the answer first, then method, results, checks and limits' },
      { term: 'limitations', means: 'what a model or study does not cover, said plainly so it is not misused' },
      { term: 'doubling time', means: 'the time for power to double, 0.693 times the period' },
      { term: 'portfolio', means: 'a collection of your work, such as files and reports, that you can show an employer' },
      { term: 'Monte Carlo code', means: 'a program that follows many random neutron histories to compute k and fluxes, such as OpenMC' },
    ],
    homework: {
      deed: 'Finish your one-page report and show it to one person',
      how: '1. Write the one-page report: question and answer, method, the chart, results, the four checks, the simulator comparison and limits. 2. Save it as a PDF next to your sheet. 3. Show it to one person and ask them to say the top two sentences back; revise until they can. 4. Add your résumé line to your résumé or a portfolio page. 5. Write one log entry on what you will learn next.',
      link: 'https://docs.openmc.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'U-235 captures a neutron and splits into Sr-94, Xe-140 and some neutrons. How many neutrons come out?',
    replies: ['1', '2', '3', '4'],
    right: 1,
    why: 'Nucleons before: 1 + 235 = 236. After: 94 + 140 = 234, so 2 more nucleons must be free neutrons. The average over many fissions is about 2.4.',
  },
  {
    ask: 'A material has N = 2 × 10²² atoms per cm³ and σ = 25 barns. What is its mean free path for that reaction?',
    replies: ['0.5 cm', '1 cm', '2 cm', '4 cm'],
    right: 2,
    why: 'Σ = Nσ = 2 × 10²² × 25 × 10⁻²⁴ = 0.5 per cm. The mean free path is 1/Σ = 2 cm.',
  },
  {
    ask: 'In a hypothetical mousetrap model each trap releases 3 balls and 2 of them set off another trap. What is k?',
    replies: ['k = 0.67', 'k = 1', 'k = 1.5', 'k = 2'],
    right: 3,
    why: 'k is the number of new events each event causes: 2 of the 3 balls each cause one, so each snap causes 2. k = 2 and the chain grows fast.',
  },
  {
    ask: 'Which moderator would slow a neutron in the fewest collisions?',
    replies: ['Graphite', 'Lead', 'Heavy water', 'Light water'],
    right: 3,
    why: 'Ordinary hydrogen has ξ = 1.00, so it takes about 18 hits. Deuterium needs about 25, graphite about 115, and lead barely slows a neutron at all.',
  },
  {
    ask: 'A core has η = 1.70, f = 0.80, p = 0.80 and ε = 1.00. What is k∞?',
    replies: ['1.09', '1.36', '0.76', '1.00'],
    right: 0,
    why: 'k∞ = η f p ε = 1.70 × 0.80 × 0.80 × 1.00 = 1.088, about 1.09. Slightly above 1 leaves room for leakage and fuel use.',
  },
  {
    ask: 'Prompt neutrons appear almost instantly. Why is a reactor’s power still practical to control?',
    replies: [
      'Delayed neutrons stretch the response to seconds',
      'Reactors run only at k = 2',
      'Moderators remove all prompt neutrons',
      'Prompt neutrons carry no energy',
    ],
    right: 0,
    why: 'About 0.65% of the neutrons are delayed by seconds. They set the pace when k is near 1, so power changes slowly enough for rods and operators.',
  },
  {
    ask: 'A reactor is critical plus a little, with power rising on a 50-second period. About how long to double?',
    replies: ['25 s', '50 s', '100 s', '35 s'],
    right: 3,
    why: 'Doubling time is T ln 2 = 50 × 0.693 = 34.7 s, about 35 s. A common slip is to say the doubling time equals the period.',
  },
  {
    ask: 'Water in a core heats up and becomes less dense. In a light-water reactor, what does this do to k?',
    replies: ['It raises k', 'It lowers k', 'It leaves k alone', 'It makes k infinite'],
    right: 1,
    why: 'Less dense water moderates less, so fewer neutrons slow to thermal energies and k falls. This negative feedback steadies the reactor.',
  },
  {
    ask: 'Natural uranium (0.711%) is enriched to make product at 4.0% with tails at 0.25%. About how much feed makes 1 kg?',
    replies: ['4.0 kg', '5.6 kg', '8.1 kg', '16 kg'],
    right: 2,
    why: 'F/P = (4.0 − 0.25) ÷ (0.711 − 0.25) = 3.75 ÷ 0.461 = 8.1 kg. The rest of the feed leaves as tails.',
  },
  {
    ask: 'A core with 60 tonnes of uranium runs at 2,400 MW for 300 days. What burnup does the average fuel get?',
    replies: ['12 GWd/t', '24 GWd/t', '8 GWd/t', '40 GWd/t'],
    right: 0,
    why: '2,400 MW × 300 d = 720,000 MWd. Divided by 60 tonnes, that is 12,000 MWd/t = 12 GWd/t.',
  },
  {
    ask: 'In a fuel cell, Σa is 0.20 per cm in the fuel, 0.04 in the water and 0.01 in the cladding. What is the thermal utilization f?',
    replies: ['0.67', '0.80', '0.83', '0.25'],
    right: 1,
    why: 'f = Σa(fuel) ÷ total = 0.20 ÷ (0.20 + 0.04 + 0.01) = 0.20 ÷ 0.25 = 0.80. Every absorber in the cell goes in the bottom.',
  },
  {
    ask: 'A bare sphere has k∞ = 1.08 and migration area M² = 50 cm². About what radius makes it critical? (Ignore the extrapolation distance.)',
    replies: ['39 cm', '62 cm', '100 cm', '79 cm'],
    right: 3,
    why: 'B² = (k∞ − 1) ÷ M² = 0.08 ÷ 50 = 0.0016 per cm², so B = 0.04 per cm. R = π ÷ B = 3.1416 ÷ 0.04 = 79 cm.',
  },
  {
    ask: 'A core at low power gets a step of +200 pcm. With β = 0.0065 and λ = 0.08 per second, about what is the stable period?',
    replies: ['28 s', '69 s', '14 s', '45 s'],
    right: 0,
    why: 'T ≈ (β − ρ) ÷ (λρ) = (0.0065 − 0.002) ÷ (0.08 × 0.002) = 0.0045 ÷ 0.00016 = 28 s.',
  },
  {
    ask: 'A PWR trips from long operation at full power. When does its xenon-135 reach its peak?',
    replies: ['Within about 10 minutes', 'About 10 hours after the trip', 'About 10 days after the trip', 'Never: xenon only falls after a trip'],
    right: 1,
    why: 'Burnout stops at the trip, but iodine-135 keeps decaying into xenon. Xenon rises for roughly 10 hours, then decays away over 2 to 3 days.',
  },
  {
    ask: 'Operators dilute the coolant, lowering boron by 120 ppm. The boron worth is −8 pcm per ppm. What reactivity have they added?',
    replies: ['−960 pcm', '+15 pcm', '+960 pcm', '+120 pcm'],
    right: 2,
    why: 'Removing an absorber adds reactivity: 120 ppm × 8 pcm/ppm = +960 pcm. A lost sign here is the most common slip.',
  },
  {
    ask: 'Critical at full power with 1,000 ppm. At restart (zero power, same rods): power defect +1,200 pcm, xenon change −400 pcm, boron worth −10 pcm/ppm. ECP boron?',
    replies: ['920 ppm', '1,040 ppm', '1,160 ppm', '1,080 ppm'],
    right: 3,
    why: 'Net change: +1,200 − 400 = +800 pcm. Boron must take 800 pcm away: 800 ÷ 10 = 80 ppm more. ECP = 1,000 + 80 = 1,080 ppm.',
  },
  {
    ask: 'A core’s average linear heat rate is 17 kW/m and the loading pattern gives F_Q = 2.4. What is the peak linear heat rate?',
    replies: ['40.8 kW/m', '7.1 kW/m', '19.4 kW/m', '34 kW/m'],
    right: 0,
    why: 'Peak = average × F_Q = 17 × 2.4 = 40.8 kW/m. The design report then compares it with the limit and gives the margin.',
  },
  {
    ask: 'A low-power test measures an isothermal temperature coefficient of −12 pcm/°F. The predicted Doppler coefficient is −2 pcm/°F. What is the MTC?',
    replies: ['−14 pcm/°F', '−10 pcm/°F', '−6 pcm/°F', '+10 pcm/°F'],
    right: 1,
    why: 'MTC = ITC − Doppler = −12 − (−2) = −10 pcm/°F. The test warms fuel and water together, so the fuel part is taken off.',
  },
  {
    ask: 'Measured critical boron is 50 ppm above prediction, with a boron worth of −10 pcm/ppm. How large is the gap, and is it within a ±1% Δk/k limit?',
    replies: ['1.5% Δk/k, outside', '0.05% Δk/k, inside', '0.5% Δk/k, inside', '5% Δk/k, outside'],
    right: 2,
    why: '50 ppm × 10 pcm/ppm = 500 pcm = 0.5% Δk/k, inside ±1%. Halfway to the limit is still worth a condition report if it is growing.',
  },
  {
    ask: 'In a point-kinetics model with feedback ρ = ρ_step − α(n − 1), ρ_step = 0.0015 and α = 0.001. Where does relative power n settle?',
    replies: ['1.5', '2.0', '3.0', '2.5'],
    right: 3,
    why: 'Power settles where total ρ = 0: n = 1 + ρ_step ÷ α = 1 + 0.0015 ÷ 0.001 = 2.5.',
  },
];
