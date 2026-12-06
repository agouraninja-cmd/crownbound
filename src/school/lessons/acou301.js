// ACOU 301 — Fundamentals of Acoustics. Professor Marisol Quispe, the Echo Room,
// in the Proving Works. Sixteen lessons in four units and the final test; the shape is written
// at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acou301-1',
    title: 'Sound waves and the decibel',
    minutes: 13,
    goals: [
      'Say what sound is, and find its wavelength from its frequency',
      'Convert between sound pressure in pascals and decibels',
      'Predict how decibels change with distance and with a second source',
    ],
    steps: [
      {
        say: 'Welcome to the Echo Room. I tuned concert halls for a living, and every one of them started with a question: what is sound, exactly?',
        board: {
          title: 'Sound waves and the decibel',
          lines: [
            'Sound is a pressure wave in a medium',
            'Frequency, wavelength and the speed of sound',
            'Sound pressure level: dB SPL',
            'Distance, and adding sources',
          ],
        },
      },
      { say: 'Air pressure is about 101,000 pascals at sea level. A sound is a tiny wobble on top of that: a little higher, a little lower, many times a second.' },
      { say: 'Molecules are pushed together, then spread apart. The wobble moves along, but the air itself does not travel with it. The disturbance does.' },
      {
        say: 'Three numbers describe a steady tone. Copy them down, with the speed of sound in air at 20 degrees Celsius.',
        board: {
          title: 'Describing a tone',
          lines: [
            'frequency f, in hertz (cycles per second)',
            'wavelength λ = c / f',
            'c ≈ 343 m/s in air at 20 °C (it rises with temperature)',
            'Example: 343 Hz has λ = 343 / 343 = 1 m',
            'Example: 3,430 Hz has λ = 0.1 m',
          ],
        },
      },
      { say: 'Young ears hear roughly 20 hertz to 20,000 hertz. Low notes have long waves, longer than a bus. High notes have short waves, about the size of a coin.' },
      {
        check: {
          ask: 'A flute plays a note at 686 Hz in 20 °C air. What is its wavelength?',
          replies: ['0.5 m', '2 m', '686 m', '0.0015 m'],
          right: 0,
          why: 'λ = c / f = 343 / 686 = 0.5 m. If you divided the other way, f / c, you got about 2, which is not a length. Check the units every time.',
        },
      },
      { say: 'Now loudness. Our ears handle an enormous range. The loudest sound we can bear has about a million times the pressure of the quietest we can hear.' },
      { say: 'A scale that runs from 1 to 1,000,000 is clumsy. So acousticians use a logarithm, and the unit is the decibel.' },
      {
        say: 'This is the one formula you will use all year. Pressure here means rms, the root-mean-square, a kind of average size of the wobble.',
        board: {
          title: 'Sound pressure level',
          lines: [
            'Lp = 20 · log10( p / p0 )   dB SPL',
            'p0 = 20 µPa = 0.00002 Pa, near the threshold of hearing',
            'p = 0.2 Pa:  0.2 / 0.00002 = 10,000,  log10 = 4,  so 80 dB',
            'p = 20 Pa:  1,000,000 → log10 = 6 → 120 dB, painful',
          ],
        },
      },
      { say: 'Why 20 and not 10? Energy goes with pressure squared. The squared pressure comes out of the log as a factor of 2, so 10 times 2 is 20.' },
      {
        say: 'Learn these shortcuts. They let you do decibels in your head, and I will quiz you on them.',
        board: {
          title: 'Decibel shortcuts',
          lines: [
            'Pressure × 2 = +6 dB      Pressure × 10 = +20 dB',
            'Power or intensity × 2 = +3 dB',
            '+10 dB = ten times the intensity',
            '0 dB SPL is not silence. It is just the reference.',
          ],
        },
      },
      {
        check: {
          ask: 'A sound’s pressure rises by a factor of 100. By how much does its level change?',
          replies: ['+20 dB', '+40 dB', '+100 dB', '+6 dB'],
          right: 1,
          why: 'A factor of 10 in pressure is +20 dB. A factor of 100 is two of those: +40 dB. Each factor of 10 in pressure adds 20 dB.',
        },
      },
      { pause: 'Any questions so far? The logarithm trips up a lot of people. Ask now, before we use it.' },
      {
        say: 'Distance next. A small source in open air spreads its power over a sphere, and the sphere’s area grows with the square of the distance.',
      },
      {
        say: 'So every time you double your distance in open air, intensity falls to a quarter. That is minus 6 decibels. Remember it as six per doubling.',
        board: {
          title: 'Distance and adding sources',
          lines: [
            'Free field, point source: −6 dB per doubling of distance',
            'Two equal, independent sources: +3 dB',
            'Ten equal sources: +10 dB',
            'Different levels: add the intensities, not the dB',
          ],
        },
      },
      { say: 'Teo, our sound engineer, measures these on every job. Let’s do it ourselves. Come over to the demonstration table. He has a meter ready.' },
      {
        lab: {
          title: 'Distance and two speakers',
          at: 0,
          intro: 'Come to the demonstration table. A speaker plays steady noise, and Teo’s sound level meter sits on a stand. We will watch the decibels move.',
          steps: [
            {
              do: 'Put the meter 1 m from the speaker',
              see: 'The meter settles at 80 dB. The noise is steady, so the number barely wobbles. This is your reference.',
            },
            {
              do: 'Move the meter to 2 m',
              ask: 'The distance has doubled in open air. What will the meter read?',
              replies: ['74 dB', '40 dB', '77 dB'],
              right: 0,
              why: 'Doubling the distance cuts intensity to a quarter, which is −6 dB. 80 − 6 = 74 dB. The level does not halve.',
            },
            {
              do: 'Move the meter to 4 m',
              see: 'It reads 68 dB. Two doublings from the start, so 12 dB lower than at 1 m. The pattern holds.',
            },
            {
              do: 'Back at 1 m, switch on a second speaker',
              ask: 'The second speaker is identical but plays different noise. What will the meter read?',
              replies: ['160 dB', '86 dB', '83 dB'],
              right: 2,
              why: 'Two equal, independent sources have twice the intensity, and doubling intensity is +3 dB. 80 + 3 = 83 dB. Decibels never add like ordinary numbers.',
            },
          ],
          record: 'In your own words: why does doubling the distance cost 6 dB, but doubling the number of speakers add only 3 dB?',
          after: 'That is the core of noise surveys. Distance and source count explain most of what a meter reads.',
        },
      },
      {
        solve: {
          title: 'Pascals to decibels',
          prompt: 'A microphone reads an rms sound pressure of 0.05 Pa. The reference is p0 = 0.00002 Pa. What is the sound pressure level in dB, to the nearest decibel?',
          answer: 68,
          tolerance: 0.5,
          unit: 'dB',
          hints: [
            'Divide: 0.05 / 0.00002 = 2,500.',
            'log10(2,500) is about 3.398. Multiply by 20.',
          ],
          solution: 'Lp = 20 · log10(0.05 / 0.00002) = 20 · log10(2,500) = 20 × 3.398 = 67.96, about 68 dB. Check: 0.2 Pa is 80 dB, and 0.05 Pa is four times smaller, which is −12 dB.',
          after: 'Sixty-eight decibels is about a loud conversation heard from a meter away.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what a decibel measures, and the three shortcuts (pressure × 2, intensity × 2, distance × 2).',
          example: 'A decibel compares a level to a reference on a log scale. Pressure × 2 is +6, intensity × 2 is +3, and distance × 2 is −6 in open air.',
        },
      },
    ],
    recap: [
      'Sound is a pressure wobble on top of atmospheric pressure. Wavelength is c / f, with c about 343 m/s in 20 °C air.',
      'Sound pressure level is Lp = 20 log10(p / 20 µPa). Pressure × 10 is +20 dB, and pressure × 2 is +6 dB.',
      'Doubling distance in open air costs 6 dB. Two equal independent sources add 3 dB. Add intensities, never dB.',
    ],
    words: [
      { term: 'frequency', means: 'How many cycles a wave makes per second, in hertz (Hz)' },
      { term: 'wavelength', means: 'The distance one cycle of a wave covers, λ = c / f' },
      { term: 'rms pressure', means: 'The root-mean-square of the pressure wobble, its effective size' },
      { term: 'sound pressure level', means: 'Lp = 20 log10(p / 20 µPa), in dB SPL' },
      { term: 'decibel', means: 'A tenth of a bel: a log-scale ratio against a reference' },
      { term: 'free field', means: 'Open space with no reflections, where sound falls 6 dB per doubling' },
    ],
    homework: {
      deed: 'Measure five everyday places with a sound level meter app',
      how: 'Install a free sound level meter app on your phone. Measure at least five places, such as a quiet room, a kitchen, a street and a cafe, for 10 seconds each, and write down the dBA. Phone microphones are not calibrated, so trust differences, not exact numbers. Bonus: outdoors, step from 1 m to 2 m from a steady sound and see if the level drops about 6 dB.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acou301-2',
    title: 'The wave equation and impedance',
    minutes: 13,
    goals: [
      'Describe a sound wave with the wave equation and a traveling pulse',
      'Use characteristic impedance ρc to link pressure and particle motion',
      'Compute how much sound is reflected and transmitted at a boundary',
    ],
    steps: [
      {
        say: 'Last time we described sound with numbers. Today we explain why it travels the way it does, and why it bounces off some things and not others.',
        board: {
          title: 'The wave equation and impedance',
          lines: [
            'One equation for a traveling pressure wave',
            'Impedance Z = ρ c, how hard a medium is to push',
            'Reflection and transmission at a boundary',
            'Open and closed ends of a tube',
          ],
        },
      },
      { say: 'Picture a long row of marbles joined by springs. Push the first one, and a squeeze runs down the row. That is a sound wave in miniature.' },
      {
        say: 'Physicists wrote that behavior as one equation. In one dimension, pressure’s curve in time matches its curve in space, scaled by c squared.',
        board: {
          title: 'The 1-D wave equation',
          lines: [
            '∂²p/∂t² = c² · ∂²p/∂x²',
            'Solution: p(x, t) = f(x − ct) + g(x + ct)',
            'f: a shape moving right at speed c',
            'g: a shape moving left at speed c',
            'In air, c = √(γ P / ρ) ≈ 343 m/s',
          ],
        },
      },
      { say: 'You do not need to solve it today. Read it like a sentence: any shape can travel at speed c without changing, in either direction.' },
      { say: 'The speed depends on the medium. About 343 meters per second in air, 1,480 in water at 20 degrees, and roughly 5,000 in steel.' },
      { say: 'Sound squeezes air so fast that heat cannot leak out. That is the γ, 1.4, in the formula. Newton assumed constant temperature and came out too low.' },
      {
        check: {
          ask: 'You clap while standing 34.3 m from a big wall. How long until you hear the echo?',
          replies: ['0.2 s', '0.1 s', '0.4 s', '1.0 s'],
          right: 0,
          why: 'The sound goes there and back: 2 × 34.3 = 68.6 m. At 343 m/s, that is 68.6 / 343 = 0.2 s. Always count both legs of an echo.',
        },
      },
      {
        say: 'Now the second idea. In a plane wave, pressure and particle velocity move in lockstep. Their ratio is fixed by the medium, and we give it a name.',
        board: {
          title: 'Characteristic impedance',
          lines: [
            'p = ρ c · u        (u = particle velocity)',
            'Z = ρ c, in rayl (Pa·s/m)',
            'Air: 1.204 × 343 ≈ 413 rayl',
            'Water: 998 × 1,482 ≈ 1.48 million rayl',
            'Intensity of a plane wave: I = p² / Z',
          ],
        },
      },
      { say: 'Example: a 1 Pa wave in air moves the air at u = 1 / 413, about 2.4 millimeters per second. Tiny. In water, 3,600 times less.' },
      {
        check: {
          ask: 'A plane wave in air has p = 2 Pa rms. Z = 413 rayl. What is the particle velocity?',
          replies: ['About 4.8 mm/s', 'About 826 m/s', 'About 0.2 m/s', 'About 343 m/s'],
          right: 0,
          why: 'u = p / Z = 2 / 413 = 0.0048 m/s, or 4.8 mm/s. The wave speed, 343 m/s, is a different thing from how fast the air itself moves.',
        },
      },
      { say: 'Impedance is how hard a medium is to push. Air is easy: a little pressure, a lot of motion. Water is hard, so the same pressure moves it far less.' },
      {
        say: 'When a wave meets a boundary between two media, some is reflected and some goes on. The mismatch in Z decides how much.',
        board: {
          title: 'Reflection and transmission, normal incidence',
          lines: [
            'Pressure reflection  R = (Z2 − Z1) / (Z2 + Z1)',
            'Intensity reflected  = R²',
            'Intensity transmitted = 4 Z1 Z2 / (Z1 + Z2)² = 1 − R²',
            'Z2 = Z1: no reflection.  Z2 much bigger: nearly all reflected.',
          ],
        },
      },
      { say: 'Air to water: Z2 over Z1 is about 3,600. R is 0.9994. Only about 0.1 percent of the intensity gets in. That is why it is so quiet when you dive.' },
      { pause: 'Questions? The reflection formula is easy to misuse. Ask me now if the symbols are fuzzy.' },
      { say: 'Teo has a long tube ready at the demonstration table, with a speaker and a microphone at one end. Let’s watch a reflection happen.' },
      {
        lab: {
          title: 'An echo in a tube',
          at: 0,
          intro: 'Come to the demonstration table. A 3.43 m tube runs along it, with a speaker and microphone at one end. We send a click down and listen.',
          steps: [
            {
              do: 'Close the far end with a hard plug',
              see: 'Teo fires a single click. The microphone shows the click, then a second, equally tall spike. The echo has the same sign as the original.',
            },
            {
              do: 'Read the delay on the scope',
              ask: 'The echo arrives after the sound travels to the end and back, 6.86 m in all. What is the delay?',
              replies: ['10 ms', '20 ms', '40 ms'],
              right: 1,
              why: 'Delay = distance / speed = 6.86 / 343 = 0.020 s, or 20 ms. Round trip, not one way.',
            },
            {
              do: 'Pull the plug out, leaving the end open',
              see: 'A click again. The echo still comes back after 20 ms, but now it is upside down: a pressure peak out becomes a pressure dip back. The open end is almost zero pressure.',
            },
            {
              do: 'Compare the two ends',
              ask: 'At the closed end, the wave meets a very high impedance. What sign does the reflected pressure have?',
              replies: ['Opposite sign', 'Same sign, pressure doubles at the wall'],
              right: 1,
              why: 'A wall is a huge Z2, so R is near +1: the pressure reflects with the same sign and at the wall the incoming and outgoing waves add. An open end acts the opposite way.',
            },
          ],
          record: 'In your own words: why does a closed end return a pressure peak while an open end returns a dip?',
          after: 'Remember those two signs. Next time they will explain every pipe and every room mode.',
        },
      },
      {
        solve: {
          title: 'How much gets through?',
          prompt: 'A plane wave crosses from a medium with Z1 = 400 rayl into one with Z2 = 1,200 rayl, at normal incidence. What percent of the intensity is transmitted?',
          answer: 75,
          unit: 'percent',
          hints: [
            'Find R first: R = (Z2 − Z1) / (Z2 + Z1) = 800 / 1,600.',
            'R is 0.5. The reflected intensity is R² = 0.25. What is left?',
          ],
          solution: 'R = (1200 − 400) / (1200 + 400) = 0.5. Intensity reflected = 0.5² = 0.25, so 25 percent. Transmitted = 1 − 0.25 = 0.75, or 75 percent. Check with 4Z1Z2 / (Z1+Z2)² = 1,920,000 / 2,560,000 = 0.75.',
          after: 'Three quarters in, one quarter back. A factor of 3 in impedance already reflects 25 percent.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why almost all the sound in air bounces off a pool’s surface instead of entering the water.',
          look: ['impedance', 'mismatch', 'reflect', 'water', 'air'],
          model: 'Water has a far higher characteristic impedance than air, about 3,600 times more. With that big a mismatch almost all the wave is reflected, and only about 0.1 percent of its intensity is transmitted.',
        },
      },
    ],
    recap: [
      'The wave equation says any shape can travel at c without changing. c is about 343 m/s in air, 1,480 in water and about 5,000 in steel.',
      'Characteristic impedance is Z = ρc, about 413 rayl in air. In a plane wave, p = Z · u, and intensity is p² / Z.',
      'At a boundary, R = (Z2 − Z1) / (Z2 + Z1), and the transmitted intensity is 1 − R². A big mismatch reflects almost everything.',
    ],
    words: [
      { term: 'wave equation', means: '∂²p/∂t² = c² ∂²p/∂x², the law of a traveling wave' },
      { term: 'particle velocity', means: 'How fast the air itself wobbles back and forth, not how fast the wave travels' },
      { term: 'characteristic impedance', means: 'Z = ρc, the ratio of pressure to particle velocity in a plane wave' },
      { term: 'rayl', means: 'The unit of acoustic impedance, one pascal-second per meter' },
      { term: 'reflection coefficient', means: 'R = (Z2 − Z1) / (Z2 + Z1), the fraction of pressure sent back' },
      { term: 'transmission', means: 'The share of the wave’s intensity that passes into the second medium' },
    ],
    homework: {
      deed: 'Time a clap echo and compute how far away the wall is',
      how: 'Find a big empty wall 20 to 60 m away: a gym, a parking structure, a long hallway end. Record a single sharp clap with your phone, open it in the free program Audacity, zoom in, and read the time between clap and echo. Distance = 343 × time / 2. Pace off or measure the real distance and see how close you got.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acou301-3',
    title: 'Resonance, standing waves and pipes',
    minutes: 14,
    goals: [
      'Explain how a standing wave forms and where its nodes and antinodes are',
      'Find the resonant frequencies of open and closed pipes',
      'Estimate the axial resonances of a room',
    ],
    steps: [
      {
        say: 'Every flute, organ and bathroom with a great singing voice runs on the same trick: waves bouncing back and forth until they line up.',
        board: {
          title: 'Resonance, standing waves and pipes',
          lines: [
            'Two waves in opposite directions make a standing wave',
            'Nodes and antinodes',
            'Open pipes and closed pipes',
            'Room modes',
          ],
        },
      },
      { say: 'Last time a pulse bounced off the ends of a tube. Now send a steady tone down the same tube. The wave and its echo overlap.' },
      { say: 'At most frequencies the waves fight and nothing special happens. At a few they line up perfectly, and the sound builds. That is resonance.' },
      {
        say: 'A standing wave does not travel. Some points never move, the nodes. Others swing as far as possible, the antinodes. Pressure and motion swap places.',
        board: {
          title: 'Standing waves',
          lines: [
            'Node: no motion (or no pressure change) at that point',
            'Antinode: the biggest swing',
            'Node to next node = λ / 2',
            'Closed end: pressure antinode, motion node',
            'Open end: pressure node, motion antinode',
          ],
        },
      },
      {
        check: {
          ask: 'A standing wave in air has nodes 0.25 m apart. What is its wavelength?',
          replies: ['0.125 m', '0.25 m', '0.5 m', '1.0 m'],
          right: 2,
          why: 'Neighboring nodes are half a wavelength apart, so λ = 2 × 0.25 = 0.5 m. People often forget the factor of 2.',
        },
      },
      {
        say: 'Open at both ends first, like a flute. Both ends must be pressure nodes. The fundamental fits exactly half a wavelength in the pipe.',
        board: {
          title: 'Pipe open at both ends',
          lines: [
            'fn = n · c / (2L),   n = 1, 2, 3, …',
            'Every harmonic is present',
            'Example: L = 0.5 m, c = 343:  f1 = 343 Hz',
            'Then 686 Hz, 1,029 Hz, 1,372 Hz, …',
          ],
        },
      },
      {
        say: 'Closed at one end, like a clarinet or a bottle. The closed end is a pressure antinode, the open end a node. A quarter wavelength fits.',
        board: {
          title: 'Pipe closed at one end',
          lines: [
            'fn = (2n − 1) · c / (4L),   n = 1, 2, 3, …',
            'Only odd harmonics: f, 3f, 5f, …',
            'Example: L = 0.25 m, c = 343:  f1 = 343 Hz',
            'Then 1,029 Hz, 1,715 Hz, …',
          ],
        },
      },
      { say: 'Notice the surprise. A closed pipe 0.25 m long sounds the same note as an open pipe 0.5 m long. Closing one end halves the length you need.' },
      { say: 'Real pipes sound a little lower than the formulas say. Air just past an open end moves too: each open end adds about 0.6 of the radius.' },
      {
        check: {
          ask: 'A closed pipe’s fundamental is 200 Hz. What are its next two resonances?',
          replies: ['400 Hz and 600 Hz', '600 Hz and 1,000 Hz', '300 Hz and 500 Hz', '800 Hz and 1,600 Hz'],
          right: 1,
          why: 'A closed pipe has only odd harmonics: 1, 3, 5 times the fundamental. 3 × 200 = 600 and 5 × 200 = 1,000. An open pipe would give 400 and 600.',
        },
      },
      { pause: 'Questions on nodes, or on why the closed pipe skips even harmonics? Ask now.' },
      { say: 'Let’s see it. Teo has a glass tube on the demonstration table, with cork dust inside and a speaker at one end. The dust shows where the air moves.' },
      {
        lab: {
          title: 'Standing waves in a tube',
          at: 0,
          intro: 'Come to the demonstration table. A sealed glass tube 0.686 m long, with cork dust inside and a speaker at one end. We will sweep the frequency.',
          steps: [
            {
              do: 'Play 100 Hz',
              see: 'The dust lies flat and still. The tube is not resonant here, so the sound never builds and the air barely moves.',
            },
            {
              do: 'Raise the tone slowly to 250 Hz',
              see: 'At 250 Hz the dust leaps and shakes, hardest in the middle, and drifts toward the ends. This is the first resonance: half a wavelength fits between the sealed ends.',
            },
            {
              do: 'Raise it to 500 Hz and wait',
              see: 'The dust gathers into three small ridges: one at each end and one in the middle. Where the air barely moves, the dust settles.',
            },
            {
              do: 'Measure the ridges',
              ask: 'At 500 Hz the wavelength is 0.686 m. How far apart are neighboring ridges?',
              replies: ['0.686 m', '0.343 m', '0.172 m'],
              right: 1,
              why: 'The ridges mark motion nodes, which are half a wavelength apart: 0.686 / 2 = 0.343 m. They sit at the ends and the middle of the tube.',
            },
            {
              do: 'Predict the next resonance',
              ask: 'The tube is closed at both ends, so fn = n · c / (2L). What comes after 500 Hz?',
              replies: ['600 Hz', '750 Hz', '1,000 Hz'],
              right: 1,
              why: 'c / (2L) = 343 / 1.372 = 250 Hz, so the resonances are 250, 500, 750 and so on. The next is n = 3, 750 Hz.',
            },
          ],
          record: 'In your own words: what are the dust ridges showing you, and why do they appear only at certain frequencies?',
          after: 'That is a Kundt’s tube. Physicists used one to measure the speed of sound in gases.',
        },
      },
      {
        say: 'A room is a box, and it rings the same way a pipe does. Sound bouncing between two parallel walls L apart resonates at fn = n c / (2L).',
        board: {
          title: 'Room modes',
          lines: [
            'Axial mode between two walls:  f = n · c / (2L)',
            'L = 4 m:  f = 343 / 8 = 42.9 Hz, then 85.8, 128.6 Hz …',
            'Full box:  f = (c/2) √((nx/Lx)² + (ny/Ly)² + (nz/Lz)²)',
            'Low modes are few and far apart: the bass boom',
          ],
        },
      },
      { say: 'In small rooms the low modes are far apart, so some bass notes boom and others vanish. One note on a bass sounds fat and the next sounds thin.' },
      { say: 'Resonance is not always welcome. Acousticians tame room modes with absorbers and careful room shapes. Next class covers absorption.' },
      {
        solve: {
          title: 'A bottle-neck pipe',
          prompt: 'A pipe is closed at one end, open at the other, and 0.30 m long. With c = 343 m/s, what is its fundamental frequency in Hz? Ignore end corrections.',
          answer: 286,
          tolerance: 1,
          unit: 'Hz',
          hints: [
            'A closed pipe has f1 = c / (4L).',
            '4 × 0.30 = 1.20 m. Now divide 343 by 1.20.',
          ],
          solution: 'f1 = c / (4L) = 343 / (4 × 0.30) = 343 / 1.20 = 285.8, about 286 Hz. Its next resonance is 3 × 286 = 858 Hz, because only odd harmonics sound.',
          after: 'About 286 Hz, a little under the D above middle C. Real pipes sound a little flatter, because of end corrections.',
        },
      },
      {
        solve: {
          title: 'A room’s lowest mode',
          prompt: 'A rehearsal room is 5 m long. Using c = 343 m/s, what is its lowest axial resonance along that length, in Hz?',
          answer: 34.3,
          tolerance: 0.2,
          unit: 'Hz',
          hints: [
            'Use f = n c / (2L) with n = 1.',
            '2 × 5 = 10 m. Divide 343 by 10.',
          ],
          solution: 'f1 = c / (2L) = 343 / (2 × 5) = 34.3 Hz. A bass guitar’s lowest string, the low E, is about 41 Hz, so this room sits just below it.',
          after: 'A bass note near 34 Hz would boom at some seats in that room and thin out at others, because of the node and antinode pattern.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a closed pipe sound the same note as an open pipe twice as long?',
          look: ['quarter', 'half', 'wavelength', 'node', 'antinode'],
          model: 'A closed pipe has an antinode at its closed end and a node at its open end, so only a quarter wavelength fits for the fundamental. An open pipe needs half a wavelength, so it must be twice as long.',
        },
      },
    ],
    recap: [
      'A standing wave forms when a wave and its echo overlap. Nodes sit λ / 2 apart. Resonance means the pattern fits the space exactly.',
      'Open-open pipe: fn = n c / (2L), all harmonics. Closed-open pipe: fn = (2n − 1) c / (4L), odd harmonics only.',
      'A room rings between parallel walls at f = n c / (2L). The lowest modes are spread out, so bass is uneven.',
    ],
    words: [
      { term: 'standing wave', means: 'A pattern of nodes and antinodes that stays in place' },
      { term: 'node', means: 'A point where a standing wave does not move (or has no pressure change)' },
      { term: 'antinode', means: 'A point where a standing wave swings as far as it can' },
      { term: 'resonance', means: 'A strong response when a wave fits a space or object exactly' },
      { term: 'harmonic', means: 'A resonance at a whole-number multiple of the fundamental' },
      { term: 'room mode', means: 'A standing wave pattern of the air in a room' },
      { term: 'end correction', means: 'The small extra length an open end seems to add, about 0.6 of the radius' },
    ],
    homework: {
      deed: 'Measure the pitch of a tube open, then closed, and compare to theory',
      how: 'Take a cardboard tube (paper towel or gift wrap) and measure its length. Blow gently across one end, or tap it, while recording on your phone. Open Audacity, choose Analyze > Plot Spectrum, and read the loudest peak. Compare with c / (2L). Then cover one end with your palm and repeat: the pitch should drop about an octave.',
      link: 'https://www.audacityteam.org/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acou301-4',
    title: 'Hearing and psychoacoustics',
    minutes: 13,
    goals: [
      'Trace sound through the outer, middle and inner ear',
      'Describe how pitch and loudness are perceived, and use dBA',
      'Work out safe listening time from a noise level',
    ],
    steps: [
      {
        say: 'Everything so far was physics. Now the listener. Sound is only a pressure wiggle until an ear and a brain turn it into something you hear.',
        board: {
          title: 'Hearing and psychoacoustics',
          lines: [
            'The ear: outer, middle, inner',
            'Pitch, loudness and equal-loudness curves',
            'dBA and masking',
            'Protecting your hearing',
          ],
        },
      },
      { say: 'The outer ear gathers sound. The ear canal is about 2.5 centimeters long and closed at the eardrum, so it is a tiny closed pipe.' },
      { say: 'Use last lesson’s formula: c over 4L gives 343 over 0.1, about 3,400 hertz. That boost is why we hear so well around 3 to 4 kilohertz.' },
      { say: 'The eardrum moves three tiny bones: hammer, anvil and stirrup. Behind them is the cochlea, filled with fluid. Fluid has a high impedance, like water.' },
      { say: 'Remember air to water reflecting 99.9 percent? The middle ear fixes that: a big eardrum, a small stirrup footplate, and bones that act as a lever.' },
      {
        say: 'Inside the cochlea, a membrane runs the length of the coil. High sounds shake the stiff end near the entrance. Low sounds shake the far tip.',
        board: {
          title: 'The cochlea',
          lines: [
            'Basilar membrane: stiff at the base, floppy at the apex',
            'High frequencies peak near the base',
            'Low frequencies peak near the apex',
            'Hair cells turn motion into nerve signals',
          ],
        },
      },
      { say: 'Hair cells do not regrow in humans. Loud noise bends and breaks them, and the loss is permanent. That is why the last part of today matters.' },
      {
        check: {
          ask: 'Why does the middle ear need its bones and a large eardrum?',
          replies: [
            'To add energy to the sound, like a hearing aid does',
            'To match the low impedance of air to the cochlear fluid',
            'To keep the ear canal at body temperature',
            'To filter out high frequencies',
          ],
          right: 1,
          why: 'Fluid has a much higher impedance than air, so most sound would reflect. The eardrum’s large area and the bones’ lever action concentrate the force and let sound into the cochlea.',
        },
      },
      {
        say: 'Now how the brain judges pitch. It follows frequency on a logarithmic scale: each doubling of frequency is one octave, however high you start.',
        board: {
          title: 'Pitch',
          lines: [
            'Octave: frequency ratio 2 : 1',
            'A4 = 440 Hz, A5 = 880 Hz, A3 = 220 Hz',
            'Equal-tempered semitone: ratio 2^(1/12) ≈ 1.0595',
            'Twelve semitones make an octave',
          ],
        },
      },
      {
        say: 'Loudness is not the same as level. Your ear is not equally sensitive at all frequencies: best around 3 to 4 kilohertz, poor at low pitches.',
        board: {
          title: 'Loudness',
          lines: [
            'Equal-loudness curves: how loud each frequency seems',
            'At quiet levels, bass needs far more dB to seem as loud',
            'The gap shrinks as the sound gets louder',
            '+10 dB sounds roughly twice as loud; 1 dB is hard to notice',
          ],
        },
      },
      { say: 'Meters copy that with a weighting filter. A-weighting cuts lows and highs, and the result is called dBA. At 100 hertz it takes off about 19 decibels.' },
      {
        check: {
          ask: 'Teo plays a 60 dB SPL tone at 100 Hz and a 60 dB SPL tone at 3 kHz, both quietly. Which sounds louder to you?',
          replies: [
            'The 100 Hz tone',
            'They sound equally loud, the dB are equal',
            'The 3 kHz tone',
            'The one he plays first',
          ],
          right: 2,
          why: 'Ears are far more sensitive near 3 kHz than at 100 Hz, especially when quiet. Equal dB SPL does not mean equal loudness, and that is why dBA exists.',
        },
      },
      { pause: 'Questions? Psychoacoustics is the point where physics meets people, so strange answers are normal.' },
      { say: 'Teo has set up the mixing desk with a tone generator and a pair of calibrated headphones. Come hear the curves for yourself.' },
      {
        lab: {
          title: 'Equal loudness at the mixing desk',
          at: 2,
          intro: 'Come to the mixing desk. Teo’s calibrated headphones are ready. We will compare a 1 kHz tone against a 100 Hz tone, and then against masking noise.',
          steps: [
            {
              do: 'Play 1 kHz at 40 dB SPL, then 100 Hz at 40 dB SPL',
              see: 'The 1 kHz tone is clear. The 100 Hz tone is faint, nearly buried. Both have the same dB, so SPL cannot be the measure of loudness.',
            },
            {
              do: 'Raise the 100 Hz tone until it matches',
              ask: 'About how much louder must the 100 Hz tone be to sound as loud as the 1 kHz tone at 40 dB?',
              replies: ['About 1 dB', 'About 10 dB', 'About 40 dB'],
              right: 1,
              why: 'Equal-loudness curves show 100 Hz needs roughly 10 dB more than 1 kHz at this quiet level. The gap shrinks at higher levels.',
            },
            {
              do: 'Turn the volume up 30 dB and compare again',
              see: 'Now the two tones are much closer in loudness. The bass has caught up, so the difference between them is only a few decibels.',
            },
            {
              do: 'Add a band of noise around 1 kHz',
              ask: 'The noise is loud, centered on 1 kHz. What happens to the quiet 1 kHz tone?',
              replies: ['It gets louder', 'It disappears under the noise', 'Nothing changes'],
              right: 1,
              why: 'This is masking: a strong sound close in frequency hides a weaker one. It is why you cannot hear a conversation next to a vacuum cleaner.',
            },
          ],
          record: 'In your own words: why do mixing engineers listen at several volumes before they finish a mix?',
          after: 'Mixers do exactly this. Masking and equal loudness shape every recording you have ever heard.',
        },
      },
      {
        say: 'Last, protection. In the U.S., NIOSH recommends at most 85 dBA for eight hours, and every extra 3 dB halves the time. OSHA’s legal limit is looser.',
        board: {
          title: 'Safe listening time (NIOSH)',
          lines: [
            '85 dBA → 8 hours',
            '88 dBA → 4 hours',
            '91 dBA → 2 hours',
            '94 dBA → 1 hour',
            'Time = 8 h / 2^((L − 85) / 3)',
          ],
        },
      },
      {
        solve: {
          title: 'How long at a concert?',
          prompt: 'The NIOSH limit is 8 hours at 85 dBA, and every 3 dB more halves the time. How many minutes is it safe to stay at 100 dBA?',
          answer: 15,
          unit: 'minutes',
          hints: [
            'From 85 to 100 is 15 dB. How many 3 dB steps is that?',
            'Five halvings: 8 hours / 32. Convert hours to minutes.',
          ],
          solution: '(100 − 85) / 3 = 5 steps. 8 hours / 2^5 = 8 / 32 = 0.25 hours = 15 minutes. At 100 dBA, a typical loud concert, the recommended daily dose is used up in a quarter of an hour.',
          after: 'Fifteen minutes. That is why earplugs matter at shows. A good pair cuts the level for the whole night.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why 60 dB SPL at 100 Hz does not sound as loud as 60 dB SPL at 3 kHz.',
          look: ['sensitive', 'frequency', 'ear', 'equal-loudness', 'bass'],
          model: 'The ear is much less sensitive at low frequencies than around 3 kHz, especially at quiet levels. Equal sound pressure level therefore does not give equal loudness, and dBA weighting copies that.',
        },
      },
    ],
    recap: [
      'The ear canal boosts 3 to 4 kHz, the middle ear matches air to the cochlear fluid, and the cochlea sorts frequencies along a membrane.',
      'Pitch follows frequency on a log scale: an octave is 2 : 1. Loudness depends on frequency too, so dBA weights the lows and highs down.',
      'NIOSH advises 85 dBA for 8 hours and halves the time for every 3 dB more. Hair cell damage is permanent.',
    ],
    words: [
      { term: 'cochlea', means: 'The fluid-filled coil of the inner ear that sorts sound by frequency' },
      { term: 'octave', means: 'A frequency ratio of 2 to 1' },
      { term: 'equal-loudness contour', means: 'A curve showing the dB needed at each frequency to sound equally loud' },
      { term: 'dBA', means: 'A sound level weighted to follow the ear’s sensitivity' },
      { term: 'masking', means: 'A loud sound making a weaker one close in frequency inaudible' },
      { term: 'hair cell', means: 'A sensor in the cochlea that turns motion into nerve signals' },
    ],
    homework: {
      deed: 'Check your headphone listening exposure and a quiet-tone test',
      how: 'Open your phone’s headphone safety or audio-exposure readout, in the Health app on iPhone or the Sound settings on Android, and note your average level for the past week. Then play a 100 Hz and a 1,000 Hz test tone from a free online tone generator at the same low volume and note which is easier to hear, and why.',
    },
  },
  // ═════════════════════════ UNIT 2 · PRACTICE ═════════════════════════
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acou301-5',
    title: 'Decibel arithmetic on real readings',
    minutes: 13,
    goals: [
      'Add the levels of several sources the right way, by energy',
      'Take a background noise reading out of a measurement',
      'Average readings over time as an energy average, Leq',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In the first unit you learned what a decibel is. Now we use it on the messy numbers a real meter gives you.',
        board: {
          title: 'Decibel arithmetic on real readings',
          lines: [
            'Adding sources: add energy, not dB',
            'Taking out background noise',
            'Averaging over time: Leq',
            'A-weighting and the mistakes people make',
          ],
        },
      },
      { say: 'On a job you rarely measure one clean source. There are two machines, a road outside, air conditioning. You must combine and separate them.' },
      {
        say: 'To add levels, turn each back into energy, add, and turn the sum back into decibels. Copy the formula and the quick table under it.',
        board: {
          title: 'Adding levels',
          lines: [
            'L = 10 · log10( 10^(L1/10) + 10^(L2/10) + … )',
            'Quick table: difference 0–1 dB → add 3 to the louder',
            'difference 2–3 dB → add 2',
            'difference 4–9 dB → add 1;  10 dB or more → add 0',
          ],
        },
      },
      { say: 'Example: 85 dB and 88 dB. Energies 3.16 and 6.31 hundred million. Sum 9.47. Ten times log10 of that is 89.8 dB. The table says 88 + 2, close.' },
      {
        check: {
          ask: 'Two pumps each read 90 dB alone at the same spot. What do they read together?',
          replies: ['180 dB', '93 dB', '96 dB', '90 dB'],
          right: 1,
          why: 'Two equal levels add up to twice the energy, which is +3 dB. 90 + 3 = 93 dB. Doubling the decibel number would mean a billion times the energy.',
        },
      },
      { say: 'Now the reverse. You want one machine’s level, but the room has background noise you cannot switch off. Measure with it on, then with it off.' },
      {
        say: 'Subtract the energies, never the dB. And watch the gap between the two readings: it tells you whether the answer can be trusted.',
        board: {
          title: 'Taking out background noise',
          lines: [
            'Lsource = 10 · log10( 10^(Ltotal/10) − 10^(Lbg/10) )',
            'Gap of 10 dB or more: no correction needed',
            'Gap 3 to 10 dB: correct it',
            'Gap under 3 dB: not reliable. Measure at night or closer.',
          ],
        },
      },
      { say: 'Example: 78 dB with the machine on, 72 dB with it off. Energies 6.31 and 1.58 times ten million. Difference 4.73. The machine alone is 76.7 dB.' },
      { say: 'Third skill: averaging. Noise changes. A meter that logs every second gives you hundreds of numbers, and you need one honest summary.' },
      {
        say: 'The summary is Leq, the equivalent continuous level. It is an energy average, so loud moments count far more than quiet ones.',
        board: {
          title: 'Leq, the energy average',
          lines: [
            'Leq = 10 · log10( (1/N) · Σ 10^(Li/10) )   equal times',
            'Weight each reading by its time if the times differ',
            'Average of 60 and 80 dB = 77 dB, not 70',
            'An arithmetic mean of dB is always too low',
          ],
        },
      },
      {
        check: {
          ask: 'A site reads 60 dB for half an hour and 80 dB for the other half. What is the Leq for the hour?',
          replies: ['70 dB', '80 dB', '77 dB', '140 dB'],
          right: 2,
          why: 'Energies 1 and 100 million average to 50.5 million. 10 log10 of that is 77 dB. The loud half dominates. The plain average, 70, is the classic mistake.',
        },
      },
      { pause: 'Questions? Adding, subtracting and averaging all follow one rule: go to energy, do the sum, come back to dB. Ask if any step is unclear.' },
      { say: 'Last, weighting. Most meters read dBA, which turns down the lows the way the ear does: about −19 dB at 100 Hz and −26 dB at 63 Hz.' },
      { say: 'So a big rumble can read low in dBA. Engineers also read dBC, which is nearly flat, and compare. A large C minus A gap means strong bass.' },
      { say: 'Check yourself every time. A sum must be at least the loudest part. A difference can never be more than the total. Then try the meter yourself.' },
      {
        lab: {
          title: 'Correcting for background noise',
          at: 1,
          intro: 'Come to the reverberation chamber. A small fan sits inside, and a ventilation hum we cannot switch off fills the room. Teo has the meter.',
          steps: [
            {
              do: 'Measure with the fan off',
              see: 'The meter settles at 62 dB. That is the background: the hum of the ducts, and the building itself.',
            },
            {
              do: 'Switch the fan on and measure',
              see: 'The meter reads 70 dB. That number is the fan and the background together, not the fan alone.',
            },
            {
              do: 'Check the gap',
              ask: 'The gap is 8 dB. What should you do?',
              replies: ['Use 70 dB as it is', 'Correct for the background', 'Throw the reading away'],
              right: 1,
              why: 'A gap between 3 and 10 dB means the background adds a little to the reading, so you correct it. Under 3 dB the reading would not be trustworthy.',
            },
            {
              do: 'Work out the fan alone',
              ask: 'Subtract the energies. What does the fan make on its own?',
              replies: ['8 dB', '69.3 dB', '66 dB'],
              right: 1,
              why: '10^7 − 10^6.2 = 10,000,000 − 1,585,000 = 8,415,000. 10 log10 of that is 69.25, about 69.3 dB. Only 0.7 dB came from the background.',
            },
          ],
          record: 'In your own words: why can a background 8 dB quieter change the reading by less than 1 dB?',
          after: 'That correction goes on every noise report. A good field sheet always has a line for the background reading.',
        },
      },
      {
        solve: {
          title: 'An hour of readings',
          prompt: 'A logger records three 20-minute readings: 70 dB, 70 dB and 80 dB. What is the Leq for the hour, to the nearest 0.1 dB?',
          answer: 76,
          tolerance: 0.15,
          unit: 'dB',
          hints: [
            'Turn each into energy: 10^7, 10^7 and 10^8.',
            'The sum is 120 million. Divide by 3 for the average, then take 10 log10.',
          ],
          solution: 'Energies: 10,000,000 + 10,000,000 + 100,000,000 = 120,000,000. Average = 40,000,000. Leq = 10 log10(40,000,000) = 76.0 dB. The plain average, 73.3, would be wrong.',
          after: 'Right. One loud third of the hour sets most of the Leq.',
        },
      },
      {
        note: {
          prompt: 'Write the one rule behind adding, subtracting and averaging decibels, and the background gap rules (under 3, 3 to 10, over 10).',
          example: 'Go to energy, do the sum, go back to dB. Gap under 3: not reliable. 3 to 10: correct it. 10 or more: no correction needed.',
        },
      },
    ],
    recap: [
      'To add levels, add their energies: two equal levels are +3 dB. A quick table gets you within a few tenths.',
      'Take background out by subtracting energies. Under a 3 dB gap the result cannot be trusted; over 10 dB it does not matter.',
      'Leq is an energy average, so loud moments dominate. A plain average of dB numbers is always too low.',
    ],
    words: [
      { term: 'energy sum', means: 'Combining levels by adding 10^(L/10) for each, then taking 10 log10' },
      { term: 'background noise', means: 'The sound present when the source you want is switched off' },
      { term: 'Leq', means: 'Equivalent continuous level: the steady level with the same energy over a time' },
      { term: 'A-weighting', means: 'A filter that turns down lows and highs like the ear, giving dBA' },
      { term: 'C-weighting', means: 'A nearly flat filter, giving dBC, used for bass and peaks' },
    ],
    homework: {
      deed: 'Log 5 noise readings at home, then work out the Leq by energy',
      how: '1. With a free sound level meter app, take a 30-second reading in one room at five times of day, such as morning, midday, cooking, evening and late night. 2. Write each dBA in a table. 3. In a spreadsheet, add a column =10^(A2/10) for each reading, average that column, and take =10*LOG10(average). 4. Compare that Leq with the plain average of your five numbers and write one sentence on why they differ. Keep the sheet.',
      link: 'https://www.cdc.gov/niosh/noise/index.html',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acou301-6',
    title: 'Distance, ground and direction in the field',
    minutes: 13,
    goals: [
      'Predict a level at a new distance for point and line sources',
      'Account for the ground, walls and corners with directivity',
      'Know when the simple rules break down, close to a large source',
    ],
    steps: [
      {
        say: 'In the first unit you met six decibels per doubling. Today we use it on real sites: sources on the ground, by walls, or stretched out in a line.',
        board: {
          title: 'Distance, ground and direction',
          lines: [
            'Point sources: −20 log10(r2 / r1)',
            'Line sources: −10 log10(r2 / r1)',
            'Directivity Q: floors, walls and corners',
            'The near field, where the rules fail',
          ],
        },
      },
      { say: 'The doubling rule is a special case. For any two distances, a point source loses 20 times the log of their ratio.' },
      {
        say: 'Worked example: a generator reads 82 dB at 5 m. What at 25 m? Ratio 5, log10 of 5 is 0.70, times 20 is 14. So 68 dB.',
        board: {
          title: 'Point and line sources',
          lines: [
            'Point source:  L2 = L1 − 20 · log10(r2 / r1)',
            'Doubling: −6 dB.   Ten times: −20 dB',
            'Line source:  L2 = L1 − 10 · log10(r2 / r1)',
            'Doubling: −3 dB.   Ten times: −10 dB',
          ],
        },
      },
      { say: 'A line source is long compared to your distance from it: a busy highway, a train, a long conveyor. It spreads as a cylinder, not a sphere.' },
      {
        check: {
          ask: 'A busy highway reads 70 dB at 20 m from its edge. About what does it read at 40 m?',
          replies: ['64 dB', '67 dB', '70 dB', '35 dB'],
          right: 1,
          why: 'A long stream of traffic is a line source, so a doubling of distance costs only 3 dB. 70 − 3 = 67 dB. The point-source rule would wrongly give 64.',
        },
      },
      { say: 'That is why highway noise carries so far, and why noise barriers along freeways are worth building.' },
      { say: 'Next, surfaces. A source in mid-air radiates to a whole sphere. Set it on hard ground and all that power goes into half a sphere.' },
      {
        say: 'We describe that with a directivity factor, Q. Each hard surface that folds the sound back doubles Q and adds 3 dB.',
        board: {
          title: 'Directivity factor Q',
          lines: [
            'Free space, mid-air:          Q = 1    +0 dB',
            'On a hard floor:              Q = 2    +3 dB',
            'Floor and one wall:           Q = 4    +6 dB',
            'In a corner, floor and two walls:  Q = 8   +9 dB',
            'Added level = 10 · log10(Q)',
          ],
        },
      },
      {
        check: {
          ask: 'A small compressor is moved from the middle of a hard floor into a corner where two walls meet the floor. About how much louder?',
          replies: ['+9 dB', '+3 dB', '+6 dB', 'No change'],
          right: 2,
          why: 'On the floor, Q = 2. In the corner, Q = 8. That is four times, and 10 log10(4) = 6 dB. Corners are the loudest place to put a machine.',
        },
      },
      { say: 'The same trick works for you: a subwoofer in a corner gets more bass for free. A noisy pump in a corner annoys more people for free.' },
      { pause: 'Questions so far? Point or line, and how many hard surfaces. Those two questions settle most distance estimates.' },
      { say: 'Now the warning. These rules assume you stand in the far field: well away from the source compared to its size and to the wavelength.' },
      {
        say: 'Close to a large machine, every part of it is at a different distance. The level jumps around. Keep these rules of thumb.',
        board: {
          title: 'When the rules break',
          lines: [
            'Near field: closer than about 2 source sizes',
            'Or closer than about one wavelength',
            'Indoors, far away: reflections hold the level up',
            'Wind, temperature and barriers bend sound outdoors',
          ],
        },
      },
      { say: 'Indoors, once you are far from a source, the reflected sound takes over and the level stops falling. ACOU 302 covers that reverberant field.' },
      { say: 'Two problems now. Work them on paper, and say out loud: point or line? Then check your answer is lower than where you started.' },
      {
        solve: {
          title: 'The generator at the property line',
          prompt: 'A generator on open ground reads 82 dB at 5 m. A neighbor’s property line is 40 m away. Treat it as a point source. What level reaches the line, to the nearest dB?',
          answer: 64,
          tolerance: 0.5,
          unit: 'dB',
          hints: [
            'The ratio is 40 / 5 = 8. That is three doublings.',
            'Each doubling of a point source costs 6 dB: 82 − 18.',
          ],
          solution: 'L2 = 82 − 20 log10(40 / 5) = 82 − 20 × 0.903 = 82 − 18.1 = 63.9, about 64 dB. Three doublings at 6 dB each give the same answer.',
          after: 'Good. Many towns set a night limit at a property line of about 45 to 55 dBA, so this generator could break it. Check your local code.',
        },
      },
      {
        solve: {
          title: 'The railway',
          prompt: 'A long freight train passing reads 88 dB at 15 m. What does it read at 150 m, treated as a line source, ignoring the ground and the air?',
          answer: 78,
          tolerance: 0.5,
          unit: 'dB',
          hints: [
            'The ratio is 150 / 15 = 10.',
            'A line source loses 10 log10 of the ratio: 10 × 1 = 10 dB.',
          ],
          solution: 'L2 = 88 − 10 log10(150 / 15) = 88 − 10 = 78 dB. As a point source it would be 88 − 20 = 68 dB, which would badly underestimate the noise.',
        },
      },
      {
        explain: {
          ask: 'Explain why a highway’s noise falls off more slowly with distance than a single generator’s does.',
          look: ['line', 'cylinder', 'sphere', '3 dB', '6 dB'],
          model: 'A generator is a point source, so its sound spreads over a growing sphere and falls 6 dB per doubling. A long highway is a line source: the sound spreads over a cylinder, whose area grows only with distance, so it falls just 3 dB per doubling.',
        },
      },
    ],
    recap: [
      'A point source loses 20 log10(r2 / r1): 6 dB per doubling. A line source, like a highway, loses 10 log10: 3 dB per doubling.',
      'Each hard surface that folds sound back doubles Q and adds 3 dB: floor +3, floor and wall +6, a corner +9.',
      'The simple rules hold only in the far field. Close to a big source, or far into a room, measure instead.',
    ],
    words: [
      { term: 'point source', means: 'A source small compared to the distance, spreading as a sphere' },
      { term: 'line source', means: 'A long source like a road or train, spreading as a cylinder' },
      { term: 'directivity factor', means: 'Q: how much a source’s sound is concentrated by surfaces or its shape' },
      { term: 'near field', means: 'The region close to a source where the level does not follow simple rules' },
      { term: 'far field', means: 'Far enough from a source that its level falls in a predictable way' },
    ],
    homework: {
      deed: 'Test the distance rule on a steady outdoor sound with a phone meter',
      how: '1. Find a steady sound outdoors in a safe place off the road, such as a running air conditioner unit or a fountain. 2. With a sound level meter app, read the level at 2 m, 4 m and 8 m, pacing the distance. 3. Predict 4 m and 8 m from the 2 m reading with the point-source rule. 4. Write down measured and predicted side by side and one sentence on why they differ (background, ground, near field). Keep the table.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acou301-7',
    title: 'Finding the modes of a real room',
    minutes: 13,
    goals: [
      'List the axial modes of a room in all three directions',
      'Spot clusters and gaps that make bass boom or vanish',
      'Find a mode by ear and with a meter, and check it against theory',
    ],
    steps: [
      {
        say: 'In the first unit you found a room’s lowest mode from f = c / 2L. Today we list them all for a real room, and find the trouble spots.',
        board: {
          title: 'Finding the modes of a real room',
          lines: [
            'Axial modes: f = n · c / (2L), n = 1, 2, 3 …',
            'Do it for length, width and height',
            'Sort them, look for clusters and gaps',
            'Then find them by ear and by meter',
          ],
        },
      },
      { say: 'Axial modes bounce between two parallel walls. They are the strongest. Tangential and oblique modes use four or six surfaces and are weaker.' },
      {
        say: 'Worked example: a room 5.0 m long, 4.0 m wide, 2.5 m high. Take c = 343. Here are the first axial modes, sorted by direction.',
        board: {
          title: 'Room 5.0 × 4.0 × 2.5 m',
          lines: [
            'Length 5.0 m:  34.3, 68.6, 102.9, 137.2 Hz',
            'Width 4.0 m:   42.9, 85.8, 128.6 Hz',
            'Height 2.5 m:  68.6, 137.2 Hz',
            'Clusters at 68.6 and 137.2 Hz: two modes each',
          ],
        },
      },
      { say: 'Look at 68.6 hertz. The second length mode and the first height mode land on the same note. A bass line there will boom.' },
      { say: 'Now look at the gap from 42.9 to 68.6 hertz. Notes in between have no mode to hold them up. They sound thin.' },
      { say: 'A useful habit: put every mode in one sorted column of a spreadsheet, then add a column for the gap to the next one. Clusters jump out.' },
      {
        check: {
          ask: 'A room is 6.0 m long. With c = 343 m/s, what is its second axial length mode?',
          replies: ['28.6 Hz', '57.2 Hz', '114.3 Hz', '171.5 Hz'],
          right: 1,
          why: 'f1 = 343 / (2 × 6) = 28.6 Hz, and the second mode is twice that, 57.2 Hz. A common slip is to forget the 2 in 2L and get double the right answer.',
        },
      },
      {
        say: 'Rooms whose dimensions are equal or simple multiples stack their modes. A cube is the worst room. That is why studios avoid it.',
        board: {
          title: 'Good and bad ratios',
          lines: [
            'Cube 1 : 1 : 1 — every mode stacks three deep',
            'Simple multiples like 1 : 2 : 2 — stacks too',
            'Unequal ratios spread the modes',
            'Often quoted good example: about 1 : 1.4 : 1.9',
          ],
        },
      },
      { say: 'Where you sit matters too. The first length mode has a pressure peak at each end wall and a null in the middle of the room.' },
      {
        check: {
          ask: 'You sit exactly halfway along a room’s length. Which length mode do you hear least of?',
          replies: ['The second mode', 'The first mode', 'All modes equally', 'The fourth mode'],
          right: 1,
          why: 'Odd modes, starting with the first, have a pressure null halfway along. Even modes have a peak there. So the first mode nearly vanishes in the middle seat.',
        },
      },
      { pause: 'Questions so far? Listing modes is easy arithmetic. Spotting what they mean for a listener is the real skill.' },
      { say: 'Common mistakes: using centimeters as meters, forgetting the 2, and trusting modes above a few hundred hertz. Up there they blur together.' },
      {
        say: 'Here is how to check your list against a real room. You need a tone generator and a meter, and an ear.',
        board: {
          title: 'Finding a mode in practice',
          lines: [
            'Play a slow sine sweep at a low, safe volume',
            'Walk or watch the meter: peaks and dips stand out',
            'Stop on a peak; walk to find the nulls',
            'Compare with your list. Within a few Hz is good.',
          ],
        },
      },
      { say: 'Keep the volume low. Modes are about where the peaks are, not how loud you can play. Your ears are the instrument; look after them.' },
      { say: 'Let’s do it in the reverberation chamber. Its walls are hard and parallel, so its modes are easy to hear.' },
      {
        lab: {
          title: 'Hunting a mode in the chamber',
          at: 1,
          intro: 'Step into the reverberation chamber. It is 3.43 m long. A speaker sits in one corner, and you hold the meter.',
          steps: [
            {
              do: 'Predict the first length mode',
              ask: 'With c = 343 m/s and L = 3.43 m, where is the first axial length mode?',
              replies: ['50 Hz', '100 Hz', '25 Hz'],
              right: 0,
              why: 'f1 = 343 / (2 × 3.43) = 50 Hz. The second is 100 Hz and the third 150 Hz.',
            },
            {
              do: 'Sweep slowly from 30 to 120 Hz',
              see: 'The meter jumps by about 10 dB near 50 Hz and again near 100 Hz. Between them, the tone sounds weak and the number drops.',
            },
            {
              do: 'Hold 50 Hz and walk the length',
              see: 'It is loud by each end wall and nearly gone in the middle of the room. A pressure null, just where theory put it.',
            },
            {
              do: 'Hold 100 Hz and stand in the middle',
              ask: 'At the second mode, what do you expect halfway along the room?',
              replies: ['A peak', 'A null', 'No change at all'],
              right: 0,
              why: 'The second mode has peaks at both walls and one more in the middle. Even modes peak at the center; odd modes null there.',
            },
          ],
          record: 'Write down what you predicted, what you measured, and how far apart they were in hertz.',
          after: 'Prediction, then measurement, then comparison. That loop is the whole job of an acoustician.',
        },
      },
      {
        solve: {
          title: 'A bedroom’s first width mode',
          prompt: 'A bedroom is 4.2 m wide. With c = 343 m/s, what is its first axial width mode, to 0.1 Hz?',
          answer: 40.8,
          tolerance: 0.1,
          unit: 'Hz',
          hints: [
            'Use f = n · c / (2L) with n = 1.',
            '2L = 8.4 m. Now divide 343 by 8.4.',
          ],
          solution: 'f1 = 343 / (2 × 4.2) = 343 / 8.4 = 40.8 Hz. The next width modes are 81.7 and 122.5 Hz.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, list the first three axial modes in each direction of a room you know, and circle any that land within 5 Hz of each other.',
          example: 'My room 3.6 × 3.0 × 2.4 m: 47.6, 95.3, 142.9 / 57.2, 114.3, 171.5 / 71.5, 142.9, 214.4. Circled: 142.9 and 142.9.',
        },
      },
    ],
    recap: [
      'List axial modes in all three directions with f = n·c / (2L), then sort them. Strong ones are the axial modes.',
      'Modes that land close together make a boom; gaps make thin notes. Cubes and simple ratios are the worst rooms.',
      'Odd length modes null halfway along a room; even ones peak there. A slow sweep and a meter confirm the list.',
    ],
    words: [
      { term: 'axial mode', means: 'A standing wave between two parallel surfaces, the strongest kind' },
      { term: 'tangential mode', means: 'A standing wave that uses four surfaces, weaker than axial' },
      { term: 'oblique mode', means: 'A standing wave that uses all six surfaces, the weakest' },
      { term: 'mode cluster', means: 'Several modes close in frequency, making a note boom' },
      { term: 'sine sweep', means: 'A pure tone that glides slowly through a range of frequencies' },
    ],
    homework: {
      deed: 'Calculate your room’s modes, then find one with a slow tone sweep',
      how: '1. Measure the length, width and height of one room in meters. 2. In a spreadsheet, list the first four axial modes in each direction with f = n × 343 / (2L), and sort them. 3. Mark any two within 5 Hz. 4. Play a slow sine sweep from a free online tone generator through a speaker at a low, comfortable volume, never loud. 5. Note the frequencies that boom and see which predicted modes they match. Save the sheet with your notes.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acou301-8',
    title: 'Loudness, octave bands and checking your work',
    minutes: 13,
    goals: [
      'Convert between phons and sones, and say what “twice as loud” takes',
      'Read octave-band levels and add them to an overall level',
      'Catch your own mistakes with quick sanity checks',
    ],
    steps: [
      {
        say: 'Last lesson of Unit 2. We tie loudness back to numbers, read a real band chart, and learn to check our work before anyone else does.',
        board: {
          title: 'Loudness, bands and checking',
          lines: [
            'Phons and sones',
            'What “twice as loud” really takes',
            'Octave bands and an overall level',
            'Sanity checks every acoustician uses',
          ],
        },
      },
      { say: 'You met phons in the first unit: the dB of a 1 kHz tone that sounds equally loud. Phons are still a log scale. People do not hear in logs.' },
      {
        say: 'So there is a second scale, the sone, built so that two sones sounds twice as loud as one. Above 40 phons the rule is simple.',
        board: {
          title: 'Phons to sones',
          lines: [
            'N = 2 ^ ((P − 40) / 10)   sones, for P ≥ 40 phon',
            '40 phon = 1 sone   50 = 2   60 = 4   70 = 8',
            '+10 phon ≈ twice as loud',
            '−10 phon ≈ half as loud',
          ],
        },
      },
      { say: 'This is why a 3 dB cut in noise barely registers to a client, but a 10 dB cut feels like the noise was halved. Promise accordingly.' },
      {
        check: {
          ask: 'A fan sounds like 70 phons. A quieter model is 60 phons. How do they compare in loudness?',
          replies: ['The quieter one is about half as loud', 'They sound the same', 'The quieter one is 14% quieter', 'The quieter one is a tenth as loud'],
          right: 0,
          why: '70 phon is 8 sones and 60 phon is 4 sones. Ten phons less is about half as loud, even though the energy fell to a tenth.',
        },
      },
      { say: 'Let’s hear it for ourselves. Teo has the mixing desk ready with a recording, and you will be the judge.' },
      {
        lab: {
          title: 'How much quieter is half as loud?',
          at: 2,
          intro: 'Come to the mixing desk. Teo plays a short loop of speech at a comfortable level. You turn the fader down until it sounds half as loud.',
          steps: [
            {
              do: 'Listen to the loop at the reference level',
              see: 'The meter on the desk reads 70 dBA at your seat. Comfortable, like a lively conversation.',
            },
            {
              do: 'Pull the fader down until it is half as loud',
              ask: 'Most listeners stop at about how many dB down?',
              replies: ['3 dB', '6 dB', '10 dB'],
              right: 2,
              why: 'Half as loud is about 10 dB down for most people. Half the energy, 3 dB, sounds only a little quieter. Your own result may vary by a few dB.',
            },
            {
              do: 'Read where you stopped',
              see: 'Most students land between 8 and 12 dB down. Teo writes the class results on the board, and they cluster near 10.',
            },
          ],
          record: 'Write how many dB down you stopped, and what that says about promising a client “half the noise.”',
          after: 'Your ears just agreed with a law measured on thousands of people. That is psychoacoustics at work.',
        },
      },
      { say: 'Write down your own number. Ears differ, and a good engineer knows her own judgment as well as the textbook’s.' },
      { say: 'Now octave bands. A meter with a filter set splits sound into bands, each twice as wide as the one before, named by its center frequency.' },
      {
        say: 'The standard centers are on this board. Band levels add up to the overall level by the same energy sum you used in lesson five.',
        board: {
          title: 'Octave bands',
          lines: [
            'Centers: 31.5  63  125  250  500  1k  2k  4k  8k Hz',
            'Each band: upper edge = 2 × lower edge',
            'One-third octaves: three bands in each octave',
            'Overall = energy sum of all band levels',
          ],
        },
      },
      { pause: 'Questions? Bands tell you where the energy is, so you know what kind of fix to choose. Low bands need mass; high bands need absorption.' },
      {
        say: 'Before you hand in any number, run these checks. They take seconds and catch most mistakes.',
        board: {
          title: 'Sanity checks',
          lines: [
            'A sum is at least the loudest part, at most +10 log N',
            'A level farther away is lower, never higher',
            'Units: meters, not centimeters; Hz, not kHz',
            'Order of size: is it louder than a jet? Something broke.',
          ],
        },
      },
      {
        check: {
          ask: 'You add four octave bands, the loudest 80 dB, and get an overall of 92 dB. What does the first sanity check say?',
          replies: ['It is fine', 'It is too high: four bands add at most 6 dB', 'It is too low', 'Bands cannot be added'],
          right: 1,
          why: 'Four bands at the same level add 10 log10(4) = 6 dB at most. With the loudest at 80, the total cannot pass 86 dB. Recheck the energies.',
        },
      },
      { say: 'Whoever got 92 most likely added decibel numbers somewhere instead of energies. That is the usual culprit.' },
      { say: 'Another check: compare with something you know. A quiet office is about 40 to 50 dBA, a busy street 70 to 80, a loud concert over 100.' },
      { say: 'Last tip: write each step on its own line, with units. When something is wrong, you will see the line where it went wrong.' },
      {
        solve: {
          title: 'Adding a band chart',
          prompt: 'A fan’s octave bands read 80 dB at 125 Hz, 80 dB at 250 Hz, 77 dB at 500 Hz and 70 dB at 1 kHz. Nothing else is significant. What is the overall level, to 0.1 dB?',
          answer: 84.2,
          tolerance: 0.15,
          unit: 'dB',
          hints: [
            'Energies: 10^8, 10^8, 10^7.7 ≈ 5.01 × 10^7 and 10^7.',
            'The sum is about 2.60 × 10^8. Take 10 log10 of it.',
          ],
          solution: '10^8 + 10^8 + 5.01×10^7 + 1×10^7 = 2.601×10^8. 10 log10(2.601×10^8) = 84.15, about 84.2 dB. Check: at least 80, at most 80 + 6 = 86. It passes.',
        },
      },
      {
        solve: {
          title: 'Sones of a quieter machine',
          prompt: 'A machine is 75 phons. How many sones is that, to 0.1?',
          answer: 11.3,
          tolerance: 0.05,
          unit: 'sones',
          hints: [
            'N = 2 ^ ((75 − 40) / 10) = 2 ^ 3.5.',
            '2 ^ 3 = 8 and 2 ^ 0.5 ≈ 1.414. Multiply them.',
          ],
          solution: 'N = 2^((75 − 40)/10) = 2^3.5 = 8 × 1.414 = 11.3 sones. Between 70 phon (8) and 80 phon (16), as it should be.',
        },
      },
      {
        explain: {
          ask: 'A client asks you to make a noise “half as loud.” Explain what that needs in decibels, and why a 3 dB cut would disappoint them.',
          look: ['10 dB', 'sone', 'energy', '3 dB', 'loudness'],
          model: 'Half as loud is about 10 dB less, or half the sones. A 3 dB cut halves the energy but only sounds slightly quieter, so the client would barely notice it.',
        },
      },
    ],
    recap: [
      'Sones follow loudness: N = 2^((P − 40)/10). About 10 dB less sounds half as loud; 3 dB less is only a little quieter.',
      'Octave bands double in width each step. Their energy sum is the overall level.',
      'Check every answer: a sum is at least its loudest part, farther is quieter, and units are right.',
    ],
    words: [
      { term: 'phon', means: 'The loudness level: the dB of an equally loud 1 kHz tone' },
      { term: 'sone', means: 'A loudness unit where 2 sones sounds twice as loud as 1' },
      { term: 'octave band', means: 'A frequency band whose upper edge is twice its lower edge' },
      { term: 'one-third octave band', means: 'A narrower band, three to each octave' },
      { term: 'sanity check', means: 'A quick test that an answer is the right size before trusting it' },
    ],
    homework: {
      deed: 'Do a half-as-loud listening test and record your result',
      how: '1. Play a podcast or speech on a speaker at a comfortable, moderate level, never loud, and read the level at your chair with a sound level meter app. 2. Turn the volume down until it sounds half as loud to you. 3. Read the level again and write the difference in dB. 4. Repeat twice more and average. 5. Write two sentences comparing your result with the 10 dB rule. Keep the note.',
    },
  },

  // ═════════════════════════ UNIT 3 · ON THE JOB ═════════════════════════
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acou301-9',
    title: 'A workplace noise survey',
    minutes: 14,
    goals: [
      'Plan and run a noise survey with a calibrated meter or dosimeter',
      'Compute a worker’s noise dose and time-weighted average under OSHA',
      'Compare the result with the OSHA limits and the NIOSH advice',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as it is done for pay. Our first client: Dana owns a cabinet shop with six workers. She asks, “Is my shop too loud?”',
        board: {
          title: 'A workplace noise survey',
          lines: [
            'The client: a cabinet shop, six workers, saws and sanders',
            'The question: are they over the limits?',
            'The tools: meter, dosimeter, calibrator, field sheet',
            'The rules: OSHA in the U.S., and NIOSH’s advice',
          ],
        },
      },
      { say: 'In the U.S., the law for most workplaces is OSHA’s noise standard, 29 CFR 1910.95. Some states run their own plans with the same or stricter rules.' },
      {
        say: 'OSHA uses a 5 dB exchange rate: every 5 dB more halves the allowed time. NIOSH, the research agency, advises a stricter 85 dBA and 3 dB.',
        board: {
          title: 'The limits, U.S.',
          lines: [
            'OSHA PEL: 90 dBA for 8 h, 5 dB exchange rate',
            'OSHA action level: 85 dBA 8-h TWA → hearing program',
            'Allowed time T = 8 / 2^((L − 90) / 5) hours',
            'NIOSH REL: 85 dBA for 8 h, 3 dB exchange (advice)',
          ],
        },
      },
      {
        check: {
          ask: 'Under OSHA’s rule, how long may a worker be exposed to 95 dBA in a day?',
          replies: ['8 hours', '2 hours', '4 hours', '1 hour'],
          right: 2,
          why: '95 dBA is 5 dB over 90, one halving of 8 hours: 4 hours. Under NIOSH’s 85/3 advice, 95 dBA would allow under 1 hour, which is why the two differ so much.',
        },
      },
      { say: 'Most surveys use NIOSH’s numbers as the goal and OSHA’s as the legal minimum. Tell the client which is which, every time.' },
      { say: 'Now the tools. A sound level meter reads the level where it stands. A dosimeter clips to a worker’s shoulder and logs a whole shift.' },
      {
        say: 'Instruments are graded by the standard IEC 61672: Class 1 for precise work, Class 2 for general surveys. A phone app is neither.',
        board: {
          title: 'The kit',
          lines: [
            'Sound level meter, Class 1 or 2 (IEC 61672)',
            'Personal noise dosimeter, worn near the ear',
            'Acoustic calibrator: e.g. 94 dB at 1 kHz',
            'Field sheet: who, where, when, tasks, settings',
          ],
        },
      },
      { say: 'Calibrate before and after every survey. If the meter drifted much in between, the readings in the middle cannot be trusted. Let’s practice.' },
      {
        lab: {
          title: 'Field-checking a meter',
          at: 0,
          intro: 'Come to the demonstration table. Teo has a Class 2 meter and a calibrator. We check it the way you would at the start of a shift.',
          steps: [
            {
              do: 'Fit the calibrator over the microphone',
              see: 'It seals snugly over the mic and plays a steady 1 kHz tone at a known 94.0 dB. The meter reads 93.6 dB.',
            },
            {
              do: 'Decide what to do',
              ask: 'The meter reads 0.4 dB low against the calibrator. What now?',
              replies: ['Adjust the meter to read 94.0, then record it', 'Add 0.4 dB to your results by hand later', 'Buy a new meter'],
              right: 0,
              why: 'You set the meter to the calibrator and write down the check on the field sheet, with the time. Adjusting by hand later invites mistakes.',
            },
            {
              do: 'Check again after the survey',
              see: 'At the end of the day, the calibrator reads 94.2 dB on the meter. A drift of 0.2 dB. You write that down too.',
            },
            {
              do: 'Judge the drift',
              ask: 'A common rule in the field is that drift over about 0.5 dB means repeat the work. Is this survey usable?',
              replies: ['Yes, 0.2 dB is within it', 'No, any drift spoils it'],
              right: 0,
              why: 'A 0.2 dB drift is small. Follow your firm’s procedure or the instrument maker’s; a big drift often means a damp or damaged microphone.',
            },
          ],
          record: 'Write the pre-check reading, the post-check reading and the drift, as you would on a field sheet.',
          after: 'Calibration records are what make your numbers defensible if anyone ever questions them.',
        },
      },
      { say: 'For OSHA, set the dosimeter to A-weighting, slow response, a 5 dB exchange and a 90 dB criterion. Wrong settings give a wrong dose.' },
      { say: 'Back to Dana’s shop. The dosimeter shows one worker spends 4 hours at the saws, about 95 dBA, and 4 hours assembling, about 85 dBA.' },
      {
        say: 'Each part of the day uses up a share of the allowed time. Add the shares and you have the dose, in percent.',
        board: {
          title: 'Dose and TWA, OSHA',
          lines: [
            'D = 100 × ( C1/T1 + C2/T2 + … )  percent',
            'C = hours at a level, T = hours allowed there',
            'TWA = 16.61 · log10(D / 100) + 90  dBA',
            '100% dose = 90 dBA TWA;  50% = 85 dBA TWA',
          ],
        },
      },
      { pause: 'Questions? Dose is a percent of the allowed time. A dose over 100 percent is over the legal limit.' },
      {
        solve: {
          title: 'The sawyer’s dose',
          prompt: 'Under OSHA, a worker spends 4 hours at 95 dBA (T = 4 h) and 4 hours at 85 dBA (T = 16 h). What is the noise dose, in percent?',
          answer: 125,
          unit: 'percent',
          hints: [
            'The saw shares 4 / 4 = 1.0. The assembly shares 4 / 16.',
            'Add 1.0 and 0.25, then multiply by 100.',
          ],
          solution: 'D = 100 × (4/4 + 4/16) = 100 × (1 + 0.25) = 125 percent. TWA = 16.61 log10(1.25) + 90 = 91.6 dBA, over the 90 dBA limit.',
          after: 'A dose of 125 percent. This worker is over OSHA’s limit, and well over NIOSH’s advice.',
        },
      },
      {
        check: {
          ask: 'A worker’s OSHA dose is 60 percent. What does the shop owe that worker?',
          replies: ['Nothing at all', 'Only a quieter saw', 'A hearing conservation program', 'Time off with pay'],
          right: 2,
          why: 'A 50% dose is 85 dBA TWA, the action level. At 60% the worker is above it, so OSHA requires a hearing conservation program, though under the 90 dBA limit.',
        },
      },
      { say: 'Ethics: you measure and report what you find. You do not diagnose anyone’s hearing. Hearing tests are for an audiologist or a certified technician.' },
      { say: 'And you report all of it, even the part the client hoped not to hear. Your name on a report is a promise that the numbers are honest.' },
      {
        note: {
          prompt: 'Write the OSHA limit, the action level, the exchange rate, and the dose formula, as you would keep them on a card in your kit bag.',
          example: 'PEL 90 dBA 8-h TWA. Action level 85. 5 dB exchange: T = 8 / 2^((L − 90)/5). D = 100 × Σ C/T. TWA = 16.61 log(D/100) + 90.',
        },
      },
    ],
    recap: [
      'In the U.S., OSHA allows 90 dBA for 8 hours with a 5 dB exchange rate; 85 dBA TWA triggers a hearing conservation program.',
      'Dose = 100 × Σ C/T. Over 100% is over the limit. NIOSH advises a stricter 85 dBA with a 3 dB exchange.',
      'Calibrate before and after. Record everything on a field sheet. Report honestly, and leave hearing tests to the professionals.',
    ],
    words: [
      { term: 'PEL', means: 'Permissible exposure limit: OSHA’s legal limit, 90 dBA for 8 hours' },
      { term: 'action level', means: '85 dBA 8-hour TWA, where OSHA requires a hearing conservation program' },
      { term: 'exchange rate', means: 'How many dB more halves the allowed time: 5 for OSHA, 3 for NIOSH' },
      { term: 'noise dose', means: 'The share of the allowed daily exposure a worker has used, in percent' },
      { term: 'TWA', means: 'Time-weighted average: the steady 8-hour level with the same dose' },
      { term: 'dosimeter', means: 'A small meter worn by a worker that logs noise over a shift' },
      { term: 'acoustic calibrator', means: 'A device that plays a known level into a meter’s microphone to check it' },
    ],
    homework: {
      deed: 'Estimate your own noise dose for one day and compare it to NIOSH advice',
      how: '1. For one ordinary day, note each noisy activity and how long it lasted: commute, gym, mowing, music in earbuds, a game. 2. Read a typical level for each with a sound level meter app, or your phone’s headphone level readout. 3. Use NIOSH’s rule (85 dBA for 8 h, halved each 3 dB) to find the allowed time T for each. 4. Add the shares C/T to get your dose in percent. 5. Write one change that would cut it most. Keep the table.',
      link: 'https://www.cdc.gov/niosh/noise/index.html',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acou301-10',
    title: 'Controls, protectors and the hearing program',
    minutes: 13,
    goals: [
      'Rank noise fixes by the hierarchy of controls',
      'Estimate what a hearing protector really gives from its NRR',
      'List what an OSHA hearing conservation program must include',
    ],
    steps: [
      {
        say: 'Dana’s sawyer is at 91.6 dBA TWA. She asks, “So I buy earplugs?” Maybe. But earplugs are the last answer on the list, not the first.',
        board: {
          title: 'Controls, protectors and the program',
          lines: [
            'The hierarchy of controls',
            'Reading a hearing protector’s NRR',
            'Derating: what protectors give in real life',
            'The hearing conservation program',
          ],
        },
      },
      {
        say: 'Safety work everywhere uses one order of preference. Fix the source first. Protect the person last, because people take earplugs out.',
        board: {
          title: 'Hierarchy of controls',
          lines: [
            '1. Eliminate: remove the noisy process',
            '2. Substitute: a quieter saw blade or machine',
            '3. Engineering: enclose, damp, isolate, add a silencer',
            '4. Administrative: rotate tasks, shorten time near it',
            '5. Protective equipment: earplugs and earmuffs',
          ],
        },
      },
      { say: 'In a cabinet shop, low-noise saw blades and a dust collector moved outside a wall can each take off several decibels. Maintenance helps too.' },
      {
        check: {
          ask: 'Which fix is highest on the hierarchy of controls?',
          replies: ['Giving everyone earmuffs', 'Swapping in a quieter blade', 'A rota so nobody saws all day', 'A sign that says “Noise”'],
          right: 1,
          why: 'A quieter blade is substitution: it removes noise at the source for everyone, all the time. Rotas are administrative, and earmuffs are the last line.',
        },
      },
      { say: 'Administrative fixes help too: run the planer when fewer people are near it, and move the break table out of the saw room.' },
      { say: 'Still, until the fixes are in, people need protectors. In the U.S. every protector is labeled with a Noise Reduction Rating, the NRR, in dB.' },
      { say: 'The NRR comes from a lab with fitters who insert plugs perfectly. On the shop floor, real protection is often much less. So we derate.' },
      {
        say: 'OSHA gives one method for levels measured in dBA. Copy it. NIOSH has another that derates by type: muffs least, plugs most.',
        board: {
          title: 'Estimating protection, OSHA method',
          lines: [
            'With dBA readings: subtract 7 from the NRR',
            'For real-world estimates, OSHA advises halving that',
            'Protected level ≈ TWA − (NRR − 7) / 2',
            'Plugs and muffs together: about 5 dB more than the best',
          ],
        },
      },
      { say: 'Why minus 7? The NRR is rated against C-weighted noise, and A-weighted readings run lower for most noise. The 7 dB covers that gap.' },
      { pause: 'Questions? The point to remember: a label’s NRR is a best case. Plan with the derated number, and teach people to fit protectors well.' },
      {
        solve: {
          title: 'Foam plugs in the saw room',
          prompt: 'A worker’s TWA is 98 dBA. She wears foam earplugs labeled NRR 32. Using OSHA’s derated method, (NRR − 7) / 2, what is her estimated protected level in dBA?',
          answer: 85.5,
          tolerance: 0.1,
          unit: 'dBA',
          hints: [
            'NRR − 7 = 25. Half of that is 12.5 dB.',
            'Subtract 12.5 from 98.',
          ],
          solution: 'Protection = (32 − 7) / 2 = 12.5 dB. Protected level = 98 − 12.5 = 85.5 dBA. Without derating you would have claimed 98 − 25 = 73 dBA, far too hopeful.',
          after: 'Still above 85. That is why engineering fixes come first, and plugs alone are not the whole answer.',
        },
      },
      {
        check: {
          ask: 'A worker is at 105 dBA TWA. Earplugs alone will not bring her under 85. What is the usual next step for protectors?',
          replies: ['Two pairs of earplugs at once', 'Plugs and muffs together', 'Cotton wool', 'Turning up her radio to mask it'],
          right: 1,
          why: 'Dual protection, plugs under muffs, adds roughly 5 dB over the better one alone. At such levels, cutting the noise at the source matters even more.',
        },
      },
      {
        say: 'At the action level, OSHA requires a full hearing conservation program. These are its parts. A safety officer runs it; you supply the noise data.',
        board: {
          title: 'Hearing conservation program, OSHA',
          lines: [
            'Monitoring: measure who is at or above 85 dBA TWA',
            'Audiometric tests: a baseline, then every year',
            'Hearing protectors offered free, a choice of types',
            'Training every year, and records kept',
          ],
        },
      },
      { say: 'The hearing tests watch for a standard threshold shift: an average loss of 10 dB at 2, 3 and 4 kHz against the baseline. Then action follows.' },
      { say: 'Fit matters more than the label. A foam plug must be rolled thin, put in with the ear pulled up and back, and held while it expands.' },
      { say: 'Those tests are run by an audiologist, a doctor or a certified technician. Your job is the noise side. Know where your work ends and theirs begins.' },
      {
        explain: {
          ask: 'Explain to Dana why you recommend a quieter blade and an enclosed dust collector before buying better earplugs.',
          look: ['source', 'hierarchy', 'everyone', 'derate', 'fit'],
          model: 'Fixing the source helps everyone in the shop all the time, and it does not depend on each person wearing and fitting plugs right. Earplugs often give much less than their label, so they are the last line of defense, used while the real fixes go in.',
        },
      },
    ],
    recap: [
      'Use the hierarchy: eliminate, substitute, engineer, then administrative controls, and protectors last.',
      'With dBA readings, OSHA’s real-world estimate is TWA − (NRR − 7) / 2. Plugs plus muffs add about 5 dB.',
      'At 85 dBA TWA, OSHA requires monitoring, yearly hearing tests, free protectors, training and records.',
    ],
    words: [
      { term: 'hierarchy of controls', means: 'The order of safety fixes: eliminate, substitute, engineer, administer, protect' },
      { term: 'NRR', means: 'Noise Reduction Rating: a protector’s lab-tested attenuation in dB, on its label' },
      { term: 'derating', means: 'Reducing a lab rating to estimate real-world protection' },
      { term: 'hearing conservation program', means: 'OSHA’s required program for workers at or above 85 dBA TWA' },
      { term: 'standard threshold shift', means: 'An average hearing loss of 10 dB at 2, 3 and 4 kHz from a worker’s baseline' },
    ],
    homework: {
      deed: 'Write a one-page noise control plan for one loud spot in your own life',
      how: '1. Pick one loud thing you control: a blender, a vacuum, a lawn mower, a power tool you already use, your earbuds. 2. Read its level at your ear with a sound level meter app. 3. Write one idea at each level of the hierarchy: eliminate, substitute, engineer, administer, protect. 4. If you own earplugs or earmuffs, find the NRR on the package and estimate (NRR − 7) / 2. 5. Pick the best fix and write why. Keep the page.',
      link: 'https://www.osha.gov/noise',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acou301-11',
    title: 'Sound power and the product spec sheet',
    minutes: 13,
    goals: [
      'Tell sound power from sound pressure on a spec sheet',
      'Predict the level a product makes at a distance from its sound power',
      'Measure sound power by comparison with a reference source',
    ],
    steps: [
      {
        say: 'New client. Raj is installing a heat pump outside his house, 7 m from his neighbor’s bedroom window. He sends us two spec sheets.',
        board: {
          title: 'Sound power and the spec sheet',
          lines: [
            'Sound power: what the machine puts out',
            'Sound pressure: what you hear at one spot',
            'From power to pressure at a distance',
            'How sound power is measured',
          ],
        },
      },
      { say: 'Sound pressure level depends on where you stand. Sound power level is a property of the machine itself, like a light bulb’s watts.' },
      {
        say: 'Sound power level uses a reference of one picowatt. It is written LW, often in dBA. Read every spec sheet for which one it gives.',
        board: {
          title: 'Power and pressure',
          lines: [
            'LW = 10 · log10( W / 1 pW )   sound power level',
            'Free field:  Lp = LW − 20 · log10(r) − 11',
            'On hard ground (hemisphere):  Lp = LW − 20 · log10(r) − 8',
            'r in meters; the 11 and 8 come from 4πr² and 2πr²',
          ],
        },
      },
      {
        check: {
          ask: 'One sheet says “52 dBA at 1 m.” The other says “sound power 60 dBA.” Which piece of data depends on where it was measured?',
          replies: ['The 60 dBA sound power', 'Both depend on distance equally', 'Neither one', 'The 52 dBA at 1 m'],
          right: 3,
          why: 'A sound pressure level is only true at its distance and conditions. Sound power belongs to the machine, so it is the fairer way to compare products.',
        },
      },
      { say: 'Watch for three traps: a pressure level with no distance given, levels in dB with no weighting, and “typical” values with no standard named.' },
      { say: 'Note: 60 dBA of power at 1 m over hard ground gives 60 − 0 − 8 = 52 dBA. These two sheets may describe the same machine. Always convert first.' },
      { say: 'Standards tell makers how to measure. ISO 3744 is the common engineering method over a reflecting floor; ISO 3741 uses a reverberation room.' },
      {
        say: 'In a reverberation room, the comparison method is quick. Measure a reference source of known power, then the product, in the same spots.',
        board: {
          title: 'Comparison method',
          lines: [
            'LW = LW,ref + ( Lp − Lp,ref )',
            'Average Lp over several microphone positions',
            'Same room, same positions, same day',
            'Correct each for background first',
          ],
        },
      },
      { say: 'Let’s measure one. Our chamber has a calibrated reference source, a box with a fan wheel that makes a steady, known sound power.' },
      {
        lab: {
          title: 'Sound power by comparison',
          at: 1,
          intro: 'Come into the reverberation chamber. The reference source sits on the floor. Its certificate says LW = 90.0 dB. A small fan unit waits beside it.',
          steps: [
            {
              do: 'Run the reference source; read 4 mic spots',
              see: 'The four readings are 82.4, 81.6, 82.1 and 81.9 dB. They are close because the chamber is so reverberant. The average is 82.0 dB.',
            },
            {
              do: 'Swap in the fan; read the same 4 spots',
              see: 'This time 75.3, 74.6, 75.1 and 75.0 dB. The average is 75.0 dB. Background was 50 dB, far below, so no correction is needed.',
            },
            {
              do: 'Work out the fan’s sound power',
              ask: 'Using LW = LW,ref + (Lp − Lp,ref), what is the fan’s sound power level?',
              replies: ['75 dB', '83 dB', '97 dB'],
              right: 1,
              why: 'LW = 90.0 + (75.0 − 82.0) = 83 dB. The fan is 7 dB quieter in the room, so its power is 7 dB below the reference.',
            },
          ],
          record: 'Write the two averages, the formula, and the fan’s sound power, as a lab sheet would show them.',
          after: 'Clean and repeatable. That number now holds wherever the fan goes, unlike any single pressure reading.',
        },
      },
      {
        say: 'Back to Raj. We have his heat pump’s sound power from the sheet. Here are the steps to the neighbor’s window.',
        board: {
          title: 'Predicting the level at the window',
          lines: [
            '1. Read LW from the spec sheet, in dBA',
            '2. Pick the spreading: on the ground, hemisphere (− 8)',
            '3. Subtract 20 · log10(r) for the distance',
            '4. Add 3 dB for each nearby wall behind it',
          ],
        },
      },
      { say: 'Then compare with the local code’s limit at the property line, and with the background noise already there at night.' },
      { pause: 'Questions? Power belongs to the machine, pressure to the place. Most mix-ups in spec sheets come from swapping the two.' },
      {
        solve: {
          title: 'The heat pump at the window',
          prompt: 'Raj’s heat pump has a sound power level of 68 dBA. It sits on hard ground, 7 m from the neighbor’s window. Using Lp = LW − 20 log10(r) − 8, what level reaches the window, to 0.1 dBA?',
          answer: 43.1,
          tolerance: 0.15,
          unit: 'dBA',
          hints: [
            '20 log10(7) is about 16.9.',
            '68 − 16.9 − 8.',
          ],
          solution: 'Lp = 68 − 20 log10(7) − 8 = 68 − 16.9 − 8 = 43.1 dBA. A wall behind the unit would add about 3 dB more, by the Q rule from lesson six.',
          after: 'About 43 dBA at the window. Many local codes set night limits of about 45 to 55 dBA at a property line, so check Raj’s.',
        },
      },
      {
        check: {
          ask: 'Raj’s installer wants to put the unit in a corner between two walls instead. About how much louder at the window?',
          replies: ['About 6 dB', 'About 3 dB', 'Nothing', 'About 20 dB'],
          right: 0,
          why: 'On open ground Q = 2; in a corner of floor and two walls Q = 8. Four times the Q is 10 log10(4) = 6 dB louder. Move it out of the corner if you can.',
        },
      },
      { say: 'Ethics again: give Raj the number with its limits. Say it is a prediction that assumes a clear path, and ignores the window and the night’s quiet.' },
      { say: 'And check the local noise code yourself; do not guess. Rules vary by town and county, and many have different limits by day and night.' },
      {
        note: {
          prompt: 'In your own words: the difference between sound power and sound pressure, and the two formulas from power to pressure at a distance.',
          example: 'Power is what the machine emits; pressure is what you hear somewhere. Free field Lp = LW − 20 log r − 11; on the ground, − 8 instead.',
        },
      },
    ],
    recap: [
      'Sound power level, LW, belongs to the machine (re 1 pW). Sound pressure level depends on the place you measure.',
      'Free field: Lp = LW − 20 log r − 11. On hard ground: Lp = LW − 20 log r − 8. Walls and corners add 3 dB each.',
      'Sound power is measured by standards such as ISO 3744 or ISO 3741; the comparison method uses a reference source.',
    ],
    words: [
      { term: 'sound power level', means: 'LW = 10 log10(W / 1 pW): a machine’s total acoustic output' },
      { term: 'reference sound source', means: 'A calibrated device that emits a known, steady sound power' },
      { term: 'comparison method', means: 'Finding sound power by measuring a product and a reference source in the same room' },
      { term: 'hemispherical radiation', means: 'Sound spreading over half a sphere from a source on hard ground' },
      { term: 'spec sheet', means: 'A maker’s data page listing a product’s ratings, such as its noise' },
    ],
    homework: {
      deed: 'Compare the noise specs of two real products you might buy',
      how: '1. Choose a kind of product you might really buy: a fan, a dishwasher, a vacuum, a laptop, an air purifier. 2. Find the spec sheets of two models on the makers’ sites. 3. Note which give sound power and which give sound pressure, and at what distance. 4. Convert so both are on the same footing, using the hemisphere formula if needed. 5. Write which is quieter, by how much, and how sure you are. Keep the page.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acou301-12',
    title: 'Telling the client: the noise report',
    minutes: 13,
    goals: [
      'Lay out a short noise report the way consultants do',
      'Write a clear findings email with the answer first',
      'State limits and uncertainty honestly, and know what to refer on',
    ],
    steps: [
      {
        say: 'Measuring is half the job. The other half is telling the client what it means, in words she can act on. Today we write to Dana.',
        board: {
          title: 'Telling the client',
          lines: [
            'The shape of a short noise report',
            'Answer first, then the numbers',
            'Uncertainty and limits, stated plainly',
            'What to refer to other professionals',
          ],
        },
      },
      {
        say: 'Most consultants’ reports follow one shape. Each part answers a question a reader might ask, in the order they ask it.',
        board: {
          title: 'A short noise report',
          lines: [
            '1. Summary: the answer and the action, in a paragraph',
            '2. Method: where, when, instruments, calibration',
            '3. Results: a table, by worker or location',
            '4. Comparison with the standard, and recommendations',
            '5. Limits: what this survey did not cover',
          ],
        },
      },
      { say: 'The summary is for the boss who reads only that. The method is for the inspector, or the next consultant, who must be able to repeat your work.' },
      {
        check: {
          ask: 'Where in the report does the calibration check belong?',
          replies: ['In the summary', 'In the method section', 'Nowhere, it is private', 'In the recommendations'],
          right: 1,
          why: 'The method says how the numbers were made, so another person could repeat them. The calibration readings and instrument class belong there.',
        },
      },
      {
        say: 'Here is the results table from Dana’s shop. Notice the columns: anyone could check the dose from them.',
        board: {
          title: 'Results, one day, OSHA settings',
          lines: [
            'Sawyer: 4 h at 95, 4 h at 85 → 125% · 91.6 dBA',
            'Assembler A: 8 h at 83 → 38% · 83.0 dBA',
            'Assembler B: 8 h at 82 → 33% · 82.0 dBA',
            'Calibration: 94.0 before, 94.2 after',
          ],
        },
      },
      { say: 'Put results in a table: who or where, the task, the hours, the measured level, the dose. A table lets a reader check you in seconds.' },
      { say: 'Round honestly. A Class 2 meter cannot tell 91.6 from 91.4. Report to the nearest whole dB in the summary; keep tenths in the table.' },
      {
        say: 'State uncertainty plainly. Say what could make the real number different, and which way. Here are the usual ones.',
        board: {
          title: 'Limits to state',
          lines: [
            'One day measured; other days may differ',
            'Instrument class and calibration drift',
            'Tasks and machines in use that day',
            'Noise only: not vibration, dust or hearing health',
          ],
        },
      },
      { pause: 'Questions? A report that admits its limits is trusted more, not less. Clients and inspectors both know no survey is perfect.' },
      { say: 'Send the report as a PDF and file your field sheets and calibration records. OSHA requires noise exposure records be kept at least two years.' },
      { say: 'Know your lane. You report noise. Hearing tests go to an audiologist. Legal duties go to the client’s safety officer or OSHA’s consultation service.' },
      { say: 'In the U.S., OSHA offers small businesses a free, confidential on-site consultation service, separate from enforcement. It is worth naming to Dana.' },
      {
        check: {
          ask: 'Dana asks whether one of her workers has hearing damage. What do you say?',
          replies: ['Probably yes, from the numbers', 'Probably not, he seems fine', 'That needs a hearing test by an audiologist', 'Only if he is over 50'],
          right: 2,
          why: 'Noise data show risk, not a person’s hearing. Only a hearing test can say that, run by an audiologist or as part of the hearing conservation program.',
        },
      },
      { say: 'Recommendations go in the hierarchy’s order, each with who does it and by when. A recommendation with no owner rarely happens.' },
      { say: 'Now the email. Answer first. Then the number that proves it. Then what to do, in order. Then what you need from her. Keep it short.' },
      {
        code: {
          title: 'The findings email to Dana',
          kind: 'write',
          prompt: 'Write Dana a findings email of 5 to 9 sentences. Open with the answer, give the sawyer’s 125 percent dose and 92 dBA TWA, name the 90 dBA OSHA limit, recommend one engineering fix and a hearing conservation program, and state one limit of the survey.',
          starter: 'Hi Dana. The shop is kind of loud. You should probably get earplugs. Let me know.',
          tests: [
            { name: 'Between 80 and 190 words', words: [80, 190] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'Gives the 125 percent dose', uses: '125' },
            { name: 'Gives the TWA of about 92 dBA', uses: '\\b9(2|1\\.6)\\s?dBA' },
            { name: 'Names the 90 dBA OSHA limit', uses: 'OSHA' },
            { name: 'Recommends a hearing conservation program', uses: 'hearing conservation', flags: 'i' },
            { name: 'Names an engineering fix (blade, enclosure, collector)', uses: 'blade|enclos|collector', flags: 'i' },
            { name: 'States a limit of the survey', uses: 'one day|single day|only measured|measured only|one limit|did not (cover|measure)', flags: 'i' },
          ],
          hints: [
            'Open with one sentence: yes, the saw station is over the legal limit. Then give the dose and the TWA.',
            'Next the fixes in order: a quieter blade or enclosing the collector, then the hearing conservation program, plugs meanwhile. End with a limit and a clear ask.',
          ],
          solution: 'Hi Dana, the short answer is yes: the saw station is over the legal noise limit. Your sawyer’s dose was 125 percent, a time-weighted average of about 92 dBA, above OSHA’s 90 dBA limit. Everyone at the assembly benches was below the 85 dBA action level. I recommend a low-noise blade on the main saw and moving the dust collector behind a wall, which should cut several decibels for everyone. Because the sawyer is over 85 dBA, OSHA also requires a hearing conservation program, with hearing tests run by an audiologist. Until the fixes are in, please have him wear earplugs and check they fit well. One limit: I measured only one day, so a busier day could be louder. Can we meet Thursday to plan the next steps?',
          review: 'The answer comes first, the dose, TWA and limit are right, the fixes follow the hierarchy, the program is named, a limit is stated honestly, and there is a clear ask. No medical claims about anyone’s hearing.',
          after: 'Dana can act on that without opening the report. That is the test of a good findings email.',
        },
      },
      {
        explain: {
          ask: 'Explain why a good noise report states its limits, and what can go wrong if it does not.',
          look: ['uncertainty', 'trust', 'one day', 'repeat', 'decision'],
          model: 'Stating limits lets the client and an inspector judge how far to trust the numbers and when to measure again. A report that hides them can lead to a wrong decision, such as skipping protection on a louder day, and puts your credibility at risk.',
        },
      },
    ],
    recap: [
      'A noise report runs summary, method, results table, comparison and recommendations, and limits.',
      'Put the answer first, round honestly, and state the survey’s limits and uncertainty in plain words.',
      'Stay in your lane: noise data, not hearing diagnoses. Refer hearing tests to an audiologist and legal duties to safety officers.',
    ],
    words: [
      { term: 'executive summary', means: 'The first paragraph of a report: the answer and the action' },
      { term: 'method section', means: 'The part of a report that says how the data were gathered, so it can be repeated' },
      { term: 'uncertainty', means: 'How far the true value might be from the reported one, and why' },
      { term: 'OSHA consultation', means: 'A free, confidential U.S. on-site safety service for small businesses, separate from enforcement' },
    ],
    homework: {
      deed: 'Write a one-page noise report on one room or place you measured',
      how: '1. Use readings you have already taken in this course, or take three new ones in one place with a sound level meter app. 2. Write a one-page report: a two-sentence summary, a method paragraph (app, phone, where, when), a results table, a comparison with NIOSH’s 85 dBA advice, one recommendation, and the limits (phone not calibrated, one day). 3. Send it to a friend or family member and ask whether the summary alone made sense. Keep the page and their reply.',
    },
  },

  // ═════════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════════
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acou301-13',
    title: 'Project: plan an acoustic survey of your room',
    minutes: 13,
    goals: [
      'Choose one room of your own and one clear question about its sound',
      'Set targets from real guidelines and predict what you expect to find',
      'Write a one-page measurement plan you can follow at home',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. For four lessons you will survey one room in your own life, the way a consultant would, and keep the report.',
        board: {
          title: 'Your project: an acoustic survey',
          lines: [
            '13 Plan it: the room, the question, the targets',
            '14 Do it: measure and record',
            '15 Check and improve it: compare, fix, re-measure',
            '16 Finish and show it: the report and what next',
          ],
        },
      },
      { say: 'Pick a room you use every day: where you sleep, study or work. A room you can measure at night and in the day, without bothering anyone.' },
      { say: 'Then ask one clear question. Not “how does it sound?” but something a number can answer, or at least inform.' },
      {
        say: 'Good questions name a use, a time and a target. Here are three that work well for a first survey.',
        board: {
          title: 'Good project questions',
          lines: [
            'Is my bedroom quiet enough to sleep well at night?',
            'Why do some bass notes boom at my desk?',
            'How much street noise does my window keep out?',
            'One question, one room, one page of answer',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is the best project question?',
          replies: ['Is my room good?', 'Is my bedroom under 30 dBA at night?', 'What is sound?', 'Is the whole house loud?'],
          right: 1,
          why: 'It names a room, a time and a target you can measure. The others are too vague or too big to answer with a phone meter in four lessons.',
        },
      },
      {
        say: 'A target makes the question answerable. Use published guidelines, and name them. These are widely cited for indoor quiet.',
        board: {
          title: 'Targets, indoors',
          lines: [
            'WHO (1999): bedroom 30 dBA Leq at night for good sleep',
            'WHO (1999): classroom 35 dBA Leq during lessons',
            'NIOSH: under 85 dBA for 8 h to protect hearing',
            'Your own: a mode cluster within 5 Hz is worth fixing',
          ],
        },
      },
      { say: 'Name the source of every target in your report. A number with no source is just an opinion, and a reviewer will ask.' },
      { say: 'Next, predict before you measure. Work out your room’s axial modes, as in lesson seven, and guess the night level. Then the data test you.' },
      { say: 'Now the instrument. A phone app is not a Class 1 or Class 2 meter. Its absolute numbers may be off by several decibels, especially when quiet.' },
      {
        say: 'So plan around the phone’s weaknesses. These four habits make phone data far more useful.',
        board: {
          title: 'Using a phone as a meter',
          lines: [
            'Same phone, same app, same settings every time',
            'Same spot: on books, mid-room, 1 m from walls',
            'Trust differences more than absolute levels',
            'Note the app’s floor: it may not read below ~30 dB',
          ],
        },
      },
      {
        check: {
          ask: 'Your phone app reads your quiet room at 31 dBA every time, even late at night. What should you suspect first?',
          replies: ['The room is perfectly quiet', 'You have reached the app’s noise floor', 'The WHO target is wrong', 'The phone is too loud'],
          right: 1,
          why: 'Many phone microphones cannot read much below about 30 dB. A level that never moves near that floor may be the phone’s limit, not the room’s.',
        },
      },
      { pause: 'Questions? The plan is the most important page of any survey. A good plan makes the measuring easy and the report almost write itself.' },
      { say: 'Your plan lists: the question, the target, the predictions, what you will measure and when, how many times, and what you will record.' },
      { say: 'Keep it safe and fair. Low volumes only for any test tones. Measure your own space, and ask housemates before you play sweeps at night.' },
      { say: 'Now write the plan. Short is fine. A plan that fits on one page is a plan you will actually follow.' },
      {
        code: {
          title: 'Your measurement plan',
          kind: 'write',
          prompt: 'Write a one-paragraph measurement plan of 5 to 9 sentences for a room you use. State the question, a named target in dBA, your prediction, what you will measure and when, how many repeats, and the phone’s limit.',
          starter: 'I will measure my room with my phone sometime and see if it is loud.',
          tests: [
            { name: 'Between 70 and 180 words', words: [70, 180] },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: 'States a question', uses: '\\?' },
            { name: 'Names a target in dBA', uses: '\\d+\\s?dBA' },
            { name: 'Makes a prediction', uses: 'predict|expect', flags: 'i' },
            { name: 'Says how many times', uses: '\\b(three|four|five|3|4|5) (times|nights|readings|repeats)', flags: 'i' },
            { name: 'Names the phone’s limit', uses: 'calibrat|not a (class|real)|absolute', flags: 'i' },
          ],
          hints: [
            'Begin with your question as a question, then the target and where it comes from.',
            'Then say what you expect, when you will measure (e.g. at 11 PM and 2 PM), how many times, and that the phone is not calibrated.',
          ],
          solution: 'My question is simple: is my bedroom quiet enough to sleep well at night? My target is the WHO guideline of 30 dBA Leq for a bedroom at night. I predict about 35 dBA, because a busy road runs past the window. I will measure a 60-second Leq in the middle of the room at 11 PM, and again at 2 PM for comparison. I will repeat the night reading on three nights, with the window shut, and once with it open. I will also predict my room’s axial modes and test them with a quiet sweep. My phone app is not calibrated, so I will trust differences more than absolute levels.',
          review: 'One clear question, a named target, a reasoned prediction, a time and place for each reading, repeats, and an honest limit. A stranger could follow this plan.',
          after: 'That is a real plan. Do exactly that this week, and write down anything that changes.',
        },
      },
      {
        solve: {
          title: 'Predicting your room’s lowest mode',
          prompt: 'A student’s room is 3.6 m long. With c = 343 m/s, what is its first axial length mode, to 0.1 Hz?',
          answer: 47.6,
          tolerance: 0.1,
          unit: 'Hz',
          hints: [
            'f1 = c / (2L).',
            '343 / 7.2.',
          ],
          solution: 'f1 = 343 / (2 × 3.6) = 343 / 7.2 = 47.6 Hz. Its second mode is 95.3 Hz. Put these in the plan as predictions.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s question, its target and where the target comes from, and your one prediction.',
          example: 'Is my bedroom under 30 dBA at night? Target: WHO 1999 guideline for bedrooms. Prediction: about 35 dBA, because of the road.',
        },
      },
    ],
    recap: [
      'One room, one question, one named target. A good question names a use, a time and a number.',
      'Predict before you measure: the night level and the room’s axial modes. The data then test your prediction.',
      'A phone is not a calibrated meter: same spot, same settings, and trust differences more than absolute levels.',
    ],
    words: [
      { term: 'measurement plan', means: 'A short document of what will be measured, where, when, how often and with what' },
      { term: 'guideline value', means: 'A published target level, such as the WHO 30 dBA for bedrooms at night' },
      { term: 'prediction', means: 'What you expect to find, written before you measure' },
      { term: 'noise floor', means: 'The lowest level an instrument can read above its own internal noise' },
    ],
    homework: {
      deed: 'Write and save a one-page plan for an acoustic survey of your room',
      how: '1. Choose one room you use daily and can measure without bothering anyone. 2. Write your question, a named target (such as WHO’s 30 dBA at night for a bedroom), and your prediction. 3. Measure the room and list its first three axial modes in each direction. 4. List each reading you will take: time, place in the room, length, window open or shut, and how many repeats. 5. Pick your phone app and note its settings. Save the plan as a document or a photo of the page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acou301-14',
    title: 'Project: take the measurements',
    minutes: 13,
    goals: [
      'Take repeatable Leq readings and record them on a field sheet',
      'Measure how much noise a window or door keeps out',
      'Find a room mode with a quiet sweep and log it against theory',
    ],
    steps: [
      {
        say: 'Today you do the measuring. Bring your plan. A survey that follows its plan, and notes every change, is one you can trust and repeat.',
        board: {
          title: 'Project: take the measurements',
          lines: [
            'The field sheet: one row a reading',
            'The routine: settle, measure, note',
            'Noise reduction of a window or door',
            'Finding a mode with a quiet sweep',
          ],
        },
      },
      {
        say: 'First, the field sheet. Make it before you start, with these columns. Then you only fill in blanks.',
        board: {
          title: 'Field sheet columns',
          lines: [
            'Date and time · reading number',
            'Place in the room · window open or shut',
            'Leq (dBA) · max · length of reading',
            'What you heard: traffic, fridge, voices, rain',
          ],
        },
      },
      { say: 'The routine: set the phone down, step back, stay quiet, wait ten seconds, then log a 60-second Leq. Your own breathing near the phone counts.' },
      { say: 'Turn off the phone’s other sounds and put it in airplane mode, so no buzz or ring lands in your reading. Do not hold it; your hand makes noise.' },
      { say: 'Write what you hear in each reading. A number with no note is half a reading. Rain, a passing truck or a fridge switching on all change the level.' },
      {
        check: {
          ask: 'Your second night reading jumps 8 dB because a motorcycle passed. What do you do?',
          replies: ['Delete it and say nothing', 'Keep it, note the motorcycle, and take another', 'Average it in silently', 'Stop the project'],
          right: 1,
          why: 'Never hide data. Note the cause and take another reading. In the report you can show both, and explain which you used for the typical night.',
        },
      },
      { say: 'Next, a measurement consultants do on every job: noise reduction. How much quieter is it inside than outside a window or door?' },
      {
        say: 'Measure just outside and just inside, at the same time if you can, or one right after the other with the same steady noise.',
        board: {
          title: 'Noise reduction (NR)',
          lines: [
            'NR = L outside − L inside   in dB',
            'Shut window: often 20 to 30 dB',
            'Open window: often only 10 to 15 dB',
            'Gaps and leaks spoil it: sound goes where air goes',
          ],
        },
      },
      { say: 'Let’s practice that at the demonstration table. Teo has built a mockup: a box with a real window panel and a speaker outside it.' },
      {
        lab: {
          title: 'How much does the window keep out?',
          at: 0,
          intro: 'Come to the demonstration table. A speaker plays recorded traffic outside the window box. One meter is outside, one inside.',
          steps: [
            {
              do: 'Read both meters, window shut',
              see: 'Outside reads 68 dBA. Inside reads 41 dBA. The traffic is a dull rumble through the glass.',
            },
            {
              do: 'Work out the noise reduction',
              ask: 'What is the window’s noise reduction, shut?',
              replies: ['27 dB', '109 dB', '41 dB'],
              right: 0,
              why: 'NR = 68 − 41 = 27 dB. A typical figure for a closed, single-glazed window.',
            },
            {
              do: 'Crack the window open a hand’s width',
              see: 'Inside jumps to 55 dBA. Now NR is only 13 dB. A small opening lets in most of the sound.',
            },
            {
              do: 'Shut it, but leave a gap at the seal',
              ask: 'The seal has a 3 mm gap along one edge. What will the inside meter do?',
              replies: ['Stay at 41 dBA', 'Rise a few dB', 'Fall below 41'],
              right: 1,
              why: 'Sound leaks through any air gap, so the inside level rises, here to 45 dBA. Sealing gaps is the cheapest fix there is.',
            },
          ],
          record: 'Write the NR shut, the NR open, and the NR with the gap, and one sentence on what this means for your room.',
          after: 'Three readings, and you already know what to fix first. That is why NR is measured on almost every job.',
        },
      },
      { say: 'Back home you will not have two meters. Read outside, walk in, read inside, and repeat twice. A steady noise, like a highway, makes that fair.' },
      {
        say: 'Before you leave a measuring session, run this short checklist. It saves a second trip.',
        board: {
          title: 'Before you pack up',
          lines: [
            'Every planned reading taken, or the gap noted?',
            'Every row has a time, a place and a note?',
            'Odd readings repeated?',
            'Photo of the phone’s spot, for next time?',
          ],
        },
      },
      { say: 'Last, your room modes. Play a slow sine sweep from a free online tone generator at a low volume, and listen and watch for peaks.' },
      { say: 'Keep it quiet: speech level or less. Log the frequencies where the meter jumps or the note swells, and put them beside your predictions.' },
      { pause: 'Questions on the routine? Most surveys fail on note taking, not on measuring. Write it all down as you go.' },
      {
        solve: {
          title: 'A night’s Leq from three readings',
          prompt: 'Three equal-length night readings in a bedroom are 32, 32 and 38 dBA. What is their energy-average Leq, to 0.1 dB?',
          answer: 35,
          tolerance: 0.15,
          unit: 'dBA',
          hints: [
            'Energies: 10^3.2 ≈ 1,585 twice, and 10^3.8 ≈ 6,310.',
            'Sum 9,480, divide by 3, then take 10 log10.',
          ],
          solution: '(1,585 + 1,585 + 6,310) / 3 = 3,160. 10 log10(3,160) = 35.0 dBA. The plain average, 34, is too low. Against the 30 dBA target, this room is about 5 dB over.',
          after: 'Five dB over the target. Next lesson we look at why, and what can be done about it.',
        },
      },
      {
        check: {
          ask: 'Your sweep shows a strong peak at 49 Hz; you predicted the first length mode at 47.6 Hz. What do you conclude?',
          replies: ['The theory is wrong', 'It matches within a few hertz; log it as confirmed', 'The phone is broken', 'Room modes do not exist'],
          right: 1,
          why: 'A few hertz off is normal: walls are not perfectly rigid, the temperature changes c, and the room is not a perfect box. Log both numbers.',
        },
      },
      {
        explain: {
          ask: 'Explain why you note what you hear beside every reading, not just the number.',
          look: ['cause', 'traffic', 'repeat', 'explain', 'typical'],
          model: 'A level alone does not say why it was loud. Notes on traffic, a fridge or voices let me explain odd readings, choose which are typical, and repeat the survey under the same conditions later.',
        },
      },
    ],
    recap: [
      'Use a field sheet with a row a reading, and a fixed routine: settle, measure 60 s, note what you heard.',
      'Noise reduction is outside minus inside. Shut windows give about 20 to 30 dB, open ones much less, and gaps leak.',
      'Log modes from a quiet sweep beside your predictions. Keep every reading, and explain the odd ones.',
    ],
    words: [
      { term: 'field sheet', means: 'A table filled in during measurements, one row for each reading' },
      { term: 'noise reduction', means: 'NR = level outside − level inside, in dB, as measured on site' },
      { term: 'flanking path', means: 'A route that sound takes around a barrier, such as a gap or a duct' },
      { term: 'outlier', means: 'A reading far from the rest, which must be explained, not hidden' },
    ],
    homework: {
      deed: 'Measure your room by your plan and fill in a full field sheet',
      how: '1. Make a field sheet with the columns from class. 2. Take your planned Leq readings, with notes on what you heard, on at least two different nights or days. 3. Measure noise reduction: read just outside your window or door (from the ground, a porch or a balcony, never leaning out of a window), then just inside, shut and then open. 4. Play a slow sine sweep at a low volume, never loud, and log the frequencies that boom. 5. Compute the energy-average Leq. Save the sheet.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acou301-15',
    title: 'Project: check the results and improve the room',
    minutes: 13,
    goals: [
      'Compare your results with your target and your predictions',
      'Judge how repeatable your readings are before trusting them',
      'Choose a cheap, safe fix, try it, and measure the difference',
    ],
    steps: [
      {
        say: 'You have a full field sheet. Today we check it like a reviewer would, then try to make your room better, and measure again.',
        board: {
          title: 'Check and improve',
          lines: [
            'Against the target: over or under, by how much?',
            'Against your prediction: right, and if not, why?',
            'How repeatable are the readings?',
            'One fix, then measure again',
          ],
        },
      },
      { say: 'Start with the target. If your night Leq is 35 dBA against a 30 dBA target, you are 5 dB over. Write it that plainly.' },
      { say: 'Make a small table: target, prediction, measured, difference. Four numbers in a row tell the whole story at a glance.' },
      { say: 'Then your prediction. Close? Good. Far off? That is the interesting part. Usually you missed a source, a time, or the phone’s noise floor.' },
      {
        say: 'Next, repeatability. Take the spread of your repeat readings. It tells you how big a change you can honestly claim later.',
        board: {
          title: 'Repeatability',
          lines: [
            'Spread = highest − lowest of repeat readings',
            'Spread 1–2 dB: good; a 3 dB change is real',
            'Spread 5+ dB: find out why before comparing',
            'A change smaller than the spread is not proven',
          ],
        },
      },
      {
        check: {
          ask: 'Your three quiet-night readings were 33, 35 and 34 dBA. After a fix you read 33.5 dBA. Did the fix work?',
          replies: ['Yes, clearly', 'Not proven: the change is within your spread', 'No, it made it worse', 'Only if you round down'],
          right: 1,
          why: 'Your readings already vary by 2 dB, so a half-decibel change could be chance. You need a bigger change, or more readings, to claim success.',
        },
      },
      { say: 'Now improve. Go back to the hierarchy of controls from lesson ten. Can you remove or quiet the source? Then block the path. Then absorb.' },
      {
        say: 'Here are fixes a renter can do, safely and cheaply. None of them needs tools, wiring or a ladder.',
        board: {
          title: 'Cheap, safe fixes',
          lines: [
            'Seal gaps: stick-on weatherstrip, a door draft stopper',
            'Heavy curtains: help mids and highs, not much bass',
            'Rugs, cushions, full bookshelves: tame echo',
            'Move the bed or desk off a mode peak or a noisy wall',
            'Quiet the source: a fridge’s feet, a fan on low',
          ],
        },
      },
      {
        say: 'Match the fix to the problem. This board pairs the common complaints with what tends to help.',
        board: {
          title: 'Problem and fix',
          lines: [
            'Low traffic rumble → close and seal the window first',
            'Echo, chatter, harsh voices → rugs, soft furnishings',
            'Boomy bass at the desk → move off a mode peak',
            'A humming appliance → its feet, its setting, its place',
          ],
        },
      },
      {
        check: {
          ask: 'Your room’s problem is a low rumble of trucks at night. Which fix is likely to help most?',
          replies: ['A thin foam panel on the wall', 'Sealing the window gaps and a heavy curtain', 'A bigger rug', 'Moving your lamp'],
          right: 1,
          why: 'Low rumble comes in through the window and its gaps. Sealing blocks that path, and a heavy curtain helps a little more. Thin foam and rugs mostly absorb higher frequencies.',
        },
      },
      { say: 'In short: traffic rumble is low frequency and needs mass and sealing. Echo and chatter are higher and want soft surfaces.' },
      { say: 'Write down what the fix cost, in money and time. A client always asks, and it makes your result easy to compare.' },
      { say: 'And keep it safe: no electrical work, no cutting into walls, no climbing on furniture. Anything structural is for a contractor and a landlord.' },
      { pause: 'Questions? Pick the one fix that attacks your biggest problem. One fix, measured properly, teaches more than five at once.' },
      { say: 'Then measure again: same spot, same settings, same time of night, same number of repeats. Change only one thing, or you cannot say what helped.' },
      {
        lab: {
          title: 'One fix, measured twice',
          at: 2,
          intro: 'Come to the mixing desk. Teo plays the same night-traffic recording into the window box, and the inside level shows on his screen.',
          steps: [
            {
              do: 'Read the inside level three times',
              see: 'The readings are 41.2, 40.8 and 41.0 dBA. A spread of 0.4 dB: very repeatable, as a lab should be.',
            },
            {
              do: 'Fit weatherstrip to the gappy seal',
              see: 'Teo presses a strip of foam weatherstrip along the edge. No tools needed. The window shuts snugly.',
            },
            {
              do: 'Read the inside level three times again',
              ask: 'Now 37.9, 38.2 and 38.0 dBA. Is the improvement real?',
              replies: ['Yes, about 3 dB, far more than the spread', 'No, it is within the spread'],
              right: 0,
              why: 'The averages are 41.0 and 38.0, a 3 dB drop, and each set varies by under half a decibel. The change is real.',
            },
          ],
          record: 'Write the before and after averages, the spread, and whether the change is proven.',
          after: 'Three decibels from a strip of foam. Half the sound energy, for a few dollars.',
        },
      },
      {
        solve: {
          title: 'How much quieter, in loudness?',
          prompt: 'A fix brings a noisy room from 55 to 50 dBA. Treating dBA roughly as phons (the sone rule holds above 40), loudness changes by a factor of 2^(−5/10). By what percent did the loudness fall, to the nearest whole percent?',
          answer: 29,
          tolerance: 1,
          unit: 'percent',
          hints: [
            '2^(−0.5) = 1 / 1.414 ≈ 0.707.',
            'The loudness is about 71 percent of what it was. How much fell?',
          ],
          solution: '2^(−0.5) ≈ 0.707, so the room sounds about 71 percent as loud: a fall of about 29 percent. The energy fell much more, by about 68 percent, since 10^(−0.5) ≈ 0.32.',
          after: 'Report both if you like, but say “about 30 percent quieter” to a client. That is what they will hear.',
        },
      },
      {
        note: {
          prompt: 'Write your before and after numbers, your spread, and one sentence: did your fix work, and how sure are you?',
          example: 'Before 35.1 dBA, after 32.0 dBA, spread 1.5 dB. The 3 dB drop is bigger than the spread, so the curtains and seal likely helped.',
        },
      },
    ],
    recap: [
      'Compare against the target and your prediction, and say plainly how far over or under you are.',
      'A change smaller than the spread of your repeat readings is not proven. Change one thing at a time.',
      'Cheap, safe fixes: seal gaps, heavy curtains, soft surfaces, move furniture, quiet the source. Leave structural work to pros.',
    ],
    words: [
      { term: 'repeatability', means: 'How closely repeat readings under the same conditions agree' },
      { term: 'spread', means: 'The highest minus the lowest of a set of repeat readings' },
      { term: 'weatherstrip', means: 'A soft strip that seals the gap around a window or door' },
      { term: 'absorption', means: 'Soft materials turning sound energy into heat, cutting echo' },
    ],
    homework: {
      deed: 'Try one safe fix in your room and measure before and after',
      how: '1. From your field sheet, name your biggest problem and your spread. 2. Choose one cheap, safe fix with no tools, wiring or climbing: seal a gap, hang a heavy blanket or curtain on a rod you can reach from the floor, add a rug, move your bed or desk, put a fridge or fan on a softer setting. 3. Measure three readings before and three after, same spot, settings and time. 4. Write the averages, the change, and whether it beats your spread. Keep the sheet and a photo of the fix.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acou301-16',
    title: 'Project: finish the report and show your work',
    minutes: 13,
    goals: [
      'Finish a one-page acoustic survey report of your room',
      'Describe the project in a résumé line and a short interview story',
      'Know the next steps in acoustics, as study and as a career',
    ],
    steps: [
      {
        say: 'Last lesson. You have a plan, a field sheet, a fix and a second set of readings. Today it becomes a report you can show anyone.',
        board: {
          title: 'Finish and show',
          lines: [
            'The one-page report',
            'A résumé line and a portfolio page',
            'The story for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Use the report shape from lesson twelve, shrunk to a page. Here is how a page like yours usually runs.',
        board: {
          title: 'Your one-page report',
          lines: [
            'Summary: question, answer, the fix, the result',
            'Method: phone, app, spot, times, repeats',
            'Results: a small table, and the room modes',
            'Comparison with the target, and the fix measured',
            'Limits: phone not calibrated, nights measured',
          ],
        },
      },
      { say: 'Lead with the result: “My bedroom measured 35 dBA at night, 5 dB over the WHO target. Sealing the window cut it to 32.” That is a summary.' },
      { say: 'Add one picture if you can: a plan of the room with the phone’s spot, or a simple chart of the readings by time of night.' },
      {
        check: {
          ask: 'What makes a project summary strong?',
          replies: ['Long background on acoustics', 'The question, the result with numbers, and what was done', 'A list of every reading', 'Only the limits'],
          right: 1,
          why: 'A reader should know the question, the answer and the fix in three sentences. The details, readings and limits follow below.',
        },
      },
      {
        say: 'On a résumé, a project is one line: an action verb, what you did, the tool, and a number. Like these.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Planned and ran a night-time noise survey of a bedroom',
            'Measured 35 dBA Leq vs. a 30 dBA WHO guideline',
            'Cut it 3 dB with a low-cost seal; verified by re-test',
            'Predicted room modes; confirmed within 2 Hz',
          ],
        },
      },
      { say: 'Be honest about the instrument. Say “with a phone app” if that is what you used. Overstating your tools is the fastest way to lose trust.' },
      {
        check: {
          ask: 'You used a phone app. Which résumé line is honest and strong?',
          replies: ['Certified acoustic engineer, led a building survey', 'Ran a three-night room noise survey with a phone app; cut levels 3 dB', 'Did some sound stuff', 'Professional Class 1 measurements of a facility'],
          right: 1,
          why: 'It says what you did, with what, and the result in a number, and claims no title or tool you did not have.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Interviewers call that STAR. Two minutes, no more.' },
      { pause: 'Questions? A small project, told clearly with real numbers, beats a big one told vaguely. You now have a real one.' },
      {
        say: 'And what next? Here is where this course leads, here and in the real world.',
        board: {
          title: 'What to learn next',
          lines: [
            'ACOU 302: rooms, walls and reverberation time',
            'ACOU 303: microphones, speakers and digital audio',
            'Acoustical Society of America: free student resources',
            'Careers: acoustical consultant, audio engineer, noise and safety',
          ],
        },
      },
      { say: 'Many roads start here. Acoustical consultants design rooms and buildings. Industrial hygienists run noise programs. Audio engineers shape sound.' },
      { say: 'Hearing care is its own profession: in the U.S. an audiologist holds a doctorate, the AuD, and a state license. Diagnosing hearing is their work.' },
      { say: 'The Acoustical Society of America has student memberships and free outreach pages. In the U.S., INCE-USA is the noise control engineers’ society.' },
      { say: 'Now write your résumé line and a two-sentence portfolio summary. Real numbers, an honest tool, a clear result.' },
      {
        code: {
          title: 'Your project summary for a portfolio',
          kind: 'write',
          prompt: 'Write a portfolio summary of your project in 4 to 7 sentences. Give the question, the target, your measured result in dBA, the fix and its measured effect in dB, the tool you used, and one thing you would do next.',
          starter: 'I did an acoustics project. It went well and I learned a lot.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'Gives a result in dBA', uses: '\\d+(\\.\\d+)?\\s?dBA' },
            { name: 'Gives a change in dB', uses: '\\d+(\\.\\d+)?\\s?dB\\b' },
            { name: 'Names the target or guideline', uses: 'target|guideline|WHO', flags: 'i' },
            { name: 'Names the tool honestly', uses: 'phone|app|meter', flags: 'i' },
            { name: 'Says what is next', uses: 'next', flags: 'i' },
          ],
          hints: [
            'Start with the question and target, then the measured night level.',
            'Then the fix and how many dB it saved, the tool you used, and one next step.',
          ],
          solution: 'I asked whether my bedroom was quiet enough for good sleep, against the WHO guideline of 30 dBA at night. Over three nights, with a phone sound level app, it measured 35 dBA Leq, about 5 dB over the target. Most of the noise came from road traffic leaking through a gap in the window seal. Adding foam weatherstrip cut the night level by 3 dB, a change larger than the 1.5 dB spread of my repeat readings. I also predicted my room’s axial modes and confirmed the first one within 2 Hz with a quiet sweep. Next I would repeat the survey with a calibrated Class 2 meter.',
          review: 'Question and target first, real numbers with units, the fix measured against the spread, an honest tool, and a sensible next step. Nothing overstated.',
          after: 'That paragraph goes in a portfolio as it is. Keep your field sheets behind it as evidence.',
        },
      },
      {
        explain: {
          ask: 'Tell me your project in four sentences, as you would in an interview: situation, task, what you did, and the result.',
          look: ['measured', 'dBA', 'target', 'fix', 'result'],
          model: 'My bedroom felt noisy at night, so I set out to test it against the WHO 30 dBA guideline. I planned a survey, measured a 60-second Leq over three nights with a phone app, and predicted the room’s modes. It was 35 dBA, mostly traffic through the window seal. A foam weatherstrip cut it by 3 dB, which I confirmed by re-measuring.',
        },
      },
    ],
    recap: [
      'Your report runs summary, method, results, comparison and limits, all on one page, with the result first.',
      'A résumé line is a verb, the work, the tool and a number. In an interview, tell it as situation, task, action, result.',
      'Next: ACOU 302 and 303, the Acoustical Society of America, and careers in consulting, safety and audio.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your finished work, shown to employers or schools' },
      { term: 'STAR', means: 'Situation, task, action, result: a way to tell a project in an interview' },
      { term: 'acoustical consultant', means: 'An engineer hired to design and test the sound of buildings and products' },
      { term: 'industrial hygienist', means: 'A professional who measures and controls workplace hazards such as noise' },
    ],
    homework: {
      deed: 'Finish your one-page room survey report and show it to one person',
      how: '1. Write a one-page report: summary with the result first, method, a results table, the fix with before and after, the room modes, and the limits. 2. Add one picture: a sketch of the room or a chart of the readings. 3. Write one résumé line about it. 4. Show the report to a friend, family member or teacher and ask what was unclear; fix that. 5. Save the report as a PDF in a portfolio folder.',
      link: 'https://acousticalsociety.org/',
    },
  },

];

export const EXAM = [
  {
    ask: 'A sound’s pressure is 2 Pa rms. With p0 = 20 µPa, what is its level?',
    replies: ['100 dB SPL', '20 dB SPL', '60 dB SPL', '200 dB SPL'],
    right: 0,
    why: '2 / 0.00002 = 100,000 and log10 of that is 5. Times 20 is 100 dB SPL.',
  },
  {
    ask: 'A machine makes 86 dB at 3 m in open air with no reflections. What does it make at 12 m?',
    replies: ['80 dB', '78 dB', '74 dB', '83 dB'],
    right: 2,
    why: '3 m to 12 m is two doublings, and each costs 6 dB. 86 − 12 = 74 dB. Subtracting only 6 would be one doubling.',
  },
  {
    ask: 'Three identical, independent noise sources each make 70 dB at a listener. Roughly what does the listener hear with all three on?',
    replies: ['210 dB', '73 dB', '80 dB', '75 dB'],
    right: 3,
    why: 'Three times the intensity is 10 log10(3) ≈ 4.8 dB more, so about 75 dB. Adding the dB values would be wrong.',
  },
  {
    ask: 'In 20 °C air, an organ pipe has a wavelength of 2 m. What is its frequency?',
    replies: ['686 Hz', '171.5 Hz', '343 Hz', '1.7 Hz'],
    right: 1,
    why: 'f = c / λ = 343 / 2 = 171.5 Hz. A long wavelength means a low note.',
  },
  {
    ask: 'A wave goes from air (about 413 rayl) into a medium of 413 rayl. How much is reflected?',
    replies: ['None, the impedances match', 'Half of it', 'All of it', 'A quarter of its intensity'],
    right: 0,
    why: 'R = (Z2 − Z1) / (Z2 + Z1) = 0, so nothing is reflected. Reflection comes only from a mismatch in impedance.',
  },
  {
    ask: 'A 1 Pa rms plane wave travels in air with Z = 413 rayl. What is its particle velocity?',
    replies: ['413 m/s', '2.4 m/s', '343 m/s', '0.0024 m/s'],
    right: 3,
    why: 'u = p / Z = 1 / 413 ≈ 0.0024 m/s, about 2.4 mm/s. The air itself barely moves, even though the wave travels at 343 m/s.',
  },
  {
    ask: 'A pipe closed at one end is 0.5 m long. With c = 343 m/s, which is its fundamental?',
    replies: ['343 Hz', '686 Hz', '171.5 Hz', '85.8 Hz'],
    right: 2,
    why: 'f1 = c / (4L) = 343 / 2 = 171.5 Hz. The value 343 Hz would be an open pipe of 0.5 m.',
  },
  {
    ask: 'A closed pipe’s fundamental is 100 Hz. Which of these will it NOT resonate at?',
    replies: ['200 Hz', '100 Hz', '300 Hz', '500 Hz'],
    right: 0,
    why: 'A closed pipe supports only odd multiples: 100, 300, 500. Even multiples such as 200 Hz do not resonate.',
  },
  {
    ask: 'Why is the human ear most sensitive near 3 to 4 kHz?',
    replies: [
      'The cochlea is shortest there',
      'The ear canal acts as a quarter-wave resonator near 3.4 kHz',
      'The eardrum is thinnest there',
      'High frequencies carry more energy in air',
    ],
    right: 1,
    why: 'The 2.5 cm ear canal is closed at the eardrum, so f = c / 4L is about 3.4 kHz. It boosts sound around there.',
  },
  {
    ask: 'By NIOSH’s rule (85 dBA for 8 hours, halved for every 3 dB more), how long is a day’s dose at 91 dBA?',
    replies: ['4 hours', '2 hours', '1 hour', '30 minutes'],
    right: 1,
    why: '91 is 6 dB over 85, which is two halvings: 8 hours / 4 = 2 hours.',
  },
  // ── units 2–4 ──
  {
    ask: 'Two machines read 80 dB and 80 dB alone at the same spot. A third, at 70 dB, is added. About what do all three read together?',
    replies: ['230 dB', '80 dB', '83.2 dB', '90 dB'],
    right: 2,
    why: 'Energies 10^8 + 10^8 + 10^7 = 2.1 × 10^8. 10 log10 of that is 83.2 dB. The 70 dB machine adds only 0.2 dB to the pair.',
  },
  {
    ask: 'A machine reads 75 dB with the background, and the background alone reads 74 dB. What can you say about the machine alone?',
    replies: ['It cannot be found reliably: the gap is under 3 dB', 'It is 1 dB', 'It is 75 dB, no correction needed', 'It is 149 dB'],
    right: 0,
    why: 'With a gap under 3 dB the background dominates, and the correction becomes unreliable. Measure at a quieter time or closer to the machine.',
  },
  {
    ask: 'A long, busy highway reads 72 dB at 25 m. Treated as a line source, what does it read at 100 m?',
    replies: ['60 dB', '69 dB', '72 dB', '66 dB'],
    right: 3,
    why: '25 m to 100 m is two doublings. A line source loses 3 dB per doubling, so 72 − 6 = 66 dB. The point-source rule would wrongly give 60.',
  },
  {
    ask: 'A room is 5.0 m long and 2.5 m high. Why might a bass note near 68.6 Hz boom in it?',
    replies: ['The room is too large', 'The second length mode and first height mode land together', 'Bass always booms indoors', 'The walls absorb 68.6 Hz'],
    right: 1,
    why: 'Length modes are 34.3, 68.6 … Hz and height modes 68.6, 137.2 … Hz. Two modes on one frequency stack up and make that note boom.',
  },
  {
    ask: 'A client wants a noise to sound half as loud. Roughly how big a cut in level is that for most people?',
    replies: ['3 dB', '6 dB', '10 dB', '50 dB'],
    right: 2,
    why: 'About 10 dB less sounds half as loud: 70 phon is 8 sones, 60 phon is 4. A 3 dB cut halves the energy but sounds only slightly quieter.',
  },
  {
    ask: 'Under OSHA’s rule in the U.S., a worker spends 8 hours at 85 dBA. What is the noise dose?',
    replies: ['100 percent', '50 percent', '200 percent', '25 percent'],
    right: 1,
    why: 'At 85 dBA OSHA allows 16 hours (5 dB under 90 doubles 8 h). 8 / 16 = 50 percent, which is exactly the 85 dBA action level.',
  },
  {
    ask: 'A worker’s TWA is 100 dBA. She wears earmuffs labeled NRR 27. Using OSHA’s derated method, (NRR − 7) / 2, what is her estimated protected level?',
    replies: ['73 dBA', '80 dBA', '93 dBA', '90 dBA'],
    right: 3,
    why: '(27 − 7) / 2 = 10 dB of real-world protection. 100 − 10 = 90 dBA, still far above 85 dBA, so source controls are needed.',
  },
  {
    ask: 'A heat pump has a sound power level of 65 dBA and sits on hard ground. Using Lp = LW − 20 log10(r) − 8, what level is expected 10 m away?',
    replies: ['37 dBA', '45 dBA', '57 dBA', '65 dBA'],
    right: 0,
    why: '20 log10(10) = 20. So 65 − 20 − 8 = 37 dBA. Sound power belongs to the machine; this pressure level holds only at that distance.',
  },
  {
    ask: 'In a short noise report, where do the instrument class and calibration readings belong?',
    replies: ['In the summary', 'In the recommendations', 'In the method section', 'They are left out'],
    right: 2,
    why: 'The method says how the numbers were made, so another person can repeat and trust them. The summary is kept for the answer and the action.',
  },
  {
    ask: 'Your repeat night readings vary from 33 to 36 dBA. After a fix you read 34 dBA once. What is honest to say?',
    replies: ['The fix cut noise by 2 dB', 'The fix made it worse', 'The fix doubled the quiet', 'The change is within the spread, so it is not proven yet'],
    right: 3,
    why: 'Your readings already vary by 3 dB, so one reading inside that range proves nothing. Take several readings after the fix and compare averages.',
  },
];
