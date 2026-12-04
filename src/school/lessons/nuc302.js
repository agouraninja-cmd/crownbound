// NUC 302 — Reactor Physics. Professor Anselm Vukovich, the Reactor Room
// (the Crucible Hall, Ironhold). Fission, cross sections and the chain
// reaction; moderation and criticality; kinetics and control rods; fuel cycles
// and burnup. Its stations: 0 the demonstration table (the mousetrap chain,
// billiard collisions, the approach to critical, a fuel assembly model). The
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
];
