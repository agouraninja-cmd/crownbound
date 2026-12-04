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
];
