// OPT 302 — Lasers & Photonic Devices. Professor Ravi Anantharam, the Prism Room (the Beacon
// Hall, Ironhold). How a laser works; LEDs, laser diodes and detectors; optical fiber
// communication; modulators, sensors and displays — an introduction for engineers, algebra and
// a little exponentials, SI units. Its stations: 0 the demonstration table (an LCD panel and
// polarizing sheet, a fiber spool on a shelf), 1 the optical table (fiber launch, power meter,
// photodiode), 2 the laser bench (helium-neon laser, a diode-laser mount, an interferometer
// arm). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'opt302-1',
    title: 'How a laser works',
    minutes: 13,
    goals: [
      'Explain absorption, spontaneous emission and stimulated emission',
      'Explain why population inversion, gain and a cavity make a laser',
      'Compute a photon’s energy and the mode spacing of a laser cavity',
    ],
    steps: [
      {
        say: 'Welcome back. Last course we treated light as a wave. Now we make it. A laser is the cleanest light source ever built, and it starts with one atom.',
        board: {
          title: 'OPT 302 · Lesson 1: How a laser works',
          lines: [
            'Photons and energy levels',
            'Three things a photon can do to an atom',
            'Population inversion: the one trick',
            'The cavity, gain and threshold',
          ],
        },
      },
      { say: 'An atom keeps its electrons at set energy levels. Light comes as photons of energy E = hc ÷ λ. A photon is absorbed only if its energy matches a gap.' },
      {
        say: 'A handy form: E in electron-volts is 1240 ÷ λ, with λ in nanometers. A red helium-neon beam at 633 nm has photons of 1240 ÷ 633 = 1.96 eV.',
        board: {
          title: 'Photon energy',
          lines: [
            'E = h c ÷ λ',
            'E (eV) ≈ 1240 ÷ λ (nm)',
            '633 nm red: 1.96 eV',
            '1064 nm infrared: 1.17 eV',
            '450 nm blue: 2.76 eV',
          ],
        },
      },
      { say: 'There are three ways a photon and an atom can interact. First, absorption: the atom takes the photon and an electron jumps up.' },
      { say: 'Second, spontaneous emission: an excited atom drops by itself, at a random time, sending a photon in a random direction. LEDs and neon signs glow so.' },
      {
        say: 'Third, stimulated emission, predicted by Einstein in 1917. A passing photon makes an excited atom drop and emit a clone: same direction, color, phase.',
        board: {
          title: 'Three photon–atom processes',
          lines: [
            'Absorption: photon in, atom goes up',
            'Spontaneous emission: random time, random direction',
            'Stimulated emission: a clone photon, same phase and direction',
            'Laser = Light Amplification by Stimulated Emission of Radiation',
          ],
        },
      },
      { say: 'So one photon in can give two out, then four, then eight. That is amplification. There is a catch: the same photon can also be absorbed.' },
      {
        say: 'In normal matter most atoms sit in the lower level. For a gap that matches 633 nm light, at room temperature, the upper level’s share is about 10⁻³³.',
      },
      { say: 'So photons are absorbed far more often than cloned. To win, push more atoms into the upper level than the lower. That is population inversion.' },
      {
        say: 'It needs an energy source, the pump, like an electric discharge or flash lamp. Four-level schemes work best, because the lower level empties fast.',
        board: {
          title: 'Population inversion',
          lines: [
            'Normal: more atoms in the lower level than the upper',
            'Inverted: more in the upper level (needs a pump)',
            'Then stimulated emission beats absorption: gain',
            'Pumps: electric discharge, flash lamp, another laser, current',
            'First laser: Maiman’s ruby, 694 nm, 1960',
          ],
        },
      },
      {
        check: {
          ask: 'A material has more atoms in its lower energy level than in its upper level. A photon of matching energy passes through. What is most likely?',
          replies: ['It is amplified', 'It is absorbed more than it is cloned', 'Nothing happens at all', 'It splits into two colors'],
          right: 1,
          why: 'With more atoms below than above, absorption outnumbers stimulated emission, so the beam weakens. Only an inverted population amplifies.',
        },
      },
      {
        say: 'Gain alone is not a laser. Put the gain medium between two mirrors. Light bounces back and forth, gaining on each pass, building a beam on the axis.',
        board: {
          title: 'The laser cavity',
          lines: [
            'Two mirrors, one fully reflecting, one partly (output)',
            'Light that leaves the axis is lost; on-axis light grows',
            'Threshold: gain per round trip = loss per round trip',
            'Above threshold: a narrow, coherent, directional beam',
            'Mode spacing Δν = c ÷ (2L)',
          ],
        },
      },
      {
        check: {
          ask: 'A laser cavity’s output mirror is replaced by a fully absorbing black surface. What happens to the laser action?',
          replies: ['It gets stronger', 'It stops, since light no longer returns through the gain medium', 'The color changes', 'Nothing changes'],
          right: 1,
          why: 'The cavity feeds light back through the gain medium so it can grow on each pass. With no return, light makes a single pass and the gain is small, so there is no laser beam.',
        },
      },
      {
        lab: {
          title: 'The helium-neon laser',
          at: 2,
          intro: 'To the laser bench. Priya has a helium-neon laser running, and she hands you goggles first. Treat even this small beam with respect.',
          steps: [
            {
              do: 'Watch the beam hit a card two meters away',
              see: 'A small, sharp red dot, bright and steady, with a grainy sparkle inside it. That sparkle is speckle, and only coherent light makes it.',
            },
            {
              do: 'Move the card out to ten meters and measure the dot',
              see: 'The dot is about one centimeter across, much larger than the one-millimeter beam leaving the tube. Even a laser spreads slowly.',
            },
            {
              do: 'Turn a polarizing sheet in the beam',
              see: 'The dot fades and nearly vanishes at one angle, and comes back at 90° to it. This laser’s beam is linearly polarized, as many helium-neon tubes are.',
            },
            {
              do: 'Compare a bulb: shine a flashlight on the same wall',
              ask: 'How does the flashlight spot differ from the laser dot?',
              replies: ['It is bigger, with no speckle, in many colors', 'It is the same size and color', 'It is smaller and brighter'],
              right: 0,
              why: 'A flashlight’s spontaneous light has many directions, colors and random phases, so it spreads fast and does not speckle. A laser’s is narrow in color and direction, with steady phase.',
            },
          ],
          record: 'In your own words: which three properties make laser light different from lamp light?',
          after: 'Narrow color, a tight beam and steady phase. Everything useful about lasers comes from those three.',
        },
      },
      {
        say: 'Only waves that fit survive between the mirrors. A whole number of half wavelengths must fit the length L, so allowed frequencies are c ÷ 2L apart.',
      },
      {
        solve: {
          title: 'Photon energy',
          prompt: 'An Nd:YAG laser emits at 1064 nm. Using E (eV) ≈ 1240 ÷ λ (nm), what is each photon’s energy, in electron-volts?',
          answer: 1.17,
          tolerance: 0.01,
          unit: 'eV',
          hints: [
            'Use E ≈ 1240 eV·nm ÷ λ, with λ in nanometers.',
            '1240 ÷ 1064.',
          ],
          solution: 'E = 1240 ÷ 1064 = 1.165 eV, about 1.17 eV. Infrared photons carry less energy than visible ones. The next lesson shows why that matters for detectors.',
          after: 'This line is the workhorse of cutting, welding and medical lasers.',
        },
      },
      {
        solve: {
          title: 'Mode spacing',
          prompt: 'A laser cavity is 0.50 m long. What is the spacing of its allowed frequencies, Δν = c ÷ (2L), using c = 3.00×10⁸ m/s? Answer in MHz.',
          answer: 300,
          tolerance: 3,
          unit: 'MHz',
          hints: [
            'Δν = c ÷ (2L), so 2L = 1.00 m.',
            '3.00×10⁸ ÷ 1.00 = 3.00×10⁸ Hz. Convert to MHz.',
          ],
          solution: 'Δν = (3.00×10⁸ m/s) ÷ (2 × 0.50 m) = 3.00×10⁸ Hz = 300 MHz. A shorter cavity spaces the modes farther apart, which is how a short laser can run on one mode.',
          after: 'A helium-neon gain curve is a gigahertz wide, so a long laser like this runs a few modes at once.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a laser have a population inversion and not just a lot of light?',
          look: ['inversion', 'upper', 'lower', 'absorption', 'stimulated', 'gain'],
          model: 'Without inversion most atoms are in the lower level and absorb photons faster than they clone them. With more atoms in the upper level, stimulated emission wins, so a beam passing through grows. That gain, repeated in a cavity, makes a laser.',
        },
      },
      { pause: PAUSE },
      { say: 'The beam you saw carried only a milliwatt, but note this: laser power concentrates. Always check the label, and match goggles to the laser’s color.' },
    ],
    recap: [
      'Photon energy is E = hc/λ, or about 1240/λ(nm) in electron-volts.',
      'A photon can be absorbed, spontaneously emitted, or cause stimulated emission of an identical photon.',
      'A laser needs a pump to invert the population so gain beats absorption, plus a cavity of two mirrors to feed the beam back.',
      'Laser light is narrow in color, directional and coherent. A cavity of length L spaces its modes by c/2L.',
    ],
    words: [
      { term: 'stimulated emission', means: 'a photon making an excited atom emit a cloned photon with the same phase and direction' },
      { term: 'population inversion', means: 'more atoms in an upper energy level than in a lower one, needed for gain' },
      { term: 'pump', means: 'the energy source that excites atoms into the upper level' },
      { term: 'gain', means: 'the amplification a beam gets passing through an inverted medium' },
      { term: 'cavity', means: 'the pair of mirrors that returns light through the gain medium' },
      { term: 'coherence', means: 'a steady phase relationship in a light wave, over time and across the beam' },
      { term: 'threshold', means: 'the pump level where gain per round trip equals loss' },
    ],
    homework: {
      deed: 'See speckle and compute a laser’s photon energy',
      how: 'Part 1: shine a cheap laser pointer on a matte wall, never at anyone’s eyes, and notice the grainy sparkle; move your head and watch it shimmer. A flashlight shows none. Part 2: find the wavelength printed on a pointer, or look up a color’s typical wavelength (red about 650 nm, green 532 nm), and compute the photon energy as 1240 ÷ λ in eV. Write down the result for each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'opt302-2',
    title: 'LEDs, laser diodes and detectors',
    minutes: 13,
    goals: [
      'Relate a semiconductor’s band gap to the color of its light',
      'Compare LEDs and laser diodes, including the threshold',
      'Compute a photodiode’s responsivity and photocurrent',
    ],
    steps: [
      {
        say: 'Most lasers you meet are tiny chips, not glass tubes. Today: how a chip makes light, how it makes laser light, and how another chip detects it.',
        board: {
          title: 'OPT 302 · Lesson 2: LEDs, laser diodes and detectors',
          lines: [
            'Band gaps and the color of light',
            'The LED',
            'The laser diode and its threshold',
            'The photodiode: responsivity',
          ],
        },
      },
      { say: 'Quick background: in a metal, electrons move freely. In an insulator they are stuck. A semiconductor sits between, and we can tune it with impurities.' },
      { say: 'In a semiconductor, electrons occupy a valence band, and a gap separates it from the conduction band above. The gap size is the band gap, Eg.' },
      {
        say: 'Light and the gap connect directly. A photon with energy near Eg is made when an electron falls across it. So the color comes from the material.',
        board: {
          title: 'Band gap sets the color',
          lines: [
            'λ (nm) ≈ 1240 ÷ Eg (eV)',
            'GaAs: Eg = 1.42 eV → 870 nm, near infrared',
            'AlGaInP alloys: red, orange, yellow',
            'InGaN alloys: green and blue (about 2.7 eV for blue)',
            'Silicon: Eg = 1.12 eV, a poor emitter (indirect gap)',
          ],
        },
      },
      { say: 'A p–n junction joins a material rich in electrons to one rich in empty slots, called holes. Forward voltage pushes both into the middle.' },
      {
        say: 'There an electron meets a hole and drops across the gap, giving a photon. That is an LED. The emission is spontaneous: random in time and direction.',
      },
      {
        check: {
          ask: 'You want an LED that emits red light near 650 nm. About what band gap do you need?',
          replies: ['0.65 eV', '1.9 eV', '3.5 eV', '1240 eV'],
          right: 1,
          why: 'Eg ≈ 1240 ÷ 650 = 1.9 eV. A band gap near 3.5 eV would give ultraviolet. That is why blue LEDs needed wide-gap nitrides, which took decades to master.',
        },
      },
      {
        say: 'An LED’s light is spread over a range of colors, 20 to 40 nanometers wide, and goes out in all directions. It is cheap, robust and efficient.',
        board: {
          title: 'LED versus laser diode',
          lines: [
            'LED: spontaneous emission, wide spectrum, wide beam',
            'Output rises smoothly with current',
            'Laser diode: stimulated emission above a threshold current',
            'Narrow spectrum, tight beam, fast switching',
            'Polished chip ends act as the two cavity mirrors',
          ],
        },
      },
      { say: 'A laser diode is an LED with a cavity. The chip’s cleaved ends reflect light back through the junction. Above a threshold current, gain beats loss.' },
      {
        lab: {
          title: 'LED and laser diode, side by side',
          at: 2,
          intro: 'Priya has an LED and a laser diode on the laser bench, both red, both on controlled supplies. We will turn up the current and watch the power.',
          steps: [
            {
              do: 'Ramp the LED current and watch the power meter',
              see: 'The power rises almost in a straight line as the current climbs, with no sudden change anywhere. The light is a wide, soft red glow.',
            },
            {
              do: 'Ramp the laser diode current from zero',
              see: 'At first the diode glows dimly, like a weak LED. Near 30 mA the power suddenly jumps and a sharp red beam appears. After that, power climbs steeply.',
            },
            {
              do: 'Read the spectrum of each on the display',
              ask: 'Which spectrum is much narrower?',
              replies: ['The laser diode above threshold', 'The LED', 'They are about the same'],
              right: 0,
              why: 'Stimulated emission makes a few narrow modes, less than a nanometer wide. The LED’s spontaneous light spreads over tens of nanometers.',
            },
            {
              do: 'Warm the laser diode a little and watch its threshold',
              see: 'The threshold current rises and the output at a fixed current drops. Heat hurts laser diodes, so every one sits on a cooler or heat sink.',
            },
          ],
          record: 'In your own words: what happens at the laser diode’s threshold, and why does it not happen for an LED?',
          after: 'Below threshold it is an LED. Above, it is a laser. The kink in that curve is the whole story.',
        },
      },
      {
        say: 'Now run it backward. A photon with energy above Eg lifts an electron across the gap and leaves a hole. A pair of charges, set free.',
      },
      {
        say: 'A photodiode sweeps those pairs out with a reverse voltage, so light becomes current. Quantum efficiency η is the electrons collected per photon.',
        board: {
          title: 'The photodiode',
          lines: [
            'Photon (E > Eg) makes an electron–hole pair; current flows',
            'Responsivity R = η q λ ÷ (h c) ≈ η × λ(μm) ÷ 1.24 (A/W)',
            'Current I = R × optical power',
            'Silicon works to about 1100 nm; InGaAs to about 1700 nm',
            'Avalanche diodes add internal gain for faint signals',
          ],
        },
      },
      {
        check: {
          ask: 'Silicon has a band gap of 1.12 eV. A student tries to detect 1550 nm light with a silicon photodiode. What happens?',
          replies: ['It works best there', 'It responds very weakly, since the photons are below the gap', 'It detects only blue light', 'It makes a laser'],
          right: 1,
          why: 'A 1550 nm photon carries 0.8 eV, less than 1.12 eV, so it cannot lift an electron across the gap. That is why fiber systems at 1550 nm use InGaAs detectors.',
        },
      },
      { say: 'Responsivity is amps out per watt in. A photodiode is linear over many orders of magnitude of power, which makes it the standard light meter.' },
      {
        lab: {
          title: 'A photodiode measures light',
          at: 1,
          intro: 'On the optical table, Ellis has a photodiode with a small amplifier and a set of neutral-density filters that cut the beam by known amounts.',
          steps: [
            {
              do: 'Shine the laser straight on the photodiode',
              see: 'The meter reads 1.00 volt, which is the reference. The output is a steady level, with no wobble.',
            },
            {
              do: 'Place a filter that passes half the light',
              ask: 'What should the output read?',
              replies: ['0.50 V, since current follows power', '0.71 V, from the square root', '1.00 V, unchanged'],
              right: 0,
              why: 'The photocurrent is proportional to optical power. Half the light gives half the current, and the amplifier keeps the proportion. A photodiode is a linear detector.',
            },
            {
              do: 'Shine a deep-infrared beam of 1600 nm on this silicon diode',
              see: 'The reading stays at zero. The photons are too weak to cross the silicon gap, however many arrive.',
            },
          ],
          record: 'In your own words: why is a photodiode’s output proportional to light power?',
          after: 'More photons, more pairs, more current, one for one. That linearity is why photodiodes measure everything from sunlight to starlight.',
        },
      },
      {
        solve: {
          title: 'Photocurrent',
          prompt: 'An InGaAs photodiode has quantum efficiency η = 0.90 at 1550 nm. Using R ≈ η × λ(μm) ÷ 1.24 A/W, what photocurrent flows with 10 μW of light? Answer in μA.',
          answer: 11.25,
          tolerance: 0.15,
          unit: 'μA',
          hints: [
            'First find the responsivity: R = 0.90 × 1.55 ÷ 1.24 in A/W.',
            'R ≈ 1.125 A/W. Then I = R × 10 μW.',
          ],
          solution: 'R = 0.90 × 1.55 ÷ 1.24 = 1.125 A/W. I = R × P = 1.125 A/W × 10 μW = 11.25 μA. Each photon yields 0.9 electrons, so a watt gives a bit more than one amp at this wavelength.',
          after: 'Microamps from microwatts. A receiver amplifier then turns that into a voltage.',
        },
      },
      {
        solve: {
          title: 'Which color from this gap?',
          prompt: 'A semiconductor has a band gap of 1.90 eV. At roughly what wavelength will an LED made from it emit? Use λ (nm) ≈ 1240 ÷ Eg (eV). Answer in nm.',
          answer: 653,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'λ ≈ 1240 ÷ Eg.',
            '1240 ÷ 1.90.',
          ],
          solution: 'λ ≈ 1240 ÷ 1.90 = 652.6 nm, a red LED. A band gap of 2.7 eV would give 459 nm, blue. Mixing alloys, such as aluminum and gallium in a phosphide, tunes the gap.',
          after: 'Alloy engineering is how one factory makes every color of LED.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how are an LED and a photodiode the same device run in opposite directions?',
          look: ['photon', 'electron', 'hole', 'gap', 'current', 'light'],
          model: 'An LED passes current forward so electrons and holes meet and release photons across the band gap. A photodiode takes photons above the gap, makes electron–hole pairs, and a reverse voltage sweeps them out as current.',
        },
      },
      { pause: PAUSE },
      { say: 'We have a light source and a detector. Next, a road between them that is thousands of kilometers long and made of glass.' },
    ],
    recap: [
      'A semiconductor’s band gap sets its photon energy: λ(nm) ≈ 1240/Eg(eV).',
      'An LED emits broadband spontaneous light at a p–n junction. A laser diode adds a cavity and, above threshold current, emits narrow coherent light.',
      'A photodiode turns photons above the gap into current: I = R × P, with responsivity R ≈ η λ(μm)/1.24 A/W.',
      'Silicon detects to about 1100 nm. Beyond that, fiber systems use InGaAs.',
    ],
    words: [
      { term: 'band gap', means: 'the energy needed to lift an electron from the valence band to the conduction band' },
      { term: 'p–n junction', means: 'the boundary between a hole-rich and an electron-rich semiconductor' },
      { term: 'LED', means: 'a light-emitting diode that makes light from electron–hole recombination' },
      { term: 'threshold current', means: 'the current above which a laser diode begins to lase' },
      { term: 'photodiode', means: 'a diode that turns light into current' },
      { term: 'responsivity', means: 'photocurrent per watt of light, in amps per watt' },
      { term: 'quantum efficiency', means: 'the fraction of photons that make a collected electron' },
    ],
    homework: {
      deed: 'Check LED colors and a remote with a phone camera',
      how: 'Part 1: look up the band gap of an LED color: red about 1.9 eV, green about 2.3 eV, blue about 2.7 eV. Compute 1240 ÷ Eg for each and compare it with the usual wavelength. Part 2: point a TV remote at a phone camera in selfie mode and press a button. Many phone cameras show a purple glow. The remote’s infrared LED, near 940 nm, is invisible to eyes but within silicon’s range. Write down what you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'opt302-3',
    title: 'Optical fiber communication',
    minutes: 13,
    goals: [
      'Describe how a fiber guides light and compute its numerical aperture',
      'Compute loss in decibels and a link’s power budget',
      'Estimate pulse spreading from chromatic dispersion',
    ],
    steps: [
      {
        say: 'Nearly all internet traffic crosses oceans as light in glass thinner than a hair. Today: why it stays in, how much is lost, and what limits speed.',
        board: {
          title: 'OPT 302 · Lesson 3: Optical fiber communication',
          lines: [
            'How a fiber guides light',
            'Decibels and attenuation',
            'A link power budget',
            'Dispersion and bandwidth',
          ],
        },
      },
      { say: 'A fiber has a glass core inside a cladding of slightly lower index. Light in the core meets the boundary at a shallow angle and reflects totally.' },
      {
        say: 'Typical cladding is 125 micrometers wide. Multimode fiber has a 50 μm core and many ray paths. Single-mode fiber has a core near 9 μm.',
        board: {
          title: 'Fiber structure',
          lines: [
            'Core (higher n) inside cladding (lower n)',
            'Total internal reflection traps light in the core',
            'Cladding 125 μm; plastic coating 250 μm',
            'Multimode: core 50 μm. Single-mode: core about 9 μm',
            'Long links use single-mode fiber',
          ],
        },
      },
      {
        say: 'How steeply can light enter and still be guided? The numerical aperture says: NA = √(n_core² − n_clad²), and sin θ = NA gives the angle.',
        board: {
          title: 'Numerical aperture',
          lines: [
            'NA = √(n_core² − n_clad²), sin θ_max = NA (from air)',
            'n_core = 1.48, n_clad = 1.46',
            'NA = √(2.1904 − 2.1316) = √0.0588 = 0.243',
            'θ_max = sin⁻¹(0.243) = 14.0°',
          ],
        },
      },
      {
        check: {
          ask: 'Fiber A has NA = 0.20 and fiber B has NA = 0.40. Which accepts light from a wider cone?',
          replies: ['Fiber A', 'Fiber B', 'Both the same', 'Neither, since NA is only for lenses'],
          right: 1,
          why: 'The acceptance angle satisfies sin θ = NA, so a larger NA means a wider cone. Multimode fibers have larger NA, which makes them easy to couple light into.',
        },
      },
      { say: 'The first practical low-loss fiber came in 1970, at 20 dB per kilometer. Today’s fiber loses a hundred times less, which made long links possible.' },
      { say: 'Light still fades in glass, from absorption and mostly from scattering by tiny density variations. Telecom engineers measure the loss in decibels.' },
      {
        say: 'A decibel is a log of a power ratio. Every 3 dB is a factor of two. Fiber loss is quoted in dB per kilometer, so a long link’s losses simply add.',
        board: {
          title: 'Decibels',
          lines: [
            'Loss (dB) = 10 log₁₀(P_in ÷ P_out)',
            '3 dB: half the power · 10 dB: one-tenth · 20 dB: 1%',
            'dBm = 10 log₁₀(P ÷ 1 mW): 0 dBm = 1 mW, −30 dBm = 1 μW',
            'Fiber: about 0.35 dB/km at 1310 nm, 0.2 dB/km at 1550 nm',
            'Losses in dB add; gains subtract',
          ],
        },
      },
      {
        lab: {
          title: 'Measuring fiber loss',
          at: 1,
          intro: 'At the optical table, Ellis has launched a 1550 nm laser into a spool of single-mode fiber with a power meter on the far end.',
          steps: [
            {
              do: 'Read the power after the spool; compare with the launch',
              see: 'The laser puts in 1.00 mW (0 dBm). After the 2 km spool the meter reads 0.90 mW, or −0.46 dBm.',
            },
            {
              do: 'Work out the loss per kilometer',
              ask: 'The spool is 2 km. What is the loss in dB per km?',
              replies: ['About 0.23 dB/km', 'About 0.46 dB/km', 'About 2.3 dB/km'],
              right: 0,
              why: 'Loss = 10 log₁₀(1.00 ÷ 0.90) = 0.46 dB over 2 km, which is 0.23 dB/km. That is typical of 1550 nm fiber, and it is why signals travel many kilometers.',
            },
            {
              do: 'Wrap the fiber tightly around a pencil and read again',
              see: 'The power drops sharply. A tight bend makes the light hit the boundary too steeply to be trapped, and it leaks into the cladding.',
            },
            {
              do: 'Switch the laser to a visible red one and look at the fiber',
              see: 'The whole spool glows faintly at the bend and the ends, where light escapes. Along a straight fiber, hardly any leaks out.',
            },
          ],
          record: 'In your own words: why does a tight bend make a fiber lose light?',
          after: 'Power in, power out, over a known length. Cutback measurements and field testers all rest on that simple comparison.',
        },
      },
      {
        say: 'Now a power budget. A link works if the received power stays above the receiver’s sensitivity. Start with launch power in dBm; subtract each loss.',
        board: {
          title: 'Power budget',
          lines: [
            'P_received (dBm) = P_launch − fiber loss − connector losses',
            'Fiber loss = (dB/km) × length',
            'Example: +3 dBm launch, 60 km at 0.25 dB/km = 15 dB',
            'Two connectors at 0.5 dB = 1 dB',
            'P_received = 3 − 15 − 1 = −13 dBm',
          ],
        },
      },
      { say: 'If the receiver needs −28 dBm, this link has 15 dB of margin. Engineers keep margin for aging and repairs. Longer links add optical amplifiers.' },
      {
        say: 'The usual one is the erbium-doped fiber amplifier: a laser diode pumps the erbium, which amplifies 1550 nm light as light, not electricity.',
      },
      {
        say: 'Speed has a limit too. Colors travel at slightly different speeds in glass, so a pulse of finite color width spreads in time: chromatic dispersion.',
        board: {
          title: 'Chromatic dispersion',
          lines: [
            'Pulse spread Δt = D × L × Δλ',
            'D: dispersion, about 17 ps/(nm·km) at 1550 nm',
            'L: length (km) · Δλ: source width (nm)',
            'Example: L = 100 km, Δλ = 0.1 nm: Δt = 170 ps',
            'A 10 Gb/s bit lasts only 100 ps',
          ],
        },
      },
      {
        check: {
          ask: 'A pulse spreads by 170 ps over a link, and the bits are 100 ps long. What happens to the data?',
          replies: ['Nothing, since spreading is harmless', 'The bits smear into their neighbors, causing errors', 'The pulses get shorter', 'The fiber carries more data'],
          right: 1,
          why: 'When spreading exceeds the bit time, each pulse overlaps the next and the receiver cannot tell them apart. Fixes are a narrower source, dispersion compensation or smarter signal processing.',
        },
      },
      {
        solve: {
          title: 'Link budget',
          prompt: 'A transmitter launches +3 dBm into 60 km of fiber at 0.25 dB/km. Two connectors each lose 0.5 dB. What power arrives, in dBm?',
          answer: -13,
          tolerance: 0.2,
          unit: 'dBm',
          hints: [
            'Fiber loss = 0.25 dB/km × 60 km. Connector loss = 2 × 0.5 dB.',
            'Subtract 15 dB and 1 dB from +3 dBm.',
          ],
          solution: 'Fiber: 0.25 × 60 = 15 dB. Connectors: 1 dB. Received = 3 − 15 − 1 = −13 dBm, which is 50 μW. Decibels let you add and subtract instead of multiplying ratios.',
          after: 'This sum is done for every link, from a building to an ocean.',
        },
      },
      {
        solve: {
          title: 'Pulse spreading',
          prompt: 'A source of width 0.5 nm sends pulses through 40 km of standard fiber with D = 17 ps/(nm·km). By how much does a pulse spread, in picoseconds?',
          answer: 340,
          tolerance: 4,
          unit: 'ps',
          hints: [
            'Δt = D × L × Δλ.',
            '17 × 40 × 0.5.',
          ],
          solution: 'Δt = 17 ps/(nm·km) × 40 km × 0.5 nm = 340 ps. Halving the source width halves the spread, so a narrow laser is the cure.',
          after: 'That is why long, fast links use narrow-line lasers.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what two things limit how far a fiber link can reach without help?',
          look: ['loss', 'attenuation', 'dispersion', 'power', 'pulse', 'amplifier'],
          model: 'Loss weakens the signal until it falls below what the receiver needs, so you add up the dB and use amplifiers. Dispersion spreads pulses until neighbors overlap and bits cannot be told apart, so you use narrow sources or compensation.',
        },
      },
      { pause: PAUSE },
      { say: 'Glass carries the light. In the last lesson we learn how to write data onto it, how light senses the world, and how it makes a picture.' },
    ],
    recap: [
      'A fiber guides light by total internal reflection in a core of higher index. NA = √(n_core² − n_clad²) sets its acceptance cone.',
      'Loss in decibels adds along a link. 3 dB is half the power, and good single-mode fiber loses about 0.2 dB/km at 1550 nm.',
      'A power budget subtracts fiber and connector losses from the launch power and checks it against the receiver’s sensitivity.',
      'Chromatic dispersion spreads pulses by Δt = D·L·Δλ, which limits bit rate on long links.',
    ],
    words: [
      { term: 'core and cladding', means: 'the inner glass that carries light and the lower-index glass around it' },
      { term: 'single-mode fiber', means: 'fiber with a core so narrow, about 9 μm, that light takes one path' },
      { term: 'numerical aperture', means: 'NA = √(n_core² − n_clad²); the sine of the acceptance angle from air' },
      { term: 'decibel', means: 'ten times the base-10 log of a power ratio; 3 dB is a factor of two' },
      { term: 'dBm', means: 'power in decibels relative to one milliwatt' },
      { term: 'attenuation', means: 'the loss of power along a fiber, in dB per kilometer' },
      { term: 'chromatic dispersion', means: 'the spreading of a pulse because colors travel at different speeds' },
    ],
    homework: {
      deed: 'Compute a fiber link budget for a real route',
      how: 'Pick a real distance, such as a 40 km link between two towns. Look up the typical loss of single-mode fiber at 1550 nm, about 0.2 to 0.25 dB/km. Assume +0 dBm launch, four connectors at 0.5 dB each and a receiver sensitivity of −28 dBm. Compute the received power and the margin. Then change the length until the margin is zero and write down that maximum range.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'opt302-4',
    title: 'Modulators, sensors and displays',
    minutes: 13,
    goals: [
      'Explain how light is modulated, including the Mach–Zehnder modulator',
      'Explain how a fiber Bragg grating senses strain',
      'Describe how an LCD and an OLED make an image',
    ],
    steps: [
      {
        say: 'A laser beam alone says nothing. This lesson covers three jobs for light: carrying data, sensing the world, and making the picture on your screen.',
        board: {
          title: 'OPT 302 · Lesson 4: Modulators, sensors and displays',
          lines: [
            'Writing data on light: modulation',
            'The Mach–Zehnder modulator',
            'Light as a sensor: fiber Bragg gratings',
            'Displays: LCD and OLED',
          ],
        },
      },
      { say: 'Modulation means changing a property of light, usually its power, to carry information. The simplest is on and off: a one, a zero.' },
      {
        say: 'You can switch a laser diode’s current directly. It is cheap and works at gigabits. At the highest speeds, an external modulator is used.',
        board: {
          title: 'Ways to modulate',
          lines: [
            'Direct: vary the laser current (simple, lower speed)',
            'External: laser runs steadily, a modulator shapes it',
            'On–off keying: light on = 1, off = 0',
            'PAM4: four power levels, two bits per symbol',
            'Phase and polarization can carry data too',
          ],
        },
      },
      {
        say: 'The classic external device is the Mach–Zehnder modulator. A waveguide splits in two, then rejoins. Voltage on one arm changes its phase.',
      },
      {
        say: 'When the arms recombine, interference turns the phase change into a power change. That is the same idea as your double-slit fringes, built on a chip.',
        board: {
          title: 'Mach–Zehnder modulator',
          lines: [
            'Split → two arms → recombine',
            'Voltage shifts one arm’s phase',
            'P_out = P_in cos²(π V ÷ 2V_π)',
            'V = 0: full output · V = V_π: dark (π phase shift)',
            'Lithium niobate or silicon chips; speeds of 50 GHz and more',
          ],
        },
      },
      {
        lab: {
          title: 'A modulator on the laser bench',
          at: 2,
          intro: 'On the laser bench Priya has a Mach–Zehnder modulator with a laser feeding it and a power meter at its output. Goggles on.',
          steps: [
            {
              do: 'Read the output with no voltage on the modulator',
              see: 'The meter reads its maximum, 10 mW. Both arms are in phase and the beams add fully when they rejoin.',
            },
            {
              do: 'Raise the voltage slowly to V_π, which is 4 V on this device',
              see: 'The power falls steadily to nearly zero at 4 V. The two arms are now half a wavelength apart and cancel.',
            },
            {
              do: 'Set the voltage to 2 V, half of V_π',
              ask: 'What power do you expect at 2 V?',
              replies: ['5 mW, from cos²(π/4)', '2.5 mW', '7.1 mW'],
              right: 0,
              why: 'P = 10 mW × cos²(π × 2 ÷ 8) = 10 × cos²(45°) = 10 × 0.5 = 5 mW. The curve is smooth, not linear. Half of V_π lands on the middle of the curve, where the output is half.',
            },
            {
              do: 'Send a square voltage wave, 0 V and 4 V, and read the output',
              see: 'The output toggles between 10 mW and almost nothing. That is the on–off keying a data link uses, one bit per flip.',
            },
          ],
          record: 'In your own words: how does a change in phase become a change in power in this device?',
          after: 'The modulator never absorbs the light. It steers it by interference, so it works at very high speed.',
        },
      },
      {
        check: {
          ask: 'A Mach–Zehnder modulator has V_π = 4 V. At what voltage is its output at a minimum?',
          replies: ['0 V', '2 V', '4 V', '8 V'],
          right: 2,
          why: 'cos²(πV ÷ 2V_π) is zero when πV ÷ 2V_π = π/2, so V = V_π = 4 V. At 8 V the phase difference reaches a full 2π and the output is bright again.',
        },
      },
      { say: 'Now sensing. A fiber Bragg grating is a stretch of fiber where the core index varies in tiny regular steps, a few centimeters of them.' },
      {
        say: 'The steps reflect one narrow color and pass the rest. Stretch the fiber and the spacing grows, so that color moves. The shift is the strain reading.',
        board: {
          title: 'Fiber Bragg grating',
          lines: [
            'Reflected wavelength λ_B = 2 n_eff Λ',
            'n_eff = 1.45, Λ = 534 nm: λ_B = 1548.6 nm',
            'Strain stretches Λ: λ_B shifts about 1.2 pm per microstrain',
            'Temperature shifts it too, about 10 pm per kelvin',
            'Many gratings on one fiber, each its own color',
          ],
        },
      },
      { say: 'Because a grating’s color is the reading, many of them can share one fiber, each at its own color, like beads on a string.' },
      {
        check: {
          ask: 'A Bragg grating sensor reflects 1548.6 nm. The fiber is not stretched, but the temperature rises. What happens to the reflected wavelength?',
          replies: ['It shifts to a longer wavelength', 'It shifts to a shorter wavelength', 'It does not change', 'The grating stops reflecting'],
          right: 0,
          why: 'Heat expands the fiber and raises its index, so λ_B = 2 n_eff Λ grows, about 10 pm per kelvin. This is why strain sensors need a temperature reference.',
        },
      },
      { say: 'Bridges, wind turbine blades and pipelines carry such sensors. Pulse oximeters in clinics use light too: red near 660 nm and infrared near 940 nm.' },
      {
        say: 'Now displays. An LCD has a white backlight behind a polarizer. A liquid crystal twists the polarization, and a second polarizer passes or blocks it.',
        board: {
          title: 'The LCD pixel',
          lines: [
            'Backlight (white LEDs) → first polarizer',
            'Liquid crystal: twist 90° with no voltage, less with voltage',
            'Second polarizer crossed with the first',
            'Twisted: light passes (bright). Voltage: less twist, dark',
            'Red, green and blue filters make color from subpixels',
          ],
        },
      },
      { say: 'In an OLED display each pixel makes its own light, from thin organic layers acting as an LED. A black pixel is simply off, so blacks are deep.' },
      {
        lab: {
          title: 'Taking apart a screen with polarizers',
          at: 0,
          intro: 'At the demonstration table, Ellis has a small LCD panel running and a loose polarizing sheet. We will use the sheet to see inside the display.',
          steps: [
            {
              do: 'Hold the polarizing sheet before the screen and rotate it',
              see: 'The screen goes nearly black at one angle and bright at 90° from it. The last layer of the LCD is a polarizer, so its light is polarized.',
            },
            {
              do: 'Remove the sheet; study a white area through a magnifier',
              see: 'You can now see rows of red, green and blue stripes. Each pixel is three subpixels. Together they mix any color.',
            },
            {
              do: 'Predict: a subpixel is switched fully off',
              ask: 'In an LCD, what does a pixel that looks black actually do?',
              replies: ['Blocks the backlight with the crossed polarizers', 'Turns its own light off', 'Reflects all light back'],
              right: 0,
              why: 'The LCD’s backlight is always on. A black pixel uses the liquid crystal to make the light cross-polarized to the second sheet, so little passes. That is why LCD blacks look slightly gray.',
            },
          ],
          record: 'In your own words: how does an LCD pixel become dark when its backlight stays on?',
          after: 'Polarization from last course, built into every phone in the world.',
        },
      },
      {
        solve: {
          title: 'Modulator output',
          prompt: 'A Mach–Zehnder modulator has V_π = 4.0 V and an input of 10 mW (insertion loss ignored). Using P = P_in cos²(πV ÷ 2V_π), what is the output at V = 1.0 V? Answer in mW.',
          answer: 8.54,
          tolerance: 0.05,
          unit: 'mW',
          hints: [
            'The angle is πV ÷ (2V_π) = π × 1 ÷ 8 radians, which is 22.5°.',
            'cos 22.5° = 0.924. Square it, then multiply by 10 mW.',
          ],
          solution: 'Angle = π × 1.0 ÷ (2 × 4.0) = π/8 = 22.5°. cos² 22.5° = 0.924² = 0.854. P = 10 mW × 0.854 = 8.54 mW.',
          after: 'A quarter of V_π costs just 15% of the light. The curve is flat near the top.',
        },
      },
      {
        solve: {
          title: 'The Bragg wavelength',
          prompt: 'A fiber Bragg grating has effective index n_eff = 1.45 and grating period Λ = 534 nm. Using λ_B = 2 n_eff Λ, what wavelength does it reflect? Answer in nm.',
          answer: 1548.6,
          tolerance: 1,
          unit: 'nm',
          hints: [
            'λ_B = 2 × n_eff × Λ.',
            '2 × 1.45 × 534.',
          ],
          solution: 'λ_B = 2 × 1.45 × 534 nm = 1548.6 nm, in the near infrared. Stretching the fiber lengthens Λ and moves this value up by about 1.2 pm per microstrain.',
          after: 'Inside a bridge, a tiny shift in this one number means the steel is stretching.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a fiber Bragg grating turn stretch into a number you can read?',
          look: ['grating', 'wavelength', 'reflect', 'stretch', 'spacing', 'shift'],
          model: 'The grating reflects one wavelength set by its spacing. When the fiber stretches, the spacing grows and the reflected wavelength moves. Measuring that shift gives the strain.',
        },
      },
      { pause: PAUSE },
      { say: 'Light is made, sent, switched, sensed and shown. That is the course, and the world’s networks and screens depend on every step.' },
    ],
    recap: [
      'Data is written on light by modulating its power. A Mach–Zehnder modulator turns phase into power with P = P_in cos²(πV/2V_π).',
      'A fiber Bragg grating reflects λ_B = 2 n_eff Λ. Strain and temperature shift that wavelength, so it senses both.',
      'An LCD pixel is a backlight, two crossed polarizers and a liquid crystal that twists polarization. Color comes from RGB subpixels.',
      'An OLED pixel makes its own light, so black pixels are off and truly dark.',
    ],
    words: [
      { term: 'modulation', means: 'changing a property of light, usually its power, to carry information' },
      { term: 'Mach–Zehnder modulator', means: 'a two-arm interferometer chip that turns a voltage-driven phase change into a power change' },
      { term: 'V_π', means: 'the voltage that shifts a modulator arm’s phase by half a wavelength' },
      { term: 'fiber Bragg grating', means: 'a periodic index pattern in a fiber that reflects one narrow wavelength' },
      { term: 'liquid crystal', means: 'a material whose molecules twist light’s polarization when set by voltage' },
      { term: 'OLED', means: 'an organic LED display in which each pixel emits its own light' },
    ],
    homework: {
      deed: 'Inspect how your own screen makes light and color',
      how: 'Part 1: put a drop of water on your phone screen, or use a strong magnifier or a phone macro lens, and look at a white area; you should see the red, green and blue subpixel pattern. Note whether you see stripes or dots. Part 2: look at your laptop or monitor through polarized sunglasses and rotate them or tilt your head; record whether it goes dark. Write one sentence on whether your screen is more likely LCD or OLED, and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5 (Unit 2 · Practice)
  {
    id: 'opt302-5',
    title: 'Laser numbers you can trust',
    minutes: 13,
    goals: [
      'Turn a laser’s power and wavelength into photons per second',
      'Predict how wide a beam grows over a distance from its divergence',
      'Catch the usual slips: nanometers, milliradians and half angles',
    ],
    steps: [
      {
        say: 'Unit one gave you the ideas. Now we make the numbers dependable. Today: photon counts, beam spread and how many modes a laser runs.',
        board: {
          title: 'OPT 302 · Lesson 5: Laser numbers you can trust',
          lines: [
            'Photons per second from power',
            'Beam divergence and spot size far away',
            'How many modes fit under the gain curve',
            'The slips people really make',
          ],
        },
      },
      { say: 'Start with a routine. Write the givens with units. Convert to SI before you multiply. Then ask: is the answer the size I expected?' },
      {
        say: 'Photons per second is power divided by one photon’s energy: N = P ÷ E. Work it in joules. One electron-volt is 1.602×10⁻¹⁹ J.',
        board: {
          title: 'Photons per second, worked',
          lines: [
            'N = P ÷ E, with E = 1240 ÷ λ(nm) in eV',
            '1 mW at 633 nm: E = 1.96 eV = 3.14×10⁻¹⁹ J',
            'N = 0.001 W ÷ 3.14×10⁻¹⁹ J',
            'N ≈ 3.2×10¹⁵ photons every second',
          ],
        },
      },
      { say: 'A huge number, which is why a laser beam looks smooth and steady. At the same power, a longer wavelength means more photons, each carrying less.' },
      {
        check: {
          ask: 'Two lasers each give 10 mW. One is blue at 450 nm, one is infrared at 1064 nm. Which sends more photons per second?',
          replies: ['The blue one', 'The infrared one', 'They send the same number', 'You cannot tell from this'],
          right: 1,
          why: 'Each infrared photon carries less energy, 1.17 eV against 2.76 eV. Same power with smaller packets means more packets: about 2.4 times as many.',
        },
      },
      {
        say: 'Now spread. Even a laser diverges. For an ideal beam the half-angle is θ = λ ÷ (π w₀), where w₀ is the radius at the narrowest point, the waist.',
        board: {
          title: 'Beam divergence',
          lines: [
            'Half-angle θ = λ ÷ (π w₀), in radians',
            '633 nm, w₀ = 0.5 mm: θ ≈ 0.40 mrad',
            'Far away, spot diameter ≈ 2 θ z',
            'At 100 m: about 8 cm across',
            'Bigger waist, smaller spread',
          ],
        },
      },
      { say: 'That last line is surprising. To make a beam spread less, make it wider first. Telescopes that expand a beam do exactly this, for lidar and surveying.' },
      {
        say: 'Data sheets quote divergence as a full angle, in milliradians. One milliradian spreads one millimeter per meter. That makes quick estimates easy.',
      },
      {
        lab: {
          title: 'Measuring a beam’s spread',
          at: 2,
          intro: 'To the laser bench. Goggles on. Priya has the helium-neon laser aimed down the hall at cards placed at measured distances.',
          steps: [
            {
              do: 'Measure the spot with a ruler card at 2 m',
              see: 'The spot is about 2 mm across, a little more than the 1 mm beam at the tube. Up close the waist still matters.',
            },
            {
              do: 'Measure it again at 10 m and at 20 m',
              see: 'About 8 mm at 10 m and 16 mm at 20 m. Far out, each extra 10 m adds about 8 mm, so the full angle is near 0.8 mrad.',
            },
            {
              do: 'Predict the spot at 100 m from your two far readings',
              ask: 'The spot grows about 0.8 mm per meter far from the laser. About how wide is it at 100 m?',
              replies: ['About 8 cm', 'About 8 mm', 'About 80 cm', 'Still about 1 mm'],
              right: 0,
              why: 'Far from the waist the size grows in a straight line: 0.8 mrad × 100 m = 80 mm, about 8 cm. Using the far readings, not the near one, keeps the waist from fooling you.',
            },
          ],
          record: 'In your own words: why did you use the 10 m and 20 m readings, not the 2 m one, to find the divergence?',
          after: 'You measured a divergence the way a laser vendor does: from the far field, where the spot grows in a straight line.',
        },
      },
      { say: 'Notice the method: two far readings, a straight line, a slope. You will reuse it for every beam you meet.' },
      {
        say: 'Now modes. A gain curve has a width in frequency. Divide it by the mode spacing c ÷ 2L, and you know about how many modes can lase at once.',
        board: {
          title: 'How many modes?',
          lines: [
            'Mode spacing Δν = c ÷ (2L)',
            'Modes ≈ gain width ÷ mode spacing',
            'He-Ne: gain about 1.5 GHz wide',
            '30 cm cavity: 500 MHz spacing, about 3 modes',
            'Shorter cavity: fewer modes',
          ],
        },
      },
      {
        say: 'The slips. Nanometers left as nanometers in θ = λ ÷ (π w₀). A full angle used as a half angle. Degrees where radians belong. Each one costs a factor.',
      },
      {
        check: {
          ask: 'A data sheet says the full divergence is 1.0 mrad. About how wide is the spot 50 m away, ignoring the starting size?',
          replies: ['5 cm', '5 mm', '10 cm', '50 cm'],
          right: 0,
          why: 'One milliradian of full angle widens the beam by 1 mm per meter. Over 50 m that is 50 mm, or 5 cm. Doubling it would be the half-angle slip.',
        },
      },
      { say: 'Two problems now. Write the unit on every line, and guess the size of the answer before you touch a calculator.' },
      {
        solve: {
          title: 'Photons from a pointer',
          prompt: 'A red laser pointer gives 5.0 mW at 650 nm. How many photons does it send each second? Use E (eV) ≈ 1240 ÷ λ (nm) and 1 eV = 1.602×10⁻¹⁹ J. Answer in units of 10¹⁶ photons per second.',
          answer: 1.64,
          tolerance: 0.03,
          unit: '×10¹⁶ per second',
          hints: [
            'One photon: E = 1240 ÷ 650 = 1.908 eV. In joules: 1.908 × 1.602×10⁻¹⁹ = 3.06×10⁻¹⁹ J.',
            'N = 0.0050 W ÷ 3.06×10⁻¹⁹ J. Write the result as some number times 10¹⁶.',
          ],
          solution: 'E = 1240 ÷ 650 = 1.908 eV = 3.06×10⁻¹⁹ J. N = 0.0050 ÷ 3.06×10⁻¹⁹ = 1.64×10¹⁶ photons per second.',
          after: 'Sixteen quadrillion photons a second from a pocket pointer. Now you see why one stray reflection can still hurt an eye.',
        },
      },
      {
        solve: {
          title: 'A beam across a field',
          prompt: 'A surveying laser at 633 nm has a waist radius of 1.0 mm. Using θ = λ ÷ (π w₀) for the half-angle, about how wide is the spot 200 m away? Use diameter ≈ 2θz. Answer in centimeters.',
          answer: 8.1,
          tolerance: 0.3,
          unit: 'cm',
          hints: [
            'Put λ and w₀ in meters: θ = 633×10⁻⁹ ÷ (π × 1.0×10⁻³).',
            'θ ≈ 2.01×10⁻⁴ rad. Diameter ≈ 2 × 2.01×10⁻⁴ × 200 m, then convert to cm.',
          ],
          solution: 'θ = 633×10⁻⁹ ÷ (3.1416 × 1.0×10⁻³) = 2.01×10⁻⁴ rad. Diameter ≈ 2 × 2.01×10⁻⁴ × 200 = 0.081 m, about 8.1 cm.',
          after: 'Double the waist and the spot at 200 m halves. That is why long-range beams leave through a wide lens.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-step routine for any laser calculation, and the one slip you think you are most likely to make.',
          example: 'Givens with units. Convert to meters and joules. Calculate. Compare with a rough guess. My slip: leaving nanometers as nanometers.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the same care with semiconductor sources and detectors: band gaps, responsivity and the current a photodiode really gives.' },
    ],
    recap: [
      'Photons per second: N = P ÷ E, with E worked in joules. Longer wavelength, more photons at the same power.',
      'Ideal beam half-angle θ = λ ÷ (π w₀). Far away the spot diameter is about 2θz. A wider waist spreads less.',
      'One milliradian spreads one millimeter per meter. Check whether a data sheet gives the full or half angle.',
      'Modes that can lase ≈ gain width ÷ (c ÷ 2L). A shorter cavity runs fewer modes.',
    ],
    words: [
      { term: 'photon flux', means: 'the number of photons per second in a beam, power divided by photon energy' },
      { term: 'beam waist', means: 'the narrowest point of a laser beam, with radius w₀' },
      { term: 'divergence', means: 'the angle at which a beam spreads far from its waist, often in milliradians' },
      { term: 'milliradian', means: 'a thousandth of a radian; it spreads one millimeter per meter of distance' },
      { term: 'far field', means: 'the region far from the waist, where the beam grows in a straight line' },
      { term: 'gain bandwidth', means: 'the range of frequencies over which a laser medium can amplify' },
    ],
    homework: {
      deed: 'Measure a laser pointer’s spread down a hallway and log it',
      how: '1) Use a store-bought pointer labeled Class 2 or 3R (under 5 mW). Never point it at a person, pet, car or aircraft, and never look into it.\n2) In a long hallway, shine it on a sheet of paper taped at 2 m, 5 m and 10 m. Mark the spot’s edges with a pencil and measure each width.\n3) From the two far readings, find the full divergence in mrad: (width change in mm) ÷ (distance change in m).\n4) Compute the photons per second from the label’s power and wavelength. Write both results in a short table and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'opt302-6',
    title: 'Diode and detector problems, solved',
    minutes: 13,
    goals: [
      'Go between band gap and wavelength in either direction',
      'Find a photodiode’s responsivity, current and output voltage',
      'Pick a detector material that can see a given wavelength',
    ],
    steps: [
      {
        say: 'Last unit you met LEDs, laser diodes and photodiodes. Today you work their numbers until they are routine, and learn where people trip.',
        board: {
          title: 'OPT 302 · Lesson 6: Diode and detector problems, solved',
          lines: [
            'Band gap ↔ wavelength: λ(nm) ≈ 1240 ÷ E_g(eV)',
            'Responsivity from quantum efficiency',
            'From light to current to volts',
            'Which detector can see which light',
          ],
        },
      },
      { say: 'One equation runs both ways. An LED’s photons carry about the band gap’s energy, so λ ≈ 1240 ÷ E_g. A detector sees light only if E is above E_g.' },
      {
        say: 'That gives every detector a cutoff wavelength: λ_c = 1240 ÷ E_g. Longer than that, the photons are too weak and pass straight through.',
        board: {
          title: 'Detector cutoffs',
          lines: [
            'Silicon: E_g 1.12 eV, cutoff about 1100 nm',
            'Germanium: 0.66 eV, about 1850 nm',
            'InGaAs (for telecom): about 0.75 eV, near 1700 nm',
            'Telecom 1310 and 1550 nm: InGaAs or Ge, not Si',
          ],
        },
      },
      {
        check: {
          ask: 'A customer wants a cheap silicon photodiode to read a 1550 nm fiber signal. What do you tell them?',
          replies: ['Silicon works well there', 'Silicon cannot see 1550 nm; use InGaAs', 'Use a bigger silicon diode', 'Cool the silicon and it will work'],
          right: 1,
          why: 'A 1550 nm photon has 0.80 eV, less than silicon’s 1.12 eV gap, so silicon is nearly transparent to it. InGaAs has a smaller gap and is the standard telecom detector.',
        },
      },
      { say: 'That one check saves real money. A wrong detector on a purchase order can stall a project for weeks.' },
      {
        say: 'Now responsivity, in amps per watt. If η is the share of photons that free an electron, R = η λ(nm) ÷ 1240. It grows with λ up to the cutoff.',
        board: {
          title: 'From light to a voltage, worked',
          lines: [
            'Si at 850 nm, η = 0.80: R = 0.80 × 850 ÷ 1240',
            'R ≈ 0.55 A/W',
            '100 μW of light: I = 0.55 × 100 μW = 55 μA',
            'Into a 10 kΩ transimpedance amp: V = I R_f = 0.55 V',
          ],
        },
      },
      { say: 'Why does R grow with λ? At the same power, longer light has more photons per second, and each photon makes at most one electron.' },
      { say: 'The current is tiny, so a transimpedance amplifier turns it into a voltage: V = I × R_f. A bigger R_f gives more volts but less speed.' },
      {
        say: 'The slips. Forgetting η and taking R = λ ÷ 1240. Mixing μW and mW. And reading the responsivity curve at the wrong wavelength. Always circle the λ.',
      },
      {
        check: {
          ask: 'A photodiode’s data sheet gives 0.9 A/W at 1550 nm. What current does 20 μW give?',
          replies: ['18 μA', '1.8 μA', '22 μA', '0.18 mA'],
          right: 0,
          why: 'I = R × P = 0.9 A/W × 20 μW = 18 μA. Keep the micro on both sides and the arithmetic stays simple.',
        },
      },
      {
        lab: {
          title: 'A photodiode under a known beam',
          at: 1,
          intro: 'Over to the optical table. Ellis has a calibrated power meter and a silicon photodiode side by side, with an 850 nm source on a fiber.',
          steps: [
            {
              do: 'Read the power meter with the fiber on it',
              see: 'The meter reads 200 μW at 850 nm. Ellis sets the meter’s wavelength first, because the meter’s own sensitivity changes with color.',
            },
            {
              do: 'Move the fiber to the photodiode and read the current',
              see: 'The current meter reads 104 μA. With the fiber removed and the cover on, it reads 2 nA: the dark current.',
            },
            {
              do: 'Work out this diode’s responsivity',
              ask: 'What is the measured responsivity?',
              replies: ['0.52 A/W', '1.9 A/W', '0.052 A/W', '5.2 A/W'],
              right: 0,
              why: 'R = 104 μA ÷ 200 μW = 0.52 A/W. That is η = 0.52 × 1240 ÷ 850 = 0.76, a typical silicon value at 850 nm.',
            },
          ],
          record: 'In your own words: why did Ellis set the power meter to 850 nm before reading it?',
          after: 'You just calibrated a detector against a standard. Every test lab does this before it trusts a reading.',
        },
      },
      { say: 'Your turn on paper. One problem on a receiver, one on a material’s limit. Circle the wavelength before you start.' },
      {
        say: 'The same care for sources. A laser diode’s output is the slope efficiency times the current above threshold: P = η_s × (I − I_th).',
        board: {
          title: 'Sources: two quick numbers',
          lines: [
            'LED color: λ ≈ 1240 ÷ E_g',
            'Laser diode: P = η_s (I − I_th)',
            'Wall-plug efficiency = light out ÷ electric power in',
            'Example: 1 W light from 3 W electric: 33%',
          ],
        },
      },
      { say: 'Example: a laser diode with I_th = 20 mA and η_s = 0.5 W/A, run at 50 mA, gives 0.5 × 30 mA = 15 mW.' },
      {
        solve: {
          title: 'Current from an infrared link',
          prompt: 'An InGaAs photodiode has quantum efficiency 0.85. It receives 40 μW at 1310 nm. Using R = η × λ(nm) ÷ 1240, what photocurrent flows? Answer in μA.',
          answer: 35.9,
          tolerance: 0.4,
          unit: 'μA',
          hints: [
            'R = 0.85 × 1310 ÷ 1240 = 0.898 A/W.',
            'I = R × P = 0.898 A/W × 40 μW.',
          ],
          solution: 'R = 0.85 × 1310 ÷ 1240 = 0.898 A/W. I = 0.898 × 40 μW = 35.9 μA.',
          after: 'Right size: a few tens of microamps from tens of microwatts. A sanity check like that catches a slipped decimal.',
        },
      },
      {
        solve: {
          title: 'Silicon’s limit',
          prompt: 'Silicon has a band gap of 1.12 eV. What is the longest wavelength a silicon photodiode can detect? Answer in nanometers.',
          answer: 1107,
          tolerance: 5,
          unit: 'nm',
          hints: [
            'The cutoff is where the photon’s energy just equals the gap.',
            'λ_c = 1240 ÷ 1.12.',
          ],
          solution: 'λ_c = 1240 ÷ 1.12 = 1107 nm. In practice silicon’s response is already weak past about 1000 nm and gone by about 1100 nm.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a photodiode give more amps per watt at longer wavelength, until it suddenly gives none?',
          look: ['photon', 'energy', 'more', 'band gap', 'cutoff'],
          model: 'At the same power, longer-wavelength light has more photons, each weaker, and each photon frees at most one electron, so the current per watt rises. Past the cutoff the photon energy is below the band gap, it cannot free an electron at all, and the response drops to zero.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we do the same practice with fiber: full link budgets, with connectors, splices and margin, the way you would on a real job.' },
    ],
    recap: [
      'λ(nm) ≈ 1240 ÷ E_g(eV) gives an LED’s color and a detector’s cutoff. Silicon stops near 1100 nm.',
      'Responsivity R = η λ(nm) ÷ 1240 A/W. Current I = R P. A transimpedance amp gives V = I R_f.',
      'Telecom light at 1310 and 1550 nm needs InGaAs or germanium detectors.',
      'A laser diode gives P = η_s (I − I_th). Check units, and read curves at the right wavelength.',
    ],
    words: [
      { term: 'responsivity', means: 'a photodiode’s output current per watt of light, in A/W' },
      { term: 'quantum efficiency', means: 'the share of incoming photons that produce an electron' },
      { term: 'cutoff wavelength', means: 'the longest wavelength a detector can sense, 1240 ÷ E_g in nm' },
      { term: 'dark current', means: 'the small current a photodiode leaks with no light on it' },
      { term: 'transimpedance amplifier', means: 'a circuit that turns a photodiode current into a voltage, V = I R_f' },
      { term: 'InGaAs', means: 'indium gallium arsenide, the usual detector material for 1310 and 1550 nm' },
    ],
    homework: {
      deed: 'Read two real photodiode data sheets and compare them in a table',
      how: '1) Search a parts distributor or maker’s site for one silicon photodiode and one InGaAs photodiode, and open their free data sheets.\n2) For each, copy into a table: the wavelength range, the peak responsivity and its wavelength, the dark current and the active area.\n3) For each, compute the current that 50 μW would give at its peak wavelength.\n4) Write two lines: which one you would use for 850 nm light and which for 1550 nm, and why. Save the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'opt302-7',
    title: 'Fiber link budgets, start to finish',
    minutes: 13,
    goals: [
      'Build a full power budget with fiber, connectors, splices and margin',
      'Find the longest link a budget allows',
      'Estimate how far a pulse spreads from dispersion',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you decibels and a simple budget. Today you do budgets the way a network engineer does: every loss counted, with margin to spare.',
        board: {
          title: 'OPT 302 · Lesson 7: Fiber link budgets, start to finish',
          lines: [
            'Every loss in the path, in dB',
            'Margin: what you keep in reserve',
            'The longest link you can build',
            'Dispersion: the speed limit',
          ],
        },
      },
      {
        say: 'Remember the two kinds of number. dBm is an absolute power: 0 dBm is 1 mW. dB is a ratio, a gain or a loss. Subtract dB from dBm; never add two dBm.',
        board: {
          title: 'dBm and dB',
          lines: [
            'dBm = 10 log₁₀(P ÷ 1 mW)',
            '0 dBm = 1 mW · −10 dBm = 100 μW · −30 dBm = 1 μW',
            'Received (dBm) = launched (dBm) − total loss (dB)',
            'Margin (dB) = received − receiver sensitivity',
          ],
        },
      },
      { say: 'A worked one. A 40 km single-mode link at 1310 nm. Fiber 0.35 dB/km, two connectors at 0.5 dB, eight splices at 0.1 dB. Launch +2 dBm.' },
      {
        say: 'Fiber: 0.35 × 40 = 14.0 dB. Connectors 1.0 dB, splices 0.8 dB. Total 15.8 dB. Received power is 2 − 15.8 = −13.8 dBm.',
        board: {
          title: 'The 40 km budget, worked',
          lines: [
            'Fiber 0.35 dB/km × 40 km = 14.0 dB',
            'Connectors 2 × 0.5 = 1.0 dB · splices 8 × 0.1 = 0.8 dB',
            'Total loss 15.8 dB',
            'Received: +2 − 15.8 = −13.8 dBm',
            'Sensitivity −24 dBm: margin 10.2 dB',
          ],
        },
      },
      { say: 'Why margin? Fiber gets bent, a backhoe cuts a cable and a splice adds loss, connectors get dirty, lasers age. Designers often keep 3 dB or more.' },
      {
        check: {
          ask: 'A link receives −18 dBm, and the receiver needs at least −25 dBm. What is the margin?',
          replies: ['7 dB', '43 dB', '−7 dB', '7 dBm'],
          right: 0,
          why: 'Margin = −18 − (−25) = 7 dB. It is a ratio, so it is dB, not dBm. A negative margin would mean the link fails.',
        },
      },
      { say: 'A quick table helps: 3 dB is half the power, 10 dB a tenth, 20 dB a hundredth. Keep it on your bench.' },
      {
        say: 'Turn it around to find the longest link. Start with launch power minus sensitivity: that is the whole budget.',
      },
      { say: 'Take off the margin, connectors and splices. Divide what is left by the fiber’s dB per km. That is your length.' },
      {
        lab: {
          title: 'Measuring a spool’s insertion loss',
          at: 1,
          intro: 'To the optical table. Ellis has a 1310 nm source, a power meter and a 10 km spool of single-mode fiber. We measure its loss the standard way.',
          steps: [
            {
              do: 'Connect the source to the meter by a short test cord',
              see: 'The meter reads −3.2 dBm. This is your reference: it holds the source power and the cord’s own loss.',
            },
            {
              do: 'Put the spool between the test cord and the meter',
              see: 'The meter now reads −7.9 dBm. The light crossed 10 km of glass and two more connections.',
            },
            {
              do: 'Work out the spool’s loss',
              ask: 'What is the insertion loss of the spool and its connections?',
              replies: ['4.7 dB', '11.1 dB', '−4.7 dBm', '0.47 dB'],
              right: 0,
              why: 'Loss = −3.2 − (−7.9) = 4.7 dB. Take off about 1 dB for the two connections and the fiber alone is about 3.7 dB, or 0.37 dB/km: normal at 1310 nm.',
            },
          ],
          record: 'In your own words: why measure a reference through the test cord before adding the spool?',
          after: 'Reference first, then the device: that is how every insertion loss is measured, from a patch cord to an ocean cable.',
        },
      },
      { say: 'Now speed. Loss decides how far the light reaches. Dispersion decides how fast you can send bits along it.' },
      {
        say: 'Now dispersion. A pulse of spectral width Δλ spreads by Δt = D × L × Δλ. Standard fiber has D ≈ 17 ps per nm per km at 1550 nm, and near zero at 1310.',
        board: {
          title: 'Dispersion, worked',
          lines: [
            'Δt = D × L × Δλ',
            'D ≈ 17 ps/(nm·km) at 1550 nm, about 0 at 1310 nm',
            '80 km, Δλ = 0.1 nm: Δt = 17 × 80 × 0.1 = 136 ps',
            'At 10 Gb/s a bit is 100 ps long: trouble',
          ],
        },
      },
      {
        say: 'The usual slips: adding dBm numbers, using meters with dB/km, forgetting connectors at both ends, and quoting margin with no units.',
      },
      {
        check: {
          ask: 'Why do long links run at 1550 nm, when dispersion there is bigger than at 1310 nm?',
          replies: ['Loss is lowest near 1550 nm, and amplifiers work there', 'Lasers do not exist at 1310 nm', 'Glass is cheaper at 1550 nm', 'Dispersion does not matter on long links'],
          right: 0,
          why: 'Silica fiber’s loss is lowest near 1550 nm, about 0.2 dB/km, and erbium amplifiers work there. Dispersion is handled with narrow lasers, compensation or digital processing.',
        },
      },
      {
        solve: {
          title: 'The longest link',
          prompt: 'A transmitter launches 0 dBm. The receiver needs −28 dBm. You keep 3 dB of margin and the link has 2 connectors at 0.75 dB each. The fiber loses 0.25 dB/km. What is the longest the link can be? Answer in km.',
          answer: 94,
          tolerance: 0.5,
          unit: 'km',
          hints: [
            'Total budget = 0 − (−28) = 28 dB. Take off 3 dB margin and 1.5 dB of connectors.',
            '28 − 3 − 1.5 = 23.5 dB is left for fiber. Divide by 0.25 dB/km.',
          ],
          solution: 'Budget 28 dB. Minus margin 3 dB and connectors 1.5 dB leaves 23.5 dB. Length = 23.5 ÷ 0.25 = 94 km.',
          after: 'Past that, you add an amplifier or a stronger transmitter, or you accept less margin, which a careful engineer will not.',
        },
      },
      {
        solve: {
          title: 'Received power',
          prompt: 'A 25 km link at 1550 nm: launch −1 dBm, fiber 0.22 dB/km, two connectors at 0.5 dB, four splices at 0.1 dB. What power is received? Answer in dBm.',
          answer: -7.9,
          tolerance: 0.05,
          unit: 'dBm',
          hints: [
            'Fiber 0.22 × 25 = 5.5 dB. Connectors 1.0 dB. Splices 0.4 dB.',
            'Total loss 6.9 dB. Received = −1 − 6.9.',
          ],
          solution: 'Loss = 5.5 + 1.0 + 0.4 = 6.9 dB. Received = −1 − 6.9 = −7.9 dBm, about 160 μW.',
        },
      },
      {
        note: {
          prompt: 'Copy the budget lines from the board into your notebook as a blank template you can fill in for any link.',
          example: 'Launch __ dBm. Fiber __ dB/km × __ km. Connectors __ × __ dB. Splices __ × __ dB. Total __ dB. Received __ dBm. Sensitivity __. Margin __ dB.',
        },
      },
      { pause: PAUSE },
      { say: 'One more practice sitting: modulators, sensors and displays, worked until the numbers come easily.' },
    ],
    recap: [
      'dBm is absolute power; dB is a ratio. Received dBm = launched dBm − total dB of loss.',
      'Count every loss: fiber per km, each connector, each splice. Keep a margin, often 3 dB or more.',
      'Longest link = (launch − sensitivity − margin − fixed losses) ÷ fiber loss per km.',
      'Dispersion spreads a pulse by Δt = D L Δλ. Standard fiber has D ≈ 17 ps/(nm·km) at 1550 nm.',
    ],
    words: [
      { term: 'dBm', means: 'power in decibels relative to one milliwatt; 0 dBm is 1 mW' },
      { term: 'receiver sensitivity', means: 'the weakest power a receiver can accept and still work to spec' },
      { term: 'margin', means: 'the extra dB a link keeps beyond its needs, for aging and repairs' },
      { term: 'insertion loss', means: 'the loss a component adds when it is put into a light path' },
      { term: 'splice', means: 'a permanent joint between two fibers, usually fused by an electric arc' },
      { term: 'dispersion parameter', means: 'D, how many picoseconds a pulse spreads per nm of width per km' },
    ],
    homework: {
      deed: 'Build a fiber link budget in a spreadsheet and test it on two links',
      how: '1) Open a free spreadsheet (Google Sheets, LibreOffice or Excel).\n2) Make input cells for launch power, sensitivity, fiber dB/km, length, connectors and their loss, splices and their loss, and margin.\n3) Add formulas for total loss, received power, margin left and the longest possible length.\n4) Check it against the two worked links from this lesson (40 km gives −13.8 dBm; the 94 km case). Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'opt302-8',
    title: 'Modulator, sensor and display problems',
    minutes: 13,
    goals: [
      'Find a modulator’s output and extinction ratio in decibels',
      'Turn a Bragg grating’s shift into strain, and separate temperature',
      'Use Malus’s law to predict what a polarizer passes',
    ],
    steps: [
      {
        say: 'Last practice sitting. Lesson 4 showed you modulators, fiber sensors and displays. Today you get their numbers right and spot the traps.',
        board: {
          title: 'OPT 302 · Lesson 8: Modulator, sensor and display problems',
          lines: [
            'Mach–Zehnder output and its bias point',
            'Extinction ratio in dB',
            'Bragg grating: strain or temperature?',
            'Malus’s law and the LCD',
          ],
        },
      },
      {
        say: 'A Mach–Zehnder gives P = P_in cos²(πV ÷ 2V_π). At 0 V it is fully on, at V_π dark. Data links bias it halfway, at V_π ÷ 2, where it is most linear.',
        board: {
          title: 'Mach–Zehnder, worked',
          lines: [
            'P = P_in cos²(π V ÷ 2V_π)',
            'V = 0: full power · V = V_π: dark',
            'Quadrature bias V = V_π ÷ 2: half power',
            'V_π = 4 V, V = 1 V: cos²(π/8) = 0.85 of P_in',
          ],
        },
      },
      {
        say: 'The extinction ratio compares the “one” and the “zero”: ER = 10 log₁₀(P_one ÷ P_zero). A real modulator never goes fully dark.',
      },
      { say: 'Good transmitters reach about 10 dB or more. A low extinction ratio makes ones and zeros harder to tell apart.' },
      {
        check: {
          ask: 'A modulator gives 2 mW for a one and 0.02 mW for a zero. What is its extinction ratio?',
          replies: ['20 dB', '100 dB', '2 dB', '10 dB'],
          right: 0,
          why: 'The ratio is 2 ÷ 0.02 = 100, and 10 log₁₀(100) = 20 dB. A common slip is to quote the ratio 100 as if it were decibels.',
        },
      },
      { say: 'Ask of any sensor: what else moves this reading? For light in a fiber, the usual answer is temperature.' },
      {
        say: 'Now sensors. A Bragg grating’s color moves with strain: near 1550 nm, about 1.2 picometers per microstrain, a millionth of stretch.',
        board: {
          title: 'Fiber Bragg grating numbers (near 1550 nm)',
          lines: [
            'Strain: about 1.2 pm per microstrain (με)',
            'Temperature: about 10 pm per °C',
            'So 1 °C looks like about 8 με',
            'Fix: a second, unstrained grating reads temperature',
          ],
        },
      },
      { say: 'That last line is the mistake that fools beginners. Warm the bridge by five degrees in the sun and the sensor reports false strain.' },
      { say: 'So engineers bond one grating to the steel and leave a second one loose beside it. The loose one sees only temperature. Subtract its shift.' },
      {
        check: {
          ask: 'Your strain grating shifts +150 pm. A loose grating beside it shifts +30 pm. What strain does the steel have, at 1.2 pm per με?',
          replies: ['100 με', '125 με', '150 με', '25 με'],
          right: 0,
          why: 'Take off the temperature part first: 150 − 30 = 120 pm from strain. Then 120 ÷ 1.2 = 100 με. Using the whole 150 pm would overstate it by a quarter.',
        },
      },
      { say: 'Bridges, dams and aircraft wings carry dozens of such gratings on one fiber, read by one instrument many times a second.' },
      {
        say: 'Now displays. Malus’s law: polarized light through a polarizer at angle θ passes I = I₀ cos²θ. An LCD pixel works by turning that angle.',
        board: {
          title: 'Malus’s law',
          lines: [
            'I = I₀ cos²θ',
            'θ = 0°: all · 45°: half · 60°: a quarter · 90°: none',
            'Unpolarized light through one polarizer: half',
            'An LCD pixel sets θ to set the brightness',
          ],
        },
      },
      {
        lab: {
          title: 'Malus’s law with a screen and a light meter',
          at: 0,
          intro: 'Come to the demonstration table. A white LCD panel glows here, and there is a polarizing sheet and a light meter on a stand.',
          steps: [
            {
              do: 'Read the bare panel with the light meter',
              see: 'The meter reads 400 lux. An LCD’s light already leaves polarized, from its front polarizer.',
            },
            {
              do: 'Put the sheet in front and turn it until brightest',
              see: 'The best reading is 360 lux. Even lined up, the sheet absorbs about a tenth of the light.',
            },
            {
              do: 'Turn the sheet 60° from the brightest angle',
              ask: 'Starting from 360 lux, what should the meter read at 60°?',
              replies: ['About 90 lux', 'About 180 lux', 'About 270 lux', 'About 0 lux'],
              right: 0,
              why: 'cos²60° = 0.25, so 360 × 0.25 = 90 lux. The meter reads 92, close. At 90° it falls to a few lux.',
            },
          ],
          record: 'In your own words: why do you take I₀ as the brightest reading through the sheet, not the bare panel’s 400 lux?',
          after: 'Measure your I₀ in the same setup as the rest. Otherwise the sheet’s own loss looks like a failure of the law.',
        },
      },
      { say: 'Two problems to finish. One from the bridge, one from the modulator. Watch the units: nanometers against picometers.' },
      {
        solve: {
          title: 'A sensor on a bridge',
          prompt: 'A grating bonded to a steel beam shifts by +0.30 nm. An unstrained grating beside it shifts by +0.06 nm. At 1.2 pm per microstrain, what is the strain in the beam? Answer in microstrain.',
          answer: 200,
          unit: 'με',
          accept: ['200 microstrain'],
          hints: [
            'Convert to picometers: 0.30 nm = 300 pm, 0.06 nm = 60 pm. Take off the temperature part.',
            '300 − 60 = 240 pm from strain. Divide by 1.2 pm per με.',
          ],
          solution: 'Strain shift = 300 − 60 = 240 pm. Strain = 240 ÷ 1.2 = 200 με, which is a stretch of 0.02%.',
          after: 'Two hundred microstrain is a real working load on structural steel. Engineers watch numbers like this every day.',
        },
      },
      {
        solve: {
          title: 'Modulator output',
          prompt: 'A Mach–Zehnder modulator has V_π = 6.0 V and P_in = 10 mW. Using P = P_in cos²(πV ÷ 2V_π), what is the output at V = 2.0 V? Answer in mW.',
          answer: 7.5,
          tolerance: 0.05,
          unit: 'mW',
          hints: [
            'The angle is πV ÷ 2V_π = π × 2 ÷ 12 = π/6, which is 30°.',
            'cos 30° = 0.866, and cos² = 0.75. Multiply by 10 mW.',
          ],
          solution: 'Angle = π × 2.0 ÷ (2 × 6.0) = π/6 = 30°. cos²30° = 0.75. P = 0.75 × 10 = 7.5 mW.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a fiber strain sensor need a second grating that is not stretched?',
          look: ['temperature', 'shift', 'strain', 'subtract', 'reference'],
          model: 'A grating’s wavelength moves with both strain and temperature, so a warm day looks like extra strain. The loose grating sees only the temperature, so you subtract its shift and what is left is the strain.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit you go to work: real clients, real data sheets, the standards and the safety of the trade.' },
    ],
    recap: [
      'A Mach–Zehnder gives P = P_in cos²(πV ÷ 2V_π); data links bias it at V_π ÷ 2.',
      'Extinction ratio = 10 log₁₀(P_one ÷ P_zero), in dB. A ratio of 100 is 20 dB.',
      'A Bragg grating shifts about 1.2 pm per με and 10 pm per °C at 1550 nm. Subtract a loose reference grating.',
      'Malus’s law I = I₀ cos²θ, with I₀ measured in the same setup. An LCD pixel works by turning θ.',
    ],
    words: [
      { term: 'quadrature', means: 'the bias point halfway up a modulator’s curve, where it is most linear' },
      { term: 'extinction ratio', means: 'the power of a one over the power of a zero, usually in dB' },
      { term: 'microstrain', means: 'a stretch of one part in a million, written με' },
      { term: 'temperature compensation', means: 'removing temperature’s effect from a sensor reading, often with a reference sensor' },
      { term: 'Malus’s law', means: 'I = I₀ cos²θ for polarized light through a polarizer at angle θ' },
    ],
    homework: {
      deed: 'Test Malus’s law on a screen with sunglasses and a phone light meter',
      how: '1) Get polarized sunglasses and a free light-meter app for your phone. Set a laptop or monitor screen (an LCD, not the phone you measure with) to plain white.\n2) Hold one lens flat against the phone’s light sensor or camera and face it to the screen. Turn the glasses and find the brightest reading (I₀).\n3) Turn the glasses about 30°, 45°, 60° and 90° from there (estimate the angle against a protractor drawn on paper) and record each reading.\n4) Make a table of measured ÷ I₀ beside cos²θ, and write one line on how well they agree. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9 (Unit 3 · On the Job)
  {
    id: 'opt302-9',
    title: 'Choosing a laser diode for a client',
    minutes: 14,
    goals: [
      'Read the key lines of a laser diode data sheet',
      'Pick a part with headroom, and name its safety class and handling rules',
      'Write a short recommendation email a client can act on',
    ],
    steps: [
      {
        say: 'A real request. Dana runs a small company that builds a bench instrument. It needs a red laser giving a steady 10 mW. Which diode should she buy?',
        board: {
          title: 'OPT 302 · Lesson 9: Choosing a laser diode for a client',
          lines: [
            'The case: a steady 10 mW of red light',
            'Two data sheets, side by side',
            'Headroom, heat and static',
            'The class and the rules for a product',
            'A recommendation email',
          ],
        },
      },
      { say: 'Data sheets look alike everywhere. The lines that matter: wavelength, maximum power, threshold current, slope efficiency and beam divergence.' },
      {
        say: 'Here are the two parts on Dana’s shortlist. Read them before we choose.',
        board: {
          title: 'The shortlist',
          lines: [
            'A: 638 nm, 40 mW max, I_th 35 mA, η_s 0.9 W/A',
            'B: 650 nm, 10 mW max, I_th 25 mA, η_s 0.6 W/A',
            'Both: beam 8° × 25°, elliptical',
            'Both: 0 to 50 °C case temperature',
          ],
        },
      },
      { say: 'Part B reaches 10 mW only at its absolute maximum. A part run at its limit ages fast and fails early. Engineers run lasers well below their maximum.' },
      { say: 'Part A at 10 mW is at a quarter of its rating. It will run cool and last. Its current: I = I_th + P ÷ η_s = 35 + 10 ÷ 0.9, about 46 mA.' },
      {
        check: {
          ask: 'Why not choose part B, which is rated exactly for 10 mW?',
          replies: ['It would run at its limit, with no headroom, and age fast', 'Its color is wrong for any use', 'Its threshold is too low to work', 'It costs more, always'],
          right: 0,
          why: 'Running at the absolute maximum leaves no room for aging, heat or a current spike. A part with headroom runs cooler and lasts much longer.',
        },
      },
      {
        say: 'The beam leaves a diode as an ellipse, wide one way and narrow the other. Dana will need a short lens to collimate it, often sold with the diode.',
      },
      {
        say: 'Two handling rules kill more diodes than anything else. Static: a spark you cannot feel can destroy one. Use a grounded wrist strap.',
        board: {
          title: 'Keeping a laser diode alive',
          lines: [
            'Static: wrist strap, grounded mat, shorted leads until fitted',
            'A constant-current driver with a slow start',
            'Never exceed the maximum current, even for a microsecond',
            'Heat: a heat sink, or a cooler for a steady color',
          ],
        },
      },
      { say: 'Spikes: one surge past the maximum can ruin the facet. Use a proper constant-current driver with a soft start, never a bare battery.' },
      { say: 'Heat moves the color too. A red diode drifts about a quarter of a nanometer per degree, and can hop modes. A small cooler holds it steady.' },
      {
        lab: {
          title: 'The light–current curve of a diode',
          at: 2,
          intro: 'Over to the laser bench. Goggles on. Priya has part A on a cooled mount with a driver and a power meter. We trace its curve.',
          steps: [
            {
              do: 'Raise the current slowly from zero to 30 mA',
              see: 'A faint red glow, under 0.1 mW. Below threshold the diode is only an LED.',
            },
            {
              do: 'Read the power at 40 mA and at 50 mA',
              see: 'The meter jumps: 4.4 mW at 40 mA and 13.4 mW at 50 mA. The spot on the card now speckles. It is lasing.',
            },
            {
              do: 'Work out the slope efficiency',
              ask: 'From those two readings, what is the slope efficiency?',
              replies: ['0.9 W/A', '0.27 W/A', '9 W/A', '0.09 W/A'],
              right: 0,
              why: 'Slope = (13.4 − 4.4) mW ÷ (50 − 40) mA = 9.0 mW ÷ 10 mA = 0.9 W/A. It matches the data sheet, so this part is sound.',
            },
          ],
          record: 'In your own words: how did you know where the threshold was?',
          after: 'Testing an incoming part against its data sheet is called incoming inspection. Good companies do it before parts go into a product.',
        },
      },
      {
        say: 'Now safety. Ten milliwatts of visible light is Class 3B: the direct beam can injure an eye. Dana’s instrument must keep the beam inside.',
      },
      {
        say: 'In the U.S., a laser product that is sold must meet FDA rules for laser products and carry its class label. The world standard is IEC 60825-1.',
        board: {
          title: 'Rules for a laser product',
          lines: [
            'U.S.: FDA rules for laser products (21 CFR 1040.10)',
            'Worldwide: IEC 60825-1, laser classes and labels',
            'Enclose the beam, add an interlock: the product can be Class 1',
            'Get a compliance expert to confirm before selling',
          ],
        },
      },
      {
        check: {
          ask: 'Dana wants her instrument rated Class 1 even with a 10 mW diode inside. How?',
          replies: ['Enclose the beam fully, with an interlock on the cover', 'Use a weaker label', 'Paint the diode black', 'Put a Class 1 sticker on the case'],
          right: 0,
          why: 'A product’s class depends on what can reach a person in use. A sealed beam path with an interlock that cuts the laser when opened can make the product Class 1.',
        },
      },
      {
        solve: {
          title: 'The driver setting',
          prompt: 'Part A has a threshold of 35 mA and a slope efficiency of 0.9 W/A. Using P = η_s (I − I_th), what current gives 10 mW? Answer in mA.',
          answer: 46.1,
          tolerance: 0.3,
          unit: 'mA',
          hints: [
            'Solve for I: I = I_th + P ÷ η_s. Note 0.9 W/A is the same as 0.9 mW/mA.',
            '10 mW ÷ 0.9 mW/mA = 11.1 mA. Add the threshold.',
          ],
          solution: 'I = 35 mA + 10 mW ÷ 0.9 mW/mA = 35 + 11.1 = 46.1 mA. Set the driver’s limit a little above this, and well below the part’s maximum current.',
        },
      },
      {
        note: {
          prompt: 'Before you write to Dana, list the three facts from today she must hear, in the order you will tell her.',
          example: 'Part A, because it runs at a quarter of its rating. Drive it at about 46 mA. It is Class 3B, so the beam must be enclosed.',
        },
      },
      { say: 'Now the result goes to Dana. A good recommendation email is short: the choice first, the reason, the numbers, then the next step.' },
      {
        code: {
          kind: 'write',
          title: 'A recommendation email to Dana',
          prompt: 'Rewrite this draft. Open with a greeting to Dana and the choice (part A, 638 nm). Give the drive current (46 mA), say it is Class 3B and must be enclosed, and end with a next step.',
          starter: 'Hi. I looked at some lasers and I think maybe the second one could work, or the first one. They both seem fine probably. Let me know.',
          tests: [
            { name: 'greets Dana', uses: '^(Hi|Hello|Dear) Dana', flags: 'i' },
            { name: 'names part A and 638 nm', uses: 'part A[^.]*638 ?nm|638 ?nm[^.]*part A', flags: 'i' },
            { name: 'gives the drive current', uses: '46 ?mA' },
            { name: 'names the safety class', uses: 'Class 3B' },
            { name: 'says the beam must be enclosed', uses: 'enclos', flags: 'i' },
            { name: 'no hedging words', lacks: 'maybe|probably|I think', flags: 'i' },
            { name: 'four to eight sentences', sentences: [4, 8] },
            { name: '50 to 140 words', words: [50, 140] },
          ],
          hints: [
            'Start: "Hi Dana, I recommend part A, the 638 nm diode."',
            'Then why: it gives 10 mW at a quarter of its rating, at about 46 mA, while part B would run at its limit.',
            'Close with safety (Class 3B, enclose the beam with an interlock) and a next step, such as ordering two to test.',
          ],
          solution: 'Hi Dana, I recommend part A, the 638 nm diode. It gives your 10 mW at about 46 mA, a quarter of its rating, so it will run cool and last. Part B would have to run at its absolute maximum, and it would age fast. At 10 mW the beam is Class 3B, so the instrument must keep it enclosed with an interlock on the cover. I suggest we order two of part A and test them on the bench next week.',
          review: 'A strong email gives the choice in the first sentence, the reason with numbers (10 mW, 46 mA, headroom), the safety class and the enclosure, and a concrete next step. It is short and does not hedge.',
          after: 'Choice first, reason, numbers, safety, next step. A busy client can act on that in one read.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, a job in the field: a fiber technician tests a new link in an office building and must decide whether it passes.' },
    ],
    recap: [
      'Read a diode data sheet for wavelength, maximum power, threshold, slope efficiency and divergence.',
      'Choose a part with headroom. Drive current I = I_th + P ÷ η_s, set well below the maximum.',
      'Protect diodes from static and current spikes with a strap and a soft-start constant-current driver.',
      'Visible 5–500 mW is Class 3B. In the U.S. laser products follow FDA rules; enclosing the beam can make a product Class 1.',
    ],
    words: [
      { term: 'data sheet', means: 'the maker’s document of a part’s ratings, typical values and limits' },
      { term: 'headroom', means: 'the gap between how hard a part is run and its maximum rating' },
      { term: 'slope efficiency', means: 'the extra light power per extra amp above threshold, in W/A' },
      { term: 'constant-current driver', means: 'a supply that holds a laser diode’s current steady and starts it gently' },
      { term: 'ESD', means: 'electrostatic discharge, a static spark that can destroy a laser diode' },
      { term: 'incoming inspection', means: 'testing parts against their data sheets before they are used' },
      { term: 'IEC 60825-1', means: 'the international standard for laser product safety and classes' },
    ],
    homework: {
      deed: 'Compare two real laser diode data sheets and write a recommendation',
      how: '1) On a laser maker’s or parts distributor’s site, find free data sheets for two red or infrared laser diodes. Do not buy or power one.\n2) In a table, copy each one’s wavelength, maximum power, threshold current, slope efficiency and beam divergence.\n3) For a target of 5 mW, compute each one’s drive current with I = I_th + P ÷ η_s, and how far below its maximum power it runs.\n4) Write a five-sentence recommendation email to an imagined client, choice first, with the class it would fall in. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'opt302-10',
    title: 'Testing a fiber link in an office building',
    minutes: 14,
    goals: [
      'Work out a link’s allowed loss from the standard’s numbers',
      'Use a power meter, an inspection scope and an OTDR the way technicians do',
      'Write a pass or fail test record, and stay safe around fiber',
    ],
    steps: [
      {
        say: 'Today you are a fiber technician. A company has new multimode fiber between two floors. Before they pay the installer, you test it.',
        board: {
          title: 'OPT 302 · Lesson 10: Testing a fiber link in an office building',
          lines: [
            'The case: 150 m of OM4 fiber, panel to panel',
            'The loss the standard allows',
            'Tier 1: light source and power meter',
            'Inspect before you connect',
            'The OTDR, and the test record',
          ],
        },
      },
      { say: 'Safety first. Never look into a fiber end or a connector, even if you think it is dark. Telecom light is invisible and can still hurt your eye.' },
      { say: 'And the glass. Cut fiber ends are tiny, sharp shards. Wear safety glasses, work on a dark mat, bin every scrap, and never eat at the bench.' },
      {
        say: 'Pass or fail is not your opinion. It comes from a standard. In the U.S., cabling in buildings follows the TIA-568 family. It gives a loss allowance.',
        board: {
          title: 'The loss allowance (TIA-568, multimode)',
          lines: [
            'Fiber: 3.0 dB/km at 850 nm',
            'Each mated connector pair: 0.75 dB',
            'Each splice: 0.3 dB',
            'Allowed = fiber + connectors + splices',
            'Check which edition your contract names',
          ],
        },
      },
      { say: 'This link: 150 m at 850 nm and a connector pair at each panel, no splices. Allowed: 0.15 × 3.0 = 0.45 dB, plus 2 × 0.75 = 1.5 dB. Total 1.95 dB.' },
      {
        check: {
          ask: 'You measure 1.4 dB on this link, whose allowance is 1.95 dB. What do you record?',
          replies: ['Pass, with 0.55 dB to spare', 'Fail, because any loss is too much', 'Pass only if it is under 0.45 dB', 'You cannot tell without an OTDR'],
          right: 0,
          why: 'The measured loss is below the allowance, so the link passes. The standard sets the limit; a Tier 1 power meter test is the basic proof.',
        },
      },
      { say: 'Tier 1 testing uses a light source and a power meter. Set a reference with test cords, connect the link, and read the loss, as you did in lesson 7.' },
      {
        say: 'Most failures are dirt. One speck of dust on a 50 μm core blocks light, and can scratch the glass when connectors mate.',
        board: {
          title: 'Inspect before you connect',
          lines: [
            'Look at every end face with a scope',
            'Dirty? Clean it: dry cleaner first',
            'Look again: cleaning can smear',
            'Only then connect and measure',
          ],
        },
      },
      {
        lab: {
          title: 'A link that fails, then passes',
          at: 1,
          intro: 'To the optical table. Ellis has wired up a copy of the office link: two panels and 150 m of OM4 fiber on a spool.',
          steps: [
            {
              do: 'Measure the link’s loss with the source and meter',
              see: 'It reads 2.6 dB at 850 nm. That is over the 1.95 dB allowance. The link fails as it stands.',
            },
            {
              do: 'Look at each connector end with the inspection scope',
              see: 'One end face shows a dark smudge across the core, like a fingerprint. The other ends are clean.',
            },
            {
              do: 'Clean it with a one-click cleaner and inspect again',
              see: 'The end face is clear now. Ellis says: always look again after cleaning, since a cleaner can smear instead of lift.',
            },
            {
              do: 'Measure the loss again',
              ask: 'It now reads 1.2 dB. What do you record?',
              replies: ['Pass, after cleaning one connector', 'Fail, because it failed once', 'Pass, and leave out the first reading', 'Replace the whole cable'],
              right: 0,
              why: 'It passes now, but an honest record keeps both readings and says what was done: one connector cleaned. Hiding a first failure is falsifying a record.',
            },
          ],
          record: 'In your own words: why inspect a connector both before and after cleaning it?',
          after: 'Dirt causes most fiber faults in the field. A two-dollar habit, inspect and clean, saves a truck roll.',
        },
      },
      {
        say: 'Tier 2 adds an OTDR. It sends pulses in and times the faint light scattered back. It draws the link as a trace, distance along the bottom.',
        board: {
          title: 'Reading an OTDR trace',
          lines: [
            'A falling straight line: the fiber’s own loss',
            'A spike: a reflective connector',
            'A step down: a splice or a tight bend',
            'Distance d = c t ÷ (2 n), t the round-trip time',
          ],
        },
      },
      { say: 'The OTDR finds where a fault is. A sudden step 80 meters in, under a floor, shows the installer where to look, instead of replacing everything.' },
      {
        check: {
          ask: 'An OTDR trace shows a big step down halfway along a link, where no splice should be. What is most likely?',
          replies: ['A tight bend or a crushed cable at that spot', 'The laser is too bright', 'The far end is dirty', 'The fiber is the wrong color'],
          right: 0,
          why: 'An unexpected loss step without a reflection usually means a bend or a crush. The trace gives its distance, so the installer can find it.',
        },
      },
      {
        solve: {
          title: 'Where is the fault?',
          prompt: 'An OTDR sees a step 2.0 μs after the pulse leaves (round trip). The fiber’s group index is 1.47. Using d = c t ÷ (2n) with c = 3.00×10⁸ m/s, how far along is the fault? Answer in meters.',
          answer: 204,
          tolerance: 1,
          unit: 'm',
          hints: [
            'c × t = 3.00×10⁸ × 2.0×10⁻⁶ = 600 m.',
            'Divide by 2n = 2.94.',
          ],
          solution: 'd = (3.00×10⁸ × 2.0×10⁻⁶) ÷ (2 × 1.47) = 600 ÷ 2.94 = 204 m. The factor 2 is because the light goes there and back; n because light is slower in glass.',
        },
      },
      {
        solve: {
          title: 'The allowance for a longer link',
          prompt: 'A multimode link at 850 nm is 300 m long, with 2 mated connector pairs and 1 splice. Using 3.0 dB/km, 0.75 dB per pair and 0.3 dB per splice, what is the allowed loss? Answer in dB.',
          answer: 2.7,
          tolerance: 0.02,
          unit: 'dB',
          hints: [
            'Fiber: 0.300 km × 3.0 dB/km = 0.9 dB.',
            'Add 2 × 0.75 = 1.5 dB and one splice, 0.3 dB.',
          ],
          solution: 'Allowed = 0.9 + 1.5 + 0.3 = 2.7 dB. A measured loss at or below 2.7 dB passes.',
        },
      },
      { say: 'The job ends with a test record for each link: name, date, tester, reference method and wavelength.' },
      { say: 'Then the limit, the reading, and pass or fail. Anyone can repeat your test from that line, years later.' },
      {
        note: {
          prompt: 'Write the test record line for the office link, as you would hand it to the client.',
          example: 'Link F2-F3-01, OM4, 150 m. 850 nm, one-cord reference. Limit 1.95 dB. First 2.6 dB, fail; cleaned panel 2 connector; retest 1.2 dB, pass. Tester: me.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you design the other end of a link: a receiver for a customer, where gain and speed pull against each other.' },
    ],
    recap: [
      'Never look into a fiber; telecom light is invisible. Handle glass shards with glasses, a mat and a bin.',
      'Allowed loss = fiber dB/km × length + 0.75 dB per connector pair + 0.3 dB per splice (TIA-568, multimode).',
      'Inspect before you connect: dirt causes most faults. Clean, inspect again, then measure.',
      'An OTDR places faults at d = c t ÷ 2n. Record every reading honestly, including first failures.',
    ],
    words: [
      { term: 'OM4', means: 'a grade of 50 μm multimode fiber made for fast links at 850 nm' },
      { term: 'TIA-568', means: 'the U.S. family of standards for building cabling, with fiber loss limits' },
      { term: 'mated connector pair', means: 'two fiber connectors joined in an adapter, counted as one loss' },
      { term: 'inspection scope', means: 'a small microscope for looking at a connector’s end face' },
      { term: 'OTDR', means: 'optical time-domain reflectometer, which maps a fiber’s loss along its length' },
      { term: 'Tier 1 test', means: 'a basic loss test with a light source and power meter' },
      { term: 'test record', means: 'the written result of a link test, with method, limit, reading and pass or fail' },
    ],
    homework: {
      deed: 'Write a one-page fiber test report for three made-up links',
      how: '1) In a document or spreadsheet, make a test report with columns: link name, fiber type, length, connector pairs, splices, wavelength, allowed loss, measured loss, pass or fail, notes.\n2) Fill in three links: 150 m with 2 pairs (measured 1.4 dB), 300 m with 2 pairs and 1 splice (3.1 dB), 90 m with 4 pairs (2.5 dB). Use 3.0 dB/km, 0.75 dB a pair, 0.3 dB a splice.\n3) Mark each pass or fail and write one line on what you would check first on any failure.\n4) Skim the Fiber Optic Association’s free reference guide on testing to compare your format. Save the report.',
      link: 'https://www.thefoa.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'opt302-11',
    title: 'Designing a light receiver for a product',
    minutes: 14,
    goals: [
      'Size a photodiode’s load for enough signal and enough speed',
      'Explain the trade between gain and bandwidth, and how to escape it',
      'Hand off a receiver design with its numbers and its limits',
    ],
    steps: [
      {
        say: 'A new request. Sam, a product manager, wants an infrared beam sensor for a factory door. It must react within 1 μs and give at least 0.5 V.',
        board: {
          title: 'OPT 302 · Lesson 11: Designing a light receiver for a product',
          lines: [
            'The case: a 940 nm beam sensor',
            'Signal: 5 μW reaches the detector',
            'Needs: at least 0.5 V, rise time under 1 μs',
            'The trade: gain against speed',
          ],
        },
      },
      { say: 'Pick the detector first. At 940 nm, silicon works and is cheap. A small silicon PIN photodiode gives about 0.6 A/W there.' },
      { say: 'The current: 0.6 A/W × 5 μW = 3 μA. The simplest receiver sends that current through a load resistor R. The voltage is I × R.' },
      {
        say: 'To get 0.5 V from 3 μA you need R = 0.5 ÷ 3×10⁻⁶, about 167 kΩ. Easy. But there is a catch, and it is the heart of today.',
        board: {
          title: 'Gain against speed',
          lines: [
            'Signal: V = I × R',
            'Bandwidth: f = 1 ÷ (2π R C)',
            'Rise time ≈ 0.35 ÷ f',
            'Bigger R: more volts, but slower',
          ],
        },
      },
      { say: 'The photodiode has capacitance, a tiny capacitor across it. With the load R it makes an RC filter: the output cannot change faster than RC allows.' },
      { say: 'With R = 167 kΩ and C = 20 pF, f = 1 ÷ (2π × 167 kΩ × 20 pF), about 48 kHz. The rise time is 0.35 ÷ 48 kHz, about 7 μs. Too slow for Sam.' },
      {
        check: {
          ask: 'You double the load resistor to get twice the voltage. What happens to the bandwidth?',
          replies: ['It halves', 'It doubles', 'It stays the same', 'It drops to zero'],
          right: 0,
          why: 'f = 1 ÷ (2π R C), so doubling R halves the bandwidth. More gain from a bigger resistor always costs speed.',
        },
      },
      { say: 'Write that on your bench in big letters. Gain times bandwidth is roughly fixed for a given diode and circuit.' },
      {
        say: 'Three ways out. Reverse-bias the diode, so its capacitance drops. Pick a smaller diode. Or use a small R and an amplifier after it.',
        board: {
          title: 'Escaping the trade',
          lines: [
            'Reverse bias: lower C, faster',
            'Smaller active area: lower C, but less light caught',
            'Small R, then a voltage gain stage',
            'Example: 33 kΩ, 10 pF: about 480 kHz',
          ],
        },
      },
      {
        lab: {
          title: 'Watching gain fight speed',
          at: 1,
          intro: 'To the optical table. Ellis has an infrared LED flashing a square wave onto a silicon photodiode, read on an oscilloscope.',
          steps: [
            {
              do: 'Use the 1 MΩ load with no bias',
              see: 'A big signal, but the square wave is a row of slow shark fins. The edges take tens of microseconds.',
            },
            {
              do: 'Switch to a 10 kΩ load',
              see: 'The edges are sharp now, but the signal is a hundred times smaller.',
            },
            {
              do: 'Keep 10 kΩ and add 5 V of reverse bias',
              ask: 'With reverse bias the capacitance falls. What do you expect to see?',
              replies: ['Faster edges at about the same height', 'A bigger signal with slower edges', 'No signal at all', 'The wave turns upside down'],
              right: 0,
              why: 'The signal is I × R, so its height is unchanged. Lower C means a smaller RC, so the edges get faster still.',
            },
          ],
          record: 'In your own words: why did the 1 MΩ load make the square wave look like shark fins?',
          after: 'Every receiver designer fights this trade. Now you have seen it on a screen, not just in an equation.',
        },
      },
      {
        say: 'Now the real factory. Sunlight and lamps add far more than 5 μW. Two fixes: an infrared-pass filter that blocks visible light, and a pulsed LED.',
        board: {
          title: 'Beating the sunlight',
          lines: [
            'A filter that blocks visible, passes 940 nm',
            'Pulse the LED at a set rate',
            'The receiver passes only that rate',
            'Steady light is ignored',
          ],
        },
      },
      { say: 'Pulse the LED at a set rate and the receiver passes only changes at that rate. Steady lamp light is ignored. Remote controls do this, near 38 kHz.' },
      {
        check: {
          ask: 'The sensor works on the bench but false-triggers by a sunny window. What is the best first fix?',
          replies: ['Pulse the LED and filter for that rate, behind a visible-blocking filter', 'Turn the LED up as far as it goes', 'Use a bigger load resistor', 'Paint the window'],
          right: 0,
          why: 'Sunlight is strong but steady. A pulsed source and a receiver tuned to its rate, behind a filter that blocks visible light, ignores it. More LED power alone wastes energy.',
        },
      },
      {
        say: 'One duty of care: infrared LEDs are not lasers, but bright ones still have an eye-safety standard, IEC 62471. Your design should note it for Sam.',
      },
      {
        solve: {
          title: 'The receiver’s bandwidth',
          prompt: 'A reverse-biased photodiode has 15 pF of capacitance and a 10 kΩ load. Using f = 1 ÷ (2πRC), what is the bandwidth? Answer in MHz.',
          answer: 1.06,
          tolerance: 0.02,
          unit: 'MHz',
          hints: [
            'RC = 10×10³ Ω × 15×10⁻¹² F = 1.5×10⁻⁷ s.',
            'f = 1 ÷ (2π × 1.5×10⁻⁷).',
          ],
          solution: 'RC = 1.5×10⁻⁷ s. f = 1 ÷ (6.283 × 1.5×10⁻⁷) = 1.06×10⁶ Hz, about 1.06 MHz. Rise time ≈ 0.35 ÷ 1.06 MHz = 0.33 μs, fast enough for Sam.',
        },
      },
      {
        solve: {
          title: 'Gain after the fast front end',
          prompt: 'With the 10 kΩ load, 3 μA of photocurrent gives V = I × R. How much voltage gain must the next amplifier add to reach 0.5 V? Round to a whole number.',
          answer: 17,
          unit: '×',
          hints: [
            'V = 3×10⁻⁶ A × 10×10³ Ω = 0.03 V.',
            'Gain = 0.5 ÷ 0.03 = 16.7. Round up, since you need at least 0.5 V.',
          ],
          solution: 'Front end: 3 μA × 10 kΩ = 30 mV. Gain needed = 0.5 ÷ 0.030 = 16.7, so at least 17. A single op-amp stage does this easily at 1 MHz.',
        },
      },
      {
        explain: {
          ask: 'Sam is not an engineer. In your own words, explain why you used a small resistor and an amplifier instead of one big resistor.',
          look: ['speed', 'slow', 'capacitance', 'resistor', 'amplifier'],
          model: 'One big resistor gives plenty of voltage, but with the diode’s capacitance it makes the sensor too slow, about 7 microseconds instead of under one. A small resistor keeps it fast, and a cheap amplifier after it brings the signal back up to half a volt.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: lidar. A robot maker asks you how far their laser can see, and whether it is safe to sell.' },
    ],
    recap: [
      'Photocurrent I = R × P; a load resistor gives V = I × R. At 940 nm, silicon gives about 0.6 A/W.',
      'Bandwidth f = 1 ÷ (2πRC) and rise time ≈ 0.35 ÷ f. A bigger load means more volts but less speed.',
      'Escape the trade with reverse bias, a smaller diode, or a small load followed by a gain stage.',
      'Beat ambient light with a pulsed source, a receiver tuned to its rate, and a filter that blocks visible light.',
    ],
    words: [
      { term: 'load resistor', means: 'a resistor that turns a photodiode’s current into a voltage, V = I R' },
      { term: 'capacitance', means: 'a photodiode’s ability to store charge; with the load it limits speed' },
      { term: 'bandwidth', means: 'the highest frequency a receiver passes well, f = 1 ÷ (2πRC) for a simple load' },
      { term: 'rise time', means: 'how long the output takes to go from 10% to 90% of a step, about 0.35 ÷ f' },
      { term: 'reverse bias', means: 'a voltage across the diode against its forward direction, which lowers capacitance' },
      { term: 'ambient light', means: 'unwanted light from the sun and lamps that reaches a sensor' },
    ],
    homework: {
      deed: 'See a remote’s infrared LED with your phone and write a receiver spec',
      how: '1) Point a TV remote at your phone’s camera and press a button. Many phone cameras (often the front one) show the infrared LED flashing. Take a photo or short video.\n2) Look up the receiver module family remotes use (they work near 38 kHz) and note in two lines why a pulsed signal beats room light.\n3) Write a half-page spec for Sam’s sensor: wavelength, detector, load, bandwidth, gain stage, filter, and the rule that the LED meets IEC 62471. Save both.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'opt302-12',
    title: 'Lidar for a robot maker: range and eye safety',
    minutes: 14,
    goals: [
      'Turn a pulse’s round-trip time into range, and its width into resolution',
      'Compare 905 nm and 1550 nm lidar and say why eye safety drives the choice',
      'Answer a customer honestly about range, class and limits',
    ],
    steps: [
      {
        say: 'Last case of the unit. Lee builds delivery robots and asks two things: how far can our lidar see, and is it safe to sell near people?',
        board: {
          title: 'OPT 302 · Lesson 12: Lidar for a robot maker',
          lines: [
            'Time of flight: range from a pulse’s trip',
            'Range resolution from pulse width',
            '905 nm or 1550 nm?',
            'Class 1, and an honest range claim',
          ],
        },
      },
      { say: 'Lidar sends a short laser pulse and times the echo. Light goes out and back, so the range is half the trip: d = c t ÷ 2.' },
      {
        say: 'Light covers about 30 cm in a nanosecond. So each nanosecond of round trip is 15 cm of range. A 400 ns echo means a target 60 m away.',
        board: {
          title: 'Time of flight',
          lines: [
            'd = c t ÷ 2 (round trip)',
            '1 ns of round trip ≈ 15 cm of range',
            '400 ns: 60 m',
            'Resolution Δd = c τ ÷ 2, τ the pulse width',
            '4 ns pulse: 0.6 m',
          ],
        },
      },
      { say: 'Two targets closer than half a pulse length blur into one echo. That is range resolution: shorter pulses tell nearer things apart.' },
      {
        check: {
          ask: 'An echo returns 200 ns after the pulse leaves. How far is the target?',
          replies: ['30 m', '60 m', '15 m', '200 m'],
          right: 0,
          why: 'd = c t ÷ 2 = 3×10⁸ × 200×10⁻⁹ ÷ 2 = 30 m. Forgetting the 2 gives 60 m, the commonest lidar slip.',
        },
      },
      { say: 'Phones use the same idea at short range. Some phones have a small lidar for focusing and measuring rooms.' },
      {
        lab: {
          title: 'Timing an echo',
          at: 2,
          intro: 'Over to the laser bench. Priya has a Class 1 pulsed 905 nm lidar module, a white target on a rail and an oscilloscope.',
          steps: [
            {
              do: 'Put the target at 3.0 m and read the delay',
              see: 'On the scope the echo sits 20 ns after the outgoing pulse. That is 3×10⁸ × 20 ns ÷ 2 = 3.0 m.',
            },
            {
              do: 'Move the target to 4.5 m',
              ask: 'Where should the echo appear now?',
              replies: ['At 30 ns', 'At 45 ns', 'At 20 ns', 'At 15 ns'],
              right: 0,
              why: 'Each meter of range is 6.7 ns of round trip. 4.5 m gives 4.5 × 2 ÷ 3×10⁸ = 30 ns. The scope agrees.',
            },
            {
              do: 'Swap the white card for a dark gray one',
              see: 'The echo is in the same place but about a fifth as tall. Dark targets return less light, so they are seen at shorter range.',
            },
          ],
          record: 'In your own words: why does a lidar’s range depend on what the target is made of?',
          after: 'That is why an honest data sheet gives range for a stated reflectivity, often 10%, not for a white wall.',
        },
      },
      { say: 'For a target bigger than the beam, the echo falls with the square of range. Twice as far, a quarter of the light. That sets the maximum range.' },
      {
        say: 'Now the color. Many lidars use 905 nm: cheap silicon detectors work. But 905 nm reaches the retina, so the eye-safe power limit is low.',
        board: {
          title: '905 nm or 1550 nm?',
          lines: [
            '905 nm: silicon detectors, low cost, reaches the retina',
            '1550 nm: absorbed in the front of the eye',
            '1550 nm: far higher eye-safe power, longer range',
            '1550 nm: needs InGaAs detectors, costs more',
          ],
        },
      },
      { say: 'At 1550 nm, water in the front of the eye absorbs the light before it can be focused on the retina. Much more power is eye-safe, so range grows.' },
      {
        check: {
          ask: 'Why can a 1550 nm lidar use far more pulse power than a 905 nm lidar and stay eye-safe?',
          replies: ['The front of the eye absorbs 1550 nm before it reaches the retina', 'Its photons carry more energy', 'People cannot see red light', 'It is a weaker kind of laser'],
          right: 0,
          why: 'Light near 1550 nm is absorbed in the cornea and the eye’s fluid, so it is not focused into a tiny spot on the retina. Its photons carry less energy than 905 nm ones, not more.',
        },
      },
      {
        say: 'Lee’s robots work near people, so the lidar must be Class 1: safe in all normal use. In the U.S. that falls under FDA laser product rules.',
        board: {
          title: 'What to tell Lee',
          lines: [
            'Class 1 under IEC 60825-1, labeled',
            'Range at a stated reflectivity, often 10%',
            'Conditions: sunlight, rain, dark targets',
            'Ask the vendor for its certification',
          ],
        },
      },
      { say: 'Many laser products sold in the U.S. are certified to IEC 60825-1 under an FDA notice. Ask the lidar vendor for its class label and certification.' },
      { say: 'And be honest. Quote range with its conditions: target reflectivity, sunlight, rain. A range claim for a white wall on a cloudy day misleads a buyer.' },
      {
        solve: {
          title: 'Range from an echo',
          prompt: 'A lidar echo returns 533 ns after the pulse leaves. Using d = c t ÷ 2 and c = 3.00×10⁸ m/s, how far is the target? Answer in meters.',
          answer: 80,
          tolerance: 0.5,
          unit: 'm',
          hints: [
            'c × t = 3.00×10⁸ × 533×10⁻⁹ ≈ 160 m. That is the round trip.',
            'Halve it.',
          ],
          solution: 'd = 3.00×10⁸ × 533×10⁻⁹ ÷ 2 = 159.9 ÷ 2 ≈ 80 m.',
        },
      },
      {
        solve: {
          title: 'Telling two things apart',
          prompt: 'Lee’s lidar uses 5.0 ns pulses. Using Δd = c τ ÷ 2, how close can two objects be along the beam and still give two echoes? Answer in meters.',
          answer: 0.75,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'c × τ = 3.00×10⁸ × 5.0×10⁻⁹ = 1.5 m.',
            'Halve it, because the light goes out and back.',
          ],
          solution: 'Δd = 3.00×10⁸ × 5.0×10⁻⁹ ÷ 2 = 0.75 m. A box 0.5 m in front of a wall would blur into the wall’s echo.',
        },
      },
      {
        note: {
          prompt: 'Write the three-sentence reply to Lee: the range with its conditions, the class needed, and one question to ask the lidar vendor.',
          example: 'At 10% reflectivity in daylight, expect about 40 m. The unit must be Class 1 under IEC 60825-1, labeled for the U.S. market. Ask the vendor for its certification and its range test conditions.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the work cases. Next unit is yours: one real project, built at home, measured and written up for a portfolio.' },
    ],
    recap: [
      'Time of flight: d = c t ÷ 2, about 15 cm per nanosecond of round trip. Resolution Δd = c τ ÷ 2.',
      'An extended target’s echo falls with range squared, and dark targets return less, so quote range with reflectivity.',
      '905 nm uses cheap silicon but has a low eye-safe limit; 1550 nm allows more power but needs InGaAs.',
      'Lidar near people must be Class 1. In the U.S. laser products follow FDA rules; ask vendors for certification.',
    ],
    words: [
      { term: 'lidar', means: 'light detection and ranging: measuring distance by timing laser pulses' },
      { term: 'time of flight', means: 'the time a pulse takes to reach a target and return' },
      { term: 'range resolution', means: 'the closest two objects can be along the beam and still be told apart' },
      { term: 'reflectivity', means: 'the share of light a surface sends back; range is quoted at a stated value' },
      { term: 'eye-safe wavelength', means: 'light, such as 1550 nm, absorbed before it reaches the retina' },
      { term: 'Class 1', means: 'a laser product safe in all normal use, required for most consumer devices' },
    ],
    homework: {
      deed: 'Compare two real lidar data sheets and write a reply to a customer',
      how: '1) Find free data sheets or spec pages for two lidar units from makers’ sites: one at 905 nm and one at 1550 nm if you can.\n2) Copy into a table: wavelength, laser class, maximum range, and the reflectivity and conditions that range is quoted at.\n3) Compute the round-trip time for each one’s maximum range with t = 2d ÷ c.\n4) Write a five-sentence email to an imagined robot maker comparing them honestly, conditions included. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13 (Unit 4 · Your Project)
  {
    id: 'opt302-13',
    title: 'Project: plan a spectrometer you can build',
    minutes: 14,
    goals: [
      'Plan a cardboard spectrometer with a DVD grating and a phone camera',
      'Predict where known lamp lines will fall, and what each light source should show',
      'Set the success rule and the safety rules before you build',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four sittings you build a spectrometer from a box, a piece of DVD and your phone, then measure real light with it.',
        board: {
          title: 'OPT 302 · Lesson 13: Project: plan a spectrometer you can build',
          lines: [
            'Project: a phone spectrometer you calibrate yourself',
            '13: plan it · 14: build and measure',
            '15: check and improve · 16: finish and show it',
            'You keep the instrument and the report',
          ],
        },
      },
      { say: 'Why this project? It uses the whole course. LEDs, lasers and lamps each have a fingerprint in their spectrum, and you know why.' },
      {
        say: 'The parts are cheap. A small box, a recordable DVD, black tape, a slit made of two card edges, and the phone you already own.',
        board: {
          title: 'Parts and tools',
          lines: [
            'A cereal box or shoebox, black inside',
            'A piece of an old DVD-R: the grating',
            'A slit: two card or foil edges, about 0.5 mm apart',
            'Tape, sturdy scissors, a ruler, your phone',
            'Free software: ImageJ, or a spreadsheet',
          ],
        },
      },
      { say: 'A DVD’s tracks are 0.74 μm apart, about 1350 lines per millimeter. That makes it a good grating, finer than a CD’s 1.6 μm tracks.' },
      {
        say: 'Light through the slit hits the DVD piece and spreads by color. The grating equation tells you where: d sin θ = m λ. Use the first order, m = 1.',
        board: {
          title: 'Predictions with a DVD (d = 0.74 μm)',
          lines: [
            'sin θ = λ ÷ d',
            '436 nm blue: θ ≈ 36°',
            '546 nm green: θ ≈ 48°',
            '611 nm red: θ ≈ 56°',
            'So: mount the phone at about 45–50°',
          ],
        },
      },
      {
        check: {
          ask: 'You use a CD (d = 1.6 μm) instead of a DVD. What happens to the spread of colors?',
          replies: ['It is smaller: colors bend less and sit closer together', 'It is larger', 'It does not change', 'Only red light comes through'],
          right: 0,
          why: 'sin θ = λ ÷ d, so a bigger d means smaller angles: green bends about 20°, not 48°. The colors bunch up, so a DVD spreads them better.',
        },
      },
      { say: 'A DVD-R works best: once its layers are peeled apart, the clear half carries the tracks with nothing shiny behind them.' },
      { say: 'Calibration is what makes this an instrument and not a toy. A fluorescent lamp has mercury lines at known places: 436 nm and 546 nm are bright.' },
      { say: 'Its phosphor adds a sharp red line near 611 nm. Calibrate with two lines, and keep the third to check yourself. That is honest testing.' },
      {
        say: 'Now predict what each source shows, so the measurement can prove you right or wrong.',
        board: {
          title: 'What you expect to see',
          lines: [
            'Fluorescent lamp: sharp lines, 436, 546, 611 nm',
            'White LED: a blue spike near 450 nm, a broad yellow hump',
            'Red LED: one peak near 630 nm, about 20 nm wide',
            'Red laser pointer: one very narrow line near 650 nm',
          ],
        },
      },
      {
        check: {
          ask: 'Why should a white LED show a blue spike and a broad hump, not three neat lines?',
          replies: ['A blue LED chip lights a yellow phosphor, which glows over a wide band', 'It contains mercury', 'It is a laser', 'White light has no spectrum'],
          right: 0,
          why: 'Most white LEDs are a blue chip under a phosphor coat. The blue chip makes the spike; the phosphor turns part of it into a broad yellow glow.',
        },
      },
      {
        say: 'The safety rules go at the top of your plan. Never point it at the Sun. Cut the disc with scissors, away from your face: old discs can crack sharp.',
      },
      { say: 'For the laser, use only a pointer labeled Class 2 or 3R. Shine it onto a white card and measure the spot on the card. Never look into the beam.' },
      {
        lab: {
          title: 'A first look through a grating',
          at: 0,
          intro: 'Come to the demonstration table. There is a fluorescent lamp, a white LED lamp and a piece of DVD in a holder. Look before you plan.',
          steps: [
            {
              do: 'Look at the fluorescent lamp through the DVD piece',
              see: 'Separate bright lines: a violet-blue, a strong green, a yellow-orange pair and a red. Between them it is nearly dark.',
            },
            {
              do: 'Now look at the white LED lamp the same way',
              ask: 'What do you see?',
              replies: ['A blue band, then a smooth spread from green to red', 'The same sharp lines as the lamp', 'Only one green line', 'Nothing at all'],
              right: 0,
              why: 'The blue chip gives a narrow blue band; the phosphor gives a continuous glow across green, yellow and red. No mercury, no sharp lines.',
            },
            {
              do: 'Tilt the DVD piece slowly while you watch the green line',
              see: 'The whole pattern swings sideways as you tilt. The angle matters, so your phone and grating must be fixed in place.',
            },
          ],
          record: 'In your own words: how will the fluorescent lamp’s lines let you turn camera pixels into nanometers?',
          after: 'Two light sources, two kinds of spectrum. Your instrument will put numbers on both.',
        },
      },
      {
        solve: {
          title: 'Where the green line falls',
          prompt: 'A DVD grating has d = 0.74 μm. At what first-order angle does the 546 nm mercury line appear? Use sin θ = λ ÷ d. Answer in degrees.',
          answer: 47.6,
          tolerance: 0.5,
          unit: '°',
          hints: [
            'Use the same units: 546 nm = 0.546 μm. sin θ = 0.546 ÷ 0.74.',
            'sin θ = 0.738. Take the inverse sine.',
          ],
          solution: 'sin θ = 0.546 ÷ 0.74 = 0.738, so θ = 47.6°. Mount the camera near this angle and the green line falls near the middle of the picture.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your plan, in a paragraph',
          prompt: 'Rewrite this vague plan. Name the spectrometer and the DVD grating in the first sentence, the calibration lines (436 and 546 nm), the 611 nm check, and the success rule (within 5 nm).',
          starter: 'I am going to make some kind of light thing and look at colors. Maybe I will try a CD or something. I will see what happens and hopefully it works.',
          tests: [
            { name: 'the first sentence names the spectrometer and the DVD', uses: '^[^.!?]*(spectrometer[^.!?]*DVD|DVD[^.!?]*spectrometer)', flags: 'i' },
            { name: 'names the two calibration lines', uses: '436[^.]*546', flags: 'i' },
            { name: 'names the 611 nm check line', uses: '611' },
            { name: 'gives the success rule, within 5 nm', uses: '5 ?nm' },
            { name: 'drops the vague words', lacks: 'maybe|hopefully|something|some kind', flags: 'i' },
            { name: 'three to seven sentences', sentences: [3, 7] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Start with the build: "I will build a phone spectrometer from a box and a DVD grating."',
            'Then calibration: the fluorescent lamp’s 436 nm and 546 nm lines turn pixels into nanometers.',
            'End with the check and the rule: the 611 nm line must read within 5 nm.',
          ],
          solution: 'I will build a phone spectrometer from a small box, a slit and a piece of DVD as the grating. I will calibrate it with a fluorescent lamp’s mercury lines at 436 nm and 546 nm. Then I will check it on the lamp’s red line at 611 nm, which I keep out of the calibration. It succeeds if that line reads within 5 nm. Finally I will measure a white LED, a red LED and a red laser pointer.',
          review: 'A strong plan names the instrument and the DVD grating first, says which lines calibrate it and which line checks it, and sets a number for success. It lists the sources to be measured.',
          after: 'A plan with a check line kept back is a plan that can fail honestly. That is what makes the result worth something.',
        },
      },
      {
        note: {
          prompt: 'Write three things that could make your wavelengths come out wrong, before you build anything.',
          example: 'The phone moves between pictures. The slit is too wide and blurs lines. The camera’s auto exposure clips the bright green line.',
        },
      },
      { pause: PAUSE },
      { say: 'Gather the parts this week and write your plan page. Next sitting you build it, calibrate it and take your first real spectra.' },
    ],
    recap: [
      'A DVD has tracks 0.74 μm apart; sin θ = λ ÷ d puts green 546 nm light near 48° in first order.',
      'Calibrate with two known lamp lines (436 and 546 nm) and keep a third (611 nm) to check yourself.',
      'Predict each spectrum first: lamp lines, a white LED’s spike and hump, an LED’s 20 nm peak, a laser’s narrow line.',
      'Never aim it at the Sun, cut discs with care, and use only a Class 2 or 3R pointer shone on a card.',
    ],
    words: [
      { term: 'spectrometer', means: 'an instrument that spreads light by wavelength and measures how much of each there is' },
      { term: 'spectrum', means: 'how a light source’s power is spread across wavelengths' },
      { term: 'calibration', means: 'matching an instrument’s readings to known values, here pixels to nanometers' },
      { term: 'emission line', means: 'a narrow, bright wavelength given off by atoms, such as mercury’s 546 nm' },
      { term: 'phosphor', means: 'a coating that absorbs light of one color and glows in others' },
      { term: 'check line', means: 'a known line kept out of the calibration and used to test it' },
    ],
    homework: {
      deed: 'Write your spectrometer plan page and gather the parts',
      how: '1) Collect a small box, a recordable DVD you no longer need, black tape, card and sturdy scissors.\n2) Find a fluorescent light you may photograph: a tube or a twisty bulb at home, school, a library or a store. Note where.\n3) Write your plan page: the goal, the predicted angles, the calibration and check lines, the four sources, the success rule (within 5 nm) and the safety rules at the top.\n4) Skim Public Lab’s free spectrometry pages for build photos. Save your plan. It is page one of your report.',
      link: 'https://publiclab.org/wiki/spectrometry',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'opt302-14',
    title: 'Project: build it, calibrate it, measure',
    minutes: 14,
    goals: [
      'Build the spectrometer so its slit, grating and phone stay fixed',
      'Turn pixel positions into wavelengths with a two-line calibration',
      'Record the spectra of three sources with locked camera settings',
    ],
    steps: [
      {
        say: 'Today you build and measure. The rule of the day: nothing moves once you calibrate. Move the phone, and you must calibrate again.',
        board: {
          title: 'OPT 302 · Lesson 14: Project: build it, calibrate it, measure',
          lines: [
            'Build: slit, grating, phone, all fixed',
            'Lock the camera: exposure, focus, white balance',
            'Calibrate with 436 and 546 nm',
            'Measure: white LED, red LED, laser spot',
          ],
        },
      },
      { say: 'The slit goes at one end of the box: two edges of card or foil, parallel, about half a millimeter apart. Narrower is sharper, but dimmer.' },
      { say: 'The DVD piece goes at the other end, its tracks running parallel to the slit. Tape the phone so its lens looks through it at about 48°.' },
      {
        say: 'Peel the DVD-R’s two plastic layers apart first, at the edge. The clear layer, once the dye is wiped off, is your grating.',
        board: {
          title: 'Build order',
          lines: [
            '1. Black the inside of the box',
            '2. Cut the slit window and tape the two edges',
            '3. Mount the DVD piece at the far end',
            '4. Tape the phone in place, test, then never move it',
          ],
        },
      },
      {
        say: 'Phones try to help, and here that hurts. Auto exposure clips bright lines, auto white balance shifts colors. Lock exposure and focus before shooting.',
        board: {
          title: 'Camera settings',
          lines: [
            'Tap and hold to lock exposure and focus',
            'Turn the exposure down until no line is white',
            'Same settings for every photo of a source',
            'Use the main camera, no zoom, no filters',
          ],
        },
      },
      {
        check: {
          ask: 'In your photo, the green line is pure white in its middle. What is wrong, and what do you do?',
          replies: ['It is saturated: lower the exposure until it is no longer clipped', 'Nothing; white means bright', 'The grating is upside down', 'The lamp is broken'],
          right: 0,
          why: 'A clipped line has lost its true height and shape, and its peak is hard to find. Lower the exposure until the brightest line stays just below full scale.',
        },
      },
      {
        say: 'Now calibrate. In a free program such as ImageJ, draw a line along the spectrum and plot its brightness. Note the pixel of each peak.',
        board: {
          title: 'Two-line calibration, worked',
          lines: [
            '436 nm at pixel 210 · 546 nm at pixel 430',
            'Scale = (546 − 436) ÷ (430 − 210) = 0.5 nm per pixel',
            'λ = 436 + 0.5 × (pixel − 210)',
            'Pixel 560: λ = 436 + 0.5 × 350 = 611 nm',
          ],
        },
      },
      { say: 'This straight line is an approximation, since the angle goes as a sine. Over a narrow band it is good to a few nanometers. Lesson 15 tests that.' },
      {
        lab: {
          title: 'Calibrating at the optical table',
          at: 1,
          intro: 'To the optical table. Ellis has a fluorescent lamp in a holder and a phone spectrometer like yours, taped down. We calibrate it together.',
          steps: [
            {
              do: 'Lock exposure on the green line and take a photo',
              see: 'Sharp lines on black: violet, blue, a bright green, a yellow pair and red. None of them is clipped.',
            },
            {
              do: 'Plot the brightness and find the peak pixels',
              see: 'The blue peak is at pixel 188 and the green at pixel 408.',
            },
            {
              do: 'Work out the scale',
              ask: 'What is the scale in nanometers per pixel?',
              replies: ['0.5 nm per pixel', '2.0 nm per pixel', '0.25 nm per pixel', '110 nm per pixel'],
              right: 0,
              why: '(546 − 436) ÷ (408 − 188) = 110 ÷ 220 = 0.5 nm per pixel. A different phone or angle gives a different scale, which is why each instrument is calibrated.',
            },
          ],
          record: 'In your own words: what would happen to your calibration if the phone slipped a little after this photo?',
          after: 'Calibrated. Now every pixel on this setup has a wavelength, as long as nothing moves.',
        },
      },
      { say: 'Now the sources, without moving anything. Change only the exposure if you must, never the phone. Take three photos of each source.' },
      { say: 'For the laser: shine a Class 2 or 3R pointer on a white card by the slit, so scattered light enters. Never aim the beam into the box or at an eye.' },
      {
        check: {
          ask: 'Why take three photos of each source instead of one?',
          replies: ['So you can average them and see how much the reading varies', 'Because phones need warming up', 'To fill the memory card', 'One photo is never allowed'],
          right: 0,
          why: 'Repeats show the scatter in your readings. Their average is better than one, and their spread tells you the uncertainty you will report.',
        },
      },
      { say: 'A darkened room helps too. Stray light from a window adds a gray glow that hides weak lines.' },
      {
        say: 'Keep a log as you go: date, setup, exposure, file name and peak pixel of each photo. A log turns pictures into data that someone else can check.',
      },
      {
        solve: {
          title: 'A peak in nanometers',
          prompt: 'Your calibration is λ = 436 + 0.5 × (pixel − 210), in nm. Your red LED’s peak is at pixel 598. What is its peak wavelength? Answer in nm.',
          answer: 630,
          unit: 'nm',
          hints: [
            'Pixel − 210 = 598 − 210 = 388.',
            '0.5 × 388 = 194. Add 436.',
          ],
          solution: 'λ = 436 + 0.5 × (598 − 210) = 436 + 194 = 630 nm, a typical red LED.',
        },
      },
      {
        solve: {
          title: 'A new calibration',
          prompt: 'On a friend’s setup, 436 nm is at pixel 150 and 546 nm at pixel 590. What is the scale in nanometers per pixel?',
          answer: 0.25,
          tolerance: 0.005,
          unit: 'nm per pixel',
          hints: [
            'Scale = (546 − 436) ÷ (590 − 150).',
            '110 ÷ 440.',
          ],
          solution: 'Scale = 110 nm ÷ 440 pixels = 0.25 nm per pixel. More pixels per nanometer: a finer scale, though the slit still limits how sharp lines are.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a two-line calibration turn a pixel number into a wavelength?',
          look: ['known', 'lines', 'pixels', 'scale', 'nanometers'],
          model: 'Two lamp lines have known wavelengths. Their pixel positions give a scale, nanometers per pixel. For any other peak, count the pixels from a known line, multiply by the scale and add it to that line’s wavelength.',
        },
      },
      { pause: PAUSE },
      { say: 'Bring your photos and your log. Next sitting you check the calibration against the 611 nm line, find your errors and improve the build.' },
    ],
    recap: [
      'Fix the slit, grating and phone, then never move them. Lock exposure, focus and white balance.',
      'A clipped line hides its peak: lower the exposure until the brightest line is just under full scale.',
      'Two-line calibration: scale = Δλ ÷ Δpixel, then λ = λ₁ + scale × (pixel − pixel₁).',
      'Take three photos of each source and keep a log. The laser: only a Class 2 or 3R pointer, shone on a card.',
    ],
    words: [
      { term: 'slit', means: 'a narrow opening that lets in a thin line of light, setting how sharp lines appear' },
      { term: 'saturation', means: 'a pixel at full scale; a clipped line has lost its true shape' },
      { term: 'brightness profile', means: 'a plot of brightness along a line across the spectrum photo' },
      { term: 'peak pixel', means: 'the pixel where a line is brightest, used to find its wavelength' },
      { term: 'lab log', means: 'a dated record of setup, settings, files and readings, kept as you work' },
    ],
    homework: {
      deed: 'Build the spectrometer, calibrate it and photograph three light sources',
      how: '1) Build the box as in the lesson: black inside, slit at one end, DVD piece at the other, phone taped at about 48°.\n2) Lock the camera’s exposure and focus. Photograph a fluorescent light, three times, with no line clipped.\n3) In ImageJ (free) or by zooming in and noting pixel positions, find the 436 and 546 nm peaks and work out your scale.\n4) Without moving the phone, photograph a white LED, a red LED and a Class 2 or 3R laser spot on white card, three times each. Keep a log with every file name and peak pixel.',
      link: 'https://imagej.net/ij/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'opt302-15',
    title: 'Project: check your numbers and improve it',
    minutes: 14,
    goals: [
      'Test the calibration on a line kept out of it and report the error',
      'Tell your instrument’s blur apart from a source’s real width',
      'Make one improvement and measure whether it helped',
    ],
    steps: [
      {
        say: 'Today you find out how good your instrument is. A measurement without a check is a guess with decimals. We check, then improve one thing.',
        board: {
          title: 'OPT 302 · Lesson 15: Project: check your numbers and improve it',
          lines: [
            'The check line: 611 nm',
            'Repeat readings and their spread',
            'Your blur, or the source’s width?',
            'One improvement, measured',
          ],
        },
      },
      { say: 'Find the red phosphor line in your lamp photos. You did not use it to calibrate, so it is a fair test. Turn its pixel into nanometers.' },
      {
        say: 'Say it reads 614 nm. The error is 614 − 611 = 3 nm, about half a percent. Your plan said within 5 nm, so the instrument passes its own test.',
        board: {
          title: 'The check, worked',
          lines: [
            'Known: 611 nm · measured: 614 nm',
            'Error: +3 nm, 0.5%',
            'Success rule: within 5 nm: pass',
            'Outside the calibration band, expect more error',
          ],
        },
      },
      { say: 'Why any error at all? Your straight-line calibration ignores the sine in the grating equation, and peaks are found to a pixel or two.' },
      {
        check: {
          ask: 'Your check line reads 9 nm off, outside your 5 nm rule. What is the honest next step?',
          replies: ['Report the failure, look for the cause, fix it and test again', 'Use 611 nm in the calibration so it fits', 'Change the success rule to 10 nm', 'Leave the check line out of the report'],
          right: 0,
          why: 'A check that fails is useful: it shows a real problem. Folding the check line into the calibration or moving the goal after the fact hides it.',
        },
      },
      { say: 'Write the check result in your log now, pass or fail, with the date. It goes into your report unchanged.' },
      {
        say: 'Next, repeats. Your three red LED readings might be 632, 634 and 630 nm. The mean is 632 nm. Half the spread, ±2 nm, is a fair uncertainty.',
        board: {
          title: 'Reporting a peak',
          lines: [
            'Readings: 632, 634, 630 nm',
            'Mean: 632 nm',
            'Uncertainty: half the range, ±2 nm',
            'Band gap: 1240 ÷ 632 ≈ 1.96 eV',
          ],
        },
      },
      { say: 'Now widths. Your laser line probably looks about 5 nm wide. A real laser pointer’s line is far narrower. What you see is your slit’s blur.' },
      { say: 'So a line’s measured width is at least your instrument’s resolution. The red LED looked about 25 nm wide; its true width may be closer to 20.' },
      {
        lab: {
          title: 'Your build against a lab spectrometer',
          at: 1,
          intro: 'To the optical table. Ellis has a commercial spectrometer on a fiber. We measure the same red LED and laser on it and on a phone build.',
          steps: [
            {
              do: 'Measure the red LED on both',
              see: 'Lab instrument: peak 631 nm, width 18 nm. Phone build: peak 634 nm, width 25 nm.',
            },
            {
              do: 'Measure the laser spot on both',
              see: 'Lab instrument: 650 nm, width under 1 nm, at its limit. Phone build: 652 nm, width about 6 nm.',
            },
            {
              do: 'Compare the widths',
              ask: 'What is the phone build’s resolution, roughly?',
              replies: ['About 6 nm, the width it gives a very narrow line', 'About 25 nm, the LED’s width', 'Under 1 nm', 'It has no limit'],
              right: 0,
              why: 'A source much narrower than the instrument shows the instrument’s own blur. The laser reads about 6 nm wide, so that is the build’s resolution.',
            },
          ],
          record: 'In your own words: why does a narrow laser line tell you about your instrument rather than about the laser?',
          after: 'Engineers do exactly this: measure a source narrower than the instrument to learn the instrument’s resolution.',
        },
      },
      {
        say: 'Now improve one thing, and only one, so you know what helped.',
        board: {
          title: 'One improvement, your choice',
          lines: [
            'A narrower slit: sharper lines, less light',
            'A three-line fit: corrects the bend of the sine',
            'A firmer mount: no drift between photos',
            'Measure before and after',
          ],
        },
      },
      { say: 'Pick the one your check pointed to. If lines were blurred, the slit. If the error grew toward red, the fit.' },
      { say: 'Measure again after the change: the laser’s width and the check line’s error. Write before and after side by side. That is evidence, not a feeling.' },
      {
        check: {
          ask: 'You narrow the slit from 0.5 mm to 0.2 mm. What should happen?',
          replies: ['Lines get sharper but dimmer, so you may need more exposure', 'Lines get wider and brighter', 'The wavelengths change', 'Nothing changes'],
          right: 0,
          why: 'A narrower slit makes each line’s image narrower, improving resolution, but lets in less light. Raise the exposure, still without clipping.',
        },
      },
      {
        solve: {
          title: 'The check line’s error',
          prompt: 'Your check line is the 611 nm phosphor line. After your improvement it reads 612.5 nm. What is the error as a percentage of 611 nm? Give two decimal places.',
          answer: 0.25,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Error = 612.5 − 611 = 1.5 nm.',
            'Percent = 1.5 ÷ 611 × 100.',
          ],
          solution: 'Error = 1.5 nm. 1.5 ÷ 611 × 100 = 0.25%. Down from 3 nm before: the improvement worked, and you can show it.',
        },
      },
      {
        solve: {
          title: 'A band gap from your LED',
          prompt: 'Your red LED peaks at 632 nm. Using E (eV) ≈ 1240 ÷ λ (nm), what photon energy, close to its band gap, does that give? Answer in eV to two decimals.',
          answer: 1.96,
          tolerance: 0.01,
          unit: 'eV',
          hints: [
            'E ≈ 1240 ÷ 632.',
            '1240 ÷ 632 = 1.962.',
          ],
          solution: 'E = 1240 ÷ 632 = 1.96 eV. With ±2 nm on the peak, that is about ±0.006 eV, so 1.96 ± 0.01 eV. Typical of an AlGaInP red LED.',
        },
      },
      {
        note: {
          prompt: 'Write your before-and-after table: the check line’s error and the laser’s width, before and after your one improvement.',
          example: 'Before: 611 line read 614 (+3 nm); laser 6 nm wide. After narrower slit: 612.5 (+1.5 nm); laser 4 nm wide.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting you finish: a one-page report, a figure, and the words to put this on a résumé and talk about it in an interview.' },
    ],
    recap: [
      'Test the calibration on a line kept out of it; report the error in nm and percent, pass or fail honestly.',
      'Repeat readings: report the mean, with half the range as a simple uncertainty.',
      'A very narrow line, like a laser’s, shows your instrument’s resolution, not the source’s width.',
      'Change one thing at a time and measure before and after, so you know what helped.',
    ],
    words: [
      { term: 'resolution', means: 'the narrowest line width an instrument can show, set mostly by its slit' },
      { term: 'error', means: 'the difference between a measured value and the known true value' },
      { term: 'uncertainty', means: 'how far a reported value could reasonably be off, from the spread of repeats' },
      { term: 'mean', means: 'the average of repeated readings' },
      { term: 'line width', means: 'how wide a spectral peak is, often measured at half its height' },
    ],
    homework: {
      deed: 'Check your spectrometer on the 611 nm line and test one improvement',
      how: '1) From your lamp photos, find the 611 nm line’s pixel and turn it into a wavelength with your calibration. Record the error.\n2) Average your three readings for each source and give half the range as the uncertainty. Work out your red LED’s photon energy from 1240 ÷ λ.\n3) Measure the laser line’s width in nm: that is your resolution.\n4) Make one change (a narrower slit, a firmer mount or a three-line fit), redo the check and the laser width, and write a before-and-after table. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'opt302-16',
    title: 'Project: finish it, show it and name it',
    minutes: 14,
    goals: [
      'Write a one-page report with a labeled figure and honest uncertainties',
      'Describe the project in one résumé line and a short interview answer',
      'Choose what to learn next in photonics',
    ],
    steps: [
      {
        say: 'Last sitting. You have an instrument and data. Today you turn them into something other people can read in two minutes and trust.',
        board: {
          title: 'OPT 302 · Lesson 16: Project: finish it, show it and name it',
          lines: [
            'A one-page report',
            'A figure with labeled axes',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A one-page report has five parts, in this order. Keep each short. A reader should get the main result from the first two lines.',
        board: {
          title: 'The one-page report',
          lines: [
            '1. Goal and result, in two sentences',
            '2. Method: the build and the calibration',
            '3. Results: a table, values with uncertainty',
            '4. Check: the 611 nm line and the resolution',
            '5. Improvements and what you would do next',
          ],
        },
      },
      { say: 'Results go in a table: source, peak wavelength, uncertainty, width, and a note. Red LED: 632 ± 2 nm, about 25 nm wide, 1.96 eV.' },
      {
        say: 'Add one figure: brightness against wavelength, with the axis in nanometers, not pixels. Label known lines. Add a photo of the build.',
      },
      {
        check: {
          ask: 'Which result line belongs in a professional report?',
          replies: ['Red LED peak: 632 ± 2 nm (3 readings)', 'Red LED peak: 632.1847 nm', 'Red LED: really red, looked great', 'Red LED peak: about 600-something'],
          right: 0,
          why: 'A value with its uncertainty and how many readings it came from can be trusted and checked. Extra decimals pretend to precision your instrument does not have.',
        },
      },
      {
        say: 'Be plain about limits. Your resolution was about 5 nm, so a line narrower than that looks 5 nm wide. Saying so makes your report stronger, not weaker.',
      },
      {
        say: 'Now name it. On a résumé, one line: a strong verb, what you built, and a number that shows how well it worked.',
        board: {
          title: 'A résumé line',
          lines: [
            'Built and calibrated a DVD-grating phone spectrometer;',
            'measured LED and laser spectra to ±3 nm,',
            'checked against a known lamp line',
            'Verb · what · how well · how you know',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Include the check that once failed, and your fix.' },
      { say: 'Put the report, the figure and a build photo in a portfolio: a free web page, a shared folder or a printed binder.' },
      {
        check: {
          ask: 'An interviewer asks about a problem you hit. Which answer serves you best?',
          replies: ['My check line read 3 nm off; I narrowed the slit and cut it to 1.5 nm', 'Nothing went wrong at all', 'The DVD was bad, so I gave up on that part', 'I do not remember'],
          right: 0,
          why: 'A specific problem, a specific fix and a measured result shows how you work. Interviewers trust an honest, measured story more than a perfect one.',
        },
      },
      { say: 'Practice that answer out loud. A minute is about 150 words: long enough for the story, short enough to keep attention.' },
      {
        say: 'What next? OPT 303 designs whole optical systems. Learning Python to plot and fit your data is worth it for any lab job.',
        board: {
          title: 'Where this leads',
          lines: [
            'Next class: OPT 303, optical systems design',
            'Skill: Python for plotting and fitting data',
            'Jobs: photonics or laser technician, fiber technician',
            'Jobs: optical, photonics or test engineer',
            'Join a student chapter of Optica or SPIE',
          ],
        },
      },
      { say: 'Fiber technicians often earn a certification, such as the Fiber Optic Association’s CFOT. Optica and SPIE offer student groups and job boards.' },
      {
        lab: {
          title: 'Presenting at the optical table',
          at: 1,
          intro: 'Bring your report to the optical table. Ellis plays a hiring manager and gives you one minute to show your project.',
          steps: [
            {
              do: 'Show your figure and say the main result',
              see: 'Ellis looks at the axis first. In nanometers, with the lamp lines labeled, it reads at a glance. He nods.',
            },
            {
              do: 'Answer his question about accuracy',
              ask: 'Ellis asks, “How do you know it is right?” What do you answer?',
              replies: ['A lamp line I kept out of the calibration read within 1.5 nm', 'It looked right to me', 'The phone is new, so it is accurate', 'The DVD was brand new'],
              right: 0,
              why: 'Accuracy is shown by a check against a known value that was not used to set the instrument up. That one sentence answers the question.',
            },
            {
              do: 'Hand him the one-page report',
              see: 'He reads the first two lines, glances at the table, and asks to keep a copy. The first two lines did the work.',
            },
          ],
          record: 'In your own words: what one fact about your project would you want a hiring manager to remember?',
          after: 'A minute, a figure and a check. That is how engineers show work every day.',
        },
      },
      {
        solve: {
          title: 'The final number',
          prompt: 'Your laser pointer’s line read 652, 650 and 651 nm in three photos. What is the mean you report? Answer in nm.',
          answer: 651,
          unit: 'nm',
          hints: [
            'Add the three readings: 652 + 650 + 651.',
            '1953 ÷ 3.',
          ],
          solution: 'Mean = (652 + 650 + 651) ÷ 3 = 1953 ÷ 3 = 651 nm. Half the range is ±1 nm, so you report 651 ± 1 nm, while noting the resolution of about 5 nm.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your résumé line',
          prompt: 'Rewrite this weak résumé line as one sentence. Start with a strong verb, name the spectrometer and the DVD grating, give the accuracy in nm, and say how you checked it.',
          starter: 'Responsible for doing a project with light and some colors for a class.',
          tests: [
            { name: 'starts with a strong verb', uses: '^(Built|Designed|Constructed|Developed|Created)\\b' },
            { name: 'names the spectrometer', uses: 'spectrometer', flags: 'i' },
            { name: 'names the DVD grating', uses: 'DVD' },
            { name: 'gives the accuracy in nm', uses: '\\d(\\.\\d)? ?nm' },
            { name: 'says how it was checked', uses: 'check|verif|test', flags: 'i' },
            { name: 'drops "responsible for"', lacks: 'responsible for', flags: 'i' },
            { name: 'one sentence', sentences: [1, 1] },
            { name: '12 to 35 words', words: [12, 35] },
          ],
          hints: [
            'Begin with "Built and calibrated".',
            'Say what: a phone spectrometer with a DVD grating. Then how well: to within 2 nm.',
            'End with how you know: checked against a known fluorescent lamp line.',
          ],
          solution: 'Built and calibrated a phone spectrometer with a DVD grating, measuring LED and laser peaks to within 2 nm, checked against a known fluorescent lamp line.',
          review: 'A strong résumé line starts with an action verb, names the instrument, gives a number for how well it worked and says how that was verified, in one sentence.',
          after: 'One line, one number, one proof. A reader remembers that.',
        },
      },
      {
        explain: {
          ask: 'In your own words, give your one-minute interview answer: what you built, a problem you hit, how you fixed it and the result.',
          look: ['built', 'calibrated', 'problem', 'fixed', 'nm'],
          model: 'I built a spectrometer from a box, a DVD and my phone, and calibrated it with two fluorescent lamp lines. A third line I kept back read 3 nm off. I narrowed the slit and the error fell to 1.5 nm. Then I measured LEDs and a laser, and found my resolution was about 5 nm.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course. You can make light, detect it, send it and measure it, and you have an instrument and a report to prove it. Well done.' },
    ],
    recap: [
      'A one-page report: goal and result, method, a results table with uncertainties, the check, and improvements.',
      'A figure needs its axis in nanometers, with known lines labeled. State your resolution plainly.',
      'A résumé line: verb, what you built, how well, how you know. In interviews, tell a problem and its measured fix.',
      'Next: OPT 303, Python for data, and paths to technician and engineering jobs in photonics.',
    ],
    words: [
      { term: 'technical report', means: 'a short document giving a goal, method, results with uncertainty and conclusions' },
      { term: 'figure', means: 'a labeled chart or picture in a report, with units on its axes' },
      { term: 'portfolio', means: 'a collection of your finished projects, with photos and reports, to show employers' },
      { term: 'STAR answer', means: 'an interview story told as situation, task, action and result' },
      { term: 'CFOT', means: 'Certified Fiber Optic Technician, a common entry certification from the Fiber Optic Association' },
    ],
    homework: {
      deed: 'Finish your one-page spectrometer report and send it to someone for feedback',
      how: '1) Write the one-page report: goal and result, method, results table with uncertainties, the 611 nm check and resolution, and your improvement.\n2) Make one figure with wavelength in nm on the axis and the known lines labeled, and add a photo of the build.\n3) Write your résumé line and practice your one-minute story out loud once, recording it on your phone.\n4) Send the report to a teacher, friend or mentor and ask for one thing to improve. Save the report, the recording and their reply.',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'What does a laser need that an ordinary lamp does not, so that light grows as it passes through the medium?',
    replies: ['A very hot filament', 'A population inversion', 'Less light overall', 'A bigger bulb'],
    right: 1,
    why: 'Only when more atoms are in the upper level than the lower does stimulated emission beat absorption. A pump creates that inversion, and mirrors feed the growing light back.',
  },
  {
    ask: 'A laser emits 532 nm photons. Using E(eV) ≈ 1240 ÷ λ(nm), what is the energy of each photon?',
    replies: ['0.43 eV', '1.17 eV', '2.33 eV', '6.6 eV'],
    right: 2,
    why: '1240 ÷ 532 = 2.33 eV. Green photons carry more energy than the red photons near 1.9 eV and the infrared ones near 1.2 eV.',
  },
  {
    ask: 'A laser cavity is 0.30 m long. What is the spacing between its allowed longitudinal modes, c ÷ (2L)?',
    replies: ['500 MHz', '1.0 GHz', '100 MHz', '250 MHz'],
    right: 0,
    why: '(3.0×10⁸ m/s) ÷ (2 × 0.30 m) = 5.0×10⁸ Hz = 500 MHz. A shorter cavity pushes the modes farther apart.',
  },
  {
    ask: 'A semiconductor has a band gap of 2.4 eV. About what color does an LED made from it emit?',
    replies: ['Infrared, 1300 nm', 'Red, 650 nm', 'Ultraviolet, 300 nm', 'Green, 517 nm'],
    right: 3,
    why: 'λ ≈ 1240 ÷ 2.4 = 517 nm, which is green. A smaller gap gives longer wavelengths, a larger gap shorter ones.',
  },
  {
    ask: 'You raise the current in a laser diode from zero. Where does the light become coherent and sharply brighter?',
    replies: ['Immediately, at any current', 'At the threshold current', 'Only at the maximum current', 'Never, since only gas lasers lase'],
    right: 1,
    why: 'Below threshold the diode is only an LED. Above threshold, stimulated emission wins and output climbs steeply with a narrow spectrum.',
  },
  {
    ask: 'A photodiode has responsivity 0.6 A/W. How much current flows with 50 μW of light?',
    replies: ['83 μA', '0.6 μA', '50 μA', '30 μA'],
    right: 3,
    why: 'I = R × P = 0.6 A/W × 50 μW = 30 μA. Dividing instead of multiplying gives the wrong 83 μA; the units tell you which way to go.',
  },
  {
    ask: 'A fiber has n_core = 1.46 and n_clad = 1.44. What is its numerical aperture?',
    replies: ['0.24', '0.02', '1.45', '0.05'],
    right: 0,
    why: 'NA = √(1.46² − 1.44²) = √(2.1316 − 2.0736) = √0.058 = 0.24. People often subtract the indexes and forget the squares and the root.',
  },
  {
    ask: 'A link launches 0 dBm into 80 km of fiber at 0.25 dB/km, with no other losses. What power arrives?',
    replies: ['−80 dBm', '+20 dBm', '−20 dBm', '−0.25 dBm'],
    right: 2,
    why: 'The loss is 0.25 × 80 = 20 dB, so the received power is 0 − 20 = −20 dBm, which is 10 μW. Decibel losses simply add.',
  },
  {
    ask: 'A Mach–Zehnder modulator has V_π = 5 V. At which voltage is its output dark?',
    replies: ['0 V', '2.5 V', '10 V', '5 V'],
    right: 3,
    why: 'The output is P_in cos²(πV ÷ 2V_π). It reaches zero when the phase difference is π, which happens at V = V_π = 5 V.',
  },
  {
    ask: 'A fiber Bragg grating has a period of 530 nm and n_eff = 1.46. Roughly what wavelength does it reflect, and what happens if it is stretched?',
    replies: ['774 nm; it shifts shorter', '1550 nm; it shifts longer', '1550 nm; it shifts shorter', '774 nm; it shifts longer'],
    right: 1,
    why: 'λ_B = 2 × 1.46 × 530 nm = 1548 nm. Stretching lengthens the period, so the reflected wavelength moves to longer values.',
  },
  // ── Units 2–4 ──
  {
    ask: 'A 2.0 mW laser emits at 532 nm (2.33 eV a photon, 3.73×10⁻¹⁹ J). About how many photons does it send each second?',
    replies: ['5.4×10¹⁵', '5.4×10¹²', '1.9×10¹⁸', '2.3×10¹⁵'],
    right: 0,
    why: 'N = P ÷ E = 0.0020 W ÷ 3.73×10⁻¹⁹ J ≈ 5.4×10¹⁵ photons a second. Work the energy in joules, not electron-volts.',
  },
  {
    ask: 'A customer needs a detector for 1550 nm fiber light. Which material should you choose?',
    replies: ['Silicon', 'A visible-light phototransistor', 'InGaAs', 'Any photodiode; they all see 1550 nm'],
    right: 2,
    why: 'A 1550 nm photon carries 0.80 eV, less than silicon’s 1.12 eV band gap, so silicon cannot absorb it. InGaAs, with a gap near 0.75 eV, is the telecom standard.',
  },
  {
    ask: 'A link launches +1 dBm. Its losses total 18 dB and the receiver needs −24 dBm. What is the margin?',
    replies: ['−17 dB', '7 dB', '43 dB', '7 dBm'],
    right: 1,
    why: 'Received = 1 − 18 = −17 dBm. Margin = −17 − (−24) = 7 dB. A margin is a ratio, so it is in dB, not dBm.',
  },
  {
    ask: 'A fiber Bragg strain sensor reads a larger shift on a hot afternoon, with no extra load. What is the standard fix?',
    replies: ['Use a brighter light source', 'Recalibrate it every morning', 'Replace it with a stiffer fiber', 'Add an unstrained reference grating and subtract its shift'],
    right: 3,
    why: 'A grating’s wavelength moves with temperature as well as strain. A loose grating beside it sees only the temperature; subtracting its shift leaves the strain.',
  },
  {
    ask: 'A laser diode has I_th = 30 mA and slope efficiency 0.8 W/A. What output power does it give at 55 mA?',
    replies: ['20 mW', '44 mW', '24 mW', '0.8 mW'],
    right: 0,
    why: 'P = η_s (I − I_th) = 0.8 mW/mA × 25 mA = 20 mW. Only the current above threshold makes laser light.',
  },
  {
    ask: 'A fiber link fails its loss test by 0.6 dB. What should a technician do first?',
    replies: ['Replace the whole cable run', 'Record it as a pass if it is close', 'Inspect the connector end faces, clean, inspect again and retest', 'Turn up the light source'],
    right: 2,
    why: 'Dirty connectors cause most fiber faults. Inspect, clean, inspect again, then measure, and record both the first failure and the retest honestly.',
  },
  {
    ask: 'A photodiode with 20 pF of capacitance drives a 100 kΩ load. About what is the bandwidth, f = 1 ÷ (2πRC)?',
    replies: ['8 MHz', '800 Hz', '2 MHz', '80 kHz'],
    right: 3,
    why: 'RC = 100×10³ × 20×10⁻¹² = 2×10⁻⁶ s. f = 1 ÷ (2π × 2×10⁻⁶) ≈ 80 kHz. A bigger load gives more signal but less bandwidth.',
  },
  {
    ask: 'A lidar echo returns 1.0 μs after the pulse is sent. How far away is the target?',
    replies: ['300 m', '150 m', '75 m', '1.0 km'],
    right: 1,
    why: 'd = c t ÷ 2 = 3×10⁸ × 1.0×10⁻⁶ ÷ 2 = 150 m. The light travels out and back, so the trip is halved.',
  },
  {
    ask: 'You calibrate a spectrometer with lines at 436 nm (pixel 200) and 546 nm (pixel 420). Where is a peak at pixel 300?',
    replies: ['486 nm', '500 nm', '461 nm', '536 nm'],
    right: 0,
    why: 'Scale = 110 nm ÷ 220 pixels = 0.5 nm per pixel. λ = 436 + 0.5 × (300 − 200) = 486 nm.',
  },
  {
    ask: 'Your phone spectrometer shows a laser pointer’s line as 5 nm wide. What does that width mostly tell you?',
    replies: ['The laser is a poor one', 'The laser’s color is unstable', 'The camera is saturated', 'Your instrument’s resolution, since the laser line is far narrower'],
    right: 3,
    why: 'A laser pointer’s line is well under 1 nm wide, so what you see is your slit and optics’ blur. A very narrow source measures an instrument’s resolution.',
  },
];
