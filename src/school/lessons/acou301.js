// ACOU 301 — Fundamentals of Acoustics. Professor Marisol Quispe, the Echo Room,
// in the Proving Works. Four lessons and the final test; the shape is written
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
      'Describe a sound wave with the wave equation and a travelling pulse',
      'Use characteristic impedance ρc to link pressure and particle motion',
      'Compute how much sound is reflected and transmitted at a boundary',
    ],
    steps: [
      {
        say: 'Last time we described sound with numbers. Today we explain why it travels the way it does, and why it bounces off some things and not others.',
        board: {
          title: 'The wave equation and impedance',
          lines: [
            'One equation for a travelling pressure wave',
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
      { term: 'wave equation', means: '∂²p/∂t² = c² ∂²p/∂x², the law of a travelling wave' },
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
];
