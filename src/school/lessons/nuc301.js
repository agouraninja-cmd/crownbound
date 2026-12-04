// NUC 301 — Nuclear Physics & Radiation. Professor Anselm Vukovich, the Reactor Room
// (the Crucible Hall, Ironhold). The nucleus, binding energy and decay; how
// radiation meets matter; detectors and dose; shielding and radiation safety.
// Its stations: 0 the demonstration table (coin-flip decay, the count of a
// check source with Marguerite), 1 the cloud chamber (alpha and beta tracks),
// 2 the treatment bench (not used here). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'nuc301-1',
    title: 'The nucleus, binding energy and decay',
    minutes: 13,
    goals: [
      'Compute the binding energy of a nucleus from its mass defect',
      'Write a decay equation that conserves A and Z',
      'Use a half-life to find how much of a sample is left',
    ],
    steps: [
      {
        say: 'Welcome to the Reactor Room. I’m Professor Vukovich. I ran a reactor plant for years, and my first rule is: respect it, don’t fear it.',
        board: {
          title: 'NUC 301 · Lesson 1: The nucleus and decay',
          lines: [
            'The nucleus: protons and neutrons held together',
            'Binding energy: why the glue costs mass',
            'Decay: unstable nuclei turning into stabler ones',
            'Half-life: how fast it happens',
            'Today: one nucleus in, MeV and years out',
          ],
        },
      },
      { say: 'You met the atom in physics. Today we go inside, to the nucleus: about a hundred thousand times smaller across than the atom, and nearly all its mass.' },
      {
        say: 'Nucleons is the word for protons and neutrons together. Three numbers describe any nucleus.',
        board: {
          title: 'Naming a nucleus',
          lines: [
            'Z = protons (this decides the element)',
            'N = neutrons',
            'A = Z + N = nucleons (the mass number)',
            'Written as a name and A: U-235 has Z = 92, N = 143',
            'Isotopes: same Z, different N',
          ],
        },
      },
      { say: 'Protons all repel each other. The strong nuclear force pulls every nucleon to its close neighbors, and at that distance it wins.' },
      { say: 'The strong force reaches only a few femtometers. In a big nucleus, far-apart protons feel the push, not the pull, so heavy nuclei need extra neutrons.' },
      { say: 'The balance fails in the end. Beyond lead and bismuth, every nucleus is radioactive.' },
      {
        check: {
          ask: 'A nucleus has 27 protons and 33 neutrons. What is its mass number A?',
          replies: ['27', '33', '60', '87'],
          right: 2,
          why: 'A counts every nucleon: 27 + 33 = 60. Z = 27 is cobalt, so this is cobalt-60, a source used in cancer treatment and in sterilizing medical gear.',
        },
      },
      { say: 'Now the strange part. Weigh a helium-4 nucleus. Then weigh two protons and two neutrons separately. The assembled nucleus is lighter.' },
      { say: 'The missing mass left as energy when the nucleus formed, by E = mc². One atomic mass unit is worth 931.5 MeV. An MeV is a million electron volts.' },
      {
        say: 'A chemical bond is a few eV. Nuclear energy per atom is a million times bigger. That is why a reactor core is small. Let’s work helium-4.',
        board: {
          title: 'Binding energy of helium-4',
          lines: [
            'Parts: 2 H-1 atoms + 2 neutrons (the electrons cancel)',
            '2(1.007825) + 2(1.008665) = 4.032980 u',
            'The He-4 atom actually weighs 4.002603 u',
            'Δm = 0.030377 u, so BE = 0.030377 × 931.5 = 28.3 MeV',
            'Per nucleon: 28.3 ÷ 4 = 7.07 MeV',
          ],
        },
      },
      {
        say: 'Plot binding energy per nucleon against A and you get one of the most important curves in physics.',
        board: {
          title: 'The curve of binding energy',
          lines: [
            'Rises steeply, with a spike at He-4',
            'Peaks near Fe-56 and Ni-62: about 8.8 MeV per nucleon',
            'Falls slowly: U-235 is about 7.6 MeV per nucleon',
            'Light nuclei fuse to climb it; heavy ones split to climb it',
            'Climbing the curve releases energy',
          ],
        },
      },
      {
        check: {
          ask: 'U-235 sits at about 7.6 MeV per nucleon, and nuclei of mass about 100 sit near 8.5. What follows?',
          replies: [
            'Splitting uranium into middle-mass pieces releases energy',
            'Splitting uranium would cost energy',
            'Uranium is more tightly bound than iron',
            'Fusing two uranium nuclei would release energy',
          ],
          right: 0,
          why: 'The pieces are more tightly bound than the original, so the difference comes out as energy: about 200 MeV per fission. Past iron, fusion would cost energy.',
        },
      },
      {
        solve: {
          title: 'Binding energy of carbon-12',
          prompt: 'Carbon-12 has 6 protons and 6 neutrons and its atom weighs exactly 12.000000 u. Use H-1 = 1.007825 u and a neutron = 1.008665 u. What is its binding energy in MeV? Use 931.5 MeV per u.',
          answer: 92.2,
          tolerance: 0.3,
          unit: 'MeV',
          hints: [
            'Parts: 6 hydrogen atoms plus 6 neutrons. 6 × 1.007825 = 6.046950 u and 6 × 1.008665 = 6.051990 u.',
            'The parts weigh 12.098940 u. Subtract 12.000000 u to get Δm = 0.098940 u. Then multiply by 931.5 MeV per u.',
          ],
          solution: 'Parts: 6(1.007825) + 6(1.008665) = 6.046950 + 6.051990 = 12.098940 u. Δm = 12.098940 − 12.000000 = 0.098940 u. BE = 0.098940 × 931.5 = 92.2 MeV, or 7.68 MeV per nucleon.',
          after: 'Carbon-12 is 7.68 per nucleon, above helium-4’s 7.07, so the curve is still rising. Helium-4 is a spike only against its light neighbors.',
        },
      },
      { say: 'Now decay. A nucleus with the wrong mix of neutrons and protons, or simply too much mass, is unstable. It changes, and it throws something out.' },
      {
        say: 'There are a few main ways to change. In every one, A, Z, charge and energy are counted before and after, like a bookkeeper would.',
        board: {
          title: 'Modes of decay',
          lines: [
            'Alpha: emits He-4 (2p + 2n). A falls by 4, Z by 2',
            'Beta-minus: n → p + e⁻ + antineutrino. Z rises by 1',
            'Beta-plus: p → n + e⁺ + neutrino. Z falls by 1',
            'Gamma: nucleus drops to a lower state. A and Z same',
            'Beta changes A by 0: same mass number, new element',
          ],
        },
      },
      { say: 'Do the books on uranium-238 emitting an alpha. A: 238 − 4 = 234. Z: 92 − 2 = 90. Element 90 is thorium. So U-238 becomes Th-234 plus a helium nucleus.' },
      {
        check: {
          ask: 'Carbon-14 (Z = 6) decays by beta-minus. What does it become?',
          replies: ['Boron-14', 'Nitrogen-14', 'Carbon-13', 'Nitrogen-15'],
          right: 1,
          why: 'Beta-minus turns a neutron into a proton, so Z goes from 6 to 7 and A stays 14. Element 7 is nitrogen. This is how carbon dating works.',
        },
      },
      {
        say: 'For one nucleus, decay is pure chance. For a billion, it is predictable. The half-life is the time for half of a large sample to decay.',
        board: {
          title: 'Half-life and activity',
          lines: [
            'N = N₀ × (1/2)^(t / T½)',
            'Decay constant λ = 0.693 / T½',
            'Activity A = λN, in becquerels (1 Bq = 1 decay/s)',
            'Old unit: 1 curie = 3.7 × 10¹⁰ Bq',
            'C-14: 5,730 y · I-131: 8.0 d · Cs-137: 30 y',
          ],
        },
      },
      {
        lab: {
          title: 'Radioactive decay with 64 coins',
          intro: 'Come to the demonstration table. Sixty-four coins are our nuclei. Tails means “decayed”: take the coin off the table.',
          steps: [
            {
              do: 'Flip all 64 coins',
              see: 'About half land tails. You remove 31 and 33 stay. Nobody could have said which coins would go, but the total came out near half.',
            },
            {
              do: 'Flip the survivors',
              see: 'Of the 33 survivors, 16 land tails and come off. Now 17 remain. Again, about half.',
            },
            {
              do: 'Predict the third flip',
              ask: 'The pile is at 17. About how many coins are left after the next flip?',
              replies: ['About 8', 'About 14', 'About 0'],
              right: 0,
              why: 'Each flip removes about half of whatever is left, so 17 becomes about 8. The pile shrinks by a fraction each time, not by a fixed count, so it falls fast at first and then ever more slowly.',
            },
            {
              do: 'Plot the counts against flips',
              see: 'You plot 64, 33, 17, 8. Each point sits near half the last one. A smooth curve through them falls fast, then ever more slowly.',
            },
            {
              do: 'Read off the half-life',
              ask: 'In this model, what is the half-life?',
              replies: ['One flip', 'Two flips', 'Eight flips'],
              right: 0,
              why: 'The sample halves with every flip, so the half-life is one flip. Real nuclei do the same thing, only their “flip” is a number of seconds, days or years.',
            },
          ],
          record: 'In your own words: why can we predict a pile of coins but not one coin?',
          after: 'Real decay is the same. Each nucleus has a fixed chance per second, and large numbers turn that chance into a curve.',
        },
      },
      { say: 'A half-life has no memory. A nucleus that has lasted a million years is no closer to decaying than a new one. Its chance per second never changes.' },
      {
        solve: {
          title: 'Iodine-131 after twenty days',
          prompt: 'A hospital receives 80 MBq of iodine-131, half-life 8.0 days. What activity is left after 20 days?',
          answer: 14.1,
          tolerance: 0.2,
          unit: 'MBq',
          hints: [
            'How many half-lives is 20 days? 20 ÷ 8.0 = 2.5 half-lives.',
            'Use N = N₀ × (1/2)^2.5. The factor (1/2)^2.5 is about 0.177. Multiply by 80.',
          ],
          solution: '20 ÷ 8.0 = 2.5 half-lives. (1/2)^2.5 = 0.1768. 80 MBq × 0.1768 = 14.1 MBq. Check: after 2 half-lives it would be 20, after 3 it would be 10, and 14.1 sits between.',
          after: 'That is how nuclear medicine departments schedule iodine: they let a short half-life do the cleaning up.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the mass of a nucleus come out less than the mass of its protons and neutrons apart?',
          look: ['energy', 'binding', 'released', 'mass'],
          model: 'When nucleons bind together, energy is released, and by E = mc² that energy carried away some mass. The missing mass is the mass defect, and its energy equivalent, Δm × c², is the binding energy: the energy needed to pull the nucleus apart.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: binding energy is mass turned to energy, decay conserves A and Z, and a half-life turns chance into a curve.' },
    ],
    recap: [
      'A nucleus weighs less than its parts. The mass defect times 931.5 MeV per u is its binding energy.',
      'Binding energy per nucleon peaks near iron. Fission of heavy nuclei and fusion of light ones both climb that curve.',
      'In every decay A and Z are conserved: alpha takes away 4 and 2, beta-minus raises Z by 1.',
      'Half-life is the time for half a sample to decay: N = N₀ × (1/2)^(t/T½).',
    ],
    words: [
      { term: 'nucleon', means: 'a proton or a neutron, the particles that make up a nucleus' },
      { term: 'mass number (A)', means: 'the number of protons plus neutrons in a nucleus' },
      { term: 'binding energy', means: 'the energy needed to pull a nucleus apart into separate nucleons' },
      { term: 'mass defect', means: 'the mass a nucleus lacks compared with its separate parts' },
      { term: 'half-life', means: 'the time for half of a large sample of a nuclide to decay' },
      { term: 'becquerel', means: 'the unit of activity: one decay per second' },
    ],
    homework: {
      deed: 'Work out the binding energy of one nucleus and plot a decay',
      how: 'Pick any nucleus and look up its atomic mass in the free NIST table (link). Work out Δm and the binding energy per nucleon as we did for helium. Then take a half-life you like, make a table of what is left after 0 to 6 half-lives, and sketch the curve by hand.',
      link: 'https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'nuc301-2',
    title: 'How radiation interacts with matter',
    minutes: 13,
    goals: [
      'Say how alpha, beta, gamma and neutron radiation lose their energy',
      'Compare the range and the hazard of each kind',
      'Use the attenuation law for gamma rays',
    ],
    steps: [
      {
        say: 'Last time the nucleus threw something out. Today, where it goes. What radiation does to what it meets decides everything about safety.',
        board: {
          title: 'NUC 301 · Lesson 2: Radiation meets matter',
          lines: [
            'Ionizing radiation: enough energy to knock electrons off atoms',
            'Charged particles: alpha and beta',
            'Neutral: gamma rays and neutrons',
            'Today: how far each goes, and why',
          ],
        },
      },
      { say: 'Ionizing is the key word. Radiation with enough energy to strip electrons from atoms can break chemical bonds in a cell. Visible light cannot.' },
      { say: 'It takes about 34 eV on average to make one ion pair in air. A 5 MeV alpha particle can therefore make well over a hundred thousand of them.' },
      { say: 'Alpha particles are helium nuclei: two protons and two neutrons, heavy, with charge +2. They hit electrons all along their path and stop quickly.' },
      {
        say: 'Beta particles are electrons, light and fast, charge −1. They are deflected easily, so they zigzag, and they reach farther than alphas.',
        board: {
          title: 'Charged radiation',
          lines: [
            'Alpha: typical 4 to 9 MeV, a few cm in air',
            'Stopped by a sheet of paper or the dead layer of skin',
            'Beta: up to a few MeV, meters in air',
            'Stopped by a few mm of aluminum or plastic',
            'Both lose energy by ionizing along the track',
          ],
        },
      },
      {
        check: {
          ask: 'A source emits only alpha particles. When does it become a real hazard to a person?',
          replies: [
            'When it is held at arm’s length in a sealed box',
            'When it is inside the body, swallowed or inhaled',
            'When it is a meter away in open air',
            'When it is behind thin cardboard',
          ],
          right: 1,
          why: 'Alphas cannot cross dead skin or a few cm of air, but inside the body they deposit all their energy in living tissue next to them. Radon, an alpha emitter, is a lung hazard for that reason.',
        },
      },
      { say: 'Gamma rays are photons, with no mass and no charge, so they do not slow down gradually. Each one either passes through or has a sudden interaction.' },
      {
        say: 'There are three main interactions, and which one wins depends on the photon’s energy and the material.',
        board: {
          title: 'How a photon interacts',
          lines: [
            'Photoelectric: the photon is absorbed. Low energy, high Z',
            'Compton: the photon scatters off an electron. Middle energies',
            'Pair production: photon becomes e⁻ + e⁺. Above 1.022 MeV',
            'Each event removes a photon or lowers its energy',
          ],
        },
      },
      { say: 'Because each photon either survives or not, the beam thins by the same fraction in each slab of equal thickness. That is an exponential.' },
      {
        say: 'Mathematically, I = I₀ e^(−μx). The attenuation coefficient μ is bigger for dense, high-Z materials. Lead beats water, and you can see why we use it.',
        board: {
          title: 'Gamma attenuation',
          lines: [
            'I = I₀ × e^(−μx)',
            'μ: linear attenuation coefficient, in 1/cm',
            'Example: μ = 0.5 per cm, x = 2 cm: e⁻¹ = 0.368',
            'So 37% of the beam gets through the first 2 cm',
            'It never reaches exactly zero; it only falls',
          ],
        },
      },
      {
        solve: {
          title: 'A gamma beam through a slab',
          prompt: 'A narrow gamma beam meets a shield with μ = 0.5 per cm. What percent of the beam gets through 4 cm of it? Give the percent.',
          answer: 13.5,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Find μx first: 0.5 × 4 = 2.0.',
            'I/I₀ = e^(−2.0). On a calculator, e^(−2) is about 0.135. Multiply by 100 for percent.',
          ],
          solution: 'μx = 0.5 × 4 = 2.0. I/I₀ = e^(−2.0) = 0.1353, so 13.5% gets through. Check: 2 cm passed 37%, and 0.368² = 0.135.',
          after: 'Doubling the thickness squares the fraction that gets through. That is the signature of an exponential.',
        },
      },
      {
        say: 'Neutrons are different again. No charge, so they pass right by electrons and only interact with nuclei. That makes them very penetrating.',
      },
      {
        say: 'A fast neutron loses the most energy hitting a nucleus of its own mass: hydrogen. Water and polyethylene slow them. Boron or cadmium then absorb them.',
        board: {
          title: 'Neutrons',
          lines: [
            'No charge: ionizes only through what it knocks loose',
            'Slowed best by hydrogen: water, polyethylene, concrete',
            'Absorbed by boron-10 and cadmium once slow',
            'Capture can leave a gamma ray: shield for that too',
          ],
        },
      },
      {
        check: {
          ask: 'You must shield a neutron source. Which first layer is the best choice?',
          replies: ['A thin sheet of lead', 'A thick block of polyethylene', 'A sheet of aluminum foil', 'A pane of glass'],
          right: 1,
          why: 'Polyethylene is rich in hydrogen, which slows fast neutrons efficiently. Lead barely slows them: heavy nuclei take almost none of a neutron’s energy.',
        },
      },
      {
        lab: {
          title: 'Tracks in the cloud chamber',
          at: 1,
          intro: 'Come to the cloud chamber. A small thorium-bearing lantern mantle sits at the edge, and the vapor is ready.',
          steps: [
            {
              do: 'Look at the vapor with the lights down',
              see: 'Thin white trails appear and fade. A few cross the chamber with no source near: cosmic rays and natural radioactivity.',
            },
            {
              do: 'Place the mantle at the edge',
              see: 'Short, thick, straight tracks fan out from it, none longer than a few centimeters, many of nearly equal length. Now and then a long thin faint track crosses, bending a little.',
            },
            {
              do: 'Decide which is the alpha',
              ask: 'Which tracks belong to alpha particles?',
              replies: ['The short, thick, straight ones', 'The long, thin, curving ones', 'The ones with no visible track'],
              right: 0,
              why: 'An alpha is heavy and charged, so it ionizes densely, leaves a thick trail, goes straight and stops within centimeters. The thin zigzag tracks are electrons.',
            },
            {
              do: 'Compare the length of the tracks',
              ask: 'Why do many of the alpha tracks come out nearly the same length?',
              replies: [
                'They start with nearly the same energy and lose it at nearly the same rate',
                'The chamber cuts them off at a fixed length',
                'Alphas are all absorbed by the glass',
              ],
              right: 0,
              why: 'A nuclide emits alphas of one or a few energies, and each loses energy at nearly the same rate, so they go the same distance. A mantle holds a chain of nuclides, so you see a few lengths.',
            },
          ],
          record: 'In your own words: how does a track tell you whether a particle is heavy or light?',
          after: 'You just watched single particles, each far too small to see. Wilson built the first cloud chamber over a century ago and won a Nobel Prize for it.',
        },
      },
      { say: 'Alpha stops first, then beta, and gamma and neutrons go far. That is not the order of danger, which depends on where the source is.' },
      {
        solve: {
          title: 'Ion pairs from one alpha',
          prompt: 'An alpha particle of 5.0 MeV stops in air, spending about 34 eV per ion pair. About how many ion pairs does it make?',
          answer: 147000,
          tolerance: 2000,
          hints: [
            'Convert the energy to eV first: 5.0 MeV = 5,000,000 eV.',
            'Divide by 34 eV per pair: 5,000,000 ÷ 34.',
          ],
          solution: '5.0 MeV = 5.0 × 10⁶ eV. Divided by 34 eV per ion pair, that is about 147,000 pairs. All made in a few centimeters of air.',
          after: 'A particle that makes 147,000 ions in a few centimeters is why a detector can count a single one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an alpha source harmless outside the body but dangerous inside it?',
          look: ['skin', 'range', 'energy', 'tissue', 'inside'],
          model: 'An alpha has a very short range, so dead skin or a little air stops it. Inside the body it is next to living cells, and it gives all its energy to a tiny volume of tissue.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how we detect all this and put a number on it. Radiation we cannot measure, we cannot manage.' },
    ],
    recap: [
      'Alpha and beta ionize along their paths and stop: alpha in paper or skin, beta in a few mm of aluminum.',
      'Gamma rays thin out exponentially: I = I₀ e^(−μx). Dense, high-Z materials attenuate best.',
      'Neutrons have no charge. Hydrogen slows them, and boron or cadmium absorbs them once slow.',
      'The hazard depends on the kind of radiation and on where the source is: alpha is a danger mainly inside the body.',
    ],
    words: [
      { term: 'ionizing radiation', means: 'radiation with enough energy to knock electrons off atoms' },
      { term: 'range', means: 'how far a particle goes in a material before it stops' },
      { term: 'attenuation', means: 'the thinning of a beam as it passes through matter' },
      { term: 'photoelectric effect', means: 'a photon is absorbed and ejects an electron' },
      { term: 'Compton scattering', means: 'a photon scatters off an electron, giving up some energy' },
      { term: 'pair production', means: 'a photon above 1.022 MeV becomes an electron and a positron' },
    ],
    homework: {
      deed: 'Find three ionizing radiation sources in your own life',
      how: 'List three things around you that give off ionizing radiation (a smoke detector, a granite counter, a dental X-ray, a banana, cosmic rays on a flight). For each, write down which kind of radiation it is and what would stop it. Check your list against the EPA’s page on radiation sources.',
      link: 'https://www.epa.gov/radiation/radiation-sources-and-doses',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'nuc301-3',
    title: 'Detecting radiation and measuring dose',
    minutes: 13,
    goals: [
      'Say how a Geiger counter, a scintillator and a dosimeter work',
      'Handle counts: background, net rate and uncertainty',
      'Distinguish gray from sievert and compute a dose',
    ],
    steps: [
      {
        say: 'Radiation has no smell, no color and no sound. Instruments are our only senses for it, so we must know what each one tells us.',
        board: {
          title: 'NUC 301 · Lesson 3: Detecting and dose',
          lines: [
            'Detectors: gas, scintillator, semiconductor',
            'Counting: background, net rate and uncertainty',
            'Dose: gray, sievert and what they mean',
            'Limits and the average American',
          ],
        },
      },
      { say: 'Every detector does the same thing at heart. Radiation ionizes or excites something, and the detector turns that into a signal you can read.' },
      {
        say: 'A Geiger-Müller tube is a gas-filled tube with a high voltage across it. One ionization starts an avalanche, and the counter clicks once.',
        board: {
          title: 'Three common detectors',
          lines: [
            'Geiger-Müller: gas avalanche. Clicks; no energy information',
            'Scintillator (NaI): flashes of light. Counts and gives energy',
            'Germanium (HPGe): best energy resolution, cooled',
            'Ion chamber: measures a steady exposure rate',
            'Badges (OSL, TLD): store dose to read later',
          ],
        },
      },
      { say: 'A Geiger counter says something is there, not what. A scintillator or germanium detector measures each photon’s energy, a fingerprint of the isotope.' },
      { say: 'Each isotope emits gamma rays at specific energies. Cesium-137 gives 662 keV, cobalt-60 gives 1.17 and 1.33 MeV. A spectrum reads like a barcode.' },
      {
        check: {
          ask: 'You need to know which isotope is in an unlabeled sealed container. Which detector fits best?',
          replies: ['A Geiger-Müller counter', 'A scintillator or germanium spectrometer', 'An ion chamber', 'A film badge'],
          right: 1,
          why: 'Only a spectrometer measures each gamma’s energy, and the energies identify the isotope. A Geiger counter or an ion chamber gives only how much, not what.',
        },
      },
      { say: 'Now counting. Decays are random, so a count is a random number. Count for ten minutes twice, and the totals will differ a little. That is normal.' },
      {
        say: 'For a count N, the uncertainty is about the square root of N. And you must always subtract the background, the counts you get with no source.',
        board: {
          title: 'Counting rules',
          lines: [
            'Net rate = gross rate − background rate',
            'Uncertainty of a count N is about √N',
            'Example: N = 400 counts, so ±20 counts, which is ±5%',
            'To halve the relative uncertainty, count four times as long',
          ],
        },
      },
      {
        solve: {
          title: 'Net count rate',
          prompt: 'A source plus background gives 900 counts in 10 minutes. With the source removed, the same counter gives 400 counts in 10 minutes. What is the net rate from the source, in counts per minute?',
          answer: 50,
          unit: 'counts per minute',
          hints: [
            'Subtract the background counts from the gross counts: 900 − 400.',
            'That is 500 counts in 10 minutes. Divide by 10 to get a rate per minute.',
          ],
          solution: 'Net counts = 900 − 400 = 500 in 10 min. Rate = 500 ÷ 10 = 50 counts per minute. Uncertainty: about √900 = 30 and √400 = 20 counts, so the net is 500 ± 36 counts.',
          after: 'Always report the background. A reading with no background subtracted is a number that means nothing.',
        },
      },
      {
        lab: {
          title: 'Background and a check source',
          intro: 'Come to the demonstration table. Marguerite has a counter and a sealed check source, so weak the lab calls it a teaching toy.',
          steps: [
            {
              do: 'Count the empty room for one minute',
              see: 'The counter clicks at random: 31 counts in the first minute. Marguerite repeats it twice more and gets 27 and 35.',
            },
            {
              do: 'Compare the three counts',
              ask: 'The three minutes gave 31, 27 and 35. Why are they not all equal?',
              replies: [
                'Decays are random, so counts vary by about the square root of the count',
                'The counter is broken',
                'Background changes every minute because of the weather',
              ],
              right: 0,
              why: 'The average is 31, and √31 is about 5.6. Each count sits within that much of the average (27 and 35 are 4 away). Random variation is built in, not a fault.',
            },
            {
              do: 'Bring the source 10 cm from the tube',
              see: 'Now the counter shows 400 counts a minute. Subtracting the background, about 370 of them come from the source.',
            },
            {
              do: 'Move the source to 20 cm',
              ask: 'About how many net counts a minute should it give at twice the distance?',
              replies: ['About 190', 'About 90', 'About 370'],
              right: 1,
              why: 'Radiation spreads over the area of a sphere, which grows as distance squared. Twice as far means one fourth the rate: 370 ÷ 4 is about 90.',
            },
            {
              do: 'Check it',
              see: 'At 20 cm the counter shows 121 gross a minute. Take away the 31 of background and 90 remain, as the inverse square law predicted.',
            },
          ],
          record: 'In your own words: why must you subtract background before you use a count?',
          after: 'You just used the inverse square law for the first time. We will build a lot on it next lesson.',
        },
      },
      {
        say: 'Now dose. Absorbed dose is energy per kilogram. The unit is the gray: one joule absorbed per kilogram of tissue. The old unit is the rad, 0.01 gray.',
        board: {
          title: 'Dose units',
          lines: [
            'Absorbed dose D: 1 gray (Gy) = 1 joule per kg',
            'Equivalent dose H = D × w_R, in sieverts (Sv)',
            'w_R: gamma and beta 1, alpha 20, neutrons 2.5 to 21',
            '1 Sv = 100 rem. Everyday amounts are mSv (1/1000 Sv)',
            'Effective dose also weights each organ’s sensitivity',
          ],
        },
      },
      { say: 'Why the extra step? One gray of alpha does more biological damage than one gray of gamma. The sievert accounts for that, and safety rules use it.' },
      {
        check: {
          ask: 'A tissue absorbs 2 mGy from alpha particles (w_R = 20). What is the equivalent dose?',
          replies: ['0.1 mSv', '2 mSv', '40 mSv', '400 mSv'],
          right: 2,
          why: 'H = D × w_R = 2 mGy × 20 = 40 mSv. Same energy per kilogram, twenty times the biological effect, which is what the weighting factor says.',
        },
      },
      { say: 'For scale, in the U.S. the average person gets about 3 mSv a year from natural sources, and about twice that counting medical scans.' },
      { say: 'The U.S. limit for a radiation worker is 50 mSv a year, and for a member of the public, 1 mSv a year from a licensed facility, outside medical care.' },
      {
        solve: {
          title: 'A worker’s whole-body dose',
          prompt: 'A 70 kg worker absorbs 0.007 J of gamma energy over the whole body. What is the dose in mSv? Gamma has w_R = 1.',
          answer: 0.1,
          tolerance: 0.005,
          unit: 'mSv',
          hints: [
            'Absorbed dose in gray: energy divided by mass. 0.007 J ÷ 70 kg.',
            'That is 0.0001 Gy. With w_R = 1, that is 0.0001 Sv. Convert to mSv by multiplying by 1000.',
          ],
          solution: 'D = 0.007 J ÷ 70 kg = 1 × 10⁻⁴ Gy = 0.1 mGy. H = D × 1 = 0.1 mSv. That is 0.2% of the annual 50 mSv limit.',
          after: 'The energy is tiny: even a deadly whole-body dose, about 4 Gy, is only about 280 J in 70 kg. The harm comes from where it lands, in cells.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do safety rules use sieverts and not grays?',
          look: ['alpha', 'biological', 'weighting', 'damage', 'equivalent'],
          model: 'A gray is only energy per kilogram. Different kinds of radiation do different amounts of biological damage for the same energy, so the sievert multiplies by a weighting factor. The sievert measures harm, the gray measures energy.',
        },
      },
      { pause: PAUSE },
      { say: 'Instruments, counts and units are your toolkit. Next lesson we use them to protect someone: how to cut a dose to almost nothing.' },
    ],
    recap: [
      'Geiger counters count, scintillators and germanium detectors also give energy, and badges store dose.',
      'Subtract background before using a count. The uncertainty of N counts is about √N.',
      'Absorbed dose is in gray (J/kg). Equivalent dose in sieverts is gray times a weighting factor.',
      'U.S. limits: 50 mSv a year for a radiation worker, 1 mSv a year for a member of the public. Natural background is about 3 mSv.',
    ],
    words: [
      { term: 'background radiation', means: 'the natural radiation always present, from rocks, air, food and space' },
      { term: 'gray (Gy)', means: 'the unit of absorbed dose: one joule per kilogram' },
      { term: 'sievert (Sv)', means: 'the unit of equivalent or effective dose, which weights radiation by biological harm' },
      { term: 'scintillator', means: 'a material that flashes with light when radiation strikes it' },
      { term: 'dosimeter', means: 'a badge or device worn to record the dose a person receives' },
      { term: 'counting statistics', means: 'the random variation in counts, about the square root of the count' },
    ],
    homework: {
      deed: 'Add up your own yearly radiation dose',
      how: 'Use the NRC’s “Doses in Our Daily Lives” page (link) to estimate your year: where you live, how you travel, what you eat, any medical scans. Write down the total in mSv, and which source is the biggest. Compare it with the 1 mSv public limit and the 50 mSv worker limit.',
      link: 'https://www.nrc.gov/about-nrc/radiation/around-us/doses-daily-lives.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'nuc301-4',
    title: 'Shielding and radiation safety',
    minutes: 14,
    goals: [
      'Use time, distance and shielding to cut a dose',
      'Use half-value layers to size a shield for a gamma source',
      'Choose a shield material for each kind of radiation',
    ],
    steps: [
      {
        say: 'Everything so far was to get to this. A health physicist’s job is to hold doses as low as reasonably achievable, ALARA, with three tools.',
        board: {
          title: 'NUC 301 · Lesson 4: Shielding and safety',
          lines: [
            'ALARA: as low as reasonably achievable',
            'Time: less time near it, less dose',
            'Distance: the inverse square law',
            'Shielding: the right material, the right thickness',
          ],
        },
      },
      { say: 'Time is the simplest. Dose equals dose rate times time. Halve your time near a source and you halve the dose. Plan the job to be fast.' },
      { say: 'Distance is next. A point source spreads its radiation over a sphere, so the dose rate falls with the square of the distance.' },
      {
        say: 'Doubling your distance quarters the dose rate. Tripling it divides by nine. Using tongs instead of fingers is distance, and it works.',
        board: {
          title: 'The inverse square law',
          lines: [
            'Rate₁ × d₁² = Rate₂ × d₂²',
            'Example: 80 μSv/h at 1 m',
            'At 2 m: 80 ÷ 4 = 20 μSv/h',
            'At 4 m: 80 ÷ 16 = 5 μSv/h',
            'Holds for a small source with nothing in between',
          ],
        },
      },
      {
        solve: {
          title: 'Backing away from a source',
          prompt: 'A small gamma source gives 80 μSv per hour at 1 m. What is the dose rate at 4 m?',
          answer: 5,
          unit: 'μSv per hour',
          hints: [
            'Distance went up by a factor of 4. The rate falls by that factor squared.',
            '4² = 16. Divide 80 by 16.',
          ],
          solution: 'Rate falls as 1/d². Going from 1 m to 4 m divides the rate by 4² = 16. 80 ÷ 16 = 5 μSv per hour.',
          after: 'Three steps back took the rate from a nuisance to nearly nothing. Never underestimate distance.',
        },
      },
      {
        check: {
          ask: 'A worker stands 0.5 m from a source and moves back to 1.5 m. By what factor does the dose rate fall?',
          replies: ['By 3', 'By 6', 'By 9', 'By 1.5'],
          right: 2,
          why: 'The distance tripled (0.5 to 1.5), so the rate falls by 3² = 9. Close to a source, small moves matter a great deal.',
        },
      },
      { say: 'Now shielding. The material depends on the radiation. Alpha: paper is enough, so the work is keeping it out of the body. Beta: plastic or aluminum.' },
      {
        say: 'Careful with beta. A fast electron stopped by lead emits X-rays, called bremsstrahlung. So use plastic first, then add lead behind it for the X-rays.',
        board: {
          title: 'Choosing the shield',
          lines: [
            'Alpha: paper, skin. The risk is swallowing or inhaling it',
            'Beta: plastic or aluminum first, lead behind if needed',
            'Gamma and X-ray: dense, high-Z (lead, steel, concrete)',
            'Neutrons: hydrogen (water, polyethylene) then boron',
            'Concrete and water shield many kinds at once',
          ],
        },
      },
      { say: 'For gamma rays we size the shield with the half-value layer: the thickness that cuts the dose rate in half. It follows straight from the exponential.' },
      {
        say: 'Each HVL halves the rate, so n layers leave (1/2)ⁿ. A tenfold cut takes 3.3 half-value layers, and that thickness has a name: the tenth-value layer.',
        board: {
          title: 'Half-value layers',
          lines: [
            'HVL = 0.693 / μ',
            'After n HVLs the rate is (1/2)ⁿ of the original',
            'Tenth-value layer: TVL = 3.32 × HVL',
            'Example: need 800 μSv/h down to 25 μSv/h',
            'Factor 32 = 2⁵, so 5 HVLs',
          ],
        },
      },
      {
        solve: {
          title: 'Sizing a gamma shield',
          prompt: 'A bench reads 800 μSv per hour. It must be 25 μSv per hour or less. For this source, the shield material has an HVL of 1.0 cm. What thickness in cm is needed?',
          answer: 5,
          tolerance: 0.1,
          unit: 'cm',
          hints: [
            'What factor must the rate fall by? 800 ÷ 25 = 32.',
            '32 = 2⁵, so five half-value layers. Each is 1.0 cm.',
          ],
          solution: 'Needed factor = 800 ÷ 25 = 32 = 2⁵. That is 5 HVLs. At 1.0 cm each, the shield is 5.0 cm thick. A real design adds margin on top.',
          after: 'Real HVLs depend on the source’s energy and the material, so a designer looks them up for each case and adds margin.',
        },
      },
      {
        lab: {
          title: 'Cutting a dose three ways',
          intro: 'Back at the demonstration table. Marguerite sets a gamma check source at 20 cm and wants three jobs done with it.',
          steps: [
            {
              do: 'Read the rate at 20 cm',
              see: 'The meter reads 400 μSv per hour at 20 cm. A 3-minute job here would give you 20 μSv.',
            },
            {
              do: 'Plan the job with less time',
              ask: 'You get the job down to 1 minute. What dose do you receive at 20 cm?',
              replies: ['About 7 μSv', 'About 20 μSv', 'About 400 μSv'],
              right: 0,
              why: 'Dose = rate × time = 400 μSv/h × (1/60 h) = 6.7 μSv. A third of the time is a third of the dose. Planning the job costs nothing.',
            },
            {
              do: 'Use tongs to work at 40 cm',
              ask: 'What is the rate at 40 cm?',
              replies: ['200 μSv per hour', '100 μSv per hour', '50 μSv per hour'],
              right: 1,
              why: 'Twice the distance, one quarter the rate: 400 ÷ 4 = 100 μSv/h. The tongs cost a bit of dexterity and save three quarters of the dose.',
            },
            {
              do: 'Slide a 1 cm lead sheet in front',
              see: 'The meter falls from 100 to about 25 μSv per hour. Marguerite says this lead has an HVL near 0.5 cm for this source, so the sheet is two half-value layers.',
            },
            {
              do: 'Add up the savings',
              see: 'From 400 μSv per hour at 20 cm for the full time, the three together bring it to 25 μSv/h for a third of the time. About a 50-fold cut in dose.',
            },
          ],
          record: 'In your own words: which of time, distance and shielding would you reach for first, and why?',
          after: 'The three together beat any one alone. Good health physics usually uses all three and checks with a meter.',
        },
      },
      { say: 'Two words people mix up. Exposure is radiation reaching you from a source. Contamination is radioactive material on or inside you or your clothes.' },
      { say: 'Shielding does little against contamination, because the source is on you. You have to take it off and keep it from spreading.' },
      { say: 'That means gloves, covered shoes and a survey meter at the door. Washing the skin removes most of it.' },
      {
        check: {
          ask: 'A technician spills a little liquid with a gamma emitter on a glove. Which is the first right step?',
          replies: [
            'Wipe it on the lab coat',
            'Remove the glove carefully, bag it, and survey the hands',
            'Ignore it until the end of the shift',
            'Hold the hand up to a meter and hope',
          ],
          right: 1,
          why: 'Remove and contain the contamination, then check the skin with the meter. Wiping it elsewhere spreads it, and waiting increases the dose.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “just wear lead” a poor answer to every radiation problem?',
          look: ['neutron', 'alpha', 'beta', 'time', 'distance', 'shield'],
          model: 'Lead is a good gamma shield but not the right one for everything. Neutrons pass through it, and beta in lead makes X-rays. And time and distance are often cheaper than any shield, so a good plan uses all three tools.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now explain the nucleus, its radiation, how to measure it and how to protect people. Marguerite’s rule: a measured risk is a manageable one.' },
    ],
    recap: [
      'ALARA means as low as reasonably achievable. Use time, distance and shielding together.',
      'The inverse square law: double the distance and the dose rate drops to a quarter.',
      'Each half-value layer halves a gamma dose rate. n layers give (1/2)ⁿ of the original.',
      'Match the shield to the radiation: paper for alpha, plastic for beta, dense metal for gamma, hydrogen then boron for neutrons.',
    ],
    words: [
      { term: 'ALARA', means: 'as low as reasonably achievable: the working rule for radiation dose' },
      { term: 'inverse square law', means: 'the dose rate from a point source falls with the square of the distance' },
      { term: 'half-value layer', means: 'the thickness of a material that cuts a gamma dose rate in half' },
      { term: 'bremsstrahlung', means: 'X-rays made when fast electrons are slowed down in matter' },
      { term: 'contamination', means: 'radioactive material where it should not be, on or in a person or a surface' },
      { term: 'exposure', means: 'being in the field of radiation from a source, without it touching you' },
    ],
    homework: {
      deed: 'Write a one-page ALARA plan for a made-up job',
      how: 'Imagine moving a gamma source (say 400 μSv/h at 20 cm) from one shelf to another. Write a short plan using all three tools: how long the job should take, how far away you can stand or work with tongs, and what shield you would use. Work out the dose with and without your plan.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Carbon-14 (Z = 6, A = 14) decays by beta-minus. What describes the nucleus it leaves behind?',
    replies: ['Z = 5, A = 14', 'Z = 6, A = 13', 'Z = 7, A = 13', 'Z = 7, A = 14'],
    right: 3,
    why: 'Beta-minus turns a neutron into a proton: Z rises by one and A does not change. Z = 7, A = 14 is nitrogen-14.',
  },
  {
    ask: 'A nuclide has a half-life of 6 hours. A sample starts at 160 MBq. What activity is left after 24 hours?',
    replies: ['10 MBq', '20 MBq', '40 MBq', '80 MBq'],
    right: 0,
    why: '24 hours is four half-lives, and the sample halves four times: 160 → 80 → 40 → 20 → 10 MBq. That is 160 ÷ 2⁴.',
  },
  {
    ask: 'A nucleus of mass 100 u sits well up the binding energy curve compared with U-235. What does splitting uranium into such pieces do?',
    replies: ['Costs energy', 'Releases energy', 'Changes nothing', 'Creates new protons'],
    right: 1,
    why: 'The pieces are more tightly bound, with more binding energy per nucleon, so the total binding energy rises. The difference leaves as about 200 MeV of kinetic energy and radiation.',
  },
  {
    ask: 'Which description of an alpha particle’s behavior in matter is right?',
    replies: [
      'It zigzags and stops after meters of air',
      'It goes straight and stops within centimeters of air',
      'It passes through most walls with little loss',
      'It leaves no tracks because it has no charge',
    ],
    right: 1,
    why: 'An alpha is heavy and doubly charged, so it ionizes densely and loses its energy fast, in a straight, thick track a few centimeters long. Zigzags are for electrons.',
  },
  {
    ask: 'A gamma beam passes through a shield with μ = 0.35 per cm and x = 2 cm, so μx = 0.7. About what fraction gets through?',
    replies: ['About 7%', 'About 35%', 'About 50%', 'About 90%'],
    right: 2,
    why: 'e^(−0.7) = 0.497, so about half. That is the half-value layer, whose thickness is 0.693 ÷ μ, about 2 cm here. It checks out.',
  },
  {
    ask: 'A counter records 600 counts in 10 minutes with a source and 200 counts in 10 minutes without it. What is the net rate?',
    replies: ['60 counts per minute', '20 counts per minute', '40 counts per minute', '80 counts per minute'],
    right: 2,
    why: 'Net counts = 600 − 200 = 400 in 10 minutes, which is 40 counts per minute. Subtracting the background first is the important step.',
  },
  {
    ask: 'Which pairing of quantity and unit is right?',
    replies: [
      'Absorbed dose in sieverts',
      'Activity in grays',
      'Binding energy in becquerels',
      'Equivalent dose in sieverts',
    ],
    right: 3,
    why: 'Equivalent dose, which weights for the kind of radiation, is in sieverts. Absorbed dose is in grays, and activity is in becquerels. Binding energy is in MeV.',
  },
  {
    ask: 'At 2 m from a small gamma source the dose rate is 12 μSv per hour. What is it at 6 m, with nothing in between?',
    replies: ['4 μSv per hour', '6 μSv per hour', '2 μSv per hour', '1.33 μSv per hour'],
    right: 3,
    why: 'Three times the distance means a rate nine times lower: 12 ÷ 9 = 1.33 μSv per hour. Dividing by 3 is the common slip, forgetting the square.',
  },
  {
    ask: 'A source reads 640 μSv per hour and must read 10 μSv per hour. The shield has an HVL of 2 cm. What thickness is needed?',
    replies: ['12 cm', '6 cm', '8 cm', '16 cm'],
    right: 0,
    why: '640 ÷ 10 = 64 = 2⁶, so six half-value layers. At 2 cm each, that is 12 cm. Six layers, not six centimeters.',
  },
  {
    ask: 'You must shield a fast-neutron source and the gamma rays that follow neutron capture. Which plan is the best?',
    replies: [
      'Only a thin lead sheet',
      'Aluminum foil alone',
      'Polyethylene first, with boron in it, then lead outside',
      'Paper and distance only',
    ],
    right: 2,
    why: 'Hydrogen in the polyethylene slows the neutrons, boron absorbs the slow ones, and lead outside handles the capture gammas. Lead alone barely touches neutrons.',
  },
];
