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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'nuc301-5',
    title: 'Activity, decay constants and counting atoms',
    minutes: 13,
    goals: [
      'Turn a half-life into a decay constant and use A = λN',
      'Work out how many atoms, and how much mass, a given activity means',
      'Decay-correct a source label to today’s activity',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the ideas. Now we make them work on real numbers, the ones a source label and a lab notebook give you.',
        board: {
          title: 'NUC 301 · Lesson 5: Activity and atoms',
          lines: [
            'Activity A: decays per second. One becquerel = 1 per second',
            'Decay constant λ = 0.693 ÷ half-life',
            'A = λN, and A falls as A₀ × (1/2)^(t ÷ half-life)',
            'Today: from a label, to atoms, to a mass',
          ],
        },
      },
      { say: 'In lesson one you used half-lives to get fractions. Today we ask a different question: how many decays per second is a sample making?' },
      { say: 'That count is the activity, written A. The SI unit is the becquerel, one decay per second. It is tiny, so you will see MBq and GBq on labels.' },
      {
        say: 'The older unit is the curie, 37 billion decays per second, about one gram of radium-226. Old labels still use it.',
        board: {
          title: 'Units of activity',
          lines: [
            '1 Bq = 1 decay per second',
            '1 kBq = 1,000 Bq · 1 MBq = 10⁶ Bq · 1 GBq = 10⁹ Bq',
            '1 Ci = 3.7×10¹⁰ Bq = 37 GBq',
            '1 µCi = 37,000 Bq = 37 kBq',
            'Labels use both. Convert before you compute',
          ],
        },
      },
      {
        say: 'Each nucleus has a fixed chance per second of decaying. Call it λ, the decay constant. With N nuclei present, A equals λ times N.',
        board: {
          title: 'The two decay equations',
          lines: [
            'λ = 0.693 ÷ T½  (use seconds when you want A in Bq)',
            'A = λN',
            'N = A ÷ λ  (atoms from activity)',
            'A = A₀ × (1/2)^(t ÷ T½)',
            'Keep t and T½ in the same unit',
          ],
        },
      },
      { say: 'Here is the surprise. A short half-life means big λ, so few atoms make a lot of activity. A long half-life needs far more atoms.' },
      {
        say: 'Work it for cesium-137, half-life 30.1 years, a common check source. Take 1 GBq. First change years to seconds.',
        board: {
          title: 'Cesium-137: atoms in 1 GBq',
          lines: [
            'T½ = 30.1 y × 3.156×10⁷ s = 9.50×10⁸ s',
            'λ = 0.693 ÷ 9.50×10⁸ = 7.30×10⁻¹⁰ per second',
            'N = A ÷ λ = 10⁹ ÷ 7.30×10⁻¹⁰ = 1.37×10¹⁸ atoms',
            'Moles: 1.37×10¹⁸ ÷ 6.022×10²³ = 2.28×10⁻⁶ mol',
            'Mass: 2.28×10⁻⁶ × 137 g = 0.31 mg',
          ],
        },
      },
      { say: 'A thousand million decays a second from a third of a milligram. That is why a source is a speck and why handling it with tongs matters.' },
      {
        check: {
          ask: 'Two sources both make 1 GBq. One has a half-life of 8 days, the other of 30 years. Which holds more atoms?',
          replies: [
            'The 8-day source',
            'The 30-year source',
            'They hold the same number',
            'You cannot tell without the mass',
          ],
          right: 1,
          why: 'N = A ÷ λ and the long-lived nucleus has the smaller λ, so it takes far more atoms to make the same activity. The 30-year source holds about 1,400 times as many.',
        },
      },
      {
        solve: {
          title: 'Activity of one gram of radium',
          prompt: 'Radium-226 has a half-life of 1,600 years and a molar mass of 226 g/mol. What is the activity of 1.00 g, in GBq? Use 3.156×10⁷ s per year and 6.022×10²³ atoms per mole.',
          answer: 36.6,
          tolerance: 0.6,
          unit: 'GBq',
          hints: [
            'Find N first: 6.022×10²³ ÷ 226 = 2.66×10²¹ atoms. Then λ = 0.693 ÷ (1,600 × 3.156×10⁷ s).',
            'λ = 1.37×10⁻¹¹ per second. A = λN = 1.37×10⁻¹¹ × 2.66×10²¹ = 3.66×10¹⁰ Bq. Divide by 10⁹ for GBq.',
          ],
          solution: 'N = 6.022×10²³ ÷ 226 = 2.66×10²¹. T½ = 1,600 × 3.156×10⁷ = 5.05×10¹⁰ s, so λ = 0.693 ÷ 5.05×10¹⁰ = 1.37×10⁻¹¹ per s. A = λN = 3.66×10¹⁰ Bq = 36.6 GBq, very near one curie (37 GBq).',
          after: 'That is where the curie came from: the activity of a gram of radium. Marie Curie’s own lab notebooks are still radioactive today.',
        },
      },
      { say: 'Now the everyday job: decay correction. A label gives the activity on a certain date. You need it today, and a source never stays as labeled.' },
      {
        solve: {
          title: 'Decay-correcting a check source',
          prompt: 'A Cs-137 check source was labeled 3.70 MBq when it was bought 12.0 years ago. Its half-life is 30.1 years. What is its activity now, in MBq?',
          answer: 2.81,
          tolerance: 0.03,
          unit: 'MBq',
          hints: [
            'How many half-lives is that? 12.0 ÷ 30.1 = 0.399.',
            'A = 3.70 × (1/2)^0.399. The factor (1/2)^0.399 is about 0.758. Multiply.',
          ],
          solution: 'Half-lives elapsed = 12.0 ÷ 30.1 = 0.399. Factor = 0.5^0.399 = 0.758. A = 3.70 × 0.758 = 2.81 MBq. Check: it should be less than 3.70 and more than half of it, and 2.81 is.',
          after: 'Common slip: using a count of days against a half-life in years. Always put both in the same unit before you divide.',
        },
      },
      {
        lab: {
          title: 'Reading a half-life off a counter',
          intro: 'Come to the demonstration table. Marguerite has a teaching generator that makes barium-137m, a daughter of cesium-137 with a very short half-life.',
          steps: [
            {
              do: 'Count the fresh sample for one minute',
              see: 'The counter shows 800 net counts per minute. Marguerite writes it down as time zero.',
            },
            {
              do: 'Count again 2.5 minutes later',
              see: 'Now it shows 400 net counts per minute, half of the first reading. At 5.0 minutes it shows 200, and at 7.5 it shows 100.',
            },
            {
              do: 'Read the half-life from the table',
              ask: 'The rate halves every 2.5 minutes. What is the half-life?',
              replies: ['About 1.25 minutes', 'About 2.5 minutes', 'About 5 minutes'],
              right: 1,
              why: 'The half-life is the time for the rate to fall to half, and the table shows exactly that every 2.5 minutes. A short half-life like this makes a decay visible in a single sitting.',
            },
            {
              do: 'Predict the reading at 10 minutes',
              ask: 'Four half-lives have passed by 10 minutes. About what rate will the counter show?',
              replies: ['About 50 per minute', 'About 25 per minute', 'About 0 per minute'],
              right: 0,
              why: 'The rate has halved four times: 800, 400, 200, 100, then 50. It is never exactly zero. Each half-life takes half of what remains.',
            },
          ],
          record: 'In your own words: how did the table show a fixed half-life, and why does the rate never reach zero?',
          after: 'Plot the log of the rate against time and you get a straight line. Its slope is minus λ. Labs use that to find unknown half-lives.',
        },
      },
      { say: 'Cesium has a famous trick. The 662 keV gamma ray everyone calls cesium’s really comes from its barium daughter, which the cesium keeps making.' },
      {
        say: 'A long-lived parent feeding a short-lived daughter is a standing pair. The daughter’s activity rises until it matches the parent’s.',
        board: {
          title: 'Secular equilibrium',
          lines: [
            'Parent: long half-life (Cs-137, 30 years)',
            'Daughter: short half-life (Ba-137m, 2.5 minutes)',
            'Daughter’s activity climbs until it equals the parent’s',
            'Takes about ten daughter half-lives, here 25 minutes',
            'After that the two decay together at the parent’s pace',
          ],
        },
      },
      {
        check: {
          ask: 'A Cs-137 source has sat sealed for years, so its Ba-137m daughter is in equilibrium. How does the daughter’s activity compare?',
          replies: [
            'About the same as the cesium’s',
            'About half the cesium’s',
            'Far higher than the cesium’s',
            'Essentially zero',
          ],
          right: 0,
          why: 'In equilibrium the daughter decays as fast as it is made, so the activities are about equal. Only about 94% of Cs-137 decays make Ba-137m, so the match is within a few percent.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps for going from a source’s label to “how many atoms are in it”, and the one unit slip you most want to avoid.',
          example: 'Step 1: half-life to seconds, then λ. Step 2: N = A ÷ λ. Step 3: moles, then grams. Watch: years against seconds.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: activity is λ times the atoms, a label has to be decay-corrected, and equilibrium ties a parent to its short-lived daughter.' },
    ],
    recap: [
      'Activity A = λN, with λ = 0.693 ÷ half-life. One becquerel is one decay per second.',
      'The longer the half-life, the more atoms it takes to make a given activity. A gigabecquerel of Cs-137 is only about a third of a milligram.',
      'Decay-correct a label with A = A₀ × (1/2)^(t ÷ T½), keeping the units the same.',
      'A short-lived daughter reaches secular equilibrium with a long-lived parent, matching its activity.',
    ],
    words: [
      { term: 'activity', means: 'the number of nuclei decaying per second in a sample' },
      { term: 'becquerel (Bq)', means: 'the SI unit of activity: one decay per second' },
      { term: 'curie (Ci)', means: 'an older unit of activity: 37 billion decays per second' },
      { term: 'decay constant', means: 'λ, the chance per second that one nucleus decays: 0.693 divided by the half-life' },
      { term: 'decay correction', means: 'working out today’s activity from a labeled one, using the half-life' },
      { term: 'secular equilibrium', means: 'the state where a short-lived daughter decays as fast as a long-lived parent makes it' },
    ],
    homework: {
      deed: 'Work out the atoms and mass in an americium smoke detector source',
      how: 'Many household ionization smoke detectors hold about 0.9 microcurie of americium-241 (look at the label on the back, or look up your model online; never open or take one apart). 1. Convert the activity to Bq (1 µCi = 37,000 Bq). 2. Use the half-life of 432.6 years to find λ in per-second. 3. Find N = A ÷ λ, then the mass in micrograms. 4. Decay-correct to 10 years from now. Write your numbers on one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'nuc301-6',
    title: 'Q-values and the energy of decay',
    minutes: 13,
    goals: [
      'Compute a decay’s Q-value from atomic masses',
      'Say how the energy is shared between the products',
      'Tell from the Q-value which decay modes are possible',
    ],
    steps: [
      {
        say: 'Unit one asked whether a nucleus decays and how fast. Now we ask how much energy comes out. That number is called the Q-value.',
        board: {
          title: 'NUC 301 · Lesson 6: Q-values',
          lines: [
            'Q = (mass before − mass after) × 931.5 MeV per u',
            'Q > 0 means the decay can happen by itself',
            'Use atomic masses from a table, and watch the electrons',
            'The products share Q',
          ],
        },
      },
      { say: 'Here is the whole idea. A decay happens only if the products weigh less than the parent. The missing mass leaves as kinetic energy, by E = mc² again.' },
      { say: 'Tables list atomic masses: nucleus plus electrons. The electron masses mostly cancel, so long as you cancel them the right way.' },
      {
        say: 'For alpha decay, count the alpha as a whole helium atom in the bookkeeping, and the electrons balance. The formulas for each mode are below.',
        board: {
          title: 'Q-values from atomic masses',
          lines: [
            'Alpha: Q = [M(parent) − M(daughter) − M(He-4)] × 931.5',
            'Beta-minus: Q = [M(parent) − M(daughter)] × 931.5',
            'Beta-plus: Q = [M(parent) − M(daughter) − 2mₑ] × 931.5',
            '2mₑ = 1.022 MeV; mₑ is one electron mass',
            'Capture: Q = [M(parent) − M(daughter)] × 931.5',
          ],
        },
      },
      {
        say: 'Try uranium-238. It weighs 238.050788 u. Thorium-234 is 234.043601 u and helium-4 is 4.002603 u. Subtract: 0.004584 u. Times 931.5 gives 4.27 MeV.',
      },
      { say: 'The alpha does not get all of that. Momentum has to balance, so the heavy daughter recoils and the light alpha takes nearly everything.' },
      {
        say: 'The share works out simply. The alpha gets Q times (A − 4) over A. For U-238 that is 4.27 × 234 ÷ 238, which is 4.20 MeV. The daughter keeps the rest.',
        board: {
          title: 'Sharing the energy',
          lines: [
            'Alpha energy ≈ Q × (A − 4) ÷ A',
            'U-238: 4.27 × 234 ÷ 238 = 4.20 MeV',
            'The heavy daughter recoils with about 0.07 MeV',
            'Alpha lines are sharp: one energy per decay branch',
            'Beta energies are spread: the neutrino shares Q',
          ],
        },
      },
      {
        check: {
          ask: 'A parent decays by alpha emission with Q = 5.0 MeV, and the daughter is much heavier than the alpha. Roughly how much of Q does the alpha carry?',
          replies: ['About half', 'About 2%', 'Nearly all', 'Exactly Q'],
          right: 2,
          why: 'Momentum balance gives the light particle the larger share, with Q × (A − 4) ÷ A. For a heavy parent that is about 98% of Q. It is not exactly Q because the recoiling daughter takes a little.',
        },
      },
      {
        solve: {
          title: 'Q-value of radium-226',
          prompt: 'Ra-226 (226.025410 u) decays by alpha to Rn-222 (222.017578 u). The helium-4 atom is 4.002603 u. What is Q in MeV? Use 931.5 MeV per u.',
          answer: 4.87,
          tolerance: 0.03,
          unit: 'MeV',
          hints: [
            'Subtract both products from the parent: 226.025410 − 222.017578 − 4.002603.',
            'The mass loss is 0.005229 u. Multiply by 931.5 MeV per u.',
          ],
          solution: 'Δm = 226.025410 − 222.017578 − 4.002603 = 0.005229 u. Q = 0.005229 × 931.5 = 4.87 MeV. It is positive, so the decay can happen by itself. The alpha takes 4.87 × 222 ÷ 226 = 4.78 MeV.',
          after: 'Look up radium-226’s alpha: measured value 4.78 MeV. A few lines of subtraction predicted it. Mass tables are very good.',
        },
      },
      { say: 'Beta decay has a twist. A beta-minus decay makes an electron and an antineutrino, and Q is shared between them in a different split every time.' },
      { say: 'So betas show a spread of energies, from zero up to a maximum equal to Q. The average is about a third of that. Alphas show sharp lines.' },
      {
        say: 'Beta-plus has an extra cost. Making a positron takes two electron masses, 1.022 MeV, before any energy is left over for the products.',
        board: {
          title: 'Which decay modes are open?',
          lines: [
            'Atomic mass difference above 0: beta-minus or capture may happen',
            'Positron emission needs a difference above 1.022 MeV',
            'Electron capture works from any positive difference',
            'Between 0 and 1.022 MeV only capture is open',
            'Q below zero: the decay cannot happen by itself',
          ],
        },
      },
      {
        solve: {
          title: 'Fluorine-18 positron decay',
          prompt: 'F-18 (18.000938 u) decays to O-18 (17.999160 u) by positron emission. What is Q in MeV? Use 931.5 MeV per u, and subtract 2mₑ = 1.022 MeV.',
          answer: 0.634,
          tolerance: 0.01,
          unit: 'MeV',
          hints: [
            'First the mass difference: 18.000938 − 17.999160 = 0.001778 u. Convert to MeV.',
            '0.001778 × 931.5 = 1.656 MeV. Now subtract the 1.022 MeV for the positron’s creation.',
          ],
          solution: 'Δm = 18.000938 − 17.999160 = 0.001778 u, which is 1.656 MeV. Subtract 2mₑ: Q = 1.656 − 1.022 = 0.634 MeV. Positive, so positron emission is allowed. Q is the positron’s maximum energy.',
          after: 'This is the isotope behind PET scans. Each positron meets an electron, and the pair becomes two 511 keV gamma rays that the scanner sees.',
        },
      },
      {
        check: {
          ask: 'A parent atom is heavier than its daughter by the energy of 0.8 MeV. Positron emission needs 1.022 MeV. What can this nucleus do?',
          replies: [
            'Positron emission only',
            'Electron capture only',
            'Both, equally',
            'Neither, since Q is below 1 MeV',
          ],
          right: 1,
          why: 'Electron capture makes no positron, so it has no 1.022 MeV cost and works whenever the parent is heavier. Positron emission needs more than 1.022 MeV. Only capture is open.',
        },
      },
      { say: 'Mistakes to catch in your own work. Mixing nuclear masses with atomic masses is the common one. Forgetting the sign of Q is the other.' },
      { say: 'Always write the sign. Positive Q is allowed. Negative Q means energy would have to go in, so the nucleus is stable against that decay.' },
      {
        explain: {
          ask: 'In your own words: why do alpha particles from one decay all have nearly the same energy, while beta particles have a whole range?',
          look: ['neutrino', 'share', 'alpha', 'two', 'three', 'spectrum'],
          model: 'In alpha decay there are two products, so momentum and energy fix how Q is split and the alpha gets one definite energy. In beta decay there are three products, the nucleus, the electron and a neutrino, so Q can be split many ways and the electron energy ranges from zero up to Q.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: Q is the mass lost times 931.5, a positive Q allows a decay, and the products share it, alpha sharply and beta in a spread.' },
    ],
    recap: [
      'Q = (mass before − mass after) × 931.5 MeV per u, using atomic masses. A positive Q means the decay can happen.',
      'Positron emission costs 1.022 MeV extra, so subtract it. Electron capture does not need it.',
      'An alpha carries about (A − 4) ÷ A of Q, in a sharp line. A beta shares Q with a neutrino and shows a spread.',
      'The usual slips are mixing nuclear and atomic masses and skipping the sign check.',
    ],
    words: [
      { term: 'Q-value', means: 'the energy released in a decay, equal to the mass lost times 931.5 MeV per u' },
      { term: 'atomic mass', means: 'the mass of the whole atom, nucleus and electrons, as tables list it' },
      { term: 'recoil', means: 'the small kick the heavy daughter nucleus gets when a light particle leaves' },
      { term: 'beta spectrum', means: 'the spread of beta energies from zero to the maximum, because a neutrino takes a share' },
      { term: 'electron capture', means: 'a decay where the nucleus takes in an inner electron, changing a proton to a neutron' },
    ],
    homework: {
      deed: 'Compute the Q-value of a decay you choose, with a mass table',
      how: '1. Pick one decay, for example the alpha decay of Am-241 or the beta decay of tritium (H-3 to He-3). 2. Look up the atomic masses of the parent and daughter in the free NIST table (link). 3. Choose the right formula from today’s board, subtract and multiply by 931.5 MeV per u. 4. Look up the published Q or the alpha or beta energy and note how close you came. Hand in one page with your arithmetic.',
      link: 'https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'nuc301-7',
    title: 'Attenuation, buildup and range in practice',
    minutes: 14,
    goals: [
      'Use μ, HVL and the exponential to size a gamma shield',
      'Say why a real shield needs a little more than the narrow-beam answer',
      'Estimate how far alpha and beta particles travel',
    ],
    steps: [
      {
        say: 'Lesson two gave you the physics of radiation meeting matter. Today we use it to answer the questions a job asks: how thick, how far and how sure.',
        board: {
          title: 'NUC 301 · Lesson 7: Attenuation in practice',
          lines: [
            'Gamma: I = I₀ e^(−μx), and HVL = 0.693 ÷ μ',
            'Buildup: scattered photons add to the dose behind a shield',
            'Alpha range in air: R(cm) ≈ 0.318 × E^1.5 (E in MeV)',
            'Beta range: about 0.5 × Emax in g/cm²',
          ],
        },
      },
      { say: 'Start with gamma. Each centimeter of a material removes the same fraction of the beam. The removing rate per centimeter is μ.' },
      { say: 'Two numbers are handy. The half-value layer cuts the dose to a half, the tenth-value layer to a tenth. TVL is 3.32 times the HVL.' },
      {
        say: 'Work an example. Cobalt-60 gamma, 1.25 MeV average. Lead has μ about 0.67 per cm for it. So HVL is 0.693 divided by 0.67, about 1.0 cm of lead.',
        board: {
          title: 'Cobalt-60 through lead',
          lines: [
            'μ(Pb, 1.25 MeV) ≈ 0.67 per cm',
            'HVL = 0.693 ÷ 0.67 = 1.03 cm',
            '3 cm of lead: I ÷ I₀ = e^(−0.67×3) = 0.134',
            'So 3 cm cuts the beam to about 13%',
            'TVL = 3.32 × HVL = 3.4 cm',
          ],
        },
      },
      {
        solve: {
          title: 'A dose rate behind lead',
          prompt: 'A Co-60 source gives 2.4 mSv per hour at a bench. A lead sheet 3.0 cm thick is placed in the beam. With μ = 0.67 per cm, what is the narrow-beam dose rate behind it, in mSv per hour?',
          answer: 0.32,
          tolerance: 0.01,
          unit: 'mSv per hour',
          hints: [
            'Find μx: 0.67 × 3.0 = 2.01.',
            'The transmitted fraction is e^(−2.01) = 0.134. Multiply that by 2.4.',
          ],
          solution: 'μx = 0.67 × 3.0 = 2.01. Fraction through = e^(−2.01) = 0.134. Rate = 2.4 × 0.134 = 0.32 mSv per hour. Check with half-values: 3.0 cm is about 2.9 HVL, and 2.4 ÷ 2^2.9 is about 0.32.',
          after: 'Two methods, one answer. Always check an exponential against half-value layers. It catches slips in the calculator.',
        },
      },
      {
        say: 'Lead is not the only choice. For cobalt-60, each material has its own half-value layer, set by how much of it is packed into a centimeter.',
        board: {
          title: 'Co-60 half-value layers (narrow beam, about)',
          lines: [
            'Lead: 1.0 cm',
            'Steel: 1.7 cm',
            'Concrete: 5.2 cm',
            'Water: 11 cm',
            'Per gram, all four shield about the same at this energy',
          ],
        },
      },
      { say: 'At megavolt energies a photon mostly scatters off electrons, so shielding follows mass per area. Lead wins by being dense, not by being magic.' },
      { say: 'At low energy it changes. A 60 keV photon, like one from americium, is absorbed outright, and a thin sheet of lead stops nearly all of it.' },
      { say: 'Now the part textbooks hide. That was a narrow beam, where every scattered photon leaves. In a real room, scattered photons still reach you.' },
      {
        say: 'This is buildup. Scattered photons add dose behind the shield, so the real dose is above the clean exponential. Designers use broad-beam tables.',
        board: {
          title: 'Narrow beam against real life',
          lines: [
            'Narrow beam: all scattered photons leave the beam',
            'Broad beam: scattered photons add to the dose behind',
            'Real dose ≥ the narrow-beam answer',
            'Thick, light shields build up most. Use tabulated HVLs',
            'When unsure, add a margin and measure',
          ],
        },
      },
      {
        check: {
          ask: 'You size a shield with the narrow-beam formula and get exactly the dose rate you want. Measuring behind it, what do you expect?',
          replies: [
            'A reading a bit above your target',
            'A reading exactly on target',
            'A reading far below your target',
            'No radiation at all',
          ],
          right: 0,
          why: 'Scattered photons build up behind the shield and add to the beam, so the real dose runs above the narrow-beam answer. Add margin or use broad-beam values, then check with a meter.',
        },
      },
      {
        solve: {
          title: 'Thickness for a hundredfold cut',
          prompt: 'Use μ = 0.67 per cm for lead and Co-60. What thickness cuts the narrow-beam dose rate by a factor of 100? Give the answer in cm.',
          answer: 6.87,
          tolerance: 0.1,
          unit: 'cm',
          hints: [
            'You want e^(−μx) = 1/100, so μx = ln 100 = 4.605.',
            'Divide: x = 4.605 ÷ 0.67.',
          ],
          solution: 'e^(−μx) = 0.01 gives μx = ln 100 = 4.605. x = 4.605 ÷ 0.67 = 6.87 cm. Check: 100 is two tenth-value layers, and 2 × 3.4 cm is 6.8 cm. A real design would add margin for buildup.',
          after: 'About 7 cm of lead and a margin. This is why a hot cell’s walls are thick, and why shipping casks weigh tons.',
        },
      },
      {
        lab: {
          title: 'Measuring an HVL with lead sheets',
          intro: 'To the demonstration table. Marguerite has a check source, a counter and identical lead sheets. We will measure a half-value layer.',
          steps: [
            {
              do: 'Count the background with the source away',
              see: 'The counter reads 50 counts per minute. Marguerite notes that you must subtract this from every reading.',
            },
            {
              do: 'Count the source with no lead, then one sheet, two, three',
              see: 'Gross readings: 850, 450, 250 and 150 counts per minute for 0, 1, 2 and 3 sheets.',
            },
            {
              do: 'Subtract the background from each reading',
              ask: 'What is the net rate behind one sheet?',
              replies: ['450 per minute', '400 per minute', '350 per minute'],
              right: 1,
              why: 'Net = 450 − 50 = 400 counts per minute. Forget to subtract and you would misread the HVL: gross falls only from 850 to 450, a drop of less than half.',
            },
            {
              do: 'Find the HVL from the net rates',
              ask: 'The net rates are 800, 400, 200 and 100. How thick is the HVL?',
              replies: ['Half a sheet', 'One sheet', 'Two sheets'],
              right: 1,
              why: 'Each added sheet halves the net rate: 800, 400, 200, 100. So one sheet is one half-value layer. Measuring the thickness of a sheet gives the HVL in centimeters.',
            },
          ],
          record: 'In your own words: why was subtracting the background needed before reading the half-value layer?',
          after: 'That is exactly how a lab measures a shield, with a counter and a stack of plates. The numbers are cleaner than real life, but the method is the same.',
        },
      },
      { say: 'Now particles. Alpha particles have a definite range because they lose energy steadily. In air, a handy rule gives centimeters from the energy in MeV.' },
      { say: 'For alphas between about 4 and 7 MeV, the range in air is 0.318 times E to the power 1.5. A 5 MeV alpha goes about 3.6 cm. A sheet of paper stops it.' },
      {
        check: {
          ask: 'You must choose a material for a gamma shield and space is tight. Which gives the thinnest shield for the same cut at 1.25 MeV?',
          replies: ['Water', 'Concrete', 'Lead', 'Steel'],
          right: 2,
          why: 'Per gram they shield about alike, so the densest material needs the least thickness. Lead is 11.3 g/cm³, steel 7.9, concrete about 2.3 and water 1.0. Weight and cost may still pick another.',
        },
      },
      {
        check: {
          ask: 'An alpha source emits 5 MeV particles. You are holding it 10 cm from your hand in open air. What reaches your hand?',
          replies: ['Nothing: the alphas stop in a few centimeters of air', 'Half of the alphas', 'All of the alphas', 'Only the gamma rays'],
          right: 0,
          why: 'A 5 MeV alpha has a range of about 3.6 cm in air, so none cross 10 cm. The risk from alpha sources is swallowing or breathing them, not standing a hand’s width away.',
        },
      },
      { say: 'Betas range farther, but there is a rule of thumb for them too. In water or tissue the range in centimeters is about half the maximum energy in MeV.' },
      {
        solve: {
          title: 'Stopping a phosphorus-32 beta',
          prompt: 'P-32 betas have a maximum energy of 1.71 MeV. Use range in g/cm² ≈ 0.5 × Emax. How thick must an acrylic sheet (density 1.2 g/cm³) be to stop them, in cm?',
          answer: 0.71,
          tolerance: 0.02,
          unit: 'cm',
          hints: [
            'Range in g/cm² is 0.5 × 1.71 = 0.855.',
            'Divide by the density to get thickness: 0.855 ÷ 1.2.',
          ],
          solution: 'Range = 0.5 × 1.71 = 0.855 g/cm². Thickness = 0.855 ÷ 1.2 = 0.71 cm. Labs use 1 cm of acrylic for margin, and that choice keeps bremsstrahlung down compared with lead.',
          after: 'That is why a P-32 bench has an acrylic shield and not a lead one. A light material makes fewer X-rays.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is the narrow-beam exponential good for planning but not enough on its own for a real shield?',
          look: ['scatter', 'buildup', 'broad', 'margin', 'measure'],
          model: 'The exponential assumes any photon that scatters leaves the beam. In a real shield, scattered photons are still heading for you and add dose behind it, which is buildup. So the real dose is higher than the formula gives. A good designer uses broad-beam tables or adds margin and then measures.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: use μ and the exponential, check it with half-value layers, expect buildup, and use range rules for particles.' },
    ],
    recap: [
      'For gamma, I = I₀ e^(−μx). Check any exponential with half-value layers: HVL = 0.693 ÷ μ, TVL = 3.32 × HVL.',
      'Narrow-beam answers are a floor. Buildup adds dose behind a real shield, so add margin and measure.',
      'Alphas stop in centimeters of air: R ≈ 0.318 E^1.5. Betas travel about 0.5 × Emax g/cm² in tissue.',
      'When you measure a shield, subtract the background from every reading first.',
    ],
    words: [
      { term: 'attenuation', means: 'the weakening of a beam as it passes through material' },
      { term: 'buildup', means: 'extra dose behind a shield from photons that scattered but still reach you' },
      { term: 'tenth-value layer', means: 'the thickness that cuts the dose rate to a tenth, 3.32 half-value layers' },
      { term: 'broad beam', means: 'a beam in which scattered photons also arrive, as in a real shield' },
      { term: 'range', means: 'how far a charged particle travels in a material before it stops' },
    ],
    homework: {
      deed: 'Test a shielding rule with something you have at home',
      how: 'You cannot test radiation safely at home, but you can test the exponential with light. 1. Stack sheets of plain paper (or a tinted window film or tracing paper) in front of a phone flashlight in a dark room. 2. Use a free light-meter phone app to read the light behind 0, 1, 2, 3 and 4 sheets. 3. Plot the log of the readings against the number of sheets. 4. Find the half-value layer in sheets and write two sentences saying how the method matches the lead-sheet lab.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'nuc301-8',
    title: 'Counting error, efficiency and detection limits',
    minutes: 13,
    goals: [
      'Combine gross and background counts into a net rate with an uncertainty',
      'Convert counts per minute to disintegrations per minute and becquerels',
      'Decide whether a small net signal is real or noise',
    ],
    steps: [
      {
        say: 'In lesson three you subtracted a background. Now we do what a working lab does: say how sure the answer is, and when to say nothing is there.',
        board: {
          title: 'NUC 301 · Lesson 8: Counting in real life',
          lines: [
            'Net rate = gross rate − background rate',
            'Uncertainty of net: √(N_gross + N_bkg) ÷ time',
            'Efficiency = counts recorded ÷ decays that happened',
            'Detection limit: the smallest signal worth believing',
          ],
        },
      },
      { say: 'Remember that a count of N has an uncertainty of about √N. Gross and background are two counts, each with its own uncertainty.' },
      { say: 'When you subtract, uncertainties do not cancel. They add, in the square-root way. The net count’s error is the root of the two counts added together.' },
      {
        say: 'Work an example. Source plus background gives 900 counts in 10 minutes, background alone gives 400. Net is 500, and the uncertainty is √1300.',
        board: {
          title: 'Net rate with its uncertainty',
          lines: [
            'Net counts = 900 − 400 = 500 in 10 min',
            'σ = √(900 + 400) = √1300 = 36 counts',
            'Net rate = 50 ± 3.6 counts per minute',
            'Relative error = 3.6 ÷ 50 = 7%',
            'Report: 50 ± 4 cpm (and the background)',
          ],
        },
      },
      {
        solve: {
          title: 'The uncertainty of a net rate',
          prompt: 'A sample reads 900 gross counts in 10 minutes. The background is 400 counts in 10 minutes. What is the uncertainty in the net rate, in counts per minute? Use σ = √(N_gross + N_bkg) ÷ time.',
          answer: 3.6,
          tolerance: 0.1,
          unit: 'counts per minute',
          hints: [
            'Add the two counts first: 900 + 400 = 1300. Take the square root.',
            '√1300 = 36.06 counts. Divide by 10 minutes to get a rate.',
          ],
          solution: 'σ = √(900 + 400) = √1300 = 36.1 counts. Divide by the 10-minute time: 3.6 counts per minute. The net rate is 50 ± 3.6 cpm.',
          after: 'The error on a net rate is bigger than the error on either count. Subtracting does not make a number more certain.',
        },
      },
      {
        check: {
          ask: 'A net rate is 50 ± 3.6 cpm from a 10-minute count. For half that relative error, about how long must you count?',
          replies: ['Another 5 minutes', 'About 20 minutes', 'About 40 minutes', 'About 100 minutes'],
          right: 2,
          why: 'Error shrinks as the square root of the counts, so half the error takes four times the counts, and four times the time. Ten minutes becomes 40.',
        },
      },
      { say: 'Next, efficiency. A counter never records every decay. Some radiation leaves in the wrong direction, and some passes through uncounted.' },
      { say: 'Efficiency is the fraction recorded. At 25%, one count means four decays. To get the true decay rate, divide the net count rate by it.' },
      {
        say: 'Counts per minute is the count. Disintegrations per minute, dpm, is the decays. Divide by 60 to get becquerels. That is the number you report.',
        board: {
          title: 'From counts to becquerels',
          lines: [
            'Net cpm ÷ efficiency = dpm',
            'dpm ÷ 60 = Bq',
            'Example: 240 net cpm at 20% efficiency',
            '240 ÷ 0.20 = 1,200 dpm',
            '1,200 ÷ 60 = 20 Bq',
          ],
        },
      },
      {
        solve: {
          title: 'How many becquerels is that?',
          prompt: 'A wipe sample gives 1,500 counts in 5 minutes. The background is 300 counts in 5 minutes. The counter’s efficiency for this isotope is 20%. What is the activity on the wipe, in becquerels?',
          answer: 20,
          unit: 'Bq',
          hints: [
            'Net counts = 1500 − 300 = 1200 in 5 minutes, so net cpm = 240.',
            'Divide by 0.20 to get dpm, then by 60 to get Bq.',
          ],
          solution: 'Net = 1500 − 300 = 1200 counts in 5 min = 240 cpm. dpm = 240 ÷ 0.20 = 1200. Bq = 1200 ÷ 60 = 20 Bq. Mixed-up units, cpm for dpm, are the most common error here.',
          after: 'Twenty becquerels is a tiny amount. A wipe is only worth worrying about if the number is above your site’s action level.',
        },
      },
      {
        check: {
          ask: 'Which statement about counts per minute and disintegrations per minute is right?',
          replies: [
            'They are always equal',
            'cpm is always higher than dpm',
            'cpm is lower, unless the efficiency is 100%',
            'cpm ignores the background',
          ],
          right: 2,
          why: 'A counter records only a fraction of the decays, so cpm = dpm × efficiency, and cpm is lower. Only a perfect 100% detector would have cpm equal dpm.',
        },
      },
      { say: 'One more trap. A Geiger tube needs a moment to recover after each count. In a very strong field it misses counts, so it reads low, which is dangerous.' },
      { say: 'If a meter ever reads a surprisingly low number in a place where you expect more, move away and check it. A meter can fail by reading zero.' },
      { say: 'Last, the question a safety worker asks every day. A net rate of 3 counts above background: is anything really there, or is it just noise?' },
      {
        say: 'A standard answer is Currie’s rule, with B background counts in the sample’s counting time. Two numbers matter: a critical level and a limit.',
        board: {
          title: 'Is the signal real? (equal times)',
          lines: [
            'B = background counts in the counting time',
            'Critical level L_C = 2.33 √B',
            'Detection limit L_D = 2.71 + 4.65 √B',
            'Net counts above L_C: you may say “seen”',
            'L_D: the least you can promise to find',
          ],
        },
      },
      {
        solve: {
          title: 'A detection limit',
          prompt: 'A counter gives 100 background counts in the counting time you use for a sample. What is the detection limit L_D, in net counts? Use L_D = 2.71 + 4.65√B.',
          answer: 49.2,
          tolerance: 0.3,
          unit: 'counts',
          hints: [
            'B = 100, so √B = 10.',
            'L_D = 2.71 + 4.65 × 10 = 2.71 + 46.5.',
          ],
          solution: 'B = 100, √B = 10. L_D = 2.71 + 4.65 × 10 = 49.2 net counts. The critical level is 2.33 × 10 = 23.3. A net of 30 counts is probably real but below the level you could guarantee to find.',
          after: 'Quadruple the counting time and the detection limit in rate falls by about half. Time is the cheapest way to find less.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you would put on a lab report when a net count is below the critical level, so nobody reads it as a measurement.',
          example: 'Not detected: the net count (12) was below the critical level (23) for the 10-minute background of 100 counts.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: add counts to find the error, divide by efficiency for becquerels, and check a small signal against the detection limit.' },
    ],
    recap: [
      'A net rate’s uncertainty is √(N_gross + N_bkg) ÷ time. Subtraction adds uncertainty.',
      'To halve the relative error you need four times the counts. Net cpm ÷ efficiency = dpm, and dpm ÷ 60 = Bq.',
      'A counter records only a fraction of the decays. Keep cpm and dpm apart.',
      'Below the critical level, report “not detected” with the limit, not a number.',
    ],
    words: [
      { term: 'efficiency', means: 'the fraction of the decays that a counter actually records' },
      { term: 'dpm', means: 'disintegrations per minute: the real decay rate, as against what a counter records' },
      { term: 'critical level', means: 'the net count above which you may say a signal was seen' },
      { term: 'detection limit', means: 'the smallest activity a method can reliably find' },
      { term: 'net count', means: 'the gross count with the background count taken off' },
    ],
    homework: {
      deed: 'Count dice and decide if a difference is real',
      how: '1. Roll 20 dice 10 times, each time counting how many show a six (a stand-in for random decays). 2. Write down the ten counts, their average and their spread. 3. The expected count is 3.3 and √3.3 is about 1.8, so see how often your counts land within about 2 of the average. 4. Pick one that looks unusually high and write two sentences explaining whether it is real or just chance. Keep the table.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'nuc301-9',
    title: 'On the job: surveying a new radioactive package',
    minutes: 14,
    goals: [
      'Check a survey meter, then survey and wipe-test a package in order',
      'Turn a wipe count into dpm per 100 cm² and compare it with an action level',
      'Choose the right posting from a dose rate at 30 cm, and log it for the RSO',
    ],
    steps: [
      {
        say: 'Welcome to the working unit. This is how the work looks when someone pays for it. Marguerite gets a call from a biology lab on a Monday morning.',
        board: {
          title: 'NUC 301 · Lesson 9: The package at the dock',
          lines: [
            'A box has arrived: a vial of phosphorus-32 for a lab',
            'About 37 MBq inside, a beta emitter, half-life 14 days',
            'Your job: check it, survey it, wipe it, log it',
            'Then tell the radiation safety officer',
            'The record is part of the product',
          ],
        },
      },
      { say: 'Every U.S. site with radioactive material has a radiation safety officer, the RSO. The license names that person, and the regulator holds them to it.' },
      { say: 'The rule people follow, from 10 CFR 20.1906, is to survey a labeled package within about three hours of its arrival. Your license sets your deadline.' },
      {
        say: 'First, check the instrument. A wrong meter is worse than none. Do these things before you go near the box.',
        board: {
          title: 'Check the meter first',
          lines: [
            'Calibration sticker: is the due date still ahead?',
            'Battery check: the needle or display must be in range',
            'Source check: expose the check source, reading in range',
            'Background: note the reading in a clear spot',
            'Any item fails: do not use it, get another meter',
          ],
        },
      },
      {
        check: {
          ask: 'The calibration sticker on the only meter in the room expired last month, but the battery and source checks pass. What do you do?',
          replies: [
            'Use it and add a note',
            'Use it, but only for the wipe test',
            'Get a meter that is in calibration',
            'Check it against your own estimate',
          ],
          right: 2,
          why: 'An expired calibration means nobody can say the numbers are right. The checks only show it is alive, not accurate. Borrow or rent a calibrated meter and note why.',
        },
      },
      {
        say: 'Now the survey. Hold the probe close to the box and move it slowly, about an inch a second. Read the surface, then back off to 30 centimeters.',
        board: {
          title: 'Surveying the package',
          lines: [
            'Move the probe slowly, about an inch a second',
            'Read the highest spot on each side',
            'Read again at 30 cm, the posting distance',
            'Write the numbers down as you go',
            'A reading that surprises you: repeat it',
          ],
        },
      },
      { say: 'Then the wipe test. Wipe about 100 square centimeters of the outside with a filter paper, dry, and count it. You are looking for loose material.' },
      { say: 'Loose contamination spreads on hands and doors. A sealed vial should give a wipe that is the same as background, and a damaged package will not.' },
      {
        say: 'Two lines decide what you post. Over 0.05 mSv in an hour at 30 centimeters is a radiation area. Over 1 mSv in an hour is a high radiation area.',
        board: {
          title: 'Postings from the dose rate at 30 cm',
          lines: [
            'Unrestricted area: no more than 0.02 mSv in any hour',
            'Radiation area: more than 0.05 mSv in an hour',
            'High radiation area: more than 1 mSv in an hour',
            'Radiation area needs a sign; a high area needs controls too',
            'Always the reading at 30 cm, not at the surface',
          ],
        },
      },
      {
        solve: {
          title: 'Moving a reading to 30 cm',
          prompt: 'A shielded container reads 0.40 mSv per hour at 1.00 m. Treat it as a point source. What would the rate be at 30 cm, in mSv per hour?',
          answer: 4.4,
          tolerance: 0.1,
          unit: 'mSv per hour',
          hints: [
            'Distance falls from 100 cm to 30 cm, so the rate goes up by (100 ÷ 30)².',
            '(100 ÷ 30)² = 11.1. Multiply 0.40 by 11.1.',
          ],
          solution: 'Rate × d² stays constant. Rate at 30 cm = 0.40 × (100 ÷ 30)² = 0.40 × 11.1 = 4.4 mSv per hour.',
          after: 'A reading that looks small at a meter becomes ten times bigger at 30 cm. Always convert to the posting distance.',
        },
      },
      {
        check: {
          ask: 'A container’s rate at 30 cm is 4.4 mSv per hour. How must the area around it be posted?',
          replies: [
            'As an ordinary radiation area',
            'As a high radiation area',
            'No posting is needed',
            'As an unrestricted area',
          ],
          right: 1,
          why: 'Over 1 mSv in an hour at 30 cm is a high radiation area, which needs a posting and controls such as a locked door or an alarm. A plain radiation area stops at 1 mSv per hour.',
        },
      },
      {
        lab: {
          title: 'Surveying the phosphorus-32 package',
          intro: 'Come to the demonstration table. Marguerite has set the box down with her meter, a wipe counter and a log sheet. Take it through in order.',
          steps: [
            {
              do: 'Check the meter before use',
              see: 'The sticker shows calibration due in five months. The battery reads in range, and the check source gives a reading within its labeled range.',
            },
            {
              do: 'Scan the package slowly with the probe',
              see: 'Background in the room is 0.1 µSv per hour. The hottest spot on the box is 4 µSv per hour at the surface and 0.4 µSv per hour at 30 cm.',
            },
            {
              do: 'Decide on a posting',
              ask: 'The rate at 30 cm is 0.4 µSv per hour. What does that need?',
              replies: ['No radiation-area posting', 'A radiation-area sign', 'A high radiation area sign'],
              right: 0,
              why: 'A radiation area starts at 0.05 mSv, which is 50 µSv, per hour at 30 cm. This is far below that. The box still goes into the lab’s controlled storage with its label.',
            },
            {
              do: 'Wipe 100 cm² of the outside and count for one minute',
              see: 'The wipe gives 22 gross counts. The room’s background for one minute is 20 counts. The counter’s efficiency is 25%.',
            },
            {
              do: 'Report the wipe result',
              ask: 'How should the net of 2 counts be written in the log?',
              replies: ['2 cpm, contamination present', 'Not detected, below the critical level', '8 dpm, a safe amount'],
              right: 1,
              why: 'With 20 background counts the critical level is 2.33 × √20 = 10 counts, and 2 is far below it. Write “not detected” and the limit, not a measurement of nothing.',
            },
            {
              do: 'Fill in the log and sign it',
              see: 'You write the date and time, your name, the meter’s serial and calibration date, the background, the readings, the wipe result and where the box went.',
            },
          ],
          record: 'In your own words: which two readings go in the survey log, and which one decides whether the area is posted?',
          after: 'That order, check, survey, wipe, post, log, is the same in a hospital, a university and a power plant. Only the paperwork forms differ.',
        },
      },
      {
        solve: {
          title: 'A wipe test in dpm',
          prompt: 'A 100 cm² wipe gives 340 gross counts in 2 minutes. The background is 40 counts in 2 minutes and the efficiency is 25%. What is the removable contamination in dpm per 100 cm²?',
          answer: 600,
          unit: 'dpm per 100 cm²',
          hints: [
            'Net counts = 340 − 40 = 300, in 2 minutes. That is 150 net cpm.',
            'Divide by the efficiency, 0.25, to get dpm: 150 ÷ 0.25.',
          ],
          solution: 'Net = 340 − 40 = 300 counts in 2 min = 150 cpm. dpm = 150 ÷ 0.25 = 600 dpm per 100 cm². Compare with the lab’s action level, for example 1,000, and write the result and the limit.',
          after: 'Six hundred is under a 1,000 action level, so no cleaning is needed. Your own site’s level is in its procedure, not in this lesson.',
        },
      },
      { say: 'Now tell someone. The RSO does not want a lecture. They want what arrived, what you found, and whether anything needs doing. Keep it short.' },
      {
        say: 'Here is the note. It names the item, the readings, the wipe result with its limit, and where the package is now. Anyone could act on it.',
        board: {
          title: 'The note to the RSO',
          lines: [
            'To: RSO. Subject: P-32 package received and surveyed',
            'Arrived 9:10, surveyed 9:40, meter serial 4417, in cal',
            'Surface 4 µSv/h, at 30 cm 0.4 µSv/h, background 0.1',
            'Wipe 100 cm²: not detected, level 1,000 dpm',
            'Stored in the locked cabinet. No action needed. — your name',
          ],
        },
      },
      { say: 'One last rule of honesty. If a reading looks odd, you repeat it and write both. You never round a number to make it look better.' },
      {
        note: {
          prompt: 'Write the five things a survey log entry must have, and one thing you would never do to a reading.',
          example: 'Date and time, my name, meter serial and calibration date, the readings with background, the wipe result. Never change or round a reading to look better.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: check the meter, survey, wipe, post by the 30 cm rate, and write a short note anyone could act on.' },
    ],
    recap: [
      'Check a meter first: calibration date, battery and a source check. If any fails, use another meter.',
      'Survey slowly and read at 30 cm. Over 0.05 mSv per hour is a radiation area, and over 1 mSv per hour is a high radiation area.',
      'A wipe count becomes dpm per 100 cm² after subtracting background and dividing by efficiency. Report below the critical level as not detected.',
      'The RSO needs a short note: what arrived, the readings, the wipe result with its limit, and where it is.',
    ],
    words: [
      { term: 'radiation safety officer', means: 'the person named on a license who runs the radiation safety program and answers for it' },
      { term: 'survey meter', means: 'a portable instrument that reads dose rate or counts as you move it over a surface' },
      { term: 'wipe test', means: 'wiping a surface with filter paper and counting it, to find loose contamination' },
      { term: 'radiation area', means: 'an area where a person could get more than 0.05 mSv in an hour at 30 cm' },
      { term: 'action level', means: 'a result above which a procedure says you must clean up, recount or report' },
      { term: 'survey log', means: 'the dated record of readings, instrument and conclusion for a survey' },
    ],
    homework: {
      deed: 'Write a survey-log entry for your nearest EPA RadNet monitor',
      how: '1. Open the EPA RadNet page (link) and find the fixed monitor nearest you. 2. Read its recent gamma readings for as many recent days as the page shows, a week or more (keep the units the page shows; the page may take a few clicks to find, and a monitor may be listed as offline). 3. Write one log entry in survey form: date, what the reading came from, background level, the highest and lowest day. 4. Look for a bump on a rainy day (rain washes the radon decay products out of the air) and note it. 5. Write the three-sentence note you would send an RSO about it.',
      link: 'https://www.epa.gov/radnet',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'nuc301-10',
    title: 'On the job: scheduling doses in nuclear medicine',
    minutes: 14,
    goals: [
      'Decay-correct the activity to draw so a patient receives the ordered amount on time',
      'Say what the dose calibrator, the syringe shield and the ring badge are for',
      'Write a short handoff note a colleague could act on',
    ],
    steps: [
      {
        say: 'This is the clinical side of our field. Marguerite takes you to a nuclear medicine department at 7 AM, where the day’s schedule decides everything.',
        board: {
          title: 'NUC 301 · Lesson 10: The morning list',
          lines: [
            '09:30 — a PET scan: ordered 370 MBq of fluorine-18',
            '14:00 — a bone scan: ordered 740 MBq of technetium-99m',
            'Your job: have exactly that in the syringe, on time',
            'Radioactive medicine only works if it arrives right',
          ],
        },
      },
      { say: 'The technologist makes and checks each dose, and a physician orders it. You do not choose the amount, but you must hit it and catch a wrong one.' },
      { say: 'Technetium-99m is the workhorse. Its half-life is 6.0 hours, and its 140 keV gamma ray is soft enough to image and gentle enough to give.' },
      {
        say: 'It comes from a generator. Molybdenum-99 sits in a column and decays to technetium-99m. Saline rinsed through the column collects the technetium.',
        board: {
          title: 'The technetium generator',
          lines: [
            'Mo-99 (half-life 66 hours) decays to Tc-99m (6.0 hours)',
            'Saline is pushed through the column: that is eluting',
            'The eluate is assayed in a dose calibrator',
            'A kit then attaches it to the right compound',
            'Like Cs-137 and Ba-137m, but Tc-99m peaks near 23 hours',
          ],
        },
      },
      { say: 'The dose calibrator is a well-shaped ion chamber that reads activity in MBq or mCi. It is checked daily with a reference source such as cesium-137.' },
      { say: 'A reading is only as good as that daily constancy check. If the reference reads off, nobody draws a dose until it is fixed.' },
      {
        say: 'Here is the heart of the job. A dose decays while it waits. To have the ordered activity at injection, draw more earlier, by the decay factor.',
        board: {
          title: 'Drawing a dose that will decay',
          lines: [
            'Ordered activity is at the time of injection',
            'Decay factor = (1/2)^(wait ÷ half-life)',
            'Activity to draw = ordered ÷ decay factor',
            'Keep wait and half-life in the same unit',
            '1 mCi = 37 MBq, so 20 mCi = 740 MBq',
          ],
        },
      },
      {
        solve: {
          title: 'The bone scan dose',
          prompt: 'A patient is to receive 740 MBq of Tc-99m at 14:00. You will assay the syringe at 12:00, two hours earlier. Use a half-life of 6.0 hours. What activity must the syringe hold at 12:00, in MBq?',
          answer: 932,
          tolerance: 3,
          unit: 'MBq',
          hints: [
            'The wait is 2.0 hours, a third of a half-life. The factor is (1/2)^(1/3) = 0.794.',
            'Divide the ordered 740 MBq by 0.794 to get what must be there two hours earlier.',
          ],
          solution: 'Decay factor = 0.5^(2.0 ÷ 6.0) = 0.794. Activity at 12:00 = 740 ÷ 0.794 = 932 MBq. Check: 932 × 0.794 = 740.',
          after: 'Do the check every time: run it forward and see that you land on the order. It catches the commonest slip, multiplying when you should divide.',
        },
      },
      {
        check: {
          ask: 'A technologist needs 740 MBq at injection and, by mistake, multiplies by the decay factor instead of dividing. What does the patient get?',
          replies: [
            'Exactly 740 MBq',
            'About 25% more than ordered',
            'About 37% less than ordered, near 470 MBq',
            'About half of the order',
          ],
          right: 2,
          why: 'Multiplying draws 740 × 0.794 = 588 MBq, which then decays to about 467 MBq by injection, over a third short. Running the draw forward catches it.',
        },
      },
      { say: 'Fluorine-18 is the PET workhorse, and its half-life is only 110 minutes. It is made in a cyclotron elsewhere and trucked in, so timing is everything.' },
      { say: 'It decays by positron emission, as in lesson six. Each positron ends as two 511 keV photons, which need far thicker shielding than 140 keV.' },
      {
        solve: {
          title: 'The PET dose',
          prompt: 'A patient is to receive 370 MBq of F-18 at 09:30. The dose is assayed at 08:00, 90 minutes before. Use a half-life of 110 minutes. What activity must it read at 08:00, in MBq?',
          answer: 652,
          tolerance: 4,
          unit: 'MBq',
          hints: [
            'Factor = (1/2)^(90 ÷ 110) = (1/2)^0.818, about 0.567.',
            'Divide 370 by 0.567 to find what must be there at 08:00.',
          ],
          solution: 'Decay factor = 0.5^(90 ÷ 110) = 0.567. Needed at 08:00 = 370 ÷ 0.567 = 652 MBq. Check: 652 × 0.567 = 370.',
          after: 'If the patient is late by half an hour, the dose is under the order and the plan must change. That is why the PET schedule is tight.',
        },
      },
      {
        solve: {
          title: 'Your own dose while drawing it',
          prompt: 'F-18 gives about 0.14 µSv per hour at 1 m for each MBq. You hold 370 MBq unshielded at 0.5 m for 2 minutes. Treat it as a point source. What dose do you receive, in µSv?',
          answer: 6.9,
          tolerance: 0.2,
          unit: 'µSv',
          hints: [
            'Rate at 1 m = 0.14 × 370 = 51.8 µSv per hour. At 0.5 m, divide by 0.5².',
            'Rate at 0.5 m = 207 µSv per hour. Two minutes is 1/30 of an hour.',
          ],
          solution: 'Rate at 1 m = 0.14 × 370 = 51.8 µSv/h. At 0.5 m: 51.8 ÷ 0.25 = 207 µSv/h. Dose = 207 × (2 ÷ 60) = 6.9 µSv.',
          after: 'Seven microsieverts is small, but a tech may handle twenty doses a day. Syringe shields and tongs turn a lot of those into nearly nothing.',
        },
      },
      {
        check: {
          ask: 'The ordered F-18 activity is 370 MBq at 09:30, but the patient arrives an hour late. What is true of a dose drawn for 09:30?',
          replies: [
            'It is still the right activity',
            'It is lower than ordered, so it needs a new calculation',
            'It is higher, because it decays more',
            'It does not change with time',
          ],
          right: 1,
          why: 'F-18 loses about a third of its activity each hour, so an hour late the dose is well under the order. The technologist recalculates, adjusts the volume or draws a new dose.',
        },
      },
      { say: 'That is why a technologist wears two badges: one whole-body badge, and a ring badge for the hands, which are closest to every syringe.' },
      {
        say: 'Right patient, right dose, right time. Check two identifiers, name and date of birth, and read the order against the label before anything goes in.',
        board: {
          title: 'Before every dose',
          lines: [
            'Two identifiers on the patient: name and date of birth',
            'Order, label and syringe all agree: drug and MBq',
            'Assay the dose; within about 20% of the order, per protocol',
            'Shielded syringe, tongs, gloves; a ring badge on',
            'Not sure? Stop and call the physician. Never guess',
          ],
        },
      },
      { say: 'Therapy doses, like iodine-131 for a thyroid, need a written directive from the physician. The dose matches that paper, or it is not given.' },
      {
        explain: {
          ask: 'In your own words: why must the syringe be drawn with more than the ordered activity, and how do you check your arithmetic?',
          look: ['decay', 'wait', 'half-life', 'divide', 'forward', 'check'],
          model: 'The activity falls while the syringe waits, so it must start higher than the order by the decay factor, which means dividing the order by it. To check, run the result forward: multiply by the factor and see that you land back on the ordered activity.',
        },
      },
      {
        say: 'Last, the handoff. The next shift never saw your morning, so write what they need. Patients’ names do not go in, because privacy rules cover them.',
        board: {
          title: 'A handoff note',
          lines: [
            'Generator eluted 07:00; 7.4 GBq in 10 mL at assay',
            'Calibrator constancy check done 07:15, within range',
            'PET dose 08:00 at 652 MBq for the 09:30 patient',
            'Waste syringes in the decay bin, dated, F-18 and Tc-99m',
            'Next: elute again at 13:00. — your initials',
          ],
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: divide the order by the decay factor, check forward, shield and badge yourself, and leave a note the next person can use.' },
    ],
    recap: [
      'A dose decays while it waits. Draw the ordered activity divided by the decay factor, then check it forward.',
      'Tc-99m has a half-life of 6.0 hours and comes from a Mo-99 generator. F-18 has 110 minutes and 511 keV photons.',
      'Daily calibrator checks, syringe shields, tongs and a ring badge are how technologists keep their own dose low.',
      'Check two identifiers and the order every time. If unsure, stop and call the physician.',
    ],
    words: [
      { term: 'generator', means: 'a column holding a long-lived parent that keeps making a short-lived daughter, such as Mo-99 and Tc-99m' },
      { term: 'elution', means: 'rinsing a generator’s column with saline to collect the daughter isotope' },
      { term: 'dose calibrator', means: 'a well-type ion chamber that measures the activity in a syringe or vial' },
      { term: 'ring badge', means: 'a finger dosimeter that records the hand dose of someone who handles sources' },
      { term: 'written directive', means: 'a physician’s signed order for a therapy dose, which the dose given must match' },
      { term: 'handoff', means: 'the note or talk that passes work, with what a colleague needs, to the next shift' },
    ],
    homework: {
      deed: 'Build a decay-correction card for dose scheduling in a spreadsheet',
      how: '1. In Google Sheets or Excel, make columns: isotope, half-life in minutes, ordered MBq, wait in minutes, activity to draw. 2. Write the draw formula as ordered ÷ (0.5^(wait ÷ half-life)). 3. Fill three cases: Tc-99m (360 minutes), F-18 (110 minutes) and iodine-123 (about 13.2 hours). 4. Add a column that multiplies the draw back by the decay factor and checks it equals the order. 5. Save it and write two sentences on what you would check before trusting it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'nuc301-11',
    title: 'On the job: planning work in a hot area',
    minutes: 14,
    goals: [
      'Work out a stay time from a dose budget and a dose rate',
      'Decide whether a temporary shield saves dose after counting the time to install it',
      'Say what a work permit, a dosimeter alarm and the dose limits are for',
    ],
    steps: [
      {
        say: 'Now an industrial setting. A power plant is shut down for refueling, and a crew must replace a valve in a pipe that makes a high radiation area.',
        board: {
          title: 'NUC 301 · Lesson 11: The valve job',
          lines: [
            'A valve must be replaced in a pipe room during an outage',
            'Dose rate at the work spot: 4 mSv per hour',
            'Walking in and out adds about 0.2 mSv per person',
            'Before anyone goes in, someone plans the dose',
          ],
        },
      },
      { say: 'The paper that governs the job is a radiation work permit, an RWP. It lists the area, the work, the dose rates, the gear and the stay limits.' },
      { say: 'Before work starts, the crew attends a pre-job briefing. The radiation protection technician walks through the plan, and anyone may stop the job.' },
      {
        say: 'Each worker wears a whole-body badge for the record and an electronic dosimeter. The second shows dose live, and alarms on dose and dose rate.',
        board: {
          title: 'Your dosimeters on a hot job',
          lines: [
            'Whole-body badge (OSL or TLD): the legal record',
            'Electronic dosimeter: live dose and dose rate',
            'Dose alarm: set below the job’s dose budget',
            'Rate alarm: warns when you step into a hotter spot',
            'Alarm sounds: stop, back out, tell the RP technician',
          ],
        },
      },
      { say: 'Every hot job has someone who can stop it. The briefing is where doubts are spoken, and nobody is ever blamed for asking to stop and look again.' },
      { say: 'Most sites set a job budget well under the legal limit. They also set an administrative level for the year, so no worker gets near the real limit.' },
      {
        say: 'Stay time follows from the budget. Take the budget, subtract the dose for walking, and divide what is left by the dose rate at the work spot.',
        board: {
          title: 'Working out the stay time',
          lines: [
            'Stay time = (budget − travel dose) ÷ work-spot rate',
            'Example: budget 2.0 mSv, travel 0.2 mSv, rate 4 mSv/h',
            '(2.0 − 0.2) ÷ 4 = 0.45 hours',
            '0.45 hours × 60 = 27 minutes',
            'Round down. Never round up',
          ],
        },
      },
      {
        solve: {
          title: 'How long can he stay?',
          prompt: 'A worker’s dose budget for this job is 2.0 mSv. Walking in and out costs 0.2 mSv. The work spot is 4 mSv per hour. How many minutes can he work there?',
          answer: 27,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Budget left for the work itself: 2.0 − 0.2 = 1.8 mSv.',
            'Time = 1.8 ÷ 4 = 0.45 hours. Multiply by 60 for minutes.',
          ],
          solution: 'Budget for work = 2.0 − 0.2 = 1.8 mSv. Time = 1.8 ÷ 4 = 0.45 h = 27 minutes. If the job needs more, split it among workers or lower the rate.',
          after: 'Splitting the job across several people is a common way to keep each person’s dose low. It raises the total, so it is a trade-off, not a free fix.',
        },
      },
      {
        check: {
          ask: 'Your electronic dosimeter starts to alarm for dose rate while you are working. What do you do first?',
          replies: [
            'Finish the task, then report it',
            'Silence it and keep going',
            'Stop, back out and tell the RP technician',
            'Move closer to read the display',
          ],
          right: 2,
          why: 'The alarm says conditions are hotter than planned. Stop, leave by the planned route and tell the technician so they can resurvey. The job restarts only on a new plan.',
        },
      },
      { say: 'A temporary shield is the other option. Lead blankets cut the dose rate, but someone has to hang them, and that takes time in the hot spot.' },
      {
        say: 'So you count both. The shield costs dose to put in and saves dose on the job. If it saves more than it cost, it is ALARA. If not, skip it.',
        board: {
          title: 'Does the shield pay for itself?',
          lines: [
            'Without shield: job hours × person count × rate',
            'With shield: install dose + job hours × persons × new rate',
            'Compare in person-mSv, the total for the crew',
            'The lower total wins, unless time or cost say otherwise',
            'Also weigh the risk of lifting heavy lead',
          ],
        },
      },
      {
        solve: {
          title: 'Is the shield worth it?',
          prompt: 'The job needs 3 person-hours at the work spot, which reads 4 mSv/h. Two workers could first hang a blanket, 10 minutes each at 4 mSv/h, and cut the work-spot rate to 1 mSv/h. How many person-mSv does the blanket save in total?',
          answer: 7.7,
          tolerance: 0.1,
          unit: 'person-mSv',
          hints: [
            'No blanket: 3 × 4 = 12 person-mSv. With it, first count the hanging: 2 workers × (10 ÷ 60) h × 4.',
            'Hanging costs 1.33. The job then costs 3 × 1 = 3. Total with blanket 4.33. Subtract from 12.',
          ],
          solution: 'No shield: 3 × 4 = 12 person-mSv. With the blanket: install 2 × (10 ÷ 60) × 4 = 1.33, plus the job 3 × 1 = 3, total 4.33. Saving = 12 − 4.33 = 7.7 person-mSv.',
          after: 'A saving of almost two thirds. This sort of arithmetic is exactly what a plant’s ALARA committee reviews before a big job.',
        },
      },
      {
        check: {
          ask: 'In the U.S., which of these is the annual occupational limit for the whole body?',
          replies: ['1 mSv', '5 mSv', '20 mSv', '50 mSv'],
          right: 3,
          why: 'The U.S. limit for a radiation worker is 50 mSv a year, whole body. The public limit is 1 mSv. Many sites set lower administrative limits well under 50.',
        },
      },
      {
        say: 'Other limits protect parts of the body: 150 mSv for the lens of the eye, 500 mSv for skin and hands. A declared pregnancy is held to 5 mSv.',
        board: {
          title: 'U.S. occupational limits, per year',
          lines: [
            'Whole body (total effective dose): 50 mSv',
            'Lens of the eye: 150 mSv',
            'Skin, hands and feet: 500 mSv',
            'Declared pregnant worker: 5 mSv over the pregnancy',
            'Under 18: one tenth of the adult limits. Public: 1 mSv',
          ],
        },
      },
      { say: 'A worker may declare a pregnancy in writing, and only then is the lower limit applied. Telling is voluntary, and it must not be held against her.' },
      {
        explain: {
          ask: 'In your own words: why do sites set a job budget and an administrative limit far below the legal limit?',
          look: ['ALARA', 'margin', 'limit', 'year', 'plan', 'cumulative'],
          model: 'The legal limit is a ceiling, not a target. Under ALARA the goal is as low as reasonable, and doses add up over a year and many jobs. A lower job budget and administrative limit leave margin for surprises and keep each worker well away from the real limit.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: budget the dose, work out the stay time, count the cost of a shield, and respect every alarm.' },
    ],
    recap: [
      'A radiation work permit and a pre-job briefing set the plan. Wear a badge for the record and an electronic dosimeter for live control.',
      'Stay time = (budget − travel dose) ÷ the rate at the work spot. Round down.',
      'A shield pays off only if the dose it saves beats the dose to install it. Compare in person-mSv.',
      'U.S. limits: 50 mSv whole body, 150 mSv lens, 500 mSv skin and hands, 5 mSv for a declared pregnancy. An alarm means stop.',
    ],
    words: [
      { term: 'radiation work permit', means: 'the written permission and plan for working in a radiation area, with limits and controls' },
      { term: 'pre-job briefing', means: 'the meeting before a hot job where the dose plan and stop rules are reviewed' },
      { term: 'electronic dosimeter', means: 'a pocket device that shows dose and dose rate live and alarms at set values' },
      { term: 'administrative limit', means: 'a site’s own dose limit, set lower than the legal limit' },
      { term: 'stay time', means: 'how long a worker may stay in a spot before reaching the dose budget' },
      { term: 'person-mSv', means: 'the total dose of a crew, the sum of each person’s dose in millisieverts' },
    ],
    homework: {
      deed: 'Write a one-page work plan for a made-up hot job',
      how: '1. Invent a job: moving a source, with a work spot at 3 mSv per hour and a walk of 0.1 mSv each way. 2. Pick a dose budget per worker and work out the stay time with the formula from today. 3. Decide if a shield that takes 2 workers 6 minutes to hang and halves the rate saves dose, and show the person-mSv. 4. Add the alarms and the stop rule. 5. Check one number against the NRC’s Part 20 (link).',
      link: 'https://www.nrc.gov/reading-rm/doc-collections/cfr/part020/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'nuc301-12',
    title: 'On the job: waste, spills and explaining the risk',
    minutes: 14,
    goals: [
      'Work out how long short-lived waste must be held before disposal',
      'Respond to a small spill in the right order and report it',
      'Explain a small dose to a worried person honestly, in plain words',
    ],
    steps: [
      {
        say: 'Two jobs come up in every lab. One is clearing up after the work, and the other is talking to people who are scared. Both are part of the profession.',
        board: {
          title: 'NUC 301 · Lesson 12: Clean-up and telling people',
          lines: [
            'Waste: short-lived waste can simply decay',
            'Spills: stop, warn, isolate, and call the RSO',
            'Orphan sources: do not touch; call for help',
            'Risk talk: honest numbers in plain words',
          ],
        },
      },
      { say: 'Start with waste. Radioactive waste never goes in ordinary trash. You sort it by half-life and form, and label every bag with isotope and date.' },
      { say: 'Short-lived isotopes have a neat trick. Hold the waste until it has decayed, survey it, and if it is at background, dispose of it as ordinary waste.' },
      {
        say: 'In the U.S., decay-in-storage is allowed for half-lives of 120 days or less. Hold at least ten half-lives, survey at the surface, and record it.',
        board: {
          title: 'Decay-in-storage',
          lines: [
            'Only for half-life of 120 days or less',
            'Hold at least ten half-lives',
            'Ten half-lives leave about one thousandth',
            'Survey the bag at the surface with a meter on its lowest range',
            'At background: record it, remove labels, then discard',
          ],
        },
      },
      {
        solve: {
          title: 'Holding iodine-131 waste',
          prompt: 'A bag of waste holds iodine-131, half-life 8 days. Using ten half-lives, how many days must it be held before it is surveyed?',
          answer: 80,
          unit: 'days',
          hints: [
            'You need ten half-lives. The half-life is 8 days.',
            '10 × 8 days = 80 days.',
          ],
          solution: 'Ten half-lives = 10 × 8 days = 80 days. After that the activity is about 1/1024 of the start. Hold, survey with a meter, and record the result.',
          after: 'Technetium-99m at 6 hours needs only 60 hours. That is why nuclear medicine departments keep a small bin, not a big one.',
        },
      },
      {
        check: {
          ask: 'A lab has waste containing carbon-14, half-life 5,730 years. Can it be stored until it decays to background?',
          replies: [
            'Yes, in about 60 days',
            'Yes, in about 10 years',
            'No, the half-life is far too long for decay-in-storage',
            'Yes, if the bag is shielded',
          ],
          right: 2,
          why: 'Decay-in-storage works for half-lives of 120 days or less. Carbon-14 would take tens of thousands of years, so it goes to a licensed waste handler through the RSO.',
        },
      },
      { say: 'Now a spill. A vial breaks on a bench, and liquid runs across the surface. The first minute is not about cleaning. It is about not spreading it.' },
      {
        say: 'The four moves are easy to remember. Stop the spill, warn the people nearby, isolate the area and call the RSO. Then clean it up as the plan says.',
        board: {
          title: 'A small spill: the order',
          lines: [
            'Stop: put the vial upright if you can do it safely',
            'Warn: tell people nearby, and keep them clear',
            'Isolate: cover it with absorbent paper, mark the area',
            'Call: tell the RSO what and how much, and your name',
            'Survey hands and shoes before you leave the area',
          ],
        },
      },
      {
        check: {
          ask: 'A vial of a beta emitter breaks on a bench and some liquid is on your glove. What do you do first?',
          replies: [
            'Wipe it up fast with paper towels and put them in the trash',
            'Leave the room and say nothing, so it is not your problem',
            'Stop, warn others, isolate the spill and call the RSO',
            'Turn on the fans to dry it',
          ],
          right: 2,
          why: 'Containing the spill and calling the RSO come first, so nothing is tracked away. A quick wipe spreads it and puts activity in the trash. Staying silent leaves a hazard for the next person.',
        },
      },
      { say: 'Something else you may meet is an orphan source: a metal object found where it should not be, or with a trefoil on it. Do not pick it up.' },
      { say: 'Stay back, keep others away, and call the authorities or the regulator. Distance is your tool. A source nobody knows is not yours to handle.' },
      { say: 'Reports matter too. A spill, a lost badge or a high reading goes to the RSO the same day, in writing. Reports are how a program learns.' },
      { say: 'The last job is the hardest, a person who has just heard the word radiation. Honest, plain numbers help most. “Don’t worry” never does.' },
      {
        say: 'A fair frame is this. Give the number in mSv, compare it with something familiar, say the risk is small but not zero, and say how sure you are.',
        board: {
          title: 'Telling someone the risk',
          lines: [
            'The dose, in mSv, and what it came from',
            'A comparison: natural background is about 3 mSv a year',
            'Chest X-ray 0.1 mSv: about 30 of them equal a year',
            'The standard estimate: about 5% per sievert, so 1 in 200,000',
            'Say it is an estimate, and invite their questions',
          ],
        },
      },
      {
        solve: {
          title: 'A risk worth saying',
          prompt: 'A chest X-ray gives about 0.1 mSv. Using the standard estimate of about 5% added risk per sievert, the added risk is 1 in how many? Give the number.',
          answer: 200000,
          unit: 'people',
          accept: ['200,000', '2e5', '1 in 200000'],
          hints: [
            '0.1 mSv = 0.0001 Sv. Multiply by 0.05 per sievert.',
            '0.0001 × 0.05 = 0.000005 = 5 in a million. Invert it to get “1 in …”.',
          ],
          solution: '0.1 mSv = 1×10⁻⁴ Sv. Risk = 1×10⁻⁴ × 0.05 = 5×10⁻⁶, which is 5 in a million, or 1 in 200,000. It is a rough estimate based on a standard model, and uncertain at such small doses.',
          after: 'Notice how you say it. Small, not zero, an estimate. Giving the number gives the person something they can think about.',
        },
      },
      {
        code: {
          title: 'Explain a chest X-ray to a worried neighbor',
          kind: 'write',
          prompt: 'A neighbor asks if a chest X-ray, about 0.1 mSv, is dangerous. Write a short reply in one or two paragraphs. Give the dose, compare it with natural background, say the risk is small but not zero, and say the number is an estimate.',
          starter: 'Don’t worry, it’s completely safe. There’s nothing to worry about.',
          tests: [
            { name: 'Between 50 and 110 words', words: [50, 110] },
            { name: 'Gives the dose in mSv', uses: 'mSv' },
            { name: 'Compares with natural background', uses: 'natural|background' },
            { name: 'Says the number is an estimate or uncertain', uses: 'estimate|uncertain', flags: 'i' },
            { name: 'Does not promise there is no risk', lacks: 'completely safe|no risk|zero risk|nothing to worry|harmless', flags: 'i' },
          ],
          hints: [
            'Start with the number: a chest X-ray is about 0.1 mSv. Then compare, for example with the 3 mSv a year the average person gets from natural sources.',
            'Say the risk is very small but not zero, give the 1 in 200,000 estimate, and say it is an estimate. End by inviting questions.',
          ],
          solution: 'A chest X-ray gives about 0.1 mSv. For comparison, the natural background around us adds up to about 3 mSv in a year, so this is about twelve days of it. Any dose carries a very small risk, and for this one the standard estimate is about 1 in 200,000, though that is an estimate and is uncertain at low doses. For most people the doctor’s reason for the picture outweighs that. Please ask your own doctor about your case.',
          review: 'The professor looks for: the number in mSv, a familiar comparison, honesty that the risk is small but not zero, and the word estimate. A reply that says “don’t worry” with no number is the thing to fix.',
          after: 'That is the skill. Give people the number, a comparison and your honesty, and they can decide for themselves.',
        },
      },
      {
        note: {
          prompt: 'Write the four moves of a spill response in order, and one sentence you would never say to a worried person.',
          example: 'Stop, warn, isolate, call the RSO. Never: “Don’t worry, it’s totally safe.”',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: hold short-lived waste ten half-lives, handle a spill in order, and tell people the truth in numbers.' },
    ],
    recap: [
      'Short-lived waste, half-life 120 days or less, can be held ten half-lives, surveyed and then disposed of. Long-lived waste goes to a licensed handler.',
      'A small spill: stop, warn, isolate, call the RSO. Never wipe it into the trash. Never touch an unknown source.',
      'To explain a dose, give the number in mSv, a familiar comparison, and say the risk is small but not zero.',
      'Say plainly that the number is an estimate. “Don’t worry” and “completely safe” are not honest answers.',
    ],
    words: [
      { term: 'decay-in-storage', means: 'holding short-lived waste for ten half-lives until it is at background, then disposing of it normally' },
      { term: 'orphan source', means: 'a radioactive source found outside any control, often an old industrial or medical device' },
      { term: 'trefoil', means: 'the three-bladed symbol that marks radioactive material' },
      { term: 'absorbent paper', means: 'paper laid over a spill to soak it up and stop it spreading' },
      { term: 'risk communication', means: 'telling people what a hazard is, how big, and how sure you are, in plain words' },
    ],
    homework: {
      deed: 'Write and test a plain explanation of one everyday radiation dose',
      how: '1. Pick one dose from the NRC’s “Doses in Our Daily Lives” page (link): a flight, a dental X-ray, a CT scan. The page may give mrem; 100 mrem is 1 mSv. 2. Write 60 to 100 words giving the dose in mSv, a familiar comparison, and an honest line that the risk is small but not zero. 3. Read it to a friend or relative and ask what they would still wonder. 4. Fix your explanation, and keep both versions.',
      link: 'https://www.nrc.gov/about-nrc/radiation/around-us/doses-daily-lives.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'nuc301-13',
    title: 'Your project: plan a personal radiation report',
    minutes: 13,
    goals: [
      'State a project question you can really answer, and what counts as done',
      'Lay out a dose ledger and a coin-decay experiment as the two pieces of evidence',
      'Schedule the four sittings and name what each one hands in',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you build one thing and keep it: a one-page report on your own radiation dose, backed by an experiment.',
        board: {
          title: 'NUC 301 · Lesson 13: The project',
          lines: [
            'Question: how much radiation do I get in a year?',
            'Evidence A: a dose ledger, source by source, in a spreadsheet',
            'Evidence B: a coin-decay experiment, three trials',
            'Product: a one-page report a friend can read',
            'Lessons: plan it, do it, check it, show it',
          ],
        },
      },
      { say: 'Why this project? Because everyone gets a dose, nobody is told the number, and you now have every tool to work it out, test it and explain it.' },
      { say: 'It is also the real shape of the work. A health physicist gathers numbers, says how sure each is, and writes it up for someone who is not an expert.' },
      {
        say: 'Start with a question you can answer. “Is radiation bad?” is too big. “What is my yearly dose, and what part of it can I change?” is a good one.',
        board: {
          title: 'A question you can answer',
          lines: [
            'Too big: “Is radiation dangerous?”',
            'Too vague: “Tell me about my dose”',
            'Good: “What is my yearly dose, from which sources?”',
            'Good: “Which source is biggest, and can I change it?”',
            'Test: could a friend check my answer with the same sources?',
          ],
        },
      },
      {
        check: {
          ask: 'Which project question can you actually answer with a spreadsheet and a few sources?',
          replies: [
            'What is the true risk of nuclear power?',
            'Which of my yearly radiation sources is biggest?',
            'Is all radiation harmful?',
            'Will I get cancer?',
          ],
          right: 1,
          why: 'Only the second one has a number you can build from sources, and a friend could check it. The others are too large, or need a doctor, not a spreadsheet.',
        },
      },
      {
        say: 'Evidence A is a ledger. Make a table: the source, how you got the number, millisieverts a year, and how sure you are, high, medium or guess.',
        board: {
          title: 'The ledger: average U.S. natural doses (about)',
          lines: [
            'Radon and thoron in air: 2.3 mSv a year',
            'Cosmic rays: 0.33 · Rocks and soil: 0.21',
            'Inside the body (potassium-40 and others): 0.29',
            'Natural total: about 3.1 mSv a year',
            'Medical and others are yours to add, from your own records',
          ],
        },
      },
      {
        check: {
          ask: 'For an average American, which natural source is the largest part of the yearly dose?',
          replies: ['Cosmic rays', 'Radon in the air', 'Rocks and soil', 'Potassium in food'],
          right: 1,
          why: 'Radon and thoron are about 2.3 of the 3.1 mSv, roughly three quarters. That is why a ledger without radon is missing its biggest row, and why it is worth measuring.',
        },
      },
      { say: 'The averages are only a place to start. Where you live changes radon and cosmic rays, and your own flights and scans change the rest.' },
      { say: 'Radon is the big one. The EPA map shows your area, and a cheap test kit measures your home. Ask first if you rent. A high result is for a pro to fix.' },
      { say: 'For medical scans, use only your own records, from a patient portal or the clinic. A rough range is fine. Keep dates and doctors out of your report.' },
      {
        say: 'Evidence B is a coin experiment. Flip 50 coins and remove the tails, which stand for decayed nuclei. Count the survivors and flip again.',
        board: {
          title: 'The coin experiment',
          lines: [
            '50 coins. Flip all. Remove the tails. Count the heads',
            'Flip the survivors again, six flips in all',
            'Write each count down at once in a table',
            'Run it three times, a fresh 50 each trial',
            'Model: survivors = 50 × (1/2)^flips',
          ],
        },
      },
      {
        solve: {
          title: 'What should the coins do?',
          prompt: 'You start with 50 coins and remove the tails after each flip. On average, how many coins are left after 3 flips?',
          answer: 6.25,
          tolerance: 0.05,
          unit: 'coins',
          hints: [
            'Each flip leaves half. After 3 flips the fraction left is (1/2)³.',
            '50 ÷ 8 = 6.25.',
          ],
          solution: 'The survivors halve with each flip: 50, 25, 12.5, 6.25. So after 3 flips about 6.25 coins are left on average. A real run gives a whole number, near 6.',
          after: 'Your actual counts will not match the model exactly. How far off they are is the second thing the project shows.',
        },
      },
      {
        solve: {
          title: 'How much scatter is normal?',
          prompt: 'On the first flip each of the 50 coins stays with chance 1/2. The scatter in the number of heads is √(N × p × q), with p = q = 1/2. How big is it, in coins?',
          answer: 3.5,
          tolerance: 0.1,
          unit: 'coins',
          hints: [
            'N × p × q = 50 × 0.5 × 0.5 = 12.5.',
            '√12.5 = 3.54.',
          ],
          solution: 'N p q = 50 × 0.25 = 12.5. The square root is 3.5. So the first flip’s survivors will often be 25 plus or minus about 3.5, from 21 to 29, and that is normal.',
          after: 'A count of 22 or 28 is not a mistake. It is the same randomness that makes a Geiger counter click unevenly.',
        },
      },
      { say: 'Keep it safe, legal and honest. Never open a smoke detector. Test radon only where you may. Your report is information, not a medical opinion.' },
      {
        say: 'Four sittings, one product each. Today is the plan, then the data, the checking, and the finishing. Each is homework you do in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: question, ledger columns, protocol, schedule',
            '14 Do: fill the ledger, run three coin trials',
            '15 Check: sanity-check, fix, ask a reader',
            '16 Finish: one page, a résumé line, show it to one person',
            'Done = the page can be understood without you',
          ],
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'In three to five sentences, state your project question, name the ledger and the coin experiment, and say when you will finish.',
          starter: 'I will look at radiation.',
          tests: [
            { name: 'Between 3 and 6 sentences', sentences: [3, 6] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names the ledger', uses: 'ledger' },
            { name: 'Names the coin experiment', uses: 'coin' },
            { name: 'Uses the unit mSv', uses: 'mSv' },
          ],
          hints: [
            'Start with the question: “What is my yearly radiation dose in mSv, and which source is biggest?”',
            'Then name the ledger, the coin experiment with three trials, and finish with the date by which you will hand in the page.',
          ],
          solution: 'My project asks what my yearly radiation dose is in mSv and which source is the biggest. I will build a ledger in a spreadsheet with each source, where the number came from and how sure I am. I will also run a coin experiment with 50 coins in three trials to see how close real decay comes to the model. I will finish the one-page report by the end of next week.',
          review: 'The professor looks for: a question that can be answered, both pieces of evidence named, and a real finish date. “Look at radiation” is the thing to sharpen.',
          after: 'A plan this clear is already half the project. Put it on the first page of your folder.',
        },
      },
      {
        note: {
          prompt: 'Write what “done” means for your project in two or three lines, so you will know when to stop.',
          example: 'Done = a one-page report with a ledger of at least six sources, three coin trials and a plot, and a reader who understood it.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: a question you can answer, a ledger and an experiment as evidence, and four sittings that each end with something to hand in.' },
    ],
    recap: [
      'A good project question has an answer a friend could check from the same sources, such as “what is my yearly dose, from which sources?”',
      'The ledger has four columns: source, where the number came from, mSv a year and how sure you are.',
      'The coin experiment: 50 coins, remove tails, six flips, three trials. Expect 50 × (1/2)^flips, with a scatter of a few coins.',
      'Plan four sittings, one product each, and keep it safe: no opened detectors, no tests on what is not yours, no medical opinions.',
    ],
    words: [
      { term: 'ledger', means: 'a table that lists each source of dose with its value, where it came from and how sure it is' },
      { term: 'project question', means: 'the specific, answerable question a project sets out to answer' },
      { term: 'protocol', means: 'the written steps of an experiment, so anyone could repeat it the same way' },
      { term: 'trial', means: 'one complete run of an experiment' },
      { term: 'done criteria', means: 'the plain test of whether a piece of work is finished' },
    ],
    homework: {
      deed: 'Write your project plan: question, ledger columns, protocol, schedule',
      how: '1. Write your project question in one sentence. 2. In a spreadsheet, make the ledger columns: source, where the number came from, mSv a year, how sure. 3. List the sources you will cover: radon, cosmic, rocks and soil, food and body, flights, medical, anything else. 4. Copy the coin protocol and make a blank results table (six flips by three trials). 5. Put dates on the next three sittings and write what “done” means. Look up your area on the EPA radon page (link).',
      link: 'https://www.epa.gov/radon',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'nuc301-14',
    title: 'Your project: gather the numbers and run the trials',
    minutes: 14,
    goals: [
      'Fill a ledger so every number has a source and a certainty',
      'Run the coin trials and write the counts down as they happen',
      'Total the ledger and compare the coin counts with the model',
    ],
    steps: [
      {
        say: 'Now you do it. Today is for data: every number into the ledger with its source, and every coin count into the table as it happens.',
        board: {
          title: 'NUC 301 · Lesson 14: Doing the project',
          lines: [
            'Ledger: one row a source, never a guess hidden',
            'Trials: write each count down the moment you have it',
            'Never fix a number later to make it look better',
            'Keep the raw data, then the analysis',
          ],
        },
      },
      { say: 'First rule of data: write it down as it happens, in a table made beforehand. Memory rounds, tidies and forgets without telling you.' },
      {
        say: 'The ledger comes next. For each row, find a value, note its source and rate how sure you are. A guess is allowed if it is labeled a guess.',
        board: {
          title: 'Where to get each ledger number',
          lines: [
            'Radon: EPA zone map, or your own test kit result',
            'Cosmic rays: more at altitude; a flight adds about 0.03 mSv',
            'Rocks and soil, and food: use the U.S. averages',
            'Medical: your own records; a chest X-ray is about 0.1 mSv',
            'Label each row: high, medium or guess',
          ],
        },
      },
      {
        check: {
          ask: 'Which change would raise your cosmic-ray dose the most?',
          replies: [
            'Living at a much higher altitude',
            'Eating more bananas',
            'Using a microwave',
            'Standing farther from a smoke detector',
          ],
          right: 0,
          why: 'Less air overhead means more cosmic rays, so mountain towns and flights add dose. The banana adds a tiny dose from potassium, and a microwave and a smoke detector add essentially none.',
        },
      },
      { say: 'For a real radon number, a short-term kit from a hardware store or state health department costs about a lunch. The EPA action level is 4 pCi/L.' },
      { say: 'Follow the kit’s instructions exactly, in a lived-in room, and mail it to the lab. A reading over the action level means call a certified pro.' },
      {
        lab: {
          title: 'Two coin trials at the table',
          intro: 'Come to the demonstration table. Marguerite has two jars of 50 coins and a results sheet. We will run two trials and write down every count.',
          steps: [
            {
              do: 'Flip all 50 coins and remove the tails (trial 1)',
              see: 'You count 27 heads left on flip 1. Then 13 on flip 2, 7 on flip 3 and 3 on flip 4. You write each one down as you go.',
            },
            {
              do: 'Run trial 2 with a fresh 50',
              see: 'This time the counts are 22, 12, 6 and 3 for the four flips.',
            },
            {
              do: 'Compare with the model',
              ask: 'The model says 25 survivors after flip 1. Trial 1 gave 27 and trial 2 gave 22. What do you make of that?',
              replies: [
                'The coins must be biased',
                'Both are normal chance scatter around 25',
                'The model is wrong',
              ],
              right: 1,
              why: 'The scatter is about 3.5 coins on the first flip, so 22 and 27 are both well inside it. Real decay does just this: close to the model on average, never exactly on it.',
            },
            {
              do: 'Look at the last flips',
              ask: 'By flip 4 the model gives 3.1 coins left. Both trials ended at 3. Why do they agree better here?',
              replies: [
                'The small counts are exact',
                'It is partly luck, since small counts also scatter',
                'The coins wore out',
              ],
              right: 1,
              why: 'Small numbers scatter too, by a few coins, and an agreement at 3 is partly luck. A third trial would likely give 2 or 4. This is why the project asks for three.',
            },
          ],
          record: 'In your own words: what does a trial that is a few coins off the model tell you about real radioactive decay?',
          after: 'Write all four columns of the table before you leave the table. Tomorrow you will not remember which was which.',
        },
      },
      {
        say: 'Make the results table before you start. One row a trial, one column a flip, and a last row for the model, so you can see them side by side.',
        board: {
          title: 'The results table',
          lines: [
            'Columns: start, flip 1, flip 2 … flip 6',
            'Rows: trial 1, trial 2, trial 3, mean of the three',
            'Last row: the model, 50 × (1/2)^flips',
            'Write each count the moment you have it',
            'Keep this sheet as raw data. Do not edit it later',
          ],
        },
      },
      { say: 'Keep two tabs in your spreadsheet. One holds raw data as recorded. The other holds sums, means and plots, which point back at the raw tab.' },
      {
        say: 'Then plot it. Put flips along the bottom and survivors up the side, with the model drawn as a smooth line and your three trials as dots around it.',
        board: {
          title: 'The plot to make',
          lines: [
            'x: flip number, 0 to 6',
            'y: coins left',
            'Line: the model, 50 × (1/2)^flips',
            'Dots: each trial in its own color',
            'Label both axes, and the unit',
          ],
        },
      },
      { say: 'A reader should see two things in the plot: the dots follow the curve, and they do not sit exactly on it. Both are the lesson. Show both.' },
      { say: 'Privacy is yours to keep. Medical details can stay in your head or on your private sheet. What you share is the page, the totals and the coin data.' },
      { say: 'Now do the same at home. Use any coins, with the table you made. Run the three trials in a row, and write every count as it comes.' },
      {
        solve: {
          title: 'Totaling a ledger',
          prompt: 'A student’s ledger in mSv per year: radon 1.50, cosmic rays 0.40, rocks and soil 0.30, inside the body 0.29, two flights 0.06, and two dental X-rays together 0.01. What is the total, in mSv?',
          answer: 2.56,
          tolerance: 0.02,
          unit: 'mSv per year',
          hints: [
            'Add all six rows. Start with the big ones: 1.50 + 0.40 + 0.30.',
            'That is 2.20. Add 0.29, then 0.06, then 0.01.',
          ],
          solution: '1.50 + 0.40 + 0.30 + 0.29 + 0.06 + 0.01 = 2.56 mSv per year. In a spreadsheet use =SUM(C2:C7) so the total changes when a row does.',
          after: 'In a spreadsheet, a formula beats typing a total. If a number changes later, the total follows.',
        },
      },
      {
        solve: {
          title: 'The average of three trials',
          prompt: 'The three trials gave 27, 22 and 25 coins left after the first flip. What is the mean number of coins left?',
          answer: 24.7,
          tolerance: 0.1,
          unit: 'coins',
          hints: [
            'Add them: 27 + 22 + 25 = 74.',
            'Divide by the three trials: 74 ÷ 3.',
          ],
          solution: '(27 + 22 + 25) ÷ 3 = 74 ÷ 3 = 24.7 coins. The model says 25, so the mean is within 0.3 of it. The average of several trials usually sits closer to the model than a typical single trial does (here trial 3 happened to hit 25 exactly, which is luck).',
          after: 'That is the whole reason labs repeat measurements. The mean of three usually beats a single try.',
        },
      },
      {
        check: {
          ask: 'You mislabeled a ledger row and the number looks wrong now. What should you do?',
          replies: [
            'Change it quietly so the total looks right',
            'Delete the row',
            'Fix it, and note in the sheet what was wrong and why',
            'Leave it and hope no one notices',
          ],
          right: 2,
          why: 'Mistakes are normal. Hiding them is the problem. Correct the number and note the change, so the sheet shows how you got there.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write each coin count down at once, in a table made before you start?',
          look: ['memory', 'record', 'honest', 'raw', 'table', 'forget'],
          model: 'Memory tidies and rounds numbers without telling you, so a count written later is not the count you saw. A table made beforehand and filled at once keeps the raw data honest, and it lets someone else check how you got your result.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: raw data first, every ledger row sourced and rated, three trials done, and the mean compared with the model.' },
    ],
    recap: [
      'Write each count down as it happens, in a table made beforehand. Keep the raw data, and never change a number to look better.',
      'Every ledger row has a value, a source and a certainty. A guess is fine if it is labeled one.',
      'Use a spreadsheet formula for the total, such as =SUM(). A mean of several trials usually sits closer to the model than a typical single trial.',
      'Trial counts that scatter a few coins from the model are normal chance, just as real decay scatters.',
    ],
    words: [
      { term: 'raw data', means: 'the measurements exactly as first recorded, before any tidying or analysis' },
      { term: 'mean', means: 'the average: the sum of the values divided by how many there are' },
      { term: 'certainty rating', means: 'a label on each ledger number: high, medium or guess' },
      { term: 'action level', means: 'a measured value above which you are advised to act, such as the EPA’s 4 pCi per liter for radon' },
      { term: 'spreadsheet formula', means: 'a cell that calculates from other cells, such as =SUM(), so a change flows through' },
    ],
    homework: {
      deed: 'Fill your ledger and run three coin trials, with every count recorded',
      how: '1. Fill each row of your ledger with a value, a source and a certainty. Use a formula for the total. 2. Gather 50 coins and run your coin protocol three times, six flips each. Write every count into your table as it happens. 3. Add a row for the model: 50 × (1/2)^flips. 4. If you want a radon number, order a short-term kit (optional, and ask first if you rent). 5. Save the sheet. Do not tidy the raw counts.',
      link: 'https://www.epa.gov/radon',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'nuc301-15',
    title: 'Your project: check it, fix it and ask a reader',
    minutes: 13,
    goals: [
      'Sanity-check each number against a known average and its units',
      'Catch the usual mistakes: units, double counting and false precision',
      'Revise after a reader’s questions and say what is still uncertain',
    ],
    steps: [
      {
        say: 'Good work is checked work. Today you do what a reviewer would do to your project: look for the mistakes you cannot see yourself.',
        board: {
          title: 'NUC 301 · Lesson 15: Checking the project',
          lines: [
            'Sanity: is each number near what it should be?',
            'Units: mSv or µSv, rem or mrem?',
            'Counting: any source counted twice, or left out?',
            'Precision: no more digits than the inputs earn',
            'Reader: someone who was not there',
          ],
        },
      },
      { say: 'Start with sanity. The average American gets about 3 mSv a year from natural sources. A total of 300 or 0.03 is a flag, and you stop and look.' },
      {
        say: 'Next, unit errors. Mixing millisieverts with microsieverts is a factor of a thousand. Old records use rem, which is a hundredth of a sievert.',
        board: {
          title: 'The unit traps',
          lines: [
            '1 mSv = 1,000 µSv',
            '1 rem = 10 mSv, so 1 mrem = 0.01 mSv',
            '1 Sv = 100 rem',
            'Dose is in Sv or rem; activity is in Bq or Ci',
            'Write the unit on every number, always',
          ],
        },
      },
      {
        solve: {
          title: 'An old record in rem',
          prompt: 'An old clinic card says a series of dental X-rays gave 40 mrem. Using 1 mrem = 0.01 mSv, how many mSv is that?',
          answer: 0.4,
          tolerance: 0.01,
          unit: 'mSv',
          hints: [
            'One mrem is 0.01 mSv, since 1 rem is 10 mSv and an mrem is a thousandth of a rem.',
            '40 × 0.01 = 0.4.',
          ],
          solution: '1 rem = 10 mSv, so 1 mrem = 0.01 mSv. 40 mrem × 0.01 = 0.4 mSv. Check the size: it is a small fraction of a year’s 3 mSv, as a few dental pictures should be.',
          after: 'Convert the old unit to your report’s unit in a separate column and keep the original, so a reader can check you.',
        },
      },
      {
        check: {
          ask: 'Your ledger shows a flight at 30 mSv. Looking at it, what is most likely wrong?',
          replies: [
            'It is probably 30 µSv, entered in the wrong unit',
            'Flights really do give about that',
            'The ledger needs no changes',
            'It should be in grays',
          ],
          right: 0,
          why: 'A flight gives around 0.03 mSv, which is 30 µSv. Entering 30 for 0.03 is a factor of a thousand, and the sanity check against 3 mSv a year is what catches it.',
        },
      },
      { say: 'Then double counting. A scan already in the medical row must not appear again in a second row. Each dose goes in once.' },
      { say: 'And the opposite, a gap. Did you leave out the biggest source? In most ledgers that is radon, and many forget to say if they did not measure it.' },
      {
        say: 'Now false precision. If one input is a guess to the nearest 0.5 mSv, a total of 2.5637 is a lie of digits. Round to what you can defend.',
        board: {
          title: 'How many digits to write',
          lines: [
            'Total ledger: 2.5637 mSv from the sheet',
            'Inputs: radon is a guess to about ±0.5',
            'So the honest total is about 2.6, or 2 to 3',
            'Round the report; keep the full number in the sheet',
            'A range is often more honest than one number',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet says the total is 2.5637 mSv, but radon, the biggest row, is a guess near 1.5 ± 0.5. How should the report state the total?',
          replies: [
            'As 2.5637 mSv',
            'As about 2.6 mSv, perhaps 2 to 3',
            'As exactly 3 mSv',
            'It cannot be stated',
          ],
          right: 1,
          why: 'The total can be no better than its biggest guess, so say about 2.6, or give the range. Extra digits only pretend to a precision you do not have.',
        },
      },
      { say: 'Check the coin data the same way. Compare the mean with the model and the scatter with about 3.5 coins on the first flip. Say if it does not fit.' },
      {
        solve: {
          title: 'More counts, less scatter',
          prompt: 'The relative scatter of a count N is about 1 over √N. How large must N be for the scatter to fall to 5%?',
          answer: 400,
          unit: 'counts',
          hints: [
            'You want 1 ÷ √N = 0.05.',
            'So √N = 20, and N = 400.',
          ],
          solution: '1 ÷ √N = 0.05 gives √N = 20, so N = 400. To get 5% scatter you need about 400 counts. That is why labs count longer, and why 50 coins show much more scatter than 5,000 atoms.',
          after: 'So if you want smoother data, use more coins or more trials. Quadrupling the count halves the relative scatter.',
        },
      },
      {
        say: 'Set up the reader’s turn properly. Say very little, so you learn what the page does by itself, and write every question down without answering it.',
        board: {
          title: 'Running a reader test',
          lines: [
            'Hand over the page. Say nothing about it',
            'Watch where they pause, frown or reread',
            'Ask only: what is this page telling you?',
            'Write their questions word for word',
            'Fix the page, never argue with the reader',
          ],
        },
      },
      { say: 'If three different readers stumble in the same place, the fault is on the page. One reader may be an oddity. Three are a sign.' },
      { say: 'Now the most useful check of all. Hand the page to someone who was not there, and say nothing. Watch where they pause, frown or ask a question.' },
      { say: 'Each question is a gap. If they ask what an mSv is, your page needs a line. Do not argue or explain. Write down the question and fix the page.' },
      {
        note: {
          prompt: 'Write your own checklist of five checks for your report, one line each, in the order you will do them.',
          example: 'Total near 3? Units written? Anything counted twice or missing? Digits honest? Reader’s questions answered?',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: check the size, the units, the counting and the digits, then let a reader find what you cannot see.' },
    ],
    recap: [
      'Sanity-check each number against a known average: natural background is about 3 mSv a year. A total off by ten or a thousand is a flag.',
      'The unit traps: 1 mSv = 1,000 µSv and 1 mrem = 0.01 mSv. Write the unit on every number.',
      'Count each dose once, name any gap, and round the report to what the weakest input allows.',
      'A reader who was not there finds the gaps you cannot see. Write down their questions and fix the page.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test of whether a result is the right size, compared with something known' },
      { term: 'rem', means: 'an older unit of dose: 1 rem equals 10 mSv' },
      { term: 'double counting', means: 'including the same dose or item twice in a total' },
      { term: 'false precision', means: 'giving more digits than the inputs justify' },
      { term: 'peer review', means: 'having someone else check your work before it is final' },
    ],
    homework: {
      deed: 'Check your project, fix it, and revise after a reader’s questions',
      how: '1. Run your five-check list on the ledger: size, units, double counting, gaps, digits. Note each fix in the sheet. 2. Compare the coin mean with the model and the scatter with 3.5 coins. 3. Print or send your draft page to one person who has not seen it, and say nothing. Write down every question they ask. 4. Revise the page to answer them. 5. Keep the first and second drafts side by side.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'nuc301-16',
    title: 'Your project: finish it, show it, and what comes next',
    minutes: 14,
    goals: [
      'Finish a one-page report a stranger can read in two minutes',
      'Write a résumé line and a sixty-second talk about the project',
      'Name what to study next and what each path really needs',
    ],
    steps: [
      {
        say: 'Last step. A project nobody sees is a good exercise. A project you can show is evidence, so today you finish it and learn to talk about it.',
        board: {
          title: 'NUC 301 · Lesson 16: Finish and show',
          lines: [
            'The one page: question, answer, evidence, uncertainty',
            'The résumé line: what you did, with a number',
            'The sixty seconds: how you say it aloud',
            'What next: classes and careers, honestly',
          ],
        },
      },
      {
        say: 'The report fits one page. It leads with the answer, not the story, and every number carries its unit. A stranger should get it in two minutes.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-sentence answer, in mSv a year',
            'The ledger table: source, mSv, how sure',
            'A small plot of the coin trials against the model',
            'What I am unsure of, and what I would measure next',
            'One thing I could change, and what it would save',
          ],
        },
      },
      { say: 'Put the uncertainty in plain sight. People trust a report more when it says what it does not know. That is true in a lab and on a hospital wall.' },
      { say: 'Say what you could change, and skip medical advice. “Radon tests are cheap” is fine. “Stop having X-rays” is not yours to say.' },
      {
        solve: {
          title: 'Your total against the worker limit',
          prompt: 'A report’s ledger totals 2.56 mSv a year. What percent is that of the 50 mSv U.S. annual limit for a radiation worker? Give the percent.',
          answer: 5.1,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide 2.56 by 50.',
            '2.56 ÷ 50 = 0.0512. Multiply by 100 for a percent.',
          ],
          solution: '2.56 ÷ 50 = 0.0512, which is 5.1%. So a person with this ledger gets about a twentieth of the worker limit from everyday sources alone.',
          after: 'Comparisons like this give a reader a scale. A number with no yardstick beside it tells them nothing.',
        },
      },
      {
        check: {
          ask: 'Which sentence fits best in the “what I am unsure of” part of the report?',
          replies: [
            'Everything here is exact',
            'Radon is a guess from the zone map, so my total could be about 1 mSv higher or lower',
            'I am sure I am safe',
            'Nothing here can be wrong',
          ],
          right: 1,
          why: 'It names the biggest uncertain row and says how much it could move the total. That is what a reader can use. The other three claim certainty the data cannot support.',
        },
      },
      {
        say: 'Now name it on a résumé. A good line has a verb, what you did, a number and the tool. Not “learned about radiation”, but what you built and found.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Studied radiation and wrote a paper”',
            'Better: “Built a spreadsheet ledger of 8 radiation sources',
            'and ran 3 coin-decay trials against a model;',
            'reported a 2.6 mSv/yr total with its uncertainty”',
            'Verb, thing, number, result, tool',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé or portfolio about this project. Use a verb, a number and the tool or method you used.',
          starter: 'Learned about radiation and did a project.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names the spreadsheet or ledger', uses: 'spreadsheet|ledger' },
            { name: 'Names the experiment or model', uses: 'trial|experiment|model' },
            { name: 'Avoids the weak phrase', lacks: 'learned about|responsible for', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as built, measured, analyzed or compared. Then say what you built or measured, with a number.',
            'Add the tool and the result: a spreadsheet ledger, three trials, and the total with its uncertainty.',
          ],
          solution: 'Built a spreadsheet ledger of 8 radiation sources and ran 3 coin-decay trials against a model. Reported a personal total of 2.6 mSv a year with its uncertainty and checked it against national averages.',
          review: 'The professor looks for: a strong verb, a number, the tool, and a result. “Learned about” and “responsible for” say nothing about what you did.',
          after: 'Keep that line. In an interview it is the start of your answer to “tell me about a project you did”.',
        },
      },
      { say: 'In an interview, take sixty seconds: the question, what you did, the answer with its uncertainty, and what you would do next time.' },
      {
        check: {
          ask: 'An interviewer asks about your radiation project. Which opening answer is best?',
          replies: [
            'It was nothing, just homework',
            'I asked what my yearly dose is, built a ledger, and tested a decay model myself',
            'I proved radiation is harmless',
            'I cannot remember the details',
          ],
          right: 1,
          why: 'It gives the question, what you did and a check in one breath, in about ten seconds. The others undersell, overclaim, or give the interviewer nothing to ask about.',
        },
      },
      { say: 'Be honest about the size. “It was a small personal project” is fine. Interviewers trust a student who says what it was and how they checked it.' },
      { say: 'Share only what you chose to share. Your ledger may hold private health details, so the page you show can carry totals and leave the rows out.' },
      { say: 'For a portfolio, put the page, the sheet and your raw coin counts in one folder. A reader who wants to check your work can, and that is the point.' },
      { say: 'Now, what next. NUC 302 is Reactor Physics and NUC 303 is Nuclear Systems and Safety. With this class they are the heart of the degree.' },
      {
        say: 'Careers are real but need real steps. Health physics, nuclear medicine and plant operation each have their own training, exams and licensing.',
        board: {
          title: 'Where this leads, and what it needs',
          lines: [
            'Health physics: a science degree, then experience and exams',
            'Nuclear medicine technologist: a program and a certification',
            'Reactor operator: employer training and an NRC license',
            'Radiation safety officer: training named in the license',
            'Always check the current rules with the real organization',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you describe this project in sixty seconds to an interviewer?',
          look: ['question', 'ledger', 'coin', 'uncertainty', 'result', 'checked'],
          model: 'I asked what my yearly radiation dose is and which source is biggest. I built a spreadsheet ledger with each source’s value, where it came from and how sure I was, and ran three coin-decay trials to compare real scatter with a model. My total was about 2.6 mSv, with radon the biggest and most uncertain row. I had a reader check it and revised it. Next I would measure radon in my home.',
        },
      },
      { pause: PAUSE },
      { say: 'You started with a nucleus and finish with a report someone else can read. That is the craft. Marguerite’s rule holds: a measured risk is manageable.' },
    ],
    recap: [
      'A one-page report leads with the answer, shows the ledger and the trials, and states what is uncertain and what you would measure next.',
      'A résumé line has a verb, what you built, a number and the tool: not “learned about”.',
      'In sixty seconds: the question, what you did, the answer with its uncertainty, and what you would do next.',
      'Careers in this field each need their own real training, exams and licenses, so check them with the real organizations.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your work that lets someone check what you can do' },
      { term: 'uncertainty statement', means: 'a plain note of what in a result is not known and how much it could move' },
      { term: 'health physicist', means: 'a professional who measures radiation and works to keep doses low' },
      { term: 'nuclear medicine technologist', means: 'a clinical professional who prepares and gives radioactive medicines for scans' },
      { term: 'elevator pitch', means: 'a sixty-second spoken summary of your work' },
    ],
    homework: {
      deed: 'Finish your one-page report and show it to one person',
      how: '1. Put together the final one-page report: answer, ledger, coin plot, uncertainty, one change you could make. 2. Write your résumé line and a 60-second spoken version, and say it aloud once to a friend or to a recording on your phone. 3. Save the page, the sheet and the raw coin counts in one folder. 4. Send or show the page to one person and ask what they remember. 5. Look up one next step, such as the Health Physics Society’s student pages (link), and write down one thing it asks.',
      link: 'https://hps.org',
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
  {
    ask: 'A sealed source is labeled 80 MBq today and has a half-life of 10 days. What activity should it show 30 days from now?',
    replies: ['40 MBq', '26.7 MBq', '20 MBq', '10 MBq'],
    right: 3,
    why: 'Thirty days is three half-lives, so the activity halves three times: 80, 40, 20, 10 MBq. Dividing by 3 is a common slip, since decay is a halving, not a straight line.',
  },
  {
    ask: 'To work out the Q-value of positron emission from atomic masses, how much must you subtract for creating the positron?',
    replies: ['1.022 MeV, two electron masses', '0.511 MeV, one electron mass', 'Nothing at all', '2.044 MeV'],
    right: 0,
    why: 'The atomic masses carry the electrons, so a positron decay loses two electron masses’ worth: 2 × 0.511 = 1.022 MeV. Electron capture has no such cost.',
  },
  {
    ask: 'A gamma source gives 64 µSv per hour at a bench. The shield’s half-value layer is 2 cm. What thickness brings it to 4 µSv per hour (narrow beam)?',
    replies: ['4 cm', '6 cm', '8 cm', '16 cm'],
    right: 2,
    why: '64 to 4 is a factor of 16, which is four half-value layers: 64, 32, 16, 8, 4. Four layers of 2 cm is 8 cm.',
  },
  {
    ask: 'A shield was sized with the narrow-beam exponential. Why is the dose behind it usually a bit above the answer?',
    replies: [
      'Gamma rays grow stronger in the shield',
      'Scattered photons also reach the far side and add dose',
      'The half-value layer gets shorter in thick shields',
      'Detectors always read high',
    ],
    right: 1,
    why: 'The narrow-beam formula assumes every scattered photon leaves, but in a real shield some still arrive behind it. That is buildup, which broad-beam tables include.',
  },
  {
    ask: 'A sample gives 1,600 gross counts in 10 minutes and the background is 400 counts in 10 minutes. What is the net rate and its uncertainty?',
    replies: ['160 ± 4 cpm', '120 ± 2 cpm', '120 ± 20 cpm', '120 ± 4.5 cpm'],
    right: 3,
    why: 'Net = 1,200 counts in 10 minutes = 120 cpm. The uncertainty is √(1600 + 400) = 44.7 counts, which is 4.5 cpm. Both counts add their error, so subtraction does not remove it.',
  },
  {
    ask: 'A meter reads 0.20 mSv per hour at 30 cm from a cabinet that holds a source. How should the area be posted?',
    replies: [
      'No posting is needed',
      'As a high radiation area',
      'As a radiation area',
      'As a very high radiation area',
    ],
    right: 2,
    why: 'A radiation area starts above 0.05 mSv in an hour at 30 cm, and a high area above 1 mSv. 0.20 is in between, so it is a radiation area.',
  },
  {
    ask: 'A nuclear medicine technologist needs 500 MBq in a patient at injection, and the syringe will wait one half-life first. What must it hold when assayed?',
    replies: ['250 MBq', '1,000 MBq', '500 MBq', '750 MBq'],
    right: 1,
    why: 'After one half-life the activity halves, so it must start at twice the order, 1,000 MBq. Check forward: half of 1,000 is the ordered 500.',
  },
  {
    ask: 'A job’s dose budget is 1.0 mSv, walking in and out costs 0.1 mSv, and the work spot is 3 mSv per hour. How long may the worker stay?',
    replies: ['18 minutes', '20 minutes', '30 minutes', '6 minutes'],
    right: 0,
    why: 'Budget for work = 1.0 − 0.1 = 0.9 mSv. Time = 0.9 ÷ 3 = 0.3 hours, which is 18 minutes. Leaving out the walking dose would give 20, which is over budget.',
  },
  {
    ask: 'A lab bag of waste holds an isotope with a half-life of 30 days. Under decay-in-storage, about how long must it be held before it is surveyed?',
    replies: ['30 days', '60 days', '300 days', '3,000 days'],
    right: 2,
    why: 'Decay-in-storage holds at least ten half-lives, and 10 × 30 days = 300 days. It is allowed because 30 days is under the 120-day limit.',
  },
  {
    ask: 'Your three coin trials on 50 coins left 27, 22 and 25 coins after the first flip. The model says 25, with scatter near 3.5. What is the fair conclusion?',
    replies: [
      'The coins are biased',
      'The experiment failed and must be redone',
      'The model is wrong, since 22 and 27 are not 25',
      'The counts scatter around 25 as chance predicts',
    ],
    right: 3,
    why: 'Both 22 and 27 are within about one scatter of 25, and the mean is 24.7. That is what chance gives, just as with real decay. It is a good fit, not a failure.',
  },
];
