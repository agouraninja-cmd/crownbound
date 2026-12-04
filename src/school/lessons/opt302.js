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
];
