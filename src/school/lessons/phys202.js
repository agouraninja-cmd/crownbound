// PHYS 202 — Modern Physics. Professor Caleb Osterhaus, the Tide Room (the Hall of
// Mathematics & Physics). Special relativity; the photon and the photoelectric effect;
// matter waves and the atom; nuclei, radioactivity and particle physics — the two great
// revisions of classical physics as they are taught in the second year, algebra and a
// little trig, no calculus (the full quantum theory is PHYS 302). SI units, with the
// electron-volt for atomic energies. Its stations: 0 the demonstration table (the light
// clock, the zinc plate and lamp, the spectrum tubes, the dice), 1 the dynamics track,
// 2 the ripple tank. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phys202-1',
    title: 'Special relativity: time, length and E = mc²',
    minutes: 14,
    goals: [
      'State the two postulates of special relativity',
      'Compute the Lorentz factor, time dilation and length contraction',
      'Use E = mc² to find the rest energy of a mass',
    ],
    steps: [
      {
        say: 'Welcome to Modern Physics. Around 1900 two things refused to fit the old rules. Today is the first: what happens when you go very fast.',
        board: {
          title: 'PHYS 202 · Lesson 1: Special relativity',
          lines: [
            'Two postulates, and one strange consequence',
            'Time dilation and length contraction',
            'The Lorentz factor γ',
            'E = mc²: mass is a store of energy',
          ],
        },
      },
      { say: 'Classical physics says speeds add. Throw a ball forward from a moving train and the ball goes faster. But light does not obey that rule.' },
      {
        say: 'Einstein in 1905 started from two simple statements and followed them wherever they went. Everything strange in relativity comes from these two.',
        board: {
          title: 'The two postulates',
          lines: [
            '1. The laws of physics are the same in every inertial frame',
            '   (any frame moving at constant velocity)',
            '2. Light in vacuum travels at c = 3.00 × 10⁸ m/s',
            '   for every observer, whatever the source\'s motion',
          ],
        },
      },
      { say: 'Put those side by side and something has to give. If two observers both measure the same speed for light, they cannot agree on time and distance.' },
      {
        say: 'Imagine a clock made of two mirrors with a light pulse bouncing between them. Each bounce is a tick. Now watch that clock fly past you.',
      },
      {
        lab: {
          title: 'The light clock',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has a computer model of a light clock: a pulse bouncing between mirrors 0.30 meters apart.',
          steps: [
            {
              do: 'Start the clock at rest and time one tick',
              see: 'The pulse goes up and down the 0.30 m gap, 0.60 m in all. At c that takes 0.60 ÷ (3.00 × 10⁸) = 2.0 nanoseconds a tick.',
            },
            {
              do: 'Run the model with the clock flying past at 0.6c',
              see: 'You see the pulse trace a slanted zig-zag path, longer than straight up and down. Light still moves at c, so each trip must take longer.',
            },
            {
              do: 'Work out the tick you would measure',
              ask: 'The Lorentz factor at 0.6c is 1.25. Which tick time do you read for the moving clock?',
              replies: ['1.6 ns, shorter', '2.0 ns, unchanged', '2.5 ns, longer'],
              right: 2,
              why: 'The moving clock ticks slower as you see it. 2.0 ns × 1.25 = 2.5 ns. You can check it by geometry: the slanted path comes to 0.75 m, and 0.75 ÷ c is 2.5 ns.',
            },
            {
              do: 'Ask the person riding with the clock',
              see: 'To them it ticks every 2.0 ns, a plain up-and-down path. Both people are right. Each measures the other\'s clock as slow. Neither frame is special.',
            },
          ],
          record: 'In your own words: why must the moving clock tick slower, given that light has to go at c?',
          after: 'Nothing is wrong with the clock. Time itself is measured differently by observers moving relative to each other.',
        },
      },
      {
        say: 'Here is the result. The time measured on a moving clock is stretched by the Lorentz factor, gamma. At everyday speeds gamma is 1 to many decimals.',
        board: {
          title: 'Time dilation',
          lines: [
            'γ = 1 ÷ √(1 − v²/c²)   always ≥ 1',
            'Δt = γ Δt₀   (Δt₀ = proper time, on the clock itself)',
            'v = 0.6c: γ = 1.25 · v = 0.8c: γ = 1.67',
            'v = 0.9c: γ = 2.29 · v = 0.99c: γ = 7.09',
          ],
        },
      },
      { say: 'Proper time is the time between two events measured by someone who sees both happen at the same place. A traveler\'s own clock gives it.' },
      { say: "The evidence is real. Cosmic-ray muons live only 2.2 microseconds at rest, yet many reach the ground. Their clocks run slow in our frame." },
      { say: "GPS depends on it. Satellite clocks lose time to speed and gain more from weaker gravity: a net 38 microseconds a day. Uncorrected, position drifts." },
      {
        check: {
          ask: 'A spaceship passes you at 0.8c. By your clock 10 years pass. How much time passes on a clock inside the ship?',
          replies: ['6 years', '10 years', '16.7 years', '12.5 years'],
          right: 0,
          why: 'The moving clock runs slow. γ at 0.8c is 1.67, so the ship\'s clock shows 10 ÷ 1.67 = 6.0 years. The answer cannot be longer than 10, since the moving clock is the slow one.',
        },
      },
      {
        say: 'Lengths change too. Along the direction of motion, a moving object is measured shorter than it is at rest. At right angles, nothing changes.',
        board: {
          title: 'Length contraction',
          lines: [
            'L = L₀ ÷ γ   (along the direction of motion)',
            'L₀ = proper length, measured at rest',
            'A 100 m rocket at 0.6c is measured 80 m long',
            'Height and width are unchanged',
          ],
        },
      },
      {
        check: {
          ask: 'A meter stick flies past you at 0.8c, moving along its own length. About how long do you measure it?',
          replies: ['1.67 m', '1.00 m', '0.60 m', '0.80 m'],
          right: 2,
          why: 'L = L₀ ÷ γ = 1.00 ÷ 1.67 = 0.60 m. Lengths along the motion shrink, never grow. If the stick moved sideways on, its length would not change.',
        },
      },
      {
        say: 'Last piece. Energy and mass are two faces of one thing. A body at rest still has energy in it, equal to its mass times c squared.',
        board: {
          title: 'Mass and energy',
          lines: [
            'Rest energy: E₀ = m c²',
            'Total energy: E = γ m c²',
            'Kinetic energy: K = (γ − 1) m c²',
            '1 gram of mass = 9.0 × 10¹³ J = 89.9 TJ',
          ],
        },
      },
      { say: 'Nuclear power and the sun both release a tiny fraction of mass as energy. Nothing with mass can reach c: the energy needed would grow without limit.' },
      {
        solve: {
          title: 'A trip at 0.6c',
          prompt: 'A traveler goes to a star at 0.60c. The trip takes 10.0 years on Earth clocks. How many years pass on the traveler\'s own clock? (At 0.60c, γ = 1.25.)',
          answer: 8,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Earth\'s clock sees the moving clock stretched: Δt = γ Δt₀. The traveler\'s time is the proper time Δt₀.',
            'Δt₀ = Δt ÷ γ = 10.0 ÷ 1.25.',
          ],
          solution: 'The traveler\'s clock measures proper time, Δt₀ = Δt ÷ γ = 10.0 years ÷ 1.25 = 8.0 years. The star is 6.0 light-years away by Earth\'s measure, since 0.6c × 10 years.',
          after: 'The traveler ages 8 years while Earth ages 10. The traveler\'s clock is present at both the start and the end of the trip, so it keeps the proper time.',
        },
      },
      {
        solve: {
          title: 'The energy in a paperclip',
          prompt: 'A paperclip has a mass of about 1.0 gram (0.0010 kg). Use E = mc² with c = 3.00 × 10⁸ m/s. How much rest energy is that, in terajoules? (1 TJ = 10¹² J.)',
          answer: 90,
          tolerance: 1,
          unit: 'TJ',
          hints: [
            'Convert the mass first: 1.0 g = 0.0010 kg. c² = 9.0 × 10¹⁶ m²/s².',
            'E = 0.0010 × 9.0 × 10¹⁶ = 9.0 × 10¹³ J. Then divide by 10¹² to get terajoules.',
          ],
          solution: 'E = mc² = 0.0010 kg × (3.00 × 10⁸ m/s)² = 9.0 × 10¹³ J = 90 TJ. That is about the energy in 2.6 million liters of gasoline, locked in a paperclip\'s mass.',
          after: 'No process we use frees it all; fission releases under a tenth of a percent of the mass. But it shows how much is stored in matter.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do two observers moving relative to each other disagree about time, and why can both be right?',
          look: ['light', 'speed', 'same', 'time', 'frame'],
          model: 'Both must measure the same speed for light. To keep that true, each sees the other\'s clock running slow. Each is right in his own frame, because no frame is special.',
        },
      },
      { pause: PAUSE },
      { say: 'Relativity is about the very fast. Next we go to the very small, where light turns out to come in packets.' },
    ],
    recap: [
      'Relativity rests on two postulates: the same laws in every inertial frame, and the same speed of light, c, for every observer.',
      'The Lorentz factor is γ = 1/√(1 − v²/c²). A moving clock runs slow, Δt = γΔt₀, and a moving length shrinks, L = L₀/γ.',
      'Rest energy is E₀ = mc², total energy is E = γmc², and kinetic energy is (γ − 1)mc².',
      'GPS clocks, cosmic-ray muons and particle accelerators confirm these effects every day.',
    ],
    words: [
      { term: 'inertial frame', means: 'a point of view moving at constant velocity, with no acceleration' },
      { term: 'Lorentz factor', means: 'γ = 1/√(1 − v²/c²), the stretch factor of relativity' },
      { term: 'time dilation', means: 'a moving clock runs slower as measured by an observer who is not moving with it' },
      { term: 'proper time', means: 'the time between two events as measured on the clock present at both' },
      { term: 'length contraction', means: 'an object is measured shorter along the direction it moves' },
      { term: 'rest energy', means: 'the energy a mass has just from existing, E₀ = mc²' },
    ],
    homework: {
      deed: 'Work out γ and the time dilation for three speeds',
      how: 'Compute γ = 1/√(1 − v²/c²) for v = 0.5c, 0.9c and 0.99c, and note how fast it climbs near c. Then find how long a one-hour trip lasts on a traveler\'s own clock at each speed. Finally look up the GPS clock correction (about 38 microseconds a day) and say in a paragraph why a satellite system would drift by kilometers without it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phys202-2',
    title: 'Light as particles: the photoelectric effect',
    minutes: 13,
    goals: [
      'Say why the photoelectric effect could not be explained by waves',
      'Find the energy of a photon from its frequency or wavelength',
      'Use KE = hf − φ to find the energy of an ejected electron',
    ],
    steps: [
      {
        say: 'Last term light was a wave. Interference proved it. Now a second experiment shows it also behaves like a stream of particles. Both are true.',
        board: {
          title: 'PHYS 202 · Lesson 2: Light as particles',
          lines: [
            'Light knocking electrons out of metal',
            'Why waves could not explain it',
            'The photon: E = h f',
            'KE = h f − φ',
          ],
        },
      },
      { say: 'In 1887 Heinrich Hertz noticed that ultraviolet light on a metal surface could knock electrons out of it. We call this the photoelectric effect.' },
      { say: 'In 1902 Philipp Lenard measured the effect carefully. His results did not fit any wave theory of light, and nobody could say why.' },
      {
        lab: {
          title: 'Light on a zinc plate',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has a clean zinc plate on an electroscope, charged negative, and a mercury lamp that gives off ultraviolet.',
          steps: [
            {
              do: 'Charge the plate negative and note the leaves',
              see: 'The two leaves of the electroscope stand apart, because they share the plate\'s extra negative charge.',
            },
            {
              do: 'Shine the bright ultraviolet lamp on the plate',
              see: 'The leaves slowly fall together. Electrons are being knocked off the zinc, so the plate loses its negative charge.',
            },
            {
              do: 'Slide an ordinary glass sheet in front of the lamp',
              see: 'The leaves stop falling. Glass absorbs most of the ultraviolet. The visible light that passes through does nothing to the plate.',
            },
            {
              do: 'Replace the lamp with a very bright desk lamp',
              ask: 'The desk lamp is hundreds of times more intense than the ultraviolet, but only visible light. What happens to the leaves?',
              replies: ['They fall faster, since there is more light', 'Nothing: they stay apart'],
              right: 1,
              why: 'Each photon of visible light has too little energy to free an electron from zinc. Bright light is just more photons of the same too-small energy, so none escape.',
            },
          ],
          record: 'In your own words: what surprised you about which light worked and which did not?',
          after: 'A wave of any color should deliver energy if you make it bright enough. This did not. That is what puzzled physicists.',
        },
      },
      {
        say: 'Wave theory predicted that brighter light means more energy, so electrons should always come out given time. The data said three things instead.',
        board: {
          title: 'What was observed',
          lines: [
            'Below a threshold frequency: no electrons at any brightness',
            'Above it: electrons come out at once, with no delay',
            'Brighter light: more electrons, not faster electrons',
            'Higher frequency: faster electrons',
          ],
        },
      },
      {
        say: "In 1905 Einstein proposed that light comes in packets. Each photon carries energy proportional to its frequency and gives all of it to one electron.",
        board: {
          title: 'The photon',
          lines: [
            'E = h f = h c ÷ λ',
            'h = 6.626 × 10⁻³⁴ J·s (Planck\'s constant)',
            '1 eV = 1.602 × 10⁻¹⁹ J',
            'h c = 1240 eV·nm, so E (eV) = 1240 ÷ λ (nm)',
          ],
        },
      },
      { say: 'The idea of lumps came first from Max Planck in 1900, to explain the colors of hot objects. Einstein carried it to light itself.' },
      { say: 'A single photon is tiny. A 5 mW laser pointer sends out roughly 10¹⁶ of them every second, so light looks smooth, not grainy.' },
      { say: 'The electron-volt is the energy one electron gains crossing one volt. It is a handy unit at atomic scale. Visible photons carry about 1.7 to 3.1 eV.' },
      {
        say: "Now the bookkeeping. Freeing an electron costs a minimum energy, the work function, phi. Whatever is left of the photon's energy becomes motion.",
        board: {
          title: 'The photoelectric equation',
          lines: [
            'KE max = h f − φ',
            'φ = work function of the metal (sodium 2.3 eV, zinc 4.3 eV)',
            'Threshold: h f₀ = φ. No electrons if h f < φ',
            'Stopping voltage V₀ = KE max ÷ e',
          ],
        },
      },
      {
        check: {
          ask: 'Red light of 650 nm shines on sodium (φ = 2.3 eV). A photon of 650 nm carries 1.9 eV. You double the brightness. What happens?',
          replies: ['Electrons come out slowly', 'No electrons come out', 'Twice as many electrons come out', 'Electrons come out twice as fast'],
          right: 1,
          why: 'Each photon has only 1.9 eV and the metal needs 2.3 eV. Doubling the brightness doubles the number of photons, but each one still falls short. Nothing is ejected.',
        },
      },
      { say: 'Einstein won the 1921 Nobel Prize for this explanation, not for relativity. Light is quantized, and the photon is its quantum.' },
      { say: 'Your phone\'s camera uses a close cousin of it: in each pixel, photons free electrons inside silicon. So do solar cells, making current.' },
      {
        check: {
          ask: 'Which photon carries more energy: violet light at 400 nm or red light at 700 nm?',
          replies: ['Red, because it is longer', 'Violet, because the wavelength is shorter', 'They carry the same energy', 'It depends on the brightness'],
          right: 1,
          why: 'E = hc/λ, so shorter wavelength means more energy per photon. Violet at 400 nm carries 3.1 eV and red at 700 nm only 1.8 eV. Brightness changes the number of photons, not each one\'s energy.',
        },
      },
      {
        solve: {
          title: 'How much energy in a photon?',
          prompt: 'A green laser pointer emits light of wavelength 500 nm. What is the energy of one photon, in eV? Use E (eV) = 1240 ÷ λ (nm).',
          answer: 2.48,
          tolerance: 0.03,
          unit: 'eV',
          hints: [
            'Use E = 1240 ÷ λ with λ in nanometers, which gives eV directly.',
            'E = 1240 ÷ 500.',
          ],
          solution: 'E = hc/λ = 1240 eV·nm ÷ 500 nm = 2.48 eV. In joules that is 2.48 × 1.602 × 10⁻¹⁹ = 3.97 × 10⁻¹⁹ J, tiny, which is why light looks continuous.',
          after: 'Visible photons run from about 1.7 eV (red) to 3.1 eV (violet). Yours sits right in the middle.',
        },
      },
      {
        solve: {
          title: 'Ultraviolet on sodium',
          prompt: 'Ultraviolet light of wavelength 300 nm shines on sodium, whose work function is 2.3 eV. What is the greatest kinetic energy of an ejected electron, in eV?',
          answer: 1.83,
          tolerance: 0.05,
          unit: 'eV',
          hints: [
            'First the photon energy: E = 1240 ÷ 300 = 4.13 eV.',
            'KE max = E − φ = 4.13 − 2.3.',
          ],
          solution: 'Photon energy: 1240 ÷ 300 = 4.13 eV. KE max = hf − φ = 4.13 − 2.3 = 1.83 eV. The stopping voltage would be 1.83 volts.',
          after: 'That energy gets measured exactly this way: raise a reverse voltage until the current just stops.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does making light brighter not help when its frequency is below the threshold?',
          example: 'Brightness is just the number of photons. Each photon needs enough energy on its own to free one electron. If none has enough, more of them still do not.',
        },
      },
      { pause: PAUSE },
      { say: 'Light behaves as waves and as particles. Next lesson we find out that matter does the same, and that explains the atom.' },
    ],
    recap: [
      'The photoelectric effect has a threshold frequency and no delay, and brightness changes only the number of electrons. Waves could not explain this.',
      'Einstein: light comes in photons with E = hf = hc/λ. In handy units, E (eV) = 1240 ÷ λ (nm).',
      'The electron\'s greatest kinetic energy is KE = hf − φ, where φ is the metal\'s work function. If hf < φ, nothing is ejected.',
      'Light has both wave and particle behavior. Interference shows one and the photoelectric effect shows the other.',
    ],
    words: [
      { term: 'photon', means: 'a single packet of light energy, E = hf' },
      { term: 'photoelectric effect', means: 'the ejection of electrons from a metal by light' },
      { term: 'work function', means: 'the minimum energy needed to free an electron from a metal, φ' },
      { term: 'threshold frequency', means: 'the lowest light frequency that can eject electrons from a given metal' },
      { term: 'electron-volt', means: 'the energy an electron gains over one volt, 1.602 × 10⁻¹⁹ J' },
      { term: "Planck's constant", means: 'h = 6.626 × 10⁻³⁴ J·s, linking energy and frequency' },
    ],
    homework: {
      deed: 'Compute photon energies for an LED, a Wi-Fi router and a UV lamp',
      how: 'Find the wavelength or frequency of three sources: a red LED (about 650 nm), a Wi-Fi router (2.4 GHz) and a UV-C sterilizer (254 nm). For each compute the photon energy with E = hf or 1240/λ (in eV). Rank them. Then explain in two sentences why a Wi-Fi router cannot knock electrons out of a metal while a UV lamp can.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phys202-3',
    title: 'Matter as waves and the structure of the atom',
    minutes: 14,
    goals: [
      'Find the de Broglie wavelength of a moving particle',
      'Describe how experiments revealed the nucleus and energy levels',
      'Use E = −13.6/n² eV to find the light from a hydrogen transition',
    ],
    steps: [
      {
        say: "Light is both wave and particle. In 1924 Louis de Broglie asked a bold question: if light acts like particles, might particles act like waves?",
        board: {
          title: 'PHYS 202 · Lesson 3: Matter waves and the atom',
          lines: [
            'The de Broglie wavelength λ = h ÷ p',
            'How the atom was found to be mostly empty',
            'Atomic spectra and energy levels',
            'Hydrogen: E = −13.6 eV ÷ n²',
          ],
        },
      },
      {
        say: 'His answer was yes. Any moving object has a wavelength that depends on its momentum. A heavier or faster particle has a shorter wavelength.',
        board: {
          title: 'Matter waves',
          lines: [
            'λ = h ÷ p = h ÷ (m v)',
            'h = 6.626 × 10⁻³⁴ J·s',
            'Electron at 1.0 × 10⁶ m/s: λ = 0.73 nm',
            'Baseball (0.145 kg, 40 m/s): λ ≈ 10⁻³⁴ m',
          ],
        },
      },
      { say: "That is why a baseball shows no wave behavior. Its wavelength is far smaller than a nucleus. An electron's is about the size of an atom." },
      { say: 'In 1927 Davisson and Germer fired electrons at a nickel crystal and found them scattering in a diffraction pattern. Electrons really do interfere.' },
      { say: 'Electron microscopes use the idea. Electrons can have wavelengths far shorter than light, so they can see far finer detail.' },
      {
        say: "Now the atom. In 1897 J. J. Thomson found the electron. The first picture was a ball of positive charge with electrons embedded in it.",
      },
      {
        say: "In 1909 Geiger and Marsden, working for Rutherford, shot alpha particles at gold foil. Nearly all went through. A few bounced almost straight back.",
        board: {
          title: 'The gold-foil experiment',
          lines: [
            'Most alpha particles passed straight through',
            'A few were deflected through large angles',
            'Rutherford (1911): a tiny, dense, positive nucleus',
            'Atom ≈ 10⁻¹⁰ m. Nucleus ≈ 10⁻¹⁵ m, nearly all the mass',
          ],
        },
      },
      {
        check: {
          ask: 'In the gold-foil experiment, a few alpha particles bounced almost straight back. What did that show?',
          replies: ['Atoms are solid throughout', 'Electrons are heavier than alphas', 'A small, dense, charged center holds most of the mass', 'Gold atoms are positive balls'],
          right: 2,
          why: 'Only a concentrated, heavy, positive center could push an alpha particle back. A spread-out ball of charge would only bend them slightly. The nucleus is tiny but holds nearly all the mass.',
        },
      },
      { say: 'A puzzle remained. An electron circling a nucleus should radiate energy and spiral in. The atom would collapse in a fraction of a second. It does not.' },
      {
        lab: {
          title: 'Light from hot gases',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has tubes of hydrogen and sodium gas, a high-voltage supply and a diffraction grating.',
          steps: [
            {
              do: 'Look at an ordinary bulb through the grating',
              see: 'You see a smooth, continuous rainbow, red through violet with no gaps. A hot solid glows at every wavelength.',
            },
            {
              do: 'Switch on the hydrogen tube and look through the grating',
              see: 'No rainbow now, but a few sharp bright lines on black: red, blue-green and violet, plus a faint second violet one. Hydrogen gives off only certain colors.',
            },
            {
              do: 'Read the wavelength of the red line',
              ask: 'The red line is at 656 nm. How much energy does each of its photons carry?',
              replies: ['1.89 eV', '2.55 eV', '3.40 eV'],
              right: 0,
              why: 'E = 1240 ÷ 656 = 1.89 eV. The blue-green line at 486 nm carries 2.55 eV. Every line has its own exact photon energy.',
            },
            {
              do: 'Switch to the sodium tube',
              see: 'A bright yellow-orange glow, and in the grating one strong yellow line near 589 nm. A simple grating cannot split its close pair. Old street lamps made this color.',
            },
          ],
          record: 'In your own words: why would a gas give only certain colors if its atoms could have any energy?',
          after: 'Every element has its own set of lines, like a fingerprint. That is how we know what stars are made of.',
        },
      },
      {
        say: "Niels Bohr explained it in 1913. An electron has only certain energies, called levels. It emits a photon when it drops to a lower level.",
        board: {
          title: 'Energy levels of hydrogen',
          lines: [
            'E_n = −13.6 eV ÷ n²   (n = 1, 2, 3, ...)',
            'n = 1 ground state: −13.6 eV. n = 2: −3.40 eV',
            'Photon energy = E_upper − E_lower',
            'Ionization energy from n = 1: 13.6 eV',
          ],
        },
      },
      { say: "De Broglie explained why. An electron wave around the nucleus must fit a whole number of wavelengths, so only certain energies work." },
      { say: "Today's picture is richer than Bohr's orbits: the electron is a probability cloud, an orbital. The levels still stand. PHYS 302 builds the theory." },
      {
        check: {
          ask: 'A hydrogen electron drops from n = 3 to n = 1. Compared to the drop from n = 3 to n = 2, the photon has...',
          replies: ['Less energy', 'The same energy', 'More energy', 'No energy, since it is still in the atom'],
          right: 2,
          why: 'The n = 1 level is the deepest, so the drop from 3 to 1 is larger than from 3 to 2. A larger energy gap means a more energetic photon: ultraviolet instead of red.',
        },
      },
      {
        solve: {
          title: 'The wavelength of an electron',
          prompt: 'An electron moves at 1.0 × 10⁶ m/s. Its mass is 9.11 × 10⁻³¹ kg and h = 6.626 × 10⁻³⁴ J·s. What is its de Broglie wavelength, in nanometers? (1 nm = 10⁻⁹ m.)',
          answer: 0.73,
          tolerance: 0.02,
          unit: 'nm',
          hints: [
            'Momentum p = m v = 9.11 × 10⁻³¹ × 1.0 × 10⁶ = 9.11 × 10⁻²⁵ kg·m/s.',
            'λ = h ÷ p = 6.626 × 10⁻³⁴ ÷ 9.11 × 10⁻²⁵. Then convert meters to nanometers.',
          ],
          solution: 'p = mv = 9.11 × 10⁻²⁵ kg·m/s. λ = h/p = 6.626 × 10⁻³⁴ ÷ 9.11 × 10⁻²⁵ = 7.27 × 10⁻¹⁰ m = 0.73 nm. That is a few times the spacing between atoms in a crystal, the right scale for diffraction.',
          after: 'A wavelength near atomic spacing is why crystals diffract electrons. Davisson and Germer used electrons with a wavelength of about 0.17 nm.',
        },
      },
      {
        solve: {
          title: 'The red line of hydrogen',
          prompt: 'A hydrogen electron drops from n = 3 to n = 2. Find the wavelength of the photon, in nm. Use E_n = −13.6 ÷ n² eV and λ = 1240 ÷ E (eV).',
          answer: 656,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'E₃ = −13.6 ÷ 9 = −1.51 eV and E₂ = −13.6 ÷ 4 = −3.40 eV. The photon takes the difference.',
            'E = 3.40 − 1.51 = 1.89 eV. Then λ = 1240 ÷ 1.89.',
          ],
          solution: 'ΔE = E₃ − E₂ = −1.51 − (−3.40) = 1.89 eV. λ = 1240 ÷ 1.89 = 656 nm: the red line you saw in the tube. The theory predicted it almost exactly.',
          after: 'That match, from a simple formula, convinced physicists that atoms have energy levels.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did the gold-foil experiment and the hydrogen spectrum each change our picture of the atom?',
          look: ['nucleus', 'levels', 'lines', 'photon', 'center'],
          model: 'The gold-foil experiment showed the atom has a tiny, dense, positive nucleus. The sharp lines of hydrogen showed electrons have only certain energy levels and emit a photon when they drop between them.',
        },
      },
      { pause: PAUSE },
      { say: 'We have the atom with its electrons. For the last lesson we go down inside, to the nucleus itself.' },
    ],
    recap: [
      'Matter has a wavelength, λ = h/p. It matters for electrons and atoms and is far too small to notice for a baseball.',
      'Rutherford\'s gold-foil result showed a tiny, dense, positive nucleus, with the atom mostly empty space.',
      'Gases emit only certain colors. Electrons have fixed energy levels, and a photon carries off the energy difference.',
      'For hydrogen, E_n = −13.6 eV/n². The 3 → 2 drop gives the red line at 656 nm.',
    ],
    words: [
      { term: 'de Broglie wavelength', means: 'the wavelength of a moving particle, λ = h/p' },
      { term: 'nucleus', means: 'the tiny, dense, positive center of an atom that holds nearly all its mass' },
      { term: 'energy level', means: 'one of the fixed energies an electron in an atom may have' },
      { term: 'ground state', means: 'the lowest energy level of an atom' },
      { term: 'spectrum', means: 'the set of wavelengths a source gives off or absorbs' },
      { term: 'ionization energy', means: 'the energy needed to free an electron from an atom, 13.6 eV for hydrogen' },
    ],
    homework: {
      deed: 'Look at a spectrum and compute the lines of hydrogen',
      how: 'Find a spectrum of hydrogen online (the NIST Atomic Spectra Database is free) and note the four visible lines. For transitions n = 3, 4, 5, 6 down to n = 2, compute the photon energy with 13.6(1/4 − 1/n²) and the wavelength with 1240/E. Compare with the real lines (656, 486, 434, 410 nm). If you have a CD or DVD, look at a fluorescent bulb through it to see a line spectrum (mercury\'s, not hydrogen\'s).',
      link: 'https://physics.nist.gov/PhysRefData/ASD/lines_form.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phys202-4',
    title: 'Nuclei, radioactivity and particle physics',
    minutes: 14,
    goals: [
      'Read nuclide notation and balance an alpha or beta decay',
      'Use the half-life to find how much of a sample is left',
      'Find binding energy from a mass defect and name the quarks in a proton',
    ],
    steps: [
      {
        say: 'We end by going inside the nucleus. It is a hundred thousand times smaller than the atom and holds all the energy that powers stars and reactors.',
        board: {
          title: 'PHYS 202 · Lesson 4: Nuclei and particles',
          lines: [
            'What a nucleus is made of',
            'Binding energy: where nuclear energy comes from',
            'Radioactive decay and half-life',
            'Quarks and the forces',
          ],
        },
      },
      {
        say: 'A nucleus is made of protons and neutrons, together called nucleons. The proton number Z sets the element. The mass number A counts all nucleons.',
        board: {
          title: 'Reading a nuclide',
          lines: [
            'ᴬ_Z X   A = Z + N   (N = number of neutrons)',
            'Carbon-14: Z = 6, A = 14, so N = 8',
            'Isotopes: same Z, different N (carbon-12, carbon-14)',
            'Chemistry follows Z. Stability depends on N too',
          ],
        },
      },
      { say: 'What holds a nucleus together when protons repel each other? A new force: the strong nuclear force. At close range it beats the electric push by far.' },
      {
        say: "Add up the masses of the separate nucleons. The nucleus weighs less. That missing mass, the mass defect, became binding energy.",
        board: {
          title: 'Binding energy',
          lines: [
            'Binding energy = (mass defect) × c²',
            '1 u = 931.5 MeV/c², so 1 u of mass defect = 931.5 MeV',
            'Helium-4: defect 0.0304 u, binding 28.3 MeV',
            'Per nucleon the binding peaks near iron and nickel',
          ],
        },
      },
      { say: "That peak explains our energy sources. Fusing light nuclei, as in the sun, climbs toward it; so does splitting uranium. Both release energy." },
      {
        say: 'Some nuclei are unstable and change by themselves. That is radioactivity. Three common kinds, and each one has a rule for what is left behind.',
        board: {
          title: 'Three kinds of decay',
          lines: [
            'Alpha: emits a helium-4 nucleus. Z drops 2, A drops 4',
            'Beta-minus: n → p + e⁻ + antineutrino. Z rises 1, A same',
            'Gamma: a photon as the nucleus settles. Z and A same',
            'Example: ²³⁸U → ²³⁴Th + α. ¹⁴C → ¹⁴N + e⁻ + antineutrino',
          ],
        },
      },
      {
        check: {
          ask: 'Radium-226 (Z = 88) emits an alpha particle. What is the daughter nucleus?',
          replies: ['Radon-222, Z = 86', 'Radon-226, Z = 86', 'Actinium-226, Z = 89', 'Thorium-222, Z = 90'],
          right: 0,
          why: 'An alpha particle carries away 2 protons and 4 nucleons. Z goes from 88 to 86, which is radon, and A from 226 to 222. Check both numbers balance every time.',
        },
      },
      {
        say: 'When any single nucleus will decay is random. But in a big sample the pattern is steady. The half-life is the time for half of the nuclei to decay.',
        board: {
          title: 'Half-life',
          lines: [
            'N = N₀ × (½)^(t ÷ T½)',
            'Carbon-14: 5730 years. Iodine-131: about 8 days',
            'After 1, 2, 3 half-lives: ½, ¼, ⅛ remain',
            'It does not depend on how much you start with',
          ],
        },
      },
      {
        lab: {
          title: 'Decay by dice',
          at: 0,
          intro: 'Come to the demonstration table. Dev has a tray with 100 dice. Each die stands for a nucleus, and a six means it has just decayed.',
          steps: [
            {
              do: 'Roll all 100 dice and take out every six',
              see: 'About 17 dice show a six, so about 83 remain. Each die had a one-in-six chance, but you cannot say which ones will go.',
            },
            {
              do: 'Roll the remaining dice again and remove the sixes',
              see: 'About 14 more go, leaving around 69. The fraction removed each round stays the same: one sixth of whatever is left.',
            },
            {
              do: 'Keep going to four rolls in all',
              ask: 'Each round leaves five sixths. About how many dice remain after four rolls, from 100?',
              replies: ['About 33', 'About 48', 'About 67'],
              right: 1,
              why: '100 × (5/6)⁴ = 48. The count falls by the same factor every round. Half-life is the same pattern, with one half left each period.',
            },
            {
              do: 'Try to guess which die will be next',
              see: 'You cannot. Each die is the same, and it has no memory. Yet the total follows a smooth curve. Random for each, predictable for all.',
            },
          ],
          record: 'In your own words: why can the total be predicted when no single decay can?',
          after: 'That is the half-life. Nobody can say when one atom decays, but the sample as a whole keeps strict time.',
        },
      },
      {
        say: "Carbon dating uses this. Living things take in carbon-14. At death that stops and it decays, half-life 5730 years. What remains gives the age.",
      },
      {
        say: "Now smaller. Protons and neutrons are made of quarks. Up quarks carry +2/3 charge, down quarks −1/3. A proton is up-up-down, a neutron up-down-down.",
        board: {
          title: 'The Standard Model, in brief',
          lines: [
            'Quarks (up, down, ...) make protons and neutrons',
            'Leptons: the electron and the neutrino, and heavier cousins',
            'Four forces: gravity, electromagnetic, strong, weak',
            'The Higgs boson was found at CERN in 2012',
          ],
        },
      },
      { say: "Beta decay is the weak force at work. A down quark becomes an up quark: a neutron turns into a proton and emits an electron and an antineutrino." },
      { say: 'Antimatter is real. The positron is the electron\'s twin with positive charge. PET scans detect the gamma rays made when positrons meet electrons.' },
      {
        check: {
          ask: 'A sample of a radioactive isotope has a half-life of 6 hours. You start with 80 g. How much is left after 18 hours?',
          replies: ['40 g', '20 g', '10 g', '0 g'],
          right: 2,
          why: '18 hours is 3 half-lives. 80 g → 40 g → 20 g → 10 g. A sample never reaches exactly zero by halving, though it can fall to a negligible amount.',
        },
      },
      {
        solve: {
          title: 'How much is left?',
          prompt: 'An 80 g sample of iodine-131, used in medicine, has a half-life of 8.0 days. How many grams remain after 24 days?',
          answer: 10,
          tolerance: 0.2,
          unit: 'g',
          hints: [
            'First count the half-lives: 24 days ÷ 8.0 days = 3.',
            'Halve three times: 80 → 40 → 20 → ?',
          ],
          solution: 'Number of half-lives = 24 ÷ 8.0 = 3. N = 80 × (1/2)³ = 80 ÷ 8 = 10 g. Iodine-131 is short-lived, which is why it is useful: it is gone within a couple of months.',
          after: 'A short half-life gives a strong signal now and little left behind later. That is what a medicine wants.',
        },
      },
      {
        solve: {
          title: 'Binding energy of helium-4',
          prompt: 'The mass defect of a helium-4 nucleus is 0.0304 u. Use 1 u = 931.5 MeV/c². What is its total binding energy, in MeV?',
          answer: 28.3,
          tolerance: 0.3,
          unit: 'MeV',
          hints: [
            'Binding energy = mass defect × 931.5 MeV per u.',
            'E = 0.0304 × 931.5.',
          ],
          solution: 'E = 0.0304 u × 931.5 MeV/u = 28.3 MeV. Divided over the four nucleons, that is 7.1 MeV each, a very tightly bound nucleus.',
          after: 'The same arithmetic gives the energy of fusion and fission. Chemical reactions release only a few eV, so this is a million times larger.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a half-life, and why can it be predicted for a large sample even though one nucleus is random?',
          look: ['half', 'random', 'sample', 'decay', 'probability'],
          model: 'The half-life is the time for half of a large sample to decay. Each nucleus decays at random with a fixed chance, so one cannot be predicted, but with millions of them the fraction that decays is steady.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Modern Physics: relativity, quanta, atoms and nuclei. Quantum Mechanics, PHYS 302, will take the wave of the electron and give it equations.' },
    ],
    recap: [
      'A nucleus holds Z protons and N neutrons, with A = Z + N. Isotopes share Z but not N. The strong force holds it together.',
      'Binding energy is the mass defect times c², with 1 u = 931.5 MeV. Fusion of light nuclei and fission of heavy ones both release energy.',
      'Alpha decay drops Z by 2 and A by 4. Beta-minus raises Z by 1. After n half-lives, the fraction left is (½)ⁿ.',
      'Protons are up-up-down and neutrons up-down-down. Quarks and leptons are matter, and four forces act between them.',
    ],
    words: [
      { term: 'nucleon', means: 'a proton or neutron, a particle in the nucleus' },
      { term: 'isotope', means: 'atoms of one element with different numbers of neutrons' },
      { term: 'binding energy', means: 'the energy that would be needed to pull a nucleus apart into its nucleons' },
      { term: 'half-life', means: 'the time for half of a large sample of radioactive nuclei to decay' },
      { term: 'alpha particle', means: 'a helium-4 nucleus, two protons and two neutrons, given off in alpha decay' },
      { term: 'quark', means: 'a basic particle inside protons and neutrons; up and down are the lightest' },
      { term: 'fission', means: 'the splitting of a heavy nucleus into lighter ones, releasing energy' },
      { term: 'fusion', means: 'the joining of light nuclei into a heavier one, releasing energy' },
    ],
    homework: {
      deed: 'Plot a decay curve from dice or coins and find its half-life',
      how: 'Take 60 coins or dice. Toss them all and remove the heads (or sixes). Count what is left and write it down, then repeat until fewer than 5 remain. Graph the count against the round number. Estimate how many rounds it takes to reach half, and compare with the theory: for coins it is 1 round; for dice, about 3.8.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'phys202-5',
    title: 'Relativity on paper: which clock, which ruler',
    minutes: 12,
    goals: [
      'Decide which time or length is the proper one before using a formula',
      'Solve a problem in two frames and get the same answer',
      'Catch the three slips that sink most relativity answers',
    ],
    steps: [
      {
        say: "In unit 1 you met the formulas. Now we use them on realistic problems, and we learn how to catch our own mistakes before anyone else does.",
        board: {
          title: 'PHYS 202 · Lesson 5: Relativity on paper',
          lines: [
            'Which clock? Which ruler? Which frame?',
            'A worked case: the muon',
            'Three slips that sink answers',
            'Kinetic energy at high speed',
          ],
        },
      },
      {
        say: "Before any number, ask one question: who is present at both events? That person's clock shows the proper time, and everyone else sees it stretched.",
        board: {
          title: 'Choosing the formula',
          lines: [
            'Proper time Δt₀: one clock present at both events',
            'Proper length L₀: measured where the object is at rest',
            'Others see Δt = γ Δt₀ (longer) and L = L₀ ÷ γ (shorter)',
            'Proper time is the smallest time. Proper length, the largest',
          ],
        },
      },
      { say: "Here is a worked case. A muon is made high in the atmosphere. At rest it lasts 2.2 microseconds on average. It moves at 0.98c, where γ is about 5.0." },
      { say: "With no relativity it would travel 0.98 × 3.00 × 10⁸ × 2.2 × 10⁻⁶ meters, about 650 m. Far more muons reach the ground than that figure allows." },
      {
        lab: {
          title: 'The muon\'s trip, in two frames',
          at: 0,
          intro: "Come to the demonstration table. Ingrid has the muon numbers laid out, and we will work them from the ground and from the muon.",
          steps: [
            {
              do: 'Work from the ground frame: stretch the lifetime',
              see: 'The ground sees the muon clock slow. Lifetime = γ × 2.2 μs = 5.0 × 2.2 = 11 μs. That is the time the muon lasts as the ground measures it.',
            },
            {
              do: 'Find the distance covered in 11 μs at 0.98c',
              ask: 'Distance = 0.98 × 3.00 × 10⁸ m/s × 11 × 10⁻⁶ s. About how far?',
              replies: ['650 m', '3.2 km', '32 km'],
              right: 1,
              why: '0.98 × 3.00 × 10⁸ × 11 × 10⁻⁶ ≈ 3,200 m. That is five times the 650 m with no dilation, which is why muons reach the ground.',
            },
            {
              do: 'Now work from the muon\'s own frame',
              see: 'The muon lives its plain 2.2 μs. But to the muon, the air column rushes up at 0.98c and is squeezed by γ: 3.2 km ÷ 5.0 ≈ 0.65 km.',
            },
            {
              do: 'Compare the two answers',
              ask: 'In the muon\'s frame, 0.65 km at 0.98c takes how long?',
              replies: ['About 2.2 μs', 'About 11 μs', 'About 0.2 μs'],
              right: 0,
              why: '650 m ÷ (0.98 × 3.00 × 10⁸ m/s) ≈ 2.2 μs. Both frames agree the muon makes the trip. They explain it with a stretched clock or a shrunken ruler, never both.',
            },
          ],
          record: 'In your own words: why do the ground and the muon use different explanations but agree on the result?',
          after: 'That is the test of a good relativity answer: the same event told from two frames comes out the same.',
        },
      },
      { say: "Notice that each frame used one explanation only. Stretch the clock or shrink the ruler, but never both in the same frame." },
      {
        check: {
          ask: 'A muon is created and decays; its own clock measures 2.2 μs between those two events. Which time is the proper time?',
          replies: ['The 11 μs a ground observer measures', 'The 2.2 μs on the muon\'s clock', 'The average of the two', 'Neither, since both are valid'],
          right: 1,
          why: 'Proper time is measured by the one clock present at both events, and the muon is there for both. The ground sees it stretched to 11 μs.',
        },
      },
      {
        say: "Most wrong answers come from a short list of slips. Learn the list and check for each one before you box an answer.",
        board: {
          title: 'Three slips that sink answers',
          lines: [
            '1. Forgetting the root: γ = 1 ÷ √(1 − v²/c²)',
            '2. Using the wrong clock or ruler as the proper one',
            '3. A moving clock that runs fast, or a moving ruler longer',
            'Also: v in km/h against c in m/s. Convert first',
          ],
        },
      },
      {
        check: {
          ask: 'A student finds γ = 1.56 at v = 0.6c, and 1.25 is the correct answer. What most likely went wrong?',
          replies: ['He dropped the square root and computed 1 ÷ (1 − 0.36)', 'He used c = 3 × 10⁸ instead of the speed in km/h', 'He used proper time instead of dilated time', 'Nothing; 1.56 is also valid'],
          right: 0,
          why: '1 ÷ 0.64 = 1.56, while 1 ÷ √0.64 = 1 ÷ 0.8 = 1.25. The root is easy to drop, so always do the √ before the division.',
        },
      },
      { say: "The dropped root is common because it hides inside the formula. Work the bracket, then the root, then the division, and write each step down." },
      { say: "Two quick checks catch the rest. First, γ is never below 1. Second, direction: moving clocks run slow and moving rulers shrink." },

      { say: "Now you try one. A trip is 12 light-years long by Earth's measure, and a ship covers it at 0.60c. Find the ship's own time." },

      { say: "Work it in Earth's frame first, then confirm it from the ship's frame. If the two routes disagree, there is a slip to hunt for." },
      {
        solve: {
          title: 'A trip of 12 light-years',
          prompt: 'A ship travels 12.0 light-years (Earth\'s measure) at 0.60c, where γ = 1.25. How many years pass on the ship\'s own clock? Hint: find the Earth time first, then use proper time.',
          answer: 16,
          tolerance: 0.1,
          unit: 'years',
          hints: [
            'On Earth the trip takes distance ÷ speed = 12.0 ÷ 0.60 = 20 years.',
            'The ship\'s clock is present at both events, so it shows the proper time: Δt₀ = 20 ÷ 1.25.',
          ],
          solution: 'Earth frame: t = 12.0 ÷ 0.60 = 20 years. Ship clock: 20 ÷ 1.25 = 16 years. Check from the ship: the distance shrinks to 12.0 ÷ 1.25 = 9.6 ly, and 9.6 ÷ 0.60 = 16 years. Same answer.',
          after: 'Two routes, one answer. When they disagree, you have a slip to hunt down.',
        },
      },
      {
        say: "Energy needs the same care. At high speed, kinetic energy is (γ − 1)mc², not half m v². The old formula is only the low-speed limit.",
        board: {
          title: 'Relativistic energy',
          lines: [
            'K = (γ − 1) m c²   (not ½ m v² at high speed)',
            'Electron rest energy: m c² = 0.511 MeV = 511 keV',
            'At 0.6c: K = 0.25 × 511 keV = 128 keV',
            '½ m v² would give 92 keV, too low at this speed',
          ],
        },
      },
      { say: "Mind the units. An electron's rest energy is 511 keV, so keep it in keV and the answer comes out in keV too." },
      {
        solve: {
          title: 'An electron at 0.8c',
          prompt: 'An electron (rest energy 511 keV) moves at 0.80c, where γ = 1.667. What is its kinetic energy, in keV?',
          answer: 341,
          tolerance: 3,
          unit: 'keV',
          hints: [
            'K = (γ − 1) × m c². First find γ − 1 = 1.667 − 1.',
            'K = 0.667 × 511 keV.',
          ],
          solution: 'K = (γ − 1)mc² = 0.667 × 511 keV = 341 keV. The old ½mv² gives 0.5 × 511 × 0.64 = 164 keV, less than half the true value.',
          after: 'Near c the old formula fails badly. Particle accelerators and medical linacs are designed with the correct one.',
        },
      },
      { say: "Notice how large the correction is already at 0.6c. Only below about a tenth of c is half m v² good to within about one percent." },
      {
        check: {
          ask: 'A student reports that a 100 m ship moving at 0.6c measures 125 m long in Earth\'s frame. What is your verdict?',
          replies: ['Correct, because fast things stretch', 'Wrong; it should shrink to 80 m', 'Wrong; it should stay 100 m', 'Correct, since γ = 1.25'],
          right: 1,
          why: 'Moving lengths along the motion shrink: 100 ÷ 1.25 = 80 m. He multiplied by γ instead of dividing. A quick direction check would have caught it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you check a time-dilation answer without redoing the whole problem?',
          look: ['gamma', 'longer', 'shorter', 'proper', 'direction'],
          model: 'Ask which clock is proper, which is the smaller time, and which way the answer should go. The moving clock reads less, and γ is never under 1. If the number goes the wrong way, I made a slip.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next we do the same job for light and for matter: problems with photons, with the stopping voltage, and with how many photons a laser sends." },
    ],
    recap: [
      'Name the proper time or proper length first: it is the clock present at both events, or the ruler at rest with the object.',
      'The same event told from two frames must give the same answer, so working a problem both ways is a strong check.',
      'The common slips are a dropped square root, the wrong proper quantity, and moving clocks running fast or rulers growing.',
      'At high speed use K = (γ − 1)mc². Half m v² is only the low-speed limit.',
    ],
    words: [
      { term: 'muon', means: 'an unstable particle like a heavy electron, with a rest lifetime of 2.2 microseconds' },
      { term: 'sanity check', means: 'a quick test of direction and size that shows whether an answer can be right' },
      { term: 'relativistic kinetic energy', means: 'K = (γ − 1)mc², the motion energy at any speed' },
    ],
    homework: {
      deed: 'Make a one-page relativity check card and solve three problems',
      how: '1. On one page write the formulas for γ, time dilation, length contraction and kinetic energy, with the three slips from today.\n2. Invent three problems with your own numbers: a muon-like clock, a ship, an electron.\n3. Solve each in two ways (or check direction and γ ≥ 1).\n4. Keep the page; it is your study card for the final test.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'phys202-6',
    title: 'Photon problems: threshold, voltage and counting',
    minutes: 12,
    goals: [
      'Work a photoelectric problem from wavelength to stopping voltage',
      'Read a work function and a threshold off a graph',
      'Count photons per second from a laser\'s power',
    ],
    steps: [
      {
        say: "In unit 1 you learned E = hf and the photoelectric equation. Now you answer the questions a detector or optics job would ask about them.",
        board: {
          title: 'PHYS 202 · Lesson 6: Photon problems',
          lines: [
            'One toolkit, four questions',
            'Threshold and stopping voltage',
            'What a graph of voltage against frequency shows',
            'How many photons per second?',
          ],
        },
      },
      {
        say: "Keep four lines in your head. The first gives the photon's energy, the second the leftover for the electron, the third the cutoff, the fourth a count.",
        board: {
          title: 'The photon toolkit',
          lines: [
            'E (eV) = 1240 ÷ λ (nm)        or E = h f',
            'KE max = E − φ   (V₀ in volts = KE max in eV)',
            'Threshold wavelength λ₀ = 1240 ÷ φ   (longer: no electrons)',
            'Photons per second = power ÷ energy of one photon in joules',
          ],
        },
      },
      { say: "Use electron-volts for the atom and joules for the power. One electron-volt is 1.602 × 10⁻¹⁹ joules, and mixing the two is the commonest slip." },
      {
        lab: {
          title: 'Reading a stopping-voltage graph',
          at: 0,
          intro: "Come to the demonstration table. Ingrid ran the zinc-plate lamp setup with a mystery metal and plotted the stopping voltage against frequency.",
          steps: [
            {
              do: 'Read the three data points',
              see: 'At 6.0, 8.0 and 10.0 × 10¹⁴ Hz the stopping voltages are 0.18, 1.01 and 1.84 volts. They fall on a straight line.',
            },
            {
              do: 'Find the slope of the line',
              ask: 'The voltage rises 0.83 V for each 2.0 × 10¹⁴ Hz. What is the slope?',
              replies: ['4.15 × 10⁻¹⁵ V·s', '4.15 × 10⁻¹⁴ V·s', '0.83 V·s'],
              right: 0,
              why: '0.83 ÷ (2.0 × 10¹⁴) = 4.15 × 10⁻¹⁵ V·s, which is h ÷ e. The slope of this graph is the same for every metal, and that is how Millikan measured h.',
            },
            {
              do: 'Extend the line down to zero voltage',
              ask: 'The first point is 0.18 V at 6.0 × 10¹⁴ Hz. Going down the line at this slope, at what frequency does the voltage reach zero? That is the threshold.',
              replies: ['About 5.6 × 10¹⁴ Hz', 'About 6.0 × 10¹⁴ Hz', 'About 4.3 × 10¹³ Hz'],
              right: 0,
              why: '0.18 V ÷ 4.15 × 10⁻¹⁵ V·s ≈ 4.3 × 10¹³ Hz below 6.0 × 10¹⁴ Hz, so f₀ ≈ 5.6 × 10¹⁴ Hz. Below that frequency no electrons come out at all.',
            },
            {
              do: 'Turn the threshold into a work function',
              see: 'φ = h f₀ = 4.14 × 10⁻¹⁵ eV·s × 5.6 × 10¹⁴ Hz ≈ 2.3 eV. That matches sodium. A graph can tell you what the metal is.',
            },
          ],
          record: 'In your own words: which part of the graph tells you the work function, and which part tells you h?',
          after: 'The slope gives a constant of nature. The intercept gives a property of the metal.',
        },
      },
      { say: "The slope and the intercept answer different questions. The slope is a constant of nature, and the intercept belongs to this metal." },
      {
        check: {
          ask: 'Zinc has φ = 4.3 eV. Ultraviolet light of wavelength 300 nm shines on it. Does it eject electrons?',
          replies: ['Yes, since ultraviolet is energetic', 'No; a 300 nm photon has only 4.1 eV', 'Yes, if the light is bright enough', 'No, because zinc is a good conductor'],
          right: 1,
          why: '1240 ÷ 300 = 4.13 eV, a little under 4.3 eV. Brightness cannot make up for it, since each electron takes one photon. A close call like this is easy to get wrong by guessing.',
        },
      },
      {
        say: "Now a worked case. Light of 300 nm shines on the sodium-like metal from the graph, φ = 2.30 eV. We want the stopping voltage.",
        board: {
          title: 'Worked case: 300 nm on φ = 2.30 eV',
          lines: [
            'Photon: 1240 ÷ 300 = 4.13 eV',
            'KE max = 4.13 − 2.30 = 1.83 eV',
            'Stopping voltage V₀ = 1.83 V',
            'Check: the photon is larger than φ, so electrons do come out',
          ],
        },
      },
      { say: "Notice the method: the photon's energy, minus the metal's price, gives what is left for the electron. Three lines of arithmetic." },
      {
        solve: {
          title: 'Stopping voltage',
          prompt: 'Blue light of 400 nm shines on the metal with work function 2.30 eV. What stopping voltage is needed? (E in eV = 1240 ÷ λ in nm.)',
          answer: 0.8,
          tolerance: 0.03,
          unit: 'volts',
          hints: [
            'Photon energy: 1240 ÷ 400 = 3.10 eV.',
            'KE max = 3.10 − 2.30 eV. Stopping voltage in volts has the same number.',
          ],
          solution: 'E = 1240 ÷ 400 = 3.10 eV. KE max = 3.10 − 2.30 = 0.80 eV. So V₀ = 0.80 V. Check: it is positive and smaller than the 300 nm case, as longer-wavelength light should give.',
          after: 'Longer wavelength, lower energy, lower stopping voltage. That direction check catches most mistakes.',
        },
      },
      {
        say: "Keep two things apart. Frequency decides each photon's energy. Intensity decides how many photons arrive. They control different results.",
        board: {
          title: 'Frequency versus intensity',
          lines: [
            'Frequency up: each photon has more energy, V₀ rises',
            'Intensity up: more photons, more current, V₀ unchanged',
            'Below threshold: no current at any intensity',
            'Above threshold: current starts at once, with no delay',
          ],
        },
      },
      {
        check: {
          ask: 'Light above threshold has its intensity doubled with the frequency unchanged. What happens to the stopping voltage and the photocurrent?',
          replies: ['Voltage doubles, current stays', 'Both stay the same', 'Voltage stays, current doubles', 'Both double'],
          right: 2,
          why: 'Intensity is the number of photons per second, not the energy of each. Twice as many photons free twice as many electrons, but each electron has the same maximum energy.',
        },
      },
      { say: "Last tool: counting photons. A laser pointer's power is energy per second, and each photon has a fixed energy, so dividing gives photons per second." },
      { say: "Pointers sold in the U.S. are meant to stay at or under 5 milliwatts, so this is a typical pointer and not a strong laser." },
      {
        solve: {
          title: 'Photons from a laser pointer',
          prompt: 'A green laser pointer gives 5.0 mW at 532 nm. How many photons leave it each second? Give your answer in units of 10¹⁶ per second. (1 eV = 1.602 × 10⁻¹⁹ J.)',
          answer: 1.34,
          tolerance: 0.03,
          unit: '× 10¹⁶ photons per second',
          hints: [
            'Photon energy: 1240 ÷ 532 = 2.33 eV. Convert to joules by multiplying by 1.602 × 10⁻¹⁹.',
            'That is 3.73 × 10⁻¹⁹ J. Photons per second = 5.0 × 10⁻³ W ÷ 3.73 × 10⁻¹⁹ J.',
          ],
          solution: 'E = 1240 ÷ 532 = 2.33 eV = 3.73 × 10⁻¹⁹ J. N = 5.0 × 10⁻³ ÷ 3.73 × 10⁻¹⁹ = 1.34 × 10¹⁶ photons each second.',
          after: 'More than ten million billion photons a second from a pocket device. Light only looks smooth because the photons are so many.',
        },
      },
      { say: "A 100 watt bulb sends out more photons, but spread over every direction and color. A laser packs its photons into one narrow beam." },
      {
        check: {
          ask: 'A student divides 5.0 mW by 2.33 eV and gets a strange number. What is the fix?',
          replies: ['Convert 2.33 eV to joules (× 1.602 × 10⁻¹⁹) first', 'Convert milliwatts to eV per hour', 'Multiply by the wavelength in nm', 'Nothing is wrong'],
          right: 0,
          why: 'Power is in joules per second, so the photon energy must be in joules too. The eV is a convenient unit for atoms only; convert before you divide.',
        },
      },
      { say: "Checks save more points than cleverness. Ask three things of every photon answer: right direction, right units, right size." },
      {
        note: {
          prompt: 'Write the checks you will run on any photon answer: direction, units, and size.',
          example: 'Is the photon energy above φ? Are my units all joules or all eV? Is the answer a sensible size?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next the atom: spectral lines and electron waves, with checks that keep the minus signs honest." },
    ],
    recap: [
      'KE max = E − φ, the threshold wavelength is 1240 ÷ φ, and the stopping voltage in volts equals KE max in electron-volts.',
      'On a graph of stopping voltage against frequency, the slope is h ÷ e and the intercept on the axis gives the threshold.',
      'Intensity sets the number of photons and so the current. Frequency sets each photon\'s energy and so the stopping voltage.',
      'To count photons per second, convert the photon energy to joules and divide it into the power.',
    ],
    words: [
      { term: 'stopping voltage', means: 'the reverse voltage just large enough to stop the fastest ejected electrons' },
      { term: 'threshold wavelength', means: 'the longest wavelength of light that can eject electrons from a metal' },
      { term: 'photon rate', means: 'the number of photons passing per second, equal to power divided by photon energy' },
    ],
    homework: {
      deed: 'Build a stopping-voltage table and graph in a spreadsheet',
      how: '1. In a spreadsheet make columns for wavelength (nm), photon energy (eV), and stopping voltage for a metal with φ = 2.30 eV.\n2. Fill rows for 700, 600, 500, 400 and 300 nm. Write 0 where there are no electrons.\n3. Graph stopping voltage against frequency and find the slope by eye.\n4. Write one sentence saying where the threshold is and why red light does nothing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'phys202-7',
    title: 'Atom problems: levels, spectral lines, electron waves',
    minutes: 12,
    goals: [
      'Match a spectral line to the jump that makes it',
      'Decide whether a photon can be absorbed by a hydrogen atom',
      'Find the de Broglie wavelength of an electron from the voltage that speeds it',
    ],
    steps: [
      {
        say: "You know that hydrogen's levels are E = −13.6 eV ÷ n². Today you practice what that gives: lines, jumps, ionization and electron waves.",
        board: {
          title: 'PHYS 202 · Lesson 7: Atom problems',
          lines: [
            'Series of lines: Lyman, Balmer, Paschen',
            'Jumps, absorption and ionization',
            'Electron waves from a voltage',
            'The sign and the direction of a jump',
          ],
        },
      },
      {
        say: "Spectral lines come in families named by the level the electron lands on. Each family sits in one region of the spectrum.",
        board: {
          title: 'Hydrogen line families',
          lines: [
            'Lyman: ends on n = 1. Ultraviolet (2→1 is 121.6 nm)',
            'Balmer: ends on n = 2. Visible (3→2 is red, 656 nm)',
            'Paschen: ends on n = 3. Infrared (4→3 is 1875 nm)',
            'Photon energy = 13.6 × (1 ÷ n_low² − 1 ÷ n_high²) eV',
          ],
        },
      },
      { say: "Jumps down to n = 1 are the biggest, so the Lyman family is invisible: its photons carry too much energy for the eye." },

      {
        lab: {
          title: 'Matching lines to jumps',
          at: 0,
          intro: "Come to the demonstration table. Dev has a hydrogen tube and a diffraction grating, and we will match each line you see to a jump.",
          steps: [
            {
              do: 'Look at the tube through the grating',
              see: 'You see four lines: red, blue-green, blue and violet. They are all Balmer lines. The Lyman lines are in the ultraviolet and invisible.',
            },
            {
              do: 'Identify the red line, 656 nm',
              ask: 'The red line is 1.89 eV. Which jump gives that?',
              replies: ['n = 3 to n = 2', 'n = 4 to n = 2', 'n = 2 to n = 1'],
              right: 0,
              why: '13.6 × (1/4 − 1/9) = 1.89 eV. It is the smallest jump that still ends on n = 2, so it has the longest wavelength of the visible lines.',
            },
            {
              do: 'Identify the blue-green line, 486 nm',
              ask: 'It carries 2.55 eV. Which jump gives that?',
              replies: ['n = 5 to n = 2', 'n = 4 to n = 2', 'n = 3 to n = 1'],
              right: 1,
              why: '13.6 × (1/4 − 1/16) = 2.55 eV. A bigger starting level gives a bigger jump, so each line toward violet starts higher up.',
            },
            {
              do: 'Predict the ultraviolet line from 2 down to 1',
              see: '13.6 × (1 − 1/4) = 10.2 eV, so λ = 1240 ÷ 10.2 = 122 nm. It is in the ultraviolet, beyond what the grating shows you.',
            },
          ],
          record: 'In your own words: why does a higher starting level give a bluer line in the Balmer family?',
          after: 'Each line is a fingerprint. Astronomers use these same wavelengths to identify hydrogen in stars.',
        },
      },
      { say: "Notice the pattern: jumps that start higher give bluer light, and each family crowds toward a limit at its short-wavelength end." },
      {
        check: {
          ask: 'An electron sits in the n = 3 level of hydrogen. How many different spectral lines can it produce as it falls to the ground state?',
          replies: ['1', '2', '3', '4'],
          right: 2,
          why: 'It can jump straight from 3 to 1, or step down 3→2 and then 2→1. The distinct jumps are 3→2, 3→1 and 2→1, which is three different photon energies, so three lines.',
        },
      },
      {
        say: "Absorption has a strict rule. An atom takes a photon only if its energy matches a gap exactly, or is enough to free the electron.",
        board: {
          title: 'Absorbing a photon, hydrogen in n = 1',
          lines: [
            'Needs exactly 10.2 eV (to n = 2) or 12.09 eV (to n = 3)',
            'At 13.6 eV or more, the electron is freed (ionized)',
            'Between the gaps, the photon passes through',
            'Ionization energy from level n is 13.6 ÷ n²',
          ],
        },
      },
      { say: "Remember that the electron cannot sit between levels, so there is no in-between energy for the atom to take up." },
      {
        check: {
          ask: 'A photon with 11.0 eV meets a hydrogen atom in its ground state. What happens?',
          replies: ['It is absorbed and moves the electron to n = 2', 'It is absorbed and frees the electron', 'It passes through, since 11.0 eV matches no gap', 'It is absorbed and made into heat'],
          right: 2,
          why: 'The gaps from n = 1 are 10.2, 12.09, 12.75 eV and so on, and 13.6 eV frees the electron. 11.0 eV matches none, so in this model the atom does not absorb it.',
        },
      },
      {
        solve: {
          title: 'Ionization from n = 3',
          prompt: 'A hydrogen atom has its electron in n = 3. How much energy, in eV, does it take to free the electron completely?',
          answer: 1.51,
          tolerance: 0.02,
          unit: 'eV',
          hints: [
            'The energy of level n is −13.6 ÷ n². Free means 0 eV.',
            'Energy needed = 0 − (−13.6 ÷ 9).',
          ],
          solution: 'E₃ = −13.6 ÷ 9 = −1.51 eV. To reach 0 eV (free) it needs +1.51 eV. An excited atom is far easier to ionize than one in the ground state.',
          after: 'That is why a hot gas ionizes more easily than a cold one: excited atoms need so little.',
        },
      },
      { say: "A photon that carries enough energy can also break a chemical bond. That is why ultraviolet can damage skin, while visible light mostly does not." },
      {
        check: {
          ask: 'A student computes the 3→2 jump as E₂ − E₃ and gets −1.89 eV. What does the minus sign mean?',
          replies: ['The photon has negative energy', 'The atom lost 1.89 eV, which the photon carries away', 'The student used the wrong formula for the levels', 'The electron moved up a level'],
          right: 1,
          why: 'E₂ is lower than E₃, so the subtraction is negative: the atom gives up 1.89 eV. The photon\'s energy is that amount as a positive number. Pick the order that keeps your answer positive.',
        },
      },
      { say: "Say the direction in words whenever you work a jump: emission goes down in energy, and absorption goes up." },
      { say: "Now electron waves. An electron sped by V volts gains V electron-volts, and for slow electrons that gives a wavelength in one line." },
      {
        say: "The shortcut is λ = 1.226 nm ÷ √V for an electron sped from rest by V volts. It comes from λ = h ÷ √(2mK) at modest speeds.",
        board: {
          title: 'Electron wavelength from the voltage',
          lines: [
            'K = eV, p = √(2 m K), λ = h ÷ p',
            'Shortcut: λ (nm) = 1.226 ÷ √V',
            '54 V: λ = 0.167 nm (Davisson and Germer, 1927)',
            'About the spacing between atoms in a crystal',
          ],
        },
      },
      {
        solve: {
          title: 'An electron wave at 100 volts',
          prompt: 'An electron is accelerated from rest through 100 V. Use λ = 1.226 nm ÷ √V. What is its de Broglie wavelength, in nm?',
          answer: 0.123,
          tolerance: 0.002,
          unit: 'nm',
          hints: [
            'The square root of 100 is 10.',
            'λ = 1.226 ÷ 10 nm.',
          ],
          solution: 'λ = 1.226 nm ÷ √100 = 1.226 ÷ 10 = 0.1226 nm ≈ 0.123 nm. That is about the size of an atom, so a crystal can diffract the beam, and an electron microscope can see atoms.',
          after: 'A hundred volts is a small battery pack. A wavelength shorter than light by thousands of times is why electron microscopes see so much more.',
        },
      },
      { say: "Compare with light: visible wavelengths run from 400 to 700 nm, thousands of times longer than this electron wave." },
      {
        explain: {
          ask: 'In your own words: why does hydrogen give the same set of colors wherever it is found in the universe?',
          look: ['level', 'energy', 'same', 'photon', 'jump'],
          model: 'Every hydrogen atom has identical energy levels, so each jump releases a photon of exactly the same energy and color. That is why astronomers can recognize hydrogen in a distant star.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next we finish the practice unit inside the nucleus: decay chains, dating and how tightly nuclei are bound." },
    ],
    recap: [
      'Lyman lines end on n = 1 and are ultraviolet, Balmer end on n = 2 and are visible, and Paschen end on n = 3 and are infrared.',
      'An atom absorbs a photon only if its energy matches a gap or frees the electron, so a photon between the gaps passes through.',
      'Ionization energy from level n is 13.6 ÷ n² eV. A jump\'s energy is the size of the gap, a positive number.',
      'An electron accelerated through V volts has λ = 1.226 nm ÷ √V, about an atom\'s size at 100 V.',
    ],
    words: [
      { term: 'Balmer series', means: 'the hydrogen lines that end on level n = 2, including the visible ones' },
      { term: 'ionization energy', means: 'the energy needed to free the electron from an atom' },
      { term: 'grating', means: 'a surface ruled with fine lines that splits light into its colors' },
    ],
    homework: {
      deed: 'See line spectra of real lamps through a CD and sketch them',
      how: '1. Take an old CD or DVD (shiny side up). In a dim room hold it about 20 cm from your eye, angled until you see a rainbow in its rim.\n2. Point it at an LED bulb, a compact fluorescent bulb (if you have one) and an incandescent bulb. Do not look at the sun or any laser.\n3. Sketch what you see: the fluorescent one shows distinct bright lines.\n4. Compute the Lyman α and Balmer α wavelengths from 13.6(1/n² − 1/m²) and write them next to your sketch.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'phys202-8',
    title: 'Nuclear problems: chains, dating and binding per nucleon',
    minutes: 13,
    goals: [
      'Balance a decay by checking A and Z, and walk a decay chain',
      'Use half-lives that are not whole numbers',
      'Compare nuclei by binding energy per nucleon',
    ],
    steps: [
      {
        say: "Unit 1 gave you decay types, half-life and binding energy. Today you put them to work: follow a chain, date a sample, compare nuclei.",
        board: {
          title: 'PHYS 202 · Lesson 8: Nuclear problems',
          lines: [
            'Balance every decay: check A and Z',
            'A chain: one alpha, two betas',
            'Half-lives that are not whole numbers',
            'Binding energy per nucleon',
          ],
        },
      },
      {
        say: "Every decay passes the same audit. The mass number A must be the same on both sides, and so must the charge, counted as Z. Check both, every time.",
        board: {
          title: 'The two-line audit',
          lines: [
            'Alpha: A − 4, Z − 2    ²¹⁰Po → ²⁰⁶Pb + α',
            'Beta-minus: A same, Z + 1',
            'Left side total A and Z = right side total A and Z',
            'A mismatch means a slip, not new physics',
          ],
        },
      },
      {
        lab: {
          title: 'Walking down the uranium chain',
          at: 0,
          intro: "Come to the demonstration table. Dev has a chart of nuclides, and we will take uranium-238 through its first three steps.",
          steps: [
            {
              do: 'Start with uranium-238 (Z = 92) and emit an alpha',
              see: 'An alpha takes away 2 protons and 4 nucleons. A goes from 238 to 234, Z from 92 to 90, which is thorium-234.',
            },
            {
              do: 'Thorium-234 (Z = 90) decays by beta-minus',
              ask: 'What is the daughter nucleus?',
              replies: ['Protactinium-234, Z = 91', 'Actinium-230, Z = 89', 'Thorium-235, Z = 90'],
              right: 0,
              why: 'Beta-minus turns a neutron into a proton: Z goes up 1, A stays 234. Element 91 is protactinium.',
            },
            {
              do: 'Protactinium-234 (Z = 91) decays by beta-minus too',
              ask: 'What is the daughter now?',
              replies: ['Thorium-234, Z = 90', 'Uranium-235, Z = 92', 'Uranium-234, Z = 92'],
              right: 2,
              why: 'Z goes up 1, from 91 to 92, and A stays 234. That is uranium again, but the isotope with A = 234.',
            },
            {
              do: 'Compare the start with the end',
              see: 'One alpha and two betas turned uranium-238 into uranium-234: A fell by 4 and Z came back to 92. The chain goes on for eleven more steps to a stable lead.',
            },
          ],
          record: 'In your own words: how can a chain start and end with the same element but a different mass number?',
          after: 'Two betas undid what the alpha took from Z. The chain ends at stable lead-206, after 14 steps in all.',
        },
      },
      { say: "A chain like that is how radon gets into basements. It is a gas made in a later step of the uranium chain, and it seeps up from the soil." },
      {
        check: {
          ask: 'A student writes ²¹⁰Po (Z = 84) → ²⁰⁸Pb (Z = 82) + α. What does the audit say?',
          replies: ['It balances', 'Z does not balance', 'A does not balance: 208 + 4 = 212, not 210, so it should be lead-206', 'It should be a beta decay instead'],
          right: 2,
          why: 'An alpha has A = 4. 210 − 4 = 206, so the daughter is ²⁰⁶Pb. Z balances (82 + 2 = 84) but A does not, which is exactly what the audit is for.',
        },
      },
      { say: "A decay table lists A and Z for every nuclide, so the audit takes seconds. Never skip it because it feels obvious." },
      {
        say: "Half-life problems do not always come out in whole half-lives. Then the fraction left is a power of one half with a fractional exponent.",
        board: {
          title: 'Any time, not just whole half-lives',
          lines: [
            'Fraction left = (½)^(t ÷ T½)',
            '1.5 half-lives: (½)^1.5 = 0.354, about 35%',
            '2.5 half-lives: (½)^2.5 = 0.177, about 18%',
            'It lies between the whole-number answers on either side',
          ],
        },
      },
      {
        check: {
          ask: 'After 2.5 half-lives, what fraction of a radioactive sample remains?',
          replies: ['25%', '12.5%', 'About 18%', 'About 10%'],
          right: 2,
          why: 'After 2 half-lives 25% remains and after 3 it is 12.5%, so 2.5 must lie between them. (½)^2.5 = 0.177, about 18%. A between-the-neighbors check catches wrong exponents.',
        },
      },
      { say: "Now numbers. Cesium-137 has a half-life of about thirty years, a typical figure for someone planning how to store a waste source." },
      {
        solve: {
          title: 'Cesium-137 after 45 years',
          prompt: 'Cesium-137 has a half-life of 30.0 years. What percentage of a sample is left after 45.0 years?',
          answer: 35.4,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Number of half-lives = 45.0 ÷ 30.0 = 1.5.',
            'Fraction = (½)^1.5 = 0.5 × 0.707.',
          ],
          solution: 'Half-lives = 45 ÷ 30 = 1.5. Fraction = (½)^1.5 = 0.354, so 35.4% remains. Check: it lies between 50% (one half-life) and 25% (two).',
          after: 'The between-neighbors check says 35% is sensible. This is how a waste handler plans how long a source needs storing.',
        },
      },
      { say: "Dating asks the question the other way round: given the fraction left, how many half-lives have gone by?" },
      {
        solve: {
          title: 'The age of a bone',
          prompt: 'A bone has one eighth (12.5%) of the carbon-14 of a living bone. The half-life of carbon-14 is 5730 years. How old is the bone, in years?',
          answer: 17190,
          tolerance: 100,
          unit: 'years',
          hints: [
            'One eighth is (½)³, so how many half-lives have passed?',
            'Age = 3 × 5730 years.',
          ],
          solution: '1/8 = (½)³, so three half-lives have passed: 3 × 5730 = 17,190 years. Real carbon dating also corrects for slight changes in atmospheric carbon-14 over time.',
          after: 'Carbon dating works out to about fifty thousand years. After that too little carbon-14 is left to measure.',
        },
      },
      { say: "Last, comparing nuclei. Total binding energy grows with size, so to compare fairly we divide by the number of nucleons: binding energy per nucleon." },
      {
        say: "Iron-56 is near the top of the curve, at about 8.8 MeV per nucleon. Helium-4 has 7.1 and uranium-238 about 7.6.",
        board: {
          title: 'Binding energy per nucleon',
          lines: [
            'Helium-4: 7.1 MeV · Carbon-12: 7.7 MeV',
            'Iron-56: 8.8 MeV (near the peak)',
            'Uranium-238: 7.6 MeV',
            'Fusion and fission both move nuclei toward the peak',
          ],
        },
      },
      {
        solve: {
          title: 'Carbon-12 per nucleon',
          prompt: 'The mass defect of a carbon-12 atom is 0.0989 u. With 1 u = 931.5 MeV, what is the binding energy per nucleon, in MeV? (Carbon-12 has 12 nucleons.)',
          answer: 7.68,
          tolerance: 0.05,
          unit: 'MeV per nucleon',
          hints: [
            'Total binding = 0.0989 × 931.5 MeV.',
            'Then divide the total by 12 nucleons.',
          ],
          solution: 'Total = 0.0989 × 931.5 = 92.1 MeV. Per nucleon = 92.1 ÷ 12 = 7.68 MeV. Tables use whole-atom masses, so the electrons cancel out of the mass defect.',
          after: 'Carbon-12 is a little tighter than helium-4 per nucleon, and well short of iron-56.',
        },
      },
      { say: "A lower number per nucleon means a looser nucleus. Energy comes out whenever matter moves to a higher number on this curve." },
      {
        check: {
          ask: 'Splitting uranium-238 releases energy, even though its binding per nucleon (7.6 MeV) is below iron\'s. Why does splitting it release energy?',
          replies: ['Its products are more tightly bound per nucleon, so mass is converted to energy', 'Uranium has the most binding energy of any nucleus', 'Splitting always releases energy, whatever the nuclei', 'The neutrons weigh less than protons'],
          right: 0,
          why: 'Medium-sized fragments sit nearer the peak of the curve, so each nucleon is more tightly bound after the split. The mass difference is released as energy.',
        },
      },
      { say: "Carbon-12 sits between helium-4 and iron-56 on the curve, which matches what you would expect from its size." },
      {
        note: {
          prompt: 'Write the audit you will run on any decay or half-life answer.',
          example: 'Do A and Z balance? Is the fraction between its whole-number neighbors?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That is the whole practice toolkit: the audit, the exponent and the per-nucleon number. You will meet all three again on the job." },
      { say: "That finishes practice. Next we leave the lab bench and go to work: where people use all this for pay." },
    ],
    recap: [
      'Audit every decay: A and Z must match on both sides. An alpha takes 4 from A and 2 from Z, and a beta-minus adds 1 to Z.',
      'Fraction left is (½)^(t ÷ T½). A fractional exponent gives an answer between the two whole-number neighbors.',
      'Carbon dating counts half-lives from the carbon-14 left; one eighth means three half-lives.',
      'Binding energy per nucleon compares nuclei. Iron-56 is near the peak, so nuclear energy comes from moving toward it.',
    ],
    words: [
      { term: 'decay chain', means: 'a series of decays from one radioactive nucleus down to a stable one' },
      { term: 'daughter nucleus', means: 'the nucleus left behind after a decay' },
      { term: 'binding energy per nucleon', means: 'total binding energy divided by the number of nucleons, used to compare nuclei' },
    ],
    homework: {
      deed: 'Date three imaginary samples and balance three decays',
      how: '1. Invent three samples with carbon-14 left of 50%, 25% and 6.25%, and compute each age with a half-life of 5730 years.\n2. Write three decays (an alpha, a beta-minus, and one of your choice) and check A and Z on both sides.\n3. Make a small table of binding energy per nucleon for He-4, C-12, Fe-56 and U-238 from today\'s board and mark which way fusion and fission climb.\n4. Keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'phys202-9',
    title: 'GPS: the timing engineer and the relativity question',
    minutes: 13,
    goals: [
      'Explain why a clock error of one microsecond is a position error of 300 m',
      'Reckon the size of the speed and gravity effects on a GPS clock',
      'Answer a manager\'s technical question in a short email',
    ],
    steps: [
      {
        say: "From today the lessons are about work: how people paid to use this physics do it. First case: a question lands in a timing engineer's inbox.",
        board: {
          title: 'PHYS 202 · Lesson 9: GPS on the job',
          lines: [
            'The case: do we add relativity to our code?',
            'Why timing is position',
            'The size of each effect',
            'The answer, in an email a manager can use',
          ],
        },
      },
      { say: "Your company makes survey drones. Your manager asks: does our receiver code need relativity corrections? She wants a short answer today." },
      {
        say: "To answer, start with what a receiver does. It measures how long a signal took to arrive, and it turns that time into a distance.",
        board: {
          title: 'Why timing is position',
          lines: [
            'Distance = c × time delay (the signal travels at light speed)',
            '1 microsecond of error is about 300 m',
            '1 nanosecond of error is about 30 cm',
            'Four satellites fix three coordinates and the receiver clock',
          ],
        },
      },
      { say: "Everything depends on the satellites' atomic clocks agreeing with one common time. If they drift from ground time, every distance drifts too." },
      {
        say: "Two effects change a satellite clock, and they pull in opposite directions. Here are the figures, in the form you would put in a design note.",
        board: {
          title: 'Two effects on a satellite clock',
          lines: [
            'Speed 3.87 km/s: slows it by v² ÷ 2c² ≈ 8.3 × 10⁻¹¹',
            'That is about 7 μs a day slower (special relativity)',
            'Weaker gravity at 20,200 km: about 45 μs a day faster',
            'Net: about 38 μs a day faster than a ground clock',
          ],
        },
      },
      { say: "The first line uses a shortcut. For speeds far below c, γ is very close to 1 + v²/2c², so the clock runs slow by that tiny fraction." },
      {
        lab: {
          title: 'The error budget',
          at: 0,
          intro: "Come to the demonstration table. Ingrid has a model of a receiver, and we will let the clock error grow and watch what it does to the position.",
          steps: [
            {
              do: 'Set the satellite clock error to zero',
              see: 'Four range circles meet at a single point. The model position is exactly right.',
            },
            {
              do: 'Add one microsecond of clock error',
              ask: 'By how much is each range wrong?',
              replies: ['About 30 cm', 'About 300 m', 'About 300 km'],
              right: 1,
              why: '3.00 × 10⁸ m/s × 1 × 10⁻⁶ s = 300 m. Light covers a lot of ground in a microsecond, so tiny timing errors are big position errors.',
            },
            {
              do: 'Let one day pass with the 38 μs gain uncorrected',
              ask: 'About how far have the ranges drifted by the end of the day?',
              replies: ['About 11 m', 'About 1.1 km', 'About 11 km'],
              right: 2,
              why: '38 × 10⁻⁶ s × 3.00 × 10⁸ m/s = 11,400 m, about 11 km. The error grows every day, so the whole system would be useless within hours.',
            },
            {
              do: 'Switch on the factory clock offset',
              see: 'The drift stops. This effect is cancelled. Smaller errors remain, such as signal delay in the atmosphere, but they are meters and not kilometers.',
            },
          ],
          record: 'In your own words: why does the system need the correction applied every day, not once?',
          after: 'The correction is built into the rate of the clock, so it is applied continuously and nobody has to do it by hand.',
        },
      },
      {
        say: "Engineers solved it before launch. The satellite's clock rate is set a little slow on the ground, so in orbit it ticks right for ground time.",
        board: {
          title: 'What the system designers did',
          lines: [
            'Set the clock slow by 4.5 × 10⁻¹⁰ before launch',
            '10.23 MHz becomes 10.22999999543 MHz',
            'In orbit it then matches ground time',
            'The slightly elliptical orbit adds a small term (receiver)',
          ],
        },
      },
      {
        check: {
          ask: 'Why is the satellite clock set slightly slow before launch?',
          replies: ['To save power in orbit', 'So that in orbit, where it runs fast, it matches ground time', 'Because the satellite moves slowly', 'To make the clocks harder to copy'],
          right: 1,
          why: 'In orbit the clock gains 38 μs a day relative to the ground. Setting it slow by that fraction in advance makes the net rate come out right when it arrives.',
        },
      },
      { say: "One term is left for the receiver: a small correction for the orbit's slight ellipse, at most tens of nanoseconds. The specification gives it." },
      {
        say: "That document is IS-GPS-200, and it is public. A timing engineer reads it like a lawyer reads a statute: its numbers are the contract.",
      },
      {
        check: {
          ask: 'Does the phone in your pocket need to know relativity to give you a position?',
          replies: ['Yes, it solves Einstein\'s equations', 'No; the satellite signals already carry the corrections', 'Yes, but only on long trips', 'No, because relativity has no effect on GPS'],
          right: 1,
          why: 'The effects are real, but the designers handled the large ones in the satellite clock rate. The receiver follows a published formula and never runs relativity itself.',
        },
      },
      { say: "Let us put numbers to the two effects, starting with the one from motion, so you can check the design note's figures yourself." },
      {
        solve: {
          title: 'The speed effect, per day',
          prompt: 'A GPS satellite moves at 3.87 km/s. A moving clock runs slow by about v² ÷ (2c²). With c = 3.00 × 10⁸ m/s, how many microseconds does it lose in one day (86,400 s)?',
          answer: 7.2,
          tolerance: 0.2,
          unit: 'microseconds a day',
          hints: [
            'Use meters: v = 3870 m/s. v² = 1.50 × 10⁷, and 2c² = 1.8 × 10¹⁷.',
            'Fraction ≈ 8.3 × 10⁻¹¹. Multiply by 86,400 s and convert to microseconds.',
          ],
          solution: 'v² ÷ 2c² = (3870)² ÷ (2 × 9.0 × 10¹⁶) = 8.3 × 10⁻¹¹. Times 86,400 s = 7.2 × 10⁻⁶ s = 7.2 μs a day lost to motion.',
          after: 'Seven microseconds is 2 km of range a day, and it is the smaller of the two effects.',
        },
      },
      {
        check: {
          ask: 'A teammate says satellite clocks must run slow because they move fast, so the net correction should be slow. What is wrong with that?',
          replies: ['Nothing; the net is slow', 'Gravity\'s 45 μs gain beats motion\'s 7 μs loss, so the net is fast', 'Satellites do not move fast enough to matter', 'The two effects cancel exactly'],
          right: 1,
          why: 'Both effects are real but opposite. The gravity effect is bigger, so the satellite clock gains about 38 μs a day. Naming only one effect gives the wrong sign.',
        },
      },
      {
        solve: {
          title: 'What 38 microseconds costs',
          prompt: 'The uncorrected net gain is 38 μs in one day. Multiply by c = 3.00 × 10⁸ m/s. How many kilometers of range error is that after one day?',
          answer: 11.4,
          tolerance: 0.1,
          unit: 'km',
          hints: [
            '38 μs = 38 × 10⁻⁶ s.',
            'Distance = 3.00 × 10⁸ m/s × 38 × 10⁻⁶ s, then divide by 1000 for kilometers.',
          ],
          solution: '38 × 10⁻⁶ s × 3.00 × 10⁸ m/s = 11,400 m = 11.4 km. After a day the ranges would be off by over 11 km.',
          after: 'That is the number that goes in your email. Numbers like that turn a physics fact into a business decision.',
        },
      },
      { say: "Now write the reply. A good engineering email has three parts: the answer first, one number that backs it up, and what happens next." },
      {
        code: {
          title: 'Reply to your manager',
          kind: 'write',
          prompt: "Write a reply of 60 to 130 words to your manager's question: do we need relativity corrections in our receiver code? Give the answer first, then one number, then a next step.",
          starter: 'Hi,',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Gives the 38 microsecond figure', uses: '38' },
            { name: 'Says microseconds', uses: '(microsecond|μs)', flags: 'i' },
            { name: 'Gives the error in kilometers', uses: '(km|kilomet)', flags: 'i' },
            { name: 'Mentions the satellites', uses: 'satellite', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: no, you do not add it yourself, because the satellites already include it.',
            'Back it with 38 microseconds a day, which would be about 11 km of range error. End with one next step you will take.',
          ],
          solution: 'Hi Dana, short answer: no, we do not add relativity ourselves, because the satellites already include it. Their clocks are set slightly slow before launch, so in orbit they match ground time. Without that, they would gain about 38 microseconds a day, which is roughly 11 km of range error. Our receiver only needs the small orbit correction in the interface specification, IS-GPS-200, and our code already applies it. Next step: I will check that the correction is switched on in our build and send you the test result by Friday.',
          review: 'The professor looks for the answer first, one correct number with its unit, and a concrete next step, in plain language a manager can use.',
          after: 'That email answers the question in one read. A manager can act on it, and that is the standard on the job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a clock in orbit disagree with one on the ground, and which effect wins?',
          look: ['speed', 'gravity', 'fast', 'slow', 'net'],
          model: 'Motion slows the satellite clock by about 7 μs a day, but weaker gravity speeds it up by about 45 μs a day. Gravity wins, so the net is about 38 μs a day fast.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next case: radiation in a hospital, where half-lives and distances are handled every shift by people trained to keep everyone safe." },
    ],
    recap: [
      'A receiver turns signal delay into distance, so one microsecond of clock error is about 300 m of position error.',
      'Motion slows a GPS clock by about 7 μs a day and weaker gravity speeds it up by about 45 μs, a net gain of about 38 μs a day.',
      'Uncorrected, that is about 11 km of range error a day, so designers set the satellite clock rate slow before launch.',
      'A good technical email gives the answer first, one number with its unit, and a next step.',
    ],
    words: [
      { term: 'pseudorange', means: 'a distance estimate from a signal\'s travel time, before the receiver clock error is removed' },
      { term: 'interface specification', means: 'the public document that sets exactly how a system sends and receives signals' },
      { term: 'clock offset', means: 'the difference between a clock\'s time and a reference time' },
    ],
    homework: {
      deed: 'Explain why GPS needs relativity in a short email to someone',
      how: '1. Write 80 to 120 words: the answer first, then 38 microseconds a day and about 11 km, then why.\n2. Check every number against today\'s board before you send it.\n3. Send it to a friend or relative (or to yourself) and ask which sentence was hardest to follow.\n4. Keep the sent message and any reply.',
      link: 'https://www.gps.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'phys202-10',
    title: 'Nuclear medicine: half-lives, distance and ALARA',
    minutes: 13,
    goals: [
      'Plan how a short half-life changes a vial\'s activity through a shift',
      'Use time, distance and shielding to reduce a dose rate',
      'Read the units on a vial label and explain why PET gamma rays are 511 keV',
    ],
    steps: [
      {
        say: "Second case: a hospital. Half-lives and distances are used here every shift, by people trained to keep patients and themselves safe.",
        board: {
          title: 'PHYS 202 · Lesson 10: Radiation on the job',
          lines: [
            'A nuclear medicine technologist\'s morning',
            'Why short half-lives are chosen',
            'Time, distance, shielding: the ALARA habit',
            'The paperwork and the people',
          ],
        },
      },
      { say: "You are a trainee technologist in a nuclear medicine department. A scan needs technetium-99m, and your job today is to understand the morning's vials." },
      {
        say: "Technetium-99m is the workhorse of the field. Here is what you need to know about it before you touch a vial.",
        board: {
          title: 'Technetium-99m',
          lines: [
            'Half-life 6.0 hours; emits a 140 keV gamma ray',
            'A gamma camera sees where the tracer collects',
            'Little is left after a day or two',
            'Made in a generator on site from molybdenum-99 (66 hours)',
          ],
        },
      },
      { say: "The half-life is chosen on purpose: long enough to prepare, scan and image, short enough that little is left a day later." },
      {
        say: "The labels use their own units. Learn them, because a mix-up between activity and dose is exactly the kind of mistake a technologist must never make.",
        board: {
          title: 'Units on the label',
          lines: [
            'Becquerel (Bq): one decay each second. MBq is a million Bq',
            'Sievert (Sv): biological dose. μSv and mSv are common',
            'Old unit: 1 curie = 37 GBq',
            'A dose calibrator measures the activity in a vial',
          ],
        },
      },
      { say: "Activity says how many decays happen each second. Dose says what they do to a body. A technologist handles the activity and answers for the dose." },
      {
        lab: {
          title: 'A vial on the bench',
          at: 0,
          intro: "Come to the demonstration table. Dev has a model of a Tc-99m vial and a survey meter, and we will test what time, distance and shielding do.",
          steps: [
            {
              do: 'Measure the unshielded vial at 1 m',
              see: 'In this practice model the survey meter reads 40 μSv per hour at 1 m from the vial. The numbers are made up for practice; real readings depend on the vial\'s activity.',
            },
            {
              do: 'Step back to 2 m',
              ask: 'What does the meter read now?',
              replies: ['20 μSv/h', '10 μSv/h', '5 μSv/h'],
              right: 1,
              why: 'From a small source the dose rate falls as 1 ÷ r². Doubling the distance cuts it to a quarter, so 40 ÷ 4 = 10 μSv/h.',
            },
            {
              do: 'Slide a lead shield in front of the vial',
              see: 'The reading drops to a small fraction at once. A couple of millimeters of lead stops most 140 keV gamma rays. The activity in the vial has not changed.',
            },
            {
              do: 'Wait twelve hours, then check the vial',
              ask: 'The vial held 600 MBq. After 12 hours of waiting, how many MBq remain?',
              replies: ['300 MBq', '150 MBq', '75 MBq'],
              right: 1,
              why: '12 hours is two half-lives of 6 hours: 600 → 300 → 150 MBq. Waiting works, but only when the half-life is short.',
            },
          ],
          record: 'In your own words: which of time, distance or shielding is the cheapest to use first, and why?',
          after: 'The cheapest protections cost nothing: stay a little farther away and do not linger. Shields come next.',
        },
      },
      { say: "Notice what the shield did and did not do. It cut the dose rate and left the activity alone. Only time and the half-life change activity." },
      {
        check: {
          ask: 'Why is a 6-hour half-life useful for a medical tracer?',
          replies: ['It makes the gamma rays stronger', 'It lasts for months, so one vial serves a whole year', 'It lasts long enough to scan, yet little remains a day later', 'It removes the need for shielding'],
          right: 2,
          why: 'A tracer must stay active long enough to do the scan and fade soon after. A half-life of hours does both; a half-life of years would leave the patient radioactive far too long.',
        },
      },
      {
        say: "Three habits protect everyone, and one rule sits above them. Learn the habits as a set, because each one helps even when the others cannot.",
        board: {
          title: 'Time, distance, shielding',
          lines: [
            'Time: spend only as long as the task needs near the source',
            'Distance: dose rate falls as 1 ÷ r² from a small source',
            'Shielding: lead, tungsten, a heavy syringe shield',
            'ALARA: as low as reasonably achievable',
          ],
        },
      },
      { say: "In the U.S. the NRC and state agencies license this work. A worker's limit is 50 millisieverts a year, and ALARA aims far below it." },
      {
        solve: {
          title: 'The vial at five o\'clock',
          prompt: 'A Tc-99m vial reads 800 MBq at 8:00. Its half-life is 6.0 hours. How many MBq does it hold at 17:00, nine hours later?',
          answer: 283,
          tolerance: 3,
          unit: 'MBq',
          hints: [
            'Nine hours is 9 ÷ 6.0 = 1.5 half-lives.',
            'Fraction left = (½)^1.5 = 0.354. Multiply by 800.',
          ],
          solution: 'Half-lives = 9 ÷ 6.0 = 1.5. Fraction = (½)^1.5 = 0.354. Activity = 800 × 0.354 = 283 MBq. It lies between 400 (one half-life) and 200 (two).',
          after: 'That is how a department plans its day: scans booked late need a larger vial in the morning.',
        },
      },
      {
        solve: {
          title: 'Stepping back from a source',
          prompt: 'The dose rate at 0.50 m from a small source is 200 μSv per hour. What is it at 2.0 m, using the 1 ÷ r² rule?',
          answer: 12.5,
          tolerance: 0.2,
          unit: 'μSv/h',
          hints: [
            'The distance grows by 2.0 ÷ 0.50 = 4 times.',
            'The rate falls by 4² = 16 times: 200 ÷ 16.',
          ],
          solution: 'The distance is four times larger, so the rate is 4² = 16 times smaller: 200 ÷ 16 = 12.5 μSv/h.',
          after: 'Two steps back would have bought a factor of 16. Distance is the technologist\'s best friend.',
        },
      },
      {
        check: {
          ask: 'You halve your distance from a small unshielded source. What happens to the dose rate?',
          replies: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times larger'],
          right: 3,
          why: 'The dose rate goes as 1 ÷ r², so halving r multiplies it by 2², which is 4. That is why handling tools such as long tongs matter.',
        },
      },
      { say: "Everything is written down. A radiation safety officer audits the logs, and a badge dosimeter on your chest records your own dose month by month." },
      {
        say: "One more tool of the trade is PET. It uses fluorine-18, and its gamma rays come in pairs with a very specific energy.",
        board: {
          title: 'PET and fluorine-18',
          lines: [
            'Half-life about 110 minutes',
            'It emits a positron that meets an electron',
            'Both vanish, giving two gamma rays going opposite ways',
            'Each is 511 keV: the electron\'s rest energy, E = m c²',
          ],
        },
      },
      {
        check: {
          ask: 'Why is each PET gamma ray 511 keV?',
          replies: ['It is the energy of the detector', 'It equals the proton\'s rest energy', 'It is the rest energy of an electron (and of a positron), turned entirely into light', 'It is set by the camera\'s settings'],
          right: 2,
          why: 'Electron and positron have equal rest energies of 511 keV each, E = mc². When they annihilate, that energy leaves as two photons of 511 keV, back to back.',
        },
      },
      {
        note: {
          prompt: 'Write your own ALARA rule for handling a source: one sentence each for time, distance and shielding.',
          example: 'Time: plan before I start. Distance: use tongs. Shielding: keep the syringe in its shield.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next case: light and chips. We read the datasheet of an LED and decide what a sensor can see." },
    ],
    recap: [
      'Activity (Bq) counts decays per second and dose (Sv) measures the effect on a body; the label shows activity.',
      'Technetium-99m has a 6-hour half-life: long enough to scan, short enough that little remains a day later.',
      'Time, distance and shielding cut a dose rate, and dose rate falls as 1 ÷ r², under the rule of ALARA.',
      'PET uses positrons: electron and positron annihilate into two 511 keV photons that go back to back.',
    ],
    words: [
      { term: 'becquerel', means: 'the unit of activity: one nuclear decay each second' },
      { term: 'sievert', means: 'the unit of radiation dose, a measure of its effect on the body' },
      { term: 'ALARA', means: 'as low as reasonably achievable, the rule for keeping radiation exposure small' },
      { term: 'dosimeter', means: 'a badge or meter that records a worker\'s radiation dose' },
      { term: 'dose calibrator', means: 'an instrument that measures the activity in a vial' },
    ],
    homework: {
      deed: 'Build a decay and distance table for a 1000 MBq source',
      how: '1. In a spreadsheet make a column of hours from 0 to 12 and a second for activity of a 1000 MBq source with a 6.0 hour half-life: =1000*0.5^(hours/6).\n2. Make a second table of dose rate at 0.5, 1, 2 and 4 m, starting from 100 μSv/h at 1 m, using 1 ÷ r².\n3. Read the EPA\'s page on radiation sources, and write three sentences: one everyday source and how large it is.\n4. This is a paper exercise. Do not handle any radioactive material.',
      link: 'https://www.epa.gov/radiation',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'phys202-11',
    title: 'Light and chips: reading a datasheet',
    minutes: 13,
    goals: [
      'Turn a band gap into the color of an LED or the cutoff of a sensor',
      'Read peak wavelength and forward voltage on a datasheet',
      'Name the laser classes and the first safety step for a strong laser',
    ],
    steps: [
      {
        say: "Third case: a product. You will use the photon and the atom to read a datasheet, the one-page truth sheet every part comes with.",
        board: {
          title: 'PHYS 202 · Lesson 11: Datasheets for light',
          lines: [
            'The band gap sets an LED\'s color',
            'The band gap sets what a sensor can see',
            'Peak wavelength and forward voltage',
            'Laser classes and eye safety',
          ],
        },
      },
      { say: "You are a junior engineer on a doorbell camera. Your manager asks: what color for the power light, and can silicon see a 1550 nm beam?" },
      { say: "In a solid, electrons live in energy bands with a gap between. A semiconductor's gap is small, 1 to 3 eV, so ordinary light can cross it." },
      {
        say: "The gap links everything in this lesson. Light that matches it is made or detected, and light that does not match passes straight by.",
        board: {
          title: 'Gap, photon, color',
          lines: [
            'A photon needs energy of at least the gap to cross it',
            'Longest wavelength that works: λ = 1240 ÷ gap (nm)',
            'LED: an electron falls across and emits that photon',
            'Sensor or solar cell: a photon lifts an electron across',
          ],
        },
      },
      { say: "LED color comes straight from the gap: red near 1.9 eV, blue near 2.7 eV. The efficient blue LED won the 2014 Nobel Prize in Physics." },
      {
        say: "Silicon is the material of most sensors and solar cells, so its numbers are worth remembering.",
        board: {
          title: 'Silicon',
          lines: [
            'Band gap: 1.12 eV',
            'Cutoff: 1240 ÷ 1.12 ≈ 1100 nm, in the near infrared',
            'Photons below 1.12 eV pass through, undetected',
            'Telecom beams at 1310 and 1550 nm need other materials',
          ],
        },
      },
      { say: "Silicon sensors respond across the visible and near infrared, fading past about 1100 nm. Detectors for 1550 nm use indium gallium arsenide." },
      {
        lab: {
          title: 'LEDs and a silicon sensor',
          at: 0,
          intro: "Come to the demonstration table. Ingrid has a red LED, a blue LED, a silicon sensor and an infrared remote, and we will test the datasheet's claims.",
          steps: [
            {
              do: 'Light the red LED and read its meter',
              see: 'Peak at 650 nm, so the photon energy is 1.9 eV. The forward voltage reads about 2 V.',
            },
            {
              do: 'Swap in the blue LED',
              ask: 'Its photons are 2.7 eV. Which forward voltage do you expect?',
              replies: ['About 1.2 V', 'About 3 V', 'About 6 V'],
              right: 1,
              why: 'Each electron must drop across a gap of about 2.7 eV, so it takes roughly 2.7 V or a little more. A blue LED needs more volts than a red one.',
            },
            {
              do: 'Aim the silicon sensor at a 1550 nm beam',
              ask: 'Will the sensor respond?',
              replies: ['Yes, 1550 nm is bright', 'No: its 0.80 eV photons are below the 1.12 eV gap', 'Yes, but only weakly'],
              right: 1,
              why: '1240 ÷ 1550 = 0.80 eV, under silicon\'s 1.12 eV gap. No electron is lifted, however many photons arrive.',
            },
            {
              do: 'Look at the infrared remote through the phone camera',
              see: 'When a button is pressed the camera usually shows a purple-white glow. Its silicon sees 940 nm light that your eye cannot.',
            },
          ],
          record: 'In your own words: how does the gap decide both an LED\'s color and a sensor\'s limit?',
          after: 'One number, the gap, explains the glow of the LED and the blindness of the sensor.',
        },
      },
      {
        check: {
          ask: 'Which LED has the largest band gap?',
          replies: ['An infrared LED at 940 nm', 'A red LED at 650 nm', 'A green LED at 525 nm', 'A blue LED at 450 nm'],
          right: 3,
          why: 'Bigger gap means a more energetic photon and a shorter wavelength. Blue at 450 nm has the shortest wavelength of these, so the largest gap, about 2.8 eV.',
        },
      },
      {
        say: "Now the datasheet itself. Four entries answer most questions, and one quick rule lets you test whether a datasheet makes sense.",
        board: {
          title: 'Reading the datasheet',
          lines: [
            'Peak wavelength: where the LED is brightest, in nm',
            'Forward voltage Vf: the voltage across it when it conducts',
            'Rule: Vf is roughly at least the photon energy in volts',
            'Also check maximum current and the viewing angle',
          ],
        },
      },
      {
        check: {
          ask: 'A datasheet lists a green LED with a peak wavelength of 525 nm. About how much energy does each photon carry?',
          replies: ['0.42 eV', '2.36 eV', '6.5 eV', '23.6 eV'],
          right: 1,
          why: '1240 ÷ 525 = 2.36 eV. So the typical forward voltage should be a little over 2.4 V. If the sheet claimed 1 V, you would suspect a typo.',
        },
      },
      {
        solve: {
          title: 'Color from the gap',
          prompt: 'A new LED material has a band gap of 2.64 eV. What is the wavelength of its light, in nm? (λ = 1240 ÷ E.)',
          answer: 470,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'Use λ (nm) = 1240 ÷ E (eV).',
            '1240 ÷ 2.64.',
          ],
          solution: 'λ = 1240 ÷ 2.64 = 470 nm. That is blue. A larger gap would move it toward violet; a smaller gap toward green and red.',
          after: 'Material scientists tune the gap by mixing elements, and the color follows.',
        },
      },
      {
        say: "Lasers have a safety scheme of classes. You will see the class printed on the label, and it tells you what care is needed.",
        board: {
          title: 'Laser classes (a summary)',
          lines: [
            'Class 1: safe in normal use',
            'Class 2: visible, up to 1 mW; blinking protects the eye',
            'Class 3R: up to 5 mW; do not look into the beam',
            'Class 3B and 4: eye and skin hazards; trained people only',
          ],
        },
      },
      { say: "A designer never tests a laser above Class 2 without a trained laser safety officer, eyewear rated for that exact wavelength and a controlled room." },
      {
        solve: {
          title: 'The sensor and the 1550 nm beam',
          prompt: 'What is the energy, in eV, of a photon of 1550 nm light? (E = 1240 ÷ λ.) Compare it with the 1.12 eV gap of silicon.',
          answer: 0.8,
          tolerance: 0.01,
          unit: 'eV',
          hints: [
            'E = 1240 ÷ 1550.',
            'It comes out under 1 eV.',
          ],
          solution: 'E = 1240 ÷ 1550 = 0.80 eV. That is below silicon\'s 1.12 eV gap, so silicon cannot detect it at all.',
          after: 'That one number answers the manager\'s second question: choose a different detector material.',
        },
      },
      {
        check: {
          ask: 'A lab bench laser is labeled Class 3B. What is the right first step before you use it?',
          replies: ['Point it at a wall to test it', 'Ask the laser safety officer for the rules and eyewear rated for its wavelength', 'Wear ordinary sunglasses', 'Cover it with tape and run it'],
          right: 1,
          why: 'Class 3B can injure an eye even from a reflection. The first step is always the people and rules in charge of laser safety, and eyewear rated for that wavelength.',
        },
      },
      { say: "Now write the answer to the product manager. Name the material, compare the energies, and say what you will do next." },
      {
        code: {
          title: 'Answer the product manager',
          kind: 'write',
          prompt: "Write 50 to 120 words to your product manager. Say what color class of LED you suggest for the power light and whether the silicon sensor can see a 1550 nm beam, with the energies to back it up.",
          starter: 'Hi,',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Names silicon', uses: 'silicon', flags: 'i' },
            { name: 'Gives the 1.12 eV gap or the 1100 nm cutoff', uses: '(1\\.12|1100|1107)' },
            { name: 'Mentions 1550 nm or infrared', uses: '(1550|infrared)', flags: 'i' },
            { name: 'Uses the unit eV', uses: 'eV' },
          ],
          hints: [
            'Answer both questions: the LED color first, then the sensor.',
            'For the sensor: a 1550 nm photon has 0.80 eV, below silicon\'s 1.12 eV gap, so a different detector is needed.',
          ],
          solution: 'Hi Sam, two answers. For the power light, pick a green or red LED, and check its datasheet for forward voltage, since blue needs about 3 V. For the 1550 nm beam, our silicon sensor cannot see 1550 nm: that photon has only 0.80 eV, below silicon\'s 1.12 eV gap, so it passes straight through. The cutoff is about 1100 nm. We would need an indium gallium arsenide detector. I will send two part numbers by Thursday.',
          review: 'The professor looks for two clear answers, the right energies with units, and a next step, in language a non-engineer follows.',
          after: 'Two questions, two answers, one number each. That is how a good engineer writes to a manager.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a material\'s band gap decide both the color of an LED and the longest wavelength a sensor can detect?',
          look: ['gap', 'photon', 'energy', 'electron', 'wavelength'],
          model: 'A photon must carry at least the gap energy to lift an electron across, and an LED emits that same energy as an electron falls back. A bigger gap means shorter wavelength light, and a smaller gap lets a sensor see longer wavelengths.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next case: the MRI scanner, where a magnet that is always on and a radio pulse make a picture of the inside of the body." },
    ],
    recap: [
      'A semiconductor\'s band gap sets the photon energy it can make or detect, and λ (nm) = 1240 ÷ gap (eV).',
      'Silicon\'s gap is 1.12 eV, a cutoff near 1100 nm, so it cannot detect 1550 nm light with 0.80 eV photons.',
      'On a datasheet, peak wavelength gives the photon energy, and forward voltage should be roughly at least that many volts.',
      'Lasers above Class 2 need the laser safety officer, rated eyewear and a controlled room.',
    ],
    words: [
      { term: 'band gap', means: 'the energy gap electrons must cross in a solid, which sets the light it can emit or absorb' },
      { term: 'forward voltage', means: 'the voltage across a diode while it is conducting and, for an LED, lighting' },
      { term: 'peak wavelength', means: 'the wavelength at which a light source is brightest' },
      { term: 'laser class', means: 'a rating of how hazardous a laser is to the eyes and skin' },
    ],
    homework: {
      deed: 'Read an LED datasheet and check its numbers against the physics',
      how: '1. Find a datasheet for any LED: search a part number from a hobby-shop site or from a package, or use a product page that lists wavelength and voltage.\n2. Write down its peak wavelength and typical forward voltage.\n3. Compute the photon energy (1240 ÷ λ) and check that the voltage is roughly at least that many volts.\n4. If you have a TV remote, look at it through your phone camera while pressing a button, and note what you see.\n5. Write three sentences saying what the datasheet told you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'phys202-12',
    title: 'MRI: the field that is always on',
    minutes: 13,
    goals: [
      'Compute the radio frequency an MRI scanner uses from its field strength',
      'Explain why MRI radio waves are not ionizing',
      'Describe the safety zones and why screening comes first',
    ],
    steps: [
      {
        say: "Fourth case: a hospital scanner. You will use the photon energy from unit 1 to see why it is safe in one way, and why it demands care in another.",
        board: {
          title: 'PHYS 202 · Lesson 12: MRI and its magnet',
          lines: [
            'The case: a visitor at the scanner door',
            'Resonance: field strength sets the frequency',
            'Why the radio waves are not ionizing',
            'Safety zones and the screening form',
          ],
        },
      },
      { say: "You are a new assistant at an imaging center. A relative arrives at the scanner door with a steel water bottle, saying, it is off today." },
      { say: "An MRI magnet is a superconducting coil. In normal use it is never switched off, so the field is there even when nothing is being scanned." },
      {
        say: "The size of that field is the whole story of the danger. It is hard to feel how strong it is, so compare it with things you know.",
        board: {
          title: 'The scale of the field',
          lines: [
            'Earth\'s field: about 50 microtesla',
            'A clinical MRI scanner: 1.5 or 3 tesla',
            '1.5 T is about 30,000 times Earth\'s field',
            'Steel objects can fly at the magnet: the projectile effect',
          ],
        },
      },
      { say: "The protons in water are hydrogen nuclei, each a tiny spinning magnet. In a strong field they wobble at a frequency set by the field." },
      {
        say: "That wobble is a resonance. The protons respond to a radio pulse at exactly that frequency, and give back a signal the scanner's coils can pick up.",
        board: {
          title: 'The Larmor frequency',
          lines: [
            'For hydrogen, f = 42.58 MHz per tesla × B',
            '1.5 T gives 63.9 MHz; 3 T gives 127.7 MHz',
            'The scanner sends a radio pulse at that frequency',
            'The protons answer with a radio signal',
          ],
        },
      },
      { say: "The field varies slightly across the body, so the frequency varies from place to place. That tells the computer where the signal came from." },
      {
        lab: {
          title: 'Field strength and frequency',
          at: 0,
          intro: "Come to the demonstration table. Dev has a magnet model with a field dial, and we will see what frequency the hydrogen answers at each setting.",
          steps: [
            {
              do: 'Set the field to 0.5 tesla',
              see: 'Hydrogen resonates at 42.58 × 0.5 = 21.3 MHz. That was a typical field in the early scanners.',
            },
            {
              do: 'Raise the field to 1.5 tesla',
              ask: 'At what frequency does hydrogen answer now?',
              replies: ['21.3 MHz', '63.9 MHz', '191.6 MHz'],
              right: 1,
              why: 'Frequency is proportional to field: 42.58 × 1.5 = 63.9 MHz. Triple the field, triple the frequency.',
            },
            {
              do: 'Double that field to 3.0 tesla',
              ask: 'What frequency does the scanner now use?',
              replies: ['127.7 MHz', '63.9 MHz', '255.5 MHz'],
              right: 0,
              why: 'Doubling the field doubles the frequency: 2 × 63.9 = 127.7 MHz. Stronger fields give stronger signals, but the machines cost more and the hazards grow.',
            },
            {
              do: 'Compare with a radio dial',
              see: 'The FM band runs from 88 to 108 MHz. A 3 T scanner works a little above it, which is why scanner rooms are shielded: outside radio would swamp the faint signal.',
            },
          ],
          record: 'In your own words: what links the strength of the magnet to the frequency of the radio pulse?',
          after: 'The frequency is simply proportional to the field. Measure one and you know the other.',
        },
      },
      {
        check: {
          ask: 'The scanner has not run all day. What is the field strength in the magnet room?',
          replies: ['Zero, since no scan is running', 'Full strength; the magnet stays on', 'Half strength, to save power', 'Zero until the door is closed'],
          right: 1,
          why: 'A superconducting magnet is kept on continuously, because switching it off and on is slow and costly. The field is always there, so the room is always dangerous to steel.',
        },
      },
      {
        say: "Now ask whether the radio pulse could harm cells the way X-rays can. The test is the photon energy, E = h f, using the same equation as before.",
        board: {
          title: 'Photon energy of an MRI pulse',
          lines: [
            'E = h f, with f about 64 MHz',
            'E ≈ 2.6 × 10⁻⁷ eV, about 264 billionths of an eV',
            'Breaking a chemical bond needs several eV',
            'So it is non-ionizing. Heating is its concern, not damage',
          ],
        },
      },
      {
        solve: {
          title: 'The frequency at 1.5 tesla',
          prompt: 'Hydrogen resonates at 42.58 MHz for each tesla of field. What frequency, in MHz, does a 1.5 T scanner use?',
          answer: 63.9,
          tolerance: 0.2,
          unit: 'MHz',
          hints: [
            'f = 42.58 × B.',
            '42.58 × 1.5.',
          ],
          solution: 'f = 42.58 MHz/T × 1.5 T = 63.87 MHz ≈ 63.9 MHz. Doubling the field to 3 T doubles it to 127.7 MHz.',
          after: 'That frequency sits in the radio range, which is why the coils are called radio-frequency coils.',
        },
      },
      {
        solve: {
          title: 'One radio photon, in energy',
          prompt: 'What is the energy of one photon at 63.9 MHz, in nanoelectron-volts? Use h = 4.136 × 10⁻¹⁵ eV·s, and 1 neV = 10⁻⁹ eV.',
          answer: 264,
          tolerance: 3,
          unit: 'neV',
          hints: [
            'E = h f = 4.136 × 10⁻¹⁵ eV·s × 6.39 × 10⁷ Hz.',
            'That is about 2.64 × 10⁻⁷ eV. Convert to neV by multiplying by 10⁹.',
          ],
          solution: 'E = 4.136 × 10⁻¹⁵ × 6.39 × 10⁷ = 2.64 × 10⁻⁷ eV = 264 neV. Ionizing a molecule takes several eV, about ten million times more.',
          after: 'The radio photons are far too weak to ionize anything. The hazards of an MRI room are the magnet itself and the heating of tissue.',
        },
      },
      {
        say: "Because the magnet is the hazard, the department is laid out in zones, each with tighter rules. The zones are a U.S. standard of practice.",
        board: {
          title: 'MR safety zones (U.S. practice)',
          lines: [
            'Zone I: open to the public',
            'Zone II: reception and screening',
            'Zone III: restricted; only screened people, supervised',
            'Zone IV: the scanner room itself',
          ],
        },
      },
      { say: "Everyone past Zone II fills in a screening form: implants, pacemakers, metal fragments, pregnancy. The radiology team decides who enters." },
      {
        check: {
          ask: 'A screening form says a patient has a small metal implant of unknown type. What is the right next step?',
          replies: ['Let them in, since small implants are fine', 'Ask them to hold the metal against the magnet', 'Hold them at the zone line and ask the radiology team to identify the implant', 'Scan at a lower field and hope for the best'],
          right: 2,
          why: 'Implants may move, heat or fail in a strong field. Nobody guesses: the team identifies the device and checks its MR label and conditions first.',
        },
      },
      { say: "Devices carry a label: MR Safe, MR Conditional or MR Unsafe. Conditional means safe only under stated conditions, such as field strength." },
      {
        check: {
          ask: 'Why is the radio pulse of an MRI scanner non-ionizing?',
          replies: ['Its photons carry far too little energy to knock electrons out of atoms', 'The magnet absorbs it', 'Radio waves never travel through the body', 'It is switched on for only a few seconds'],
          right: 0,
          why: 'Each photon carries about a few hundred billionths of an eV, while freeing an electron takes several eV. How long the pulse lasts does not change the energy of each photon.',
        },
      },
      { say: "Now explain it. A calm, accurate paragraph for a nervous friend is part of the job, though never a replacement for the clinic's own advice." },
      {
        code: {
          title: 'Explain MRI to a nervous friend',
          kind: 'write',
          prompt: "In 60 to 130 words, explain to a friend how an MRI scanner works and why it is not like an X-ray. Say that the clinic's staff will screen them, and give no medical advice.",
          starter: 'An MRI is',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Mentions the magnet', uses: 'magnet', flags: 'i' },
            { name: 'Mentions radio', uses: 'radio', flags: 'i' },
            { name: 'Says X-ray or ionizing', uses: '(ionizing|X-ray)', flags: 'i' },
            { name: 'Mentions screening or asking the staff', uses: '(screen|ask the)', flags: 'i' },
          ],
          hints: [
            'Think of the scanner as a big magnet plus a radio: the magnet lines up the hydrogen in water, the radio makes it answer.',
            'Say there is no X-ray, then say the staff will screen for metal because the magnet is always on.',
          ],
          solution: 'Think of the scanner as a very large magnet and a radio. The magnet lines up the tiny magnets in the hydrogen atoms of your body\'s water. Then the machine sends a quiet radio pulse, and the atoms answer with a radio signal that a computer turns into a picture. There is no X-ray and no ionizing radiation. It is loud, and you have to lie still, so ask the staff for ear protection. They will screen you for metal first, because the magnet is always on.',
          review: 'The professor looks for accurate physics in plain words, a clear contrast with X-rays, a mention of screening, and no medical advice.',
          after: 'Plain, correct and calm. That is what a nervous friend needs to hear, and what a good colleague can say.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an MRI room dangerous for steel even though its radio waves are harmless?',
          look: ['magnet', 'field', 'always', 'steel', 'radio'],
          model: 'The danger is the magnet, which is always on and strong enough to pull steel objects in at speed. The radio waves are harmless because each photon has far too little energy to ionize atoms.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That ends the jobs unit. Next you build one thing of your own: a field guide of real devices and their numbers, in four steps." },
    ],
    recap: [
      'An MRI magnet is always on, about 30,000 times Earth\'s field at 1.5 T, so steel can fly at it at any time.',
      'Hydrogen resonates at 42.58 MHz per tesla, so 1.5 T uses 63.9 MHz and 3 T uses 127.7 MHz.',
      'Each radio photon is about 264 neV, far below the several eV needed to ionize, so MRI is non-ionizing.',
      'Zones I to IV and a screening form protect people, and nobody guesses about an implant.',
    ],
    words: [
      { term: 'Larmor frequency', means: 'the frequency at which a nucleus wobbles in a magnetic field, proportional to the field' },
      { term: 'ionizing radiation', means: 'radiation whose photons carry enough energy to knock electrons out of atoms' },
      { term: 'projectile effect', means: 'the pull of a strong magnet on steel objects, which can fly at the machine' },
      { term: 'MR Conditional', means: 'a label meaning a device is safe in the scanner only under stated conditions' },
    ],
    homework: {
      deed: 'Make an MRI facts card with a Larmor table and a plain explanation',
      how: '1. In a spreadsheet make a table of field B = 0.5, 1.5, 3 and 7 T and the hydrogen frequency =42.58*B.\n2. Search for the FDA\'s page on MRI and copy three safety points in your own words.\n3. Write your 100-word explanation of MRI, read it to someone and note the question they still have.\n4. Never enter an MRI room without staff. This is learning at a desk.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'phys202-13',
    title: 'Your project, step 1: plan the field guide',
    minutes: 13,
    goals: [
      'Choose five devices that really contain modern physics',
      'Write a plan table with a number, a source and an expected size for each',
      'State the scope of the project in a short paragraph',
    ],
    steps: [
      {
        say: "For the last unit you carry out one project over four lessons and keep it. Today you plan it: a field guide of five devices and five calculations.",
        board: {
          title: 'PHYS 202 · Lesson 13: Plan your field guide',
          lines: [
            'The project: a field guide to five devices',
            'Choosing devices with real physics inside',
            'Where each number will come from',
            'A plan you can check',
          ],
        },
      },
      {
        say: "A field guide is what a naturalist carries to name what she sees. Yours names the modern physics inside things you already own, with real numbers.",
        board: {
          title: 'The shape of the guide',
          lines: [
            'Five devices from your home or pocket',
            'For each: the physics, one real number, one calculation',
            'A source for every number: a label, a datasheet, a standard',
            'Then a page of checks and a one-page summary',
          ],
        },
      },
      { say: "Pick devices with real modern physics inside, whose numbers you can find without opening anything. Never open a device: read what is printed on it." },
      {
        say: "Here are good candidates. Each one matches an idea from this class, so your five can cover relativity, photons, atoms, nuclei and semiconductors.",
        board: {
          title: 'Good candidates',
          lines: [
            'Phone GPS: 38 μs a day, from lesson 9',
            'LED bulb or screen: photon energy from the color',
            'Wi-Fi router: photon energy at 2.4 or 5 GHz',
            'Solar calculator: silicon\'s 1100 nm cutoff',
            'Ionization smoke detector: americium-241 (never open it)',
          ],
        },
      },
      { say: "Spread your five over different ideas, so the guide shows the whole class and not the same lesson five times over." },
      { say: "A smoke detector makes a good example: many hold a tiny americium-241 source, half-life 432 years. Check its label, and never open one." },
      {
        lab: {
          title: 'Sorting the candidates',
          at: 0,
          intro: "Come to the demonstration table. Ingrid has laid out ten household things, and we will sort them into good and poor choices for the guide.",
          steps: [
            {
              do: 'Look over the ten things on the table',
              see: 'A phone, an LED bulb, a router, a solar calculator, a smoke detector, a TV remote, a laser pointer, an electric kettle, a wall clock and a flashlight.',
            },
            {
              do: 'Ask of each: can I find a number without opening it?',
              ask: 'Which would be a poor choice?',
              replies: ['A bulb whose label gives its color and watts', 'A detector whose label names its source', 'A device whose only number is inside a sealed case'],
              right: 2,
              why: 'You never open a device for this project. It is unsafe and not needed, because labels, manuals and makers\' pages hold every number you need.',
            },
            {
              do: 'Ask of each: is there real modern physics in it?',
              ask: 'Which has the least modern physics in it?',
              replies: ['The router', 'The electric kettle', 'The phone\'s GPS'],
              right: 1,
              why: 'A kettle heats by plain electrical resistance. The router uses photons, the phone relies on relativity, and an LED or solar cell depends on the band gap.',
            },
            {
              do: 'Pick five and write the number each needs',
              see: 'A typical pick: phone (38 μs a day), LED bulb (photon energy), router (about 10 μeV), solar calculator (1100 nm), smoke detector (432 years). Five different ideas.',
            },
          ],
          record: 'In your own words: what makes a device a good choice for this project?',
          after: 'A good choice has real physics, a findable number and no need to open anything.',
        },
      },
      { say: "A good plan fits on one page. If you cannot say what a row will show before you start, that row is too vague, so sharpen it." },
      {
        check: {
          ask: 'Where is the safest place to find out what a smoke detector contains?',
          replies: ['Open the case and read the source', 'On its label or the maker\'s documentation', 'Hold it against a radio', 'Take the source out and weigh it'],
          right: 1,
          why: 'The label or the maker\'s page tells you. Opening a detector, or taking anything out of it, is unnecessary and may be illegal where a radioactive source is inside.',
        },
      },
      {
        say: "Next, the plan table. It has one row for each device, and every row names its number, its source and the size you expect before you calculate.",
        board: {
          title: 'The plan table',
          lines: [
            'Device | physics idea | number needed | source | expect',
            'Phone | relativity | 38 μs a day | Ashby, 2003 | ×c ≈ 11 km',
            'Keep each unit in its own column',
            'Write the expected size before you compute',
          ],
        },
      },
      { say: "Write the expected size first. If you know an answer should be near two electron-volts, you will notice when your sheet says two thousand." },
      {
        check: {
          ask: 'Which source is best for a number in your guide?',
          replies: ['A forum post that sounds confident', 'A friend\'s memory', 'An official or maker\'s page that anyone can check', 'Whichever page appears first'],
          right: 2,
          why: 'A good source can be checked by a reader. A label, a maker\'s datasheet or a government or standards page can; a confident-sounding post cannot.',
        },
      },
      { say: "Try the arithmetic for two rows now, so you know the plan is workable. The first is the Wi-Fi router, and the second is the smoke detector's source." },
      {
        solve: {
          title: 'A Wi-Fi photon',
          prompt: 'A Wi-Fi router transmits at 2.4 GHz. Use h = 4.136 × 10⁻¹⁵ eV·s. What is the energy of one photon, in microelectron-volts (1 μeV = 10⁻⁶ eV)?',
          answer: 9.93,
          tolerance: 0.05,
          unit: 'μeV',
          hints: [
            'E = h f, with f = 2.4 × 10⁹ Hz.',
            '4.136 × 10⁻¹⁵ × 2.4 × 10⁹ = 9.93 × 10⁻⁶ eV. Convert to μeV.',
          ],
          solution: 'E = 4.136 × 10⁻¹⁵ eV·s × 2.4 × 10⁹ Hz = 9.93 × 10⁻⁶ eV = 9.93 μeV, about two hundred thousand times less than a visible photon.',
          after: 'Row two of your plan table is done, and the result is believable: tiny.',
        },
      },
      {
        solve: {
          title: 'The smoke detector\'s source',
          prompt: 'An americium-241 source has a half-life of 432 years. What percentage of it remains after 20 years?',
          answer: 96.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Half-lives = 20 ÷ 432 = 0.0463.',
            'Fraction = (½)^0.0463 = 0.968.',
          ],
          solution: 'Half-lives = 20 ÷ 432 = 0.0463. Fraction = (½)^0.0463 = 0.968, so 96.8% remains. A detector\'s source barely changes in its lifetime.',
          after: 'That is why the detector works for ten years or more without fading: the half-life is far longer than its life.',
        },
      },
      { say: "Now put the scope in writing. A small project that is finished beats a big one that stalls, and five devices is enough." },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: "In 50 to 130 words, state your project: the five devices, what you will calculate for each, where the numbers will come from and how you will check them.",
          starter: 'My project is',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Says five or 5 devices', uses: '(five|5)', flags: 'i' },
            { name: 'Mentions a spreadsheet or table', uses: '(spreadsheet|table)', flags: 'i' },
            { name: 'Mentions where the numbers come from', uses: '(source|datasheet|label)', flags: 'i' },
            { name: 'Mentions checking', uses: 'check', flags: 'i' },
          ],
          hints: [
            'Name the five devices in your first sentence.',
            'Then say what number you will compute for each, the source, and the check you will run.',
          ],
          solution: 'My project is a field guide to five devices in my home: my phone\'s GPS, an LED bulb, the Wi-Fi router, a solar calculator and a smoke detector. For each one I will explain the physics in two sentences and compute one real number, such as a photon energy or a clock correction. I will record a source for every number, from a label, a datasheet or a government page. I will keep everything in a spreadsheet with a column for the check I expect. I will finish in four sittings and show it to my sister.',
          review: 'The professor looks for five named devices, a stated calculation for each, sources for the numbers and a check that can fail.',
          after: 'That paragraph is your contract with yourself. Keep it where you will see it.',
        },
      },
      {
        note: {
          prompt: 'List your five devices and the one number you will find or compute for each.',
          example: 'Phone: net clock gain. Bulb: photon energy. Router: photon energy. Calculator: cutoff. Detector: fraction left.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next lesson you do it: collect the numbers, put them in a spreadsheet and calculate." },
    ],
    recap: [
      'A good project device has real modern physics inside, a number you can find on its label or documentation, and never needs to be opened.',
      'A plan table lists each device, its physics, the number needed, the source and the size you expect before you calculate.',
      'A source is good when a reader can check it: a label, a maker\'s datasheet, a government or standards page.',
      'A small finished project beats a large stalled one: five devices and one calculation each is enough.',
    ],
    words: [
      { term: 'scope', means: 'the limits of a project: what it will and will not include' },
      { term: 'source', means: 'the place a number came from, written down so a reader can check it' },
      { term: 'expected value', means: 'the rough size you predict for a result before you calculate it' },
    ],
    homework: {
      deed: 'Plan the field guide: five devices, five numbers, five sources',
      how: '1. Choose five devices from your home or pocket, each with a different idea from this class: relativity, photons, atoms, nuclei, semiconductors.\n2. Make a plan table in a spreadsheet or on paper: device, physics idea, the number needed, where you will find it, the size you expect.\n3. Write your plan paragraph of 60 to 120 words and keep it at the top of the sheet.\n4. Do not open or take apart any device. Read labels and documentation only.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'phys202-14',
    title: 'Your project, step 2: collect and calculate',
    minutes: 13,
    goals: [
      'Keep a log of raw numbers with units and sources',
      'Put constants in their own cells and write formulas that point at them',
      'Carry the calculation through and round once at the end',
    ],
    steps: [
      {
        say: "Today is the doing: collect the five numbers, put the physics in a spreadsheet and get answers. The aim is a log someone else could repeat.",
        board: {
          title: 'PHYS 202 · Lesson 14: Doing the project',
          lines: [
            'A log: raw numbers, units and sources',
            'Constants in cells of their own',
            'Formulas, not a calculator',
            'One real observation: a lamp seen in a CD',
          ],
        },
      },
      {
        say: "The log is where evidence lives. Everything in it must be traceable, so write what you found exactly as printed, not what you think it meant.",
        board: {
          title: 'The log',
          lines: [
            'Value, unit, where it was found, and the date',
            'Copy exactly what is printed; do not round yet',
            'Write what you could not find, not a guess',
            'One row for every number',
          ],
        },
      },
      { say: "Constants go in their own labeled cells: h, c and the electron-volt. Every formula points at them, so a correction happens in one place only." },
      {
        say: "Here are the habits that make a spreadsheet trustworthy. A few characters in a formula separate a sheet that works from one that quietly lies.",
        board: {
          title: 'Spreadsheet habits',
          lines: [
            'Constants: B1 = 4.136E-15 (eV·s), B2 = 3.00E+08 (m/s)',
            'Energy in eV from nm: =1240/A5',
            'Energy from frequency: =$B$1*A6   (A6 in Hz)',
            'Percent left: =100*0.5^(years/half_life)',
            'Put units in the header, not in the cells',
          ],
        },
      },
      { say: "The dollar signs lock a cell so a copied formula still points at the constant. Forgetting them is the commonest spreadsheet mistake." },
      {
        lab: {
          title: 'One spreadsheet row, step by step',
          at: 0,
          intro: "Come to the demonstration table. Dev has a spreadsheet open on the model computer, and we will build one row for a blue LED.",
          steps: [
            {
              do: 'Type the constants into labeled cells',
              see: 'Cell B1 holds h = 4.136E-15 eV·s and cell B2 holds c = 3.00E+08 m/s. Each has its unit in the label beside it.',
            },
            {
              do: 'Enter the LED wavelength in cell A5',
              ask: 'A5 holds 450, in nm. Which formula gives the photon energy in eV?',
              replies: ['=1240/A5', '=A5*1240', '=A5/1240'],
              right: 0,
              why: 'E in eV = 1240 ÷ λ in nm. The wavelength goes on the bottom: a longer wavelength means a smaller energy.',
            },
            {
              do: 'Copy a formula that uses h down a column',
              ask: 'Which formula still points at the constant after you copy it from row 6 to row 7?',
              replies: ['=B1*A6', '=$B$1*A6', 'Neither works'],
              right: 1,
              why: 'The dollar signs lock cell B1. Without them the copy shifts to B2 and silently uses the wrong number.',
            },
            {
              do: 'Read the result for the 450 nm LED',
              see: '1240 ÷ 450 = 2.76 eV, which fits a blue LED. It agrees with the size you wrote in the plan table, so the row passes its first check.',
            },
          ],
          record: 'In your own words: why do the constants go in their own cells?',
          after: 'A sheet built this way can be checked by anyone, including you in six months.',
        },
      },
      {
        check: {
          ask: 'A student\'s sheet shows a Wi-Fi photon energy of 9.93 in a column headed eV. The expected size is about 10 μeV. What most likely happened?',
          replies: ['A unit slip: the answer was in μeV but was read as eV', 'The router is unusually strong', 'The constant h was too small', 'Nothing; Wi-Fi photons are that energetic'],
          right: 0,
          why: 'The true value is 9.93 × 10⁻⁶ eV, which is 9.93 μeV. The digits are right and only the prefix was lost, so the answer is a million times too big. A size check against the ballpark catches this.',
        },
      },
      { say: "Keep the log open while you work and write each number the moment you find it. Memory invents details that were never there." },
      { say: "If a label gives a number in other units, convert it at once and write both in the log, so a reader can follow every step you took." },
      { say: "One rule keeps results honest: carry full precision through the calculation and round once, at the end, to the precision of your least certain input." },
      {
        solve: {
          title: 'An infrared remote',
          prompt: 'A TV remote\'s LED has a peak wavelength of 940 nm, from its datasheet. What is the energy of one photon, in eV? (E = 1240 ÷ λ.)',
          answer: 1.32,
          tolerance: 0.01,
          unit: 'eV',
          hints: [
            'Use E (eV) = 1240 ÷ λ (nm).',
            '1240 ÷ 940.',
          ],
          solution: 'E = 1240 ÷ 940 = 1.319 eV, rounded to 1.32 eV. It is under visible energies (1.8 to 3.1 eV), which is why your eye cannot see it.',
          after: 'Just above silicon\'s 1.12 eV gap, which is why a phone camera can see the remote and your eye cannot.',
        },
      },
      {
        check: {
          ask: 'You use E = h c ÷ λ in joules with λ = 650 nm. Which value of λ goes into the formula?',
          replies: ['650', '6.5 × 10⁻⁷ m', '6.5 × 10⁻⁹ m', '0.65 m'],
          right: 1,
          why: 'In SI units wavelength must be in meters: 650 nm = 650 × 10⁻⁹ m = 6.5 × 10⁻⁷ m. A wavelength left in nanometers makes the energy a billion times wrong.',
        },
      },
      {
        solve: {
          title: 'A GPS photon',
          prompt: 'The civilian GPS signal L1 has a frequency of 1575.42 MHz. With h = 4.136 × 10⁻¹⁵ eV·s, what is one photon\'s energy, in μeV?',
          answer: 6.52,
          tolerance: 0.05,
          unit: 'μeV',
          hints: [
            'Convert to hertz: 1575.42 MHz = 1.57542 × 10⁹ Hz.',
            'E = h f = 4.136 × 10⁻¹⁵ × 1.57542 × 10⁹ eV. Convert to μeV.',
          ],
          solution: 'E = 4.136 × 10⁻¹⁵ × 1.57542 × 10⁹ = 6.52 × 10⁻⁶ eV = 6.52 μeV. Like Wi-Fi, a radio photon is a million times weaker than visible light.',
          after: 'Wi-Fi at 9.9 μeV and GPS at 6.5 μeV: the same family of numbers, because both are radio waves.',
        },
      },
      { say: "Look at the two radio answers side by side before you move on. Both being a few μeV is itself a check on your arithmetic." },
      {
        say: "One real observation makes the guide yours. A CD spreads light into its colors, and a simple glance tells you what kind of lamp you are looking at.",
        board: {
          title: 'A spectroscope from a CD',
          lines: [
            'Hold a CD at an angle to a lamp, in a dim room',
            'Never look at the sun or any laser through it',
            'A fluorescent bulb shows a few sharp bright lines',
            'An incandescent bulb shows a smooth rainbow',
          ],
        },
      },
      { say: "Write down what you see in words and a sketch. An observation you can show to someone is worth more than a number you looked up." },
      {
        check: {
          ask: 'A label is smudged and you cannot read the wavelength. What should you log?',
          replies: ['A guess that sounds right', 'The number from a similar-looking product', 'That it is unreadable, and look for the manual or the maker\'s page', 'Nothing; skip the device quietly'],
          right: 2,
          why: 'A log records what you actually found. Write that the label was unreadable and get the number from the manual or the maker\'s page, with that source named.',
        },
      },
      {
        note: {
          prompt: 'Write the first line of your log: the first device, its number, the unit, the source and today\'s date.',
          example: 'LED bulb, peak 450 nm, from the box label, 12 May.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next lesson you check every number three ways and give the draft to a reader." },
    ],
    recap: [
      'A log keeps each raw value with its unit, source and date, and says plainly when a number could not be found.',
      'Constants go in their own labeled cells and formulas point at them, with dollar signs to lock the cell when copying.',
      'Convert units at the start, carry full precision through the calculation, and round once at the end.',
      'An observation you made yourself, such as a CD spectrum, makes a project more than a list of looked-up numbers.',
    ],
    words: [
      { term: 'log', means: 'a dated record of what you found, with units and sources' },
      { term: 'absolute reference', means: 'a spreadsheet cell reference with dollar signs that stays fixed when a formula is copied' },
      { term: 'precision', means: 'how finely a number is known, shown by its digits' },
    ],
    homework: {
      deed: 'Collect your five numbers and calculate them in a spreadsheet',
      how: '1. Make a sheet with labeled constant cells (h, c) and a log table: device, value, unit, source, date.\n2. For each device, find the number from its label or the maker\'s page. Write it exactly as printed.\n3. Calculate the physics number in a formula that points at the constants.\n4. Optional: view two lamps through a CD, as in class, and sketch them. Never look at the sun or a laser.\n5. Save a copy of the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'phys202-15',
    title: 'Your project, step 3: check and improve',
    minutes: 13,
    goals: [
      'Check each result for size, units and against a reference value',
      'Compute a percent difference and name a likely cause',
      'Use a reader\'s confusion to improve the guide',
    ],
    steps: [
      {
        say: "A result nobody has checked is a guess with decimals. Today you check each of your five numbers three ways, then give the guide to a reader.",
        board: {
          title: 'PHYS 202 · Lesson 15: Checking the project',
          lines: [
            'Ballpark: is the size right?',
            'Reference: does a trusted value agree?',
            'Percent difference, and its cause',
            'A reader: where did a real person get lost?',
          ],
        },
      },
      {
        say: "The three checks are quick and catch different problems. Run all three on every number, in this order, and write what you found beside it.",
        board: {
          title: 'Three checks',
          lines: [
            '1. Units and size: is the order of magnitude sensible?',
            '2. A reference value or a second method to compare with',
            '3. Percent difference = |mine − ref| ÷ ref × 100',
            'Then a reader finds what you can no longer see',
          ],
        },
      },
      { say: "Start with the ballpark. A visible photon is about 2 eV, a Wi-Fi photon 10 μeV, a GPS clock gain tens of μs a day. Far off? Hunt for a unit slip." },
      {
        say: "These sizes are worth keeping in your head. They let you spot a wrong answer without a calculator.",
        board: {
          title: 'Sizes to remember',
          lines: [
            'Visible photon: 1.8 to 3.1 eV',
            'Wi-Fi or GPS photon: about 5 to 20 μeV',
            'GPS net clock gain: 38 μs a day',
            'Half-lives: Tc-99m 6 h, C-14 5730 y, Am-241 432 y',
          ],
        },
      },
      {
        lab: {
          title: 'Dev\'s two answers',
          at: 2,
          intro: "Come to the ripple tank. Dev measured a wavelength and compared it with the prediction, and we will decide how well they agree.",
          steps: [
            {
              do: 'Read Dev\'s measurement and the prediction',
              see: 'Dev counted five wavelengths over 20 cm, so he measured 4.0 cm. The prediction from the dipper\'s frequency and the wave speed was 4.2 cm.',
            },
            {
              do: 'Work out the percent difference from the prediction',
              ask: 'What is |4.0 − 4.2| ÷ 4.2 × 100?',
              replies: ['About 5%', 'About 0.2%', 'About 50%'],
              right: 0,
              why: '0.2 ÷ 4.2 = 0.048, about 5%. A difference only means something once you compare it with how well each value is known.',
            },
            {
              do: 'Name a likely cause',
              ask: 'Which cause is most plausible?',
              replies: ['The ruler can be read only to about ±0.5 cm at each end of the 20 cm', 'Relativity shortens ripples', 'The dipper emits single photons'],
              right: 0,
              why: 'An error of 0.5 cm at each end could add up to 1 cm over five wavelengths. That is 0.2 cm per wavelength, about 5%, so the gap is the size of reading errors and not a failure of the physics.',
            },
            {
              do: 'Decide what Dev writes in his log',
              see: 'He writes: measured 4.0 cm, predicted 4.2 cm, 5% apart, consistent with ruler error; to repeat over a longer stretch. A difference is not an error until you can name its cause.',
            },
          ],
          record: 'In your own words: when is a percent difference a problem and when is it just noise?',
          after: 'Dev never throws a difference away. He names the cause and says what he would do to shrink it.',
        },
      },
      { say: "Notice that a difference is not an error until you can name its cause. Write the cause beside the percentage." },
      {
        check: {
          ask: 'A student reports that GPS clocks gain 38 ms a day, but the expected size was tens of microseconds. What is the best first step?',
          replies: ['Accept it, since a bigger number is safer', 'Round it to 38 μs without checking', 'Ask a friend to change it', 'Check units and conversions: it is 1000 times off'],
          right: 3,
          why: '38 ms is 38,000 μs, a thousand times the expected size. A factor like that is almost always a unit slip, such as a missed conversion between milli and micro.',
        },
      },
      {
        solve: {
          title: 'A percent difference',
          prompt: 'Your GPS photon energy came out 6.50 μeV. The reference value is 6.52 μeV. What is the percent difference from the reference?',
          answer: 0.31,
          tolerance: 0.02,
          unit: '%',
          hints: [
            'Difference = |6.50 − 6.52| = 0.02.',
            'Divide by the reference, 6.52, and multiply by 100.',
          ],
          solution: '|6.50 − 6.52| ÷ 6.52 × 100 = 0.02 ÷ 6.52 × 100 = 0.31%. That is tiny, and likely from rounding h.',
          after: 'A third of a percent is rounding. A result five percent or more off deserves a hunt for a real slip.',
        },
      },
      { say: "Small differences usually come from rounding a constant. Big ones, say over five percent, mean look for a slip before you write anything else down." },
      {
        check: {
          ask: 'Your two methods for a number disagree by 40%. What should you do?',
          replies: ['Average them and move on', 'Trust the one you did first', 'Find the cause: check units, constants and inputs in both methods', 'Pick the one closer to what you hoped for'],
          right: 2,
          why: 'A 40% gap means one method, or both, has a slip. Averaging hides it. Go back through the inputs and units, because the cause is the finding.',
        },
      },
      {
        solve: {
          title: 'How much weaker?',
          prompt: 'How many times larger is a 2.0 eV visible photon than a 9.93 μeV Wi-Fi photon? (1 μeV = 10⁻⁶ eV.)',
          answer: 201400,
          tolerance: 3000,
          unit: 'times',
          hints: [
            'Convert 9.93 μeV to eV: 9.93 × 10⁻⁶ eV.',
            'Ratio = 2.0 ÷ (9.93 × 10⁻⁶).',
          ],
          solution: '2.0 ÷ 9.93 × 10⁻⁶ = 201,400, about two hundred thousand times. The size of the gap is why Wi-Fi is harmless to molecules.',
          after: 'Two hundred thousand times is the figure to put in your guide. It makes the idea of a photon concrete.',
        },
      },
      { say: "That size gap is why Wi-Fi is harmless to molecules and visible light can drive chemistry, from photosynthesis to the chemistry of vision." },
      {
        say: "For the second check you need trusted values. Name your reference beside each number, so a reader can look it up the same way.",
        board: {
          title: 'Where to find references',
          lines: [
            'NIST for constants: h, c and the electron-volt',
            'IS-GPS-200 for signals; Ashby (2003) for clocks',
            'The maker\'s datasheet for a part\'s wavelength and voltage',
            'Write the source next to every number',
          ],
        },
      },
      { say: "NIST, the U.S. National Institute of Standards and Technology, publishes accepted values of the constants, with their uncertainties, free to all." },
      { say: "Now the reader. Give your draft to someone who has not taken this class, and say nothing. Watch where they frown or stop, and write those places down." },
      { say: "Reader and writer are on one team. The reader is not marking you, only showing you what the page does when you are not there to help." },
      {
        check: {
          ask: 'Your reader says, I did not follow step 3. What should you do?',
          replies: ['Explain it aloud and leave the page as it is', 'Tell them to read it again more carefully', 'Rewrite step 3 so the page explains itself', 'Remove step 3 from the guide'],
          right: 2,
          why: 'The reader is the test. If the page needs you beside it to make sense, the page is not finished. Fix the writing; do not defend it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a result with a source and a check worth more than a bare number?',
          look: ['source', 'check', 'trust', 'reader', 'repeat'],
          model: 'A bare number cannot be trusted or repeated. A source shows where it came from and a check shows it is the right size, so a reader can believe it and test it for themselves.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next lesson you finish the guide and learn how to show it: on a résumé, in a portfolio and in an interview." },
    ],
    recap: [
      'Check every number three ways: its size and units, a reference value and its percent difference. Then a reader checks the whole guide.',
      'Percent difference is |mine − reference| ÷ reference × 100. Small gaps are usually rounding, and gaps over about 5% need a hunt for a slip.',
      'A factor of exactly 1000 or a million usually means a unit slip, like milli against micro.',
      'A page that needs you beside it is not finished: fix the writing when a reader gets lost.',
    ],
    words: [
      { term: 'percent difference', means: 'how far a value is from a reference, as a percentage of the reference' },
      { term: 'order of magnitude', means: 'the size of a number measured in powers of ten' },
      { term: 'reference value', means: 'a trusted, published value used to check your own result' },
    ],
    homework: {
      deed: 'Check all five numbers and test the guide on a reader',
      how: '1. For each number write a ballpark note, a unit check and a reference value (use NIST for constants), and a percent difference where a reference exists.\n2. Fix at least one thing your checks found and write what it was.\n3. Give the draft to one person who has not taken this class. Stay quiet and mark where they stop or frown.\n4. Rewrite those places and keep the person\'s questions in a notes page.',
      link: 'https://physics.nist.gov/cuu/Constants/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'phys202-16',
    title: 'Your project, step 4: finish and show it',
    minutes: 13,
    goals: [
      'Finish the guide with a one-page summary and a list of sources',
      'Write a résumé line that is true, specific and checkable',
      'Give a sixty-second account of the project, and name what to learn next',
    ],
    steps: [
      {
        say: "Today you finish. A project nobody sees is a private hobby. Shown well, it is evidence that you can learn, calculate, check and explain.",
        board: {
          title: 'PHYS 202 · Lesson 16: Finish and show it',
          lines: [
            'A one-page summary of the guide',
            'The résumé line: a verb, a number, a check',
            'A portfolio page anyone can open',
            'The 60-second answer, and what to learn next',
          ],
        },
      },
      {
        say: "Finishing is its own skill. Close the guide with four parts so that a stranger can pick it up and understand it in a minute.",
        board: {
          title: 'Finish the guide',
          lines: [
            'A cover line: what it is and what it found',
            'One page for each device: idea, number, source, check',
            'A summary table of the five results',
            'A list of sources at the end',
          ],
        },
      },
      { say: "Put the summary table first, because most readers stop after one page. Five rows: the device, the number, the unit, and how well it checked out." },
      {
        say: "Next, the résumé line. Employers skim, so one line has to carry what you did, how much, and how you know it is right.",
        board: {
          title: 'The résumé line',
          lines: [
            'Start with a strong verb: built, calculated, verified',
            'Say what and how many: 5 devices, 5 calculations',
            'Say the check: against published values',
            'One line. Claim only what is true and in your project',
          ],
        },
      },
      { say: "Never claim more than you did. If you read five labels and computed five numbers, say that. An interviewer may ask about any word on the line." },
      {
        lab: {
          title: 'Rehearsing the 60-second answer',
          at: 0,
          intro: "Come to the demonstration table. Ingrid is practicing her project answer on Dev with a stopwatch, and we will help her tighten it.",
          steps: [
            {
              do: 'Time her first draft aloud',
              see: 'At a normal pace a person says about 150 words a minute, so sixty seconds is about 150 words. Ingrid\'s first draft runs 95 seconds, too long.',
            },
            {
              do: 'Cut the draft to fit',
              ask: 'What should she cut first?',
              replies: ['The result', 'Detail in the action the listener does not need', 'The whole situation'],
              right: 1,
              why: 'The listener needs where you started and what you found. Fine detail of the steps can wait for a follow-up question, so it goes first.',
            },
            {
              do: 'Add one real error her checks caught',
              ask: 'Which is the best way to say it?',
              replies: ['I made no mistakes.', 'My check caught a unit slip, GHz used as Hz, and I fixed it.', 'The calculator was wrong.'],
              right: 1,
              why: 'Naming a real error and the fix shows you check your work, and that is what an interviewer wants to hear. Saying none were made rings false.',
            },
            {
              do: 'Say it again from the top',
              see: 'The second run takes 58 seconds, and it is clearer. Saying it out loud is what turns notes into an answer you can give.',
            },
          ],
          record: 'In your own words: what is the one sentence you want a listener to remember about your project?',
          after: 'Rehearsal is part of the work. Ten minutes of practice now saves you from stumbling when it counts.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest for this project?',
          replies: ['Responsible for a physics project', 'Built a 6-page guide with 5 device calculations, each checked against published values', 'Helped with physics and learned a lot', 'Interested in modern physics'],
          right: 1,
          why: 'It has a verb, numbers, and a check. The others say nothing a reader could verify. Only claim it if your guide really is that.',
        },
      },
      {
        say: "Now show it where someone can open it. The aim is a link or a file that works for a person who has never met you.",
        board: {
          title: 'Show it',
          lines: [
            'Save a PDF and a shared link anyone can open',
            'Check the link in a private window before sending it',
            'Leave out private details: address, phone number',
            'Add it to your résumé under Projects',
          ],
        },
      },
      { say: "A portfolio page is a clear place for evidence: a title, one table or picture, two sentences on what you did, and a link. A shared document works." },
      {
        say: "In an interview you get about a minute. A four-part order keeps it clear, and every part is one or two sentences.",
        board: {
          title: 'The 60-second answer (STAR)',
          lines: [
            'Situation: what you set out to do',
            'Task: the questions you wanted answered',
            'Action: what you calculated and how you checked it',
            'Result: what you found and what you would do next',
          ],
        },
      },
      {
        check: {
          ask: 'Which part comes last in a sixty-second STAR answer?',
          replies: ['The situation', 'The task', 'The action', 'The result and what you would do next'],
          right: 3,
          why: 'End on the outcome. The listener leaves remembering what you found and that you know what comes next, not the details of the middle.',
        },
      },
      { say: "Prepare an honest answer for what went wrong. Name one real error your checks caught, like a unit slip, and what you changed." },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project, between 18 and 45 words: a strong verb, how many things, and how you checked them. Say only what is true.',
          starter: 'Responsible for a physics project.',
          tests: [
            { name: 'Between 18 and 45 words', words: [18, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Contains a number', uses: '\\d' },
            { name: 'Starts from a strong verb somewhere', uses: '(built|calculated|verified|measured|designed|wrote)', flags: 'i' },
            { name: 'Says how it was checked', uses: '(NIST|source|reference|checked)', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: '(responsible for|helped with)', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Built or Calculated, and give a number.',
            'End with the check: checked every figure against published reference values.',
          ],
          solution: 'Built a 6-page field guide to 5 household devices, calculating photon energy, clock error and decay, and checked every figure against published reference values.',
          review: 'The professor looks for a strong verb, real numbers, a check, and only claims the project can back up.',
          after: 'One line, a verb, a number and a check. Edit it until every word is true.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you would do differently. Which answer is best?',
          replies: ['Nothing; it was perfect', 'Blame the lack of equipment', 'Name one real limit and one specific next step', 'Say the question is unfair'],
          right: 2,
          why: 'An honest limit, such as only five devices, plus a concrete next step shows judgment. Claiming perfection or blaming tools does not.',
        },
      },
      {
        say: "Where next? PHYS 302, Quantum Mechanics, gives the electron wave its equations. PHYS 301 does mechanics with calculus.",
      },
      { say: "This physics leads to photonics, nuclear engineering, medical physics, semiconductors and timing systems. Your guide speaks that language." },
      {
        note: {
          prompt: 'Write your 60-second answer in five sentences: situation, task, action, result, and what you would do next.',
          example: 'I wanted to see modern physics in my own home. I picked five devices. I calculated one number each and checked it. ...',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That is Modern Physics, from the clock in orbit to a guide you made yourself. Take the final test when you are ready, and keep the guide." },
    ],
    recap: [
      'Finish the guide with a cover line, one page for each device, a summary table of the results and a list of sources.',
      'A résumé line has a strong verb, a number and a check, and claims only what your project really shows.',
      'Share a PDF or link that opens for a stranger, check it in a private window, and leave out private details.',
      'Answer in sixty seconds with the STAR order and name one real error your checks caught, then say what you would do next.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work shown as evidence of what you can do' },
      { term: 'résumé line', means: 'one short line on a résumé that says what you did and how you know it worked' },
      { term: 'STAR method', means: 'situation, task, action, result: an order for telling a short story about your work' },
    ],
    homework: {
      deed: 'Finish the guide, share it, and write two résumé lines',
      how: '1. Add a summary table and a sources page, and save the guide as a PDF.\n2. Share it with one person, check the link in a private window, and ask what one thing they learned.\n3. Write two résumé lines: a verb, a number and a check, with only true claims.\n4. Record yourself giving the 60-second answer on your phone, listen once and note one fix.\n5. Keep all of it in one folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'An observer on Earth watches a spaceship pass at 0.6c. Compared with a clock on Earth, how does the ship\'s clock appear to run?',
    replies: ['Faster', 'Slower, by a factor of 1.25', 'At the same rate', 'It stops'],
    right: 1,
    why: 'The moving clock runs slow in the observer\'s frame, by the Lorentz factor γ = 1.25 at 0.6c. Its own crew sees nothing odd about it.',
  },
  {
    ask: 'A 50 m long rocket moves past you at 0.8c, pointing in its direction of motion. About how long do you measure it?',
    replies: ['30 m', '83 m', '50 m', '25 m'],
    right: 0,
    why: 'L = L₀ ÷ γ = 50 ÷ 1.67 = 30 m. Lengths along the motion shrink. A longer reading than 50 m can never come out.',
  },
  {
    ask: 'Which statement is one of Einstein\'s two postulates of special relativity?',
    replies: ['Time is the same for every observer', 'Mass and energy are unrelated', 'Nothing travels faster than sound', 'Light travels at the same speed in vacuum for every observer'],
    right: 3,
    why: 'The postulates are that physics is the same in every inertial frame and that the speed of light in vacuum is the same for all observers. Time and length are not absolute: they follow from this.',
  },
  {
    ask: 'A particle of mass 2.0 × 10⁻²⁷ kg is converted entirely to energy. Roughly how much energy is that? (c = 3.0 × 10⁸ m/s)',
    replies: ['6.0 × 10⁻¹⁹ J', '1.8 × 10⁻¹⁰ J', '6.0 × 10⁻²⁷ J', '1.8 × 10⁻¹¹ J'],
    right: 1,
    why: 'E = mc² = 2.0 × 10⁻²⁷ × 9.0 × 10¹⁶ = 1.8 × 10⁻¹⁰ J. The factor of c² is huge, 9 × 10¹⁶, so small masses are large energies.',
  },
  {
    ask: 'Blue light shines on a metal and ejects electrons. You replace it with dim blue light of the same color. What changes?',
    replies: ['The electrons are slower', 'No electrons are ejected', 'Fewer electrons come out, with the same energies', 'The electrons come out after a delay'],
    right: 2,
    why: 'Dimming reduces the number of photons, not the energy of each. So fewer electrons come out, each still with the same energy hf − φ. There is no delay.',
  },
  {
    ask: 'A photon has a wavelength of 620 nm. What is its energy? (E in eV = 1240 ÷ λ in nm)',
    replies: ['2.0 eV', '0.50 eV', '3.1 eV', '768 eV'],
    right: 0,
    why: 'E = 1240 ÷ 620 = 2.0 eV. That is an orange-red visible photon. Multiplying instead of dividing would give the absurd 768 eV.',
  },
  {
    ask: 'Which has the longest de Broglie wavelength if all move at the same speed?',
    replies: ['A bowling ball', 'A proton', 'A raindrop', 'An electron'],
    right: 3,
    why: 'λ = h/(mv). At the same speed, the lightest particle has the longest wavelength. An electron is much lighter than a proton, and far lighter than the others.',
  },
  {
    ask: 'What did the few alpha particles that bounced straight back from gold foil show?',
    replies: ['Atoms contain neutrons', 'The atom has a tiny, dense, positive nucleus', 'Electrons orbit in fixed levels', 'Gold absorbs alpha particles'],
    right: 1,
    why: 'Only a small, heavy, positively charged center could throw a fast alpha particle back. That discovery gave us the nucleus, Rutherford, 1911.',
  },
  {
    ask: 'A hydrogen electron drops from n = 2 to n = 1. Which describes the photon emitted compared to the 3 to 2 drop?',
    replies: ['Less energy, and a longer wavelength', 'The same energy', 'More energy, and a shorter wavelength', 'More energy, and a longer wavelength'],
    right: 2,
    why: 'E₂ − E₁ = 10.2 eV, far above the 1.89 eV of the 3 to 2 drop. More energy means a shorter wavelength. It is ultraviolet, about 122 nm.',
  },
  {
    ask: 'Uranium-238 (Z = 92) decays by emitting an alpha particle. What is the daughter nucleus?',
    replies: ['Thorium-234 (Z = 90)', 'Protactinium-238 (Z = 91)', 'Thorium-238 (Z = 90)', 'Neptunium-238 (Z = 93)'],
    right: 0,
    why: 'An alpha particle takes away two protons and four nucleons. 92 − 2 = 90 is thorium, and 238 − 4 = 234. Both numbers must balance.',
  },
  {
    ask: 'A muon lasts 2.2 μs at rest and moves at 0.98c, where γ is about 5.0. About how far does it travel, as measured from the ground?',
    replies: ['650 m', '130 m', '11 km', '3.2 km'],
    right: 3,
    why: 'The ground sees its lifetime stretched to 11 μs, and 0.98c × 11 μs is about 3.2 km. Without dilation it would reach only about 650 m.',
  },
  {
    ask: 'Light of 400 nm shines on a metal with work function 2.30 eV. What stopping voltage is needed?',
    replies: ['0.80 V', '3.10 V', '5.40 V', 'None, since no electrons are freed'],
    right: 0,
    why: 'The photon has 1240 ÷ 400 = 3.10 eV. KE max = 3.10 − 2.30 = 0.80 eV, so the stopping voltage is 0.80 V.',
  },
  {
    ask: 'A hydrogen electron falls from n = 3 to n = 1. What is the photon\'s energy, and where is it in the spectrum?',
    replies: ['1.89 eV, visible red', '10.2 eV, ultraviolet', '12.1 eV, ultraviolet', '12.1 eV, visible'],
    right: 2,
    why: '13.6 × (1 − 1/9) = 12.1 eV. Jumps down to n = 1 are the Lyman family, whose photons carry too much energy to be visible.',
  },
  {
    ask: 'Radon-222 (Z = 86) decays by emitting an alpha particle. What is the daughter nucleus?',
    replies: ['Radium-226, Z = 88', 'Polonium-218, Z = 84', 'Polonium-222, Z = 84', 'Astatine-222, Z = 85'],
    right: 1,
    why: 'An alpha carries off 2 protons and 4 nucleons. Z goes from 86 to 84, which is polonium, and A from 222 to 218.',
  },
  {
    ask: 'Uncorrected, GPS satellite clocks would gain about 38 μs a day. About how much range error is that after a day?',
    replies: ['About 11 km', 'About 11 m', 'About 1.1 m', 'About 38 m'],
    right: 0,
    why: 'Range error is c times the time error: 3.00 × 10⁸ m/s × 38 × 10⁻⁶ s is about 11,400 m, or 11 km.',
  },
  {
    ask: 'A source gives 80 μSv per hour at 1 m and can be treated as a small point. What is the rate at 4 m?',
    replies: ['40 μSv/h', '20 μSv/h', '10 μSv/h', '5 μSv/h'],
    right: 3,
    why: 'Dose rate goes as 1 ÷ r². Four times the distance gives 16 times less: 80 ÷ 16 = 5 μSv/h.',
  },
  {
    ask: 'Silicon has a band gap of 1.12 eV. Which light can a silicon detector not detect?',
    replies: ['Green light at 525 nm', 'Infrared at 1550 nm', 'Near infrared at 940 nm', 'Red light at 650 nm'],
    right: 1,
    why: 'The cutoff is 1240 ÷ 1.12, about 1100 nm. A 1550 nm photon has only 0.80 eV, too little to lift an electron across the gap.',
  },
  {
    ask: 'A hospital MRI magnet has not scanned anyone all day. What should you assume about the magnet room?',
    replies: ['The field is off, so metal is safe', 'The field is at half strength', 'The field is still on, so steel can be pulled in', 'The field switches on when the door closes'],
    right: 2,
    why: 'A superconducting magnet stays on all the time. Steel can be pulled in at speed whether or not a scan is running.',
  },
  {
    ask: 'Your sheet says a GPS clock gains 38 ms a day, but you expected tens of microseconds. What is the best first step?',
    replies: ['Accept it, since a bigger number is safer', 'Round it to 38 μs without checking', 'Ask a friend to change the result', 'Check the units: the answer is 1000 times too big'],
    right: 3,
    why: '38 ms is 38,000 μs. A factor of exactly 1000 almost always means a unit slip, so check the conversion before anything else.',
  },
  {
    ask: 'Which résumé line is strongest for a physics project?',
    replies: ['Responsible for a physics project', 'Built a guide with 5 device calculations, each checked against published values', 'Helped with physics and learned a lot', 'Interested in modern physics'],
    right: 1,
    why: 'It has a strong verb, a number and a check a reader could verify. The others claim nothing specific. Only write it if it is true of your project.',
  },
];
