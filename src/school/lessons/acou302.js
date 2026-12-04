// ACOU 302 — Architectural & Environmental Acoustics. Professor Marisol Quispe,
// the Echo Room, in the Proving Works. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acou302-1',
    title: 'Reverberation time and Sabine’s formula',
    minutes: 13,
    goals: [
      'Define reverberation time and say what suits speech and music',
      'Add up a room’s absorption from its surfaces',
      'Predict reverberation time with Sabine’s formula',
    ],
    steps: [
      {
        say: 'Clap in a gym, then clap in a closet. Same clap, completely different afterlife. Today you learn to predict that afterlife with one short formula.',
        board: {
          title: 'Reverberation time',
          lines: [
            'What reverberation is, and RT60',
            'Absorption coefficients and total absorption',
            'Sabine’s formula',
            'Targets: speech rooms and music rooms',
          ],
        },
      },
      { say: 'When a source stops, a room keeps sounding. Sound bounces wall to wall, losing a little energy at each hit, then fades. That tail is reverberation.' },
      {
        say: 'We measure it as reverberation time, RT60 or T60: how long the level takes to fall by 60 decibels after the source stops.',
        board: {
          title: 'RT60',
          lines: [
            'T60 = time for the sound level to drop 60 dB',
            'Bathroom: long. Padded studio: short.',
            'Short T60 → clear speech, dry sound',
            'Long T60 → rich music, muddy speech',
          ],
        },
      },
      { say: 'What decides it? Two things: how big the room is, and how much sound its surfaces swallow. Big and hard rings for a long time.' },
      {
        say: 'Each surface has an absorption coefficient, alpha: the fraction of sound energy it does not reflect. 0 is a perfect mirror, 1 is an open window.',
        board: {
          title: 'Typical α at 500 Hz',
          lines: [
            'Painted concrete 0.05      Glass 0.04',
            'Wood floor 0.10            Heavy drapes 0.50',
            'Carpet on concrete 0.30    Acoustic ceiling tile 0.70',
            'Open window = 1.0',
            'Check each product’s data sheet. These are round numbers.',
          ],
        },
      },
      { say: 'Multiply each surface’s area by its alpha and add them all up. That total is the room’s absorption A, in square meters, called metric sabins.' },
      {
        say: 'Wallace Sabine worked this out around 1900 at Harvard, timing organ-pipe tones as they faded in lecture halls. His formula still stands.',
        board: {
          title: 'Sabine’s formula',
          lines: [
            'A = S1α1 + S2α2 + …      (m² sabins)',
            'T60 = 0.161 · V / A      (V in m³, T60 in seconds)',
            'In feet:  T60 = 0.049 · V / A',
            'Works best when the sound is spread evenly through the room',
          ],
        },
      },
      {
        say: 'Example. A room 10 by 8 by 3 meters is 240 cubic meters, with 268 square meters of surface. If every surface averages alpha 0.1, A is 26.8.',
        board: {
          title: 'Worked example',
          lines: [
            'V = 10 × 8 × 3 = 240 m³',
            'S = 2(80) + 2(30) + 2(24) = 268 m²',
            'A = 268 × 0.1 = 26.8 m²',
            'T60 = 0.161 × 240 / 26.8 = 1.44 s',
          ],
        },
      },
      {
        check: {
          ask: 'The same room, but you replace the 80 m² ceiling (α 0.1) with acoustic tile (α 0.7). What does T60 do?',
          replies: ['It rises above 1.44 s', 'It stays at 1.44 s', 'It falls to about 0.5 s', 'It falls to exactly zero'],
          right: 2,
          why: 'A changes from 26.8 to 26.8 − 8 + 56 = 74.8. T60 = 38.64 / 74.8 = 0.52 s. More absorption always means a shorter decay, but never zero.',
        },
      },
      { say: 'That one ceiling cut the decay by almost two thirds. Teachers know this: acoustic ceiling tiles are the cheapest fix for a noisy classroom.' },
      { say: 'What should you aim for? It depends on the use. Speech wants short, music wants longer, and you cannot have both in one hall without tricks.' },
      {
        say: 'These are rough targets for mid frequencies. Concert halls differ a lot by hall and style, so treat the numbers as ranges.',
        board: {
          title: 'Targets, T60 in seconds',
          lines: [
            'Classroom, lecture room: about 0.4 to 0.7',
            'Living room, studio: about 0.3 to 0.5',
            'Opera house: about 1.3 to 1.6',
            'Symphony hall: about 1.8 to 2.2',
            'Large stone cathedral: 5 s or more',
          ],
        },
      },
      {
        check: {
          ask: 'A 500 m³ lecture hall measures T60 = 2.5 s, and students complain they cannot follow the speaker. What is the best first step?',
          replies: [
            'Make the room bigger',
            'Add absorption, such as ceiling and wall panels',
            'Replace the carpet with hardwood',
            'Turn up the speaker’s volume',
          ],
          right: 1,
          why: 'Speech needs a short decay, so add absorption. A bigger room and a hard floor both lengthen T60. Louder sound just makes the reverberation louder too.',
        },
      },
      { pause: 'Any questions? The idea of alpha trips people up, so ask now if it feels slippery.' },
      { say: 'Let’s measure one. Teo is waiting at the reverberation chamber with a noise source and a recorder.' },
      {
        lab: {
          title: 'Decay in the reverberation chamber',
          at: 1,
          intro: 'Come to the reverberation chamber. It is a hard-walled room of 200 cubic meters. Teo will play noise, stop it, and we will watch the level fall.',
          steps: [
            {
              do: 'Play noise, then switch it off',
              see: 'The meter drops in a straight line on a log scale: the sound level in dB falls steadily with time. That straight line is what makes T60 meaningful.',
            },
            {
              do: 'Time the first 30 dB of the fall',
              ask: 'The level falls 30 dB in 2.0 s. What is the T60?',
              replies: ['2.0 s', '4.0 s', '6.0 s'],
              right: 1,
              why: 'The line is straight, so 60 dB takes twice as long as 30 dB: 4.0 s. Measuring a smaller drop and doubling it is how real instruments do it.',
            },
            {
              do: 'Use T60 = 4.0 s to find the absorption',
              ask: 'A = 0.161 V / T60 with V = 200 m³. How much absorption does the chamber have?',
              replies: ['About 8 m² sabins', 'About 80 m² sabins', 'About 800 m² sabins'],
              right: 0,
              why: 'A = 0.161 × 200 / 4.0 = 8.05 m² sabins. Hard walls absorb very little, which is the point of a reverberation chamber.',
            },
            {
              do: 'Hang 8 m² of panels with α = 0.9 and repeat',
              ask: 'The panels add about 7.2 m² sabins. What is the new T60?',
              replies: ['About 2.1 s', 'About 3.5 s', 'About 0.5 s'],
              right: 0,
              why: 'A = 8.05 + 7.2 = 15.25. T60 = 0.161 × 200 / 15.25 = 2.11 s. Doubling the absorption roughly halves the decay.',
            },
          ],
          record: 'In your own words: why does adding absorption shorten T60, and why does doubling A roughly halve it?',
          after: 'That is the whole method. Roughly double the absorption and the decay time halves.',
        },
      },
      {
        solve: {
          title: 'A classroom’s reverberation time',
          prompt: 'A classroom is 8 m × 6 m × 3 m. The floor is carpet (α 0.30), the ceiling is acoustic tile (α 0.70), and the four walls total 84 m² at α 0.05. Find T60 in seconds, with Sabine’s formula.',
          answer: 0.44,
          tolerance: 0.01,
          unit: 's',
          hints: [
            'Floor and ceiling are each 8 × 6 = 48 m². Walls are 84 m². Volume is 144 m³.',
            'A = 48(0.30) + 48(0.70) + 84(0.05) = 14.4 + 33.6 + 4.2 = 52.2. Then T60 = 0.161 × 144 / 52.2.',
          ],
          solution: 'V = 144 m³. A = 14.4 + 33.6 + 4.2 = 52.2 m². T60 = 0.161 × 144 / 52.2 = 23.18 / 52.2 = 0.444 s, about 0.44 s. That is comfortably inside the speech target of 0.4 to 0.7 s.',
          after: 'Under half a second. A student in the back row will understand the teacher without strain.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what T60 is, what the formula needs, and one way to shorten it in a room you know.',
          example: 'T60 is the time for sound to drop 60 dB. It is 0.161 V / A, so more absorption or a smaller room gives a shorter T60. I could hang curtains in my bedroom.',
        },
      },
    ],
    recap: [
      'Reverberation time T60 is how long sound takes to fall 60 dB after the source stops. Speech rooms want about 0.4 to 0.7 s.',
      'Absorption A is the sum of area × α for every surface, in m² sabins. α runs from 0 (mirror) to 1 (open window).',
      'Sabine’s formula is T60 = 0.161 V / A in meters. Doubling A roughly halves T60.',
    ],
    words: [
      { term: 'reverberation', means: 'The sound that lingers in a room as reflections die away' },
      { term: 'T60', means: 'The time for the sound level to fall 60 dB after the source stops' },
      { term: 'absorption coefficient', means: 'α, the fraction of sound energy a surface does not reflect' },
      { term: 'sabin', means: 'A unit of absorption: one square meter of perfectly absorbing surface' },
      { term: 'Sabine’s formula', means: 'T60 = 0.161 V / A, the basic prediction of reverberation time' },
    ],
    homework: {
      deed: 'Estimate your bedroom’s T60 with Sabine’s formula',
      how: 'Measure your room’s length, width and height. List the floor, ceiling, walls, window, door, bed and curtains with their areas, give each an alpha from today’s table (soft furniture about 0.3 to 0.5, bare wall 0.05), and total the absorption. Compute T60 = 0.161 V / A. Then clap once and listen: does the decay sound like your answer?',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acou302-2',
    title: 'Sound isolation and transmission class',
    minutes: 13,
    goals: [
      'Use the mass law to estimate how much a wall blocks',
      'Read an STC rating, and know what number a building asks for',
      'Explain why gaps and flanking paths ruin an isolating wall',
    ],
    steps: [
      {
        say: 'Last time we tidied the sound inside a room. Now we keep it where it belongs. Absorbing and blocking sound are different jobs, and people mix them up.',
        board: {
          title: 'Sound isolation',
          lines: [
            'Absorb vs block: two different jobs',
            'Transmission loss and the mass law',
            'STC, and why gaps ruin walls',
            'Building a better wall',
          ],
        },
      },
      { say: 'Foam on a wall makes a room less echoey. It does almost nothing to stop a neighbor’s music. To block sound you need mass, then you need to seal it.' },
      { say: 'Transmission loss, TL, is the decibels a wall removes from sound passing through. TL = 10 log10(1/τ), with τ the fraction of energy getting through.' },
      { say: 'So TL 30 dB means one thousandth of the energy gets through. Higher TL, quieter next door.' },
      {
        say: 'For a single heavy, limp wall, TL depends on two things: how heavy it is per square meter, and the frequency. This is the mass law.',
        board: {
          title: 'The mass law (field incidence)',
          lines: [
            'TL ≈ 20 log10( f · m ) − 47 dB',
            'm = mass per area in kg/m², f in Hz',
            'Double the mass: +6 dB.  Double the frequency: +6 dB.',
            'One layer of 5/8" drywall: about 10 kg/m²',
            '500 Hz:  20 log10(5,000) − 47 = 27 dB',
          ],
        },
      },
      { say: 'So double the wall, double the mass, and you gain only 6 decibels. Isolation is expensive. That is why concert halls are built like bunkers.' },
      {
        check: {
          ask: 'A single wall has TL = 30 dB at 500 Hz. You double its mass, using the same material. What is the new TL at 500 Hz, by the mass law?',
          replies: ['About 33 dB', 'About 36 dB', 'About 60 dB', 'About 15 dB'],
          right: 1,
          why: 'Doubling mass adds 6 dB: 30 + 6 = 36 dB. Doubling frequency would add 6 too. Only doubling the mass twice would reach about 42.',
        },
      },
      {
        say: 'One TL number per frequency is awkward. So we squeeze the curve into a single rating: the Sound Transmission Class, STC. Higher is better.',
        board: {
          title: 'Sound Transmission Class (STC)',
          lines: [
            'Measure TL in 16 bands, 125 Hz to 4,000 Hz (ASTM E90)',
            'Fit a standard contour to the curve (ASTM E413)',
            'The result is one number. Higher blocks more.',
            'Does not cover bass below 125 Hz',
            'Footsteps overhead are rated apart, as IIC',
          ],
        },
      },
      {
        say: 'A rough guide. In the U.S., building codes typically ask for about STC 50 between apartments. Check your local code, since rules vary.',
        board: {
          title: 'What STC feels like (rough guide)',
          lines: [
            'STC 30: loud speech is understood next door',
            'STC 40: loud speech is heard, hard to follow',
            'STC 50: loud speech is faint or barely heard',
            'STC 60+: music studios and recording rooms',
            'U.S. dwelling units: about STC 50 (check local code)',
          ],
        },
      },
      { say: 'Now the sneaky part. Sound goes where it can. A gap, or a flanking path like a shared duct, carries sound around even a very heavy wall.' },
      {
        say: 'Composite walls combine by energy, not by decibels. Average the fraction of energy that gets through, weighted by area.',
        board: {
          title: 'A wall with a hole in it',
          lines: [
            'τ average = ( S1 τ1 + S2 τ2 ) / ( S1 + S2 )',
            'Example: 10 m² wall, TL 50 dB, so τ = 0.00001',
            'A gap of 0.1 m² (1% of the area) has τ = 1',
            'τ avg = (9.9 × 0.00001 + 0.1 × 1) / 10 ≈ 0.01',
            'TL = 10 log10(1 / 0.01) = 20 dB',
          ],
        },
      },
      { say: 'A one-percent gap drops a fifty-decibel wall to twenty. No wall with a 1 percent opening can beat 20 dB, however heavy it is. Seal every gap.' },
      {
        check: {
          ask: 'A wall is STC 50 on paper, but the installer left gaps around the outlet boxes and under the door. What is the likely result?',
          replies: [
            'It still isolates at STC 50, since the rating is fixed',
            'Isolation rises, because gaps relieve air pressure',
            'It improves at high frequencies only',
            'Real isolation falls well below STC 50',
          ],
          right: 3,
          why: 'The rating belongs to a sealed, tested assembly. Gaps pass sound almost freely, so a small leak can pull the real result far under the rated number.',
        },
      },
      { pause: 'Questions? The hole example surprises almost everyone the first time.' },
      { say: 'Come to the demonstration table. A small test partition has a speaker on one side and a meter on the other. Watch how each change moves the number.' },
      {
        lab: {
          title: 'Building a better partition',
          at: 0,
          intro: 'Come to the demonstration table. A test panel splits the table in two. The speaker side is at 90 dB. We will change the panel and read the far side.',
          steps: [
            {
              do: 'Test one layer of drywall',
              see: 'The far side reads 63 dB. The panel is knocking down about 27 dB, which is what the mass law predicted for 10 kg/m² at 500 Hz.',
            },
            {
              do: 'Screw on a second layer of drywall',
              ask: 'The mass has doubled. About what does the far side read now?',
              replies: ['About 57 dB', 'About 45 dB', 'About 63 dB'],
              right: 0,
              why: 'Doubling mass adds about 6 dB of loss, so the far side drops from 63 to about 57 dB. A second layer helps, but modestly.',
            },
            {
              do: 'Cut a thin slot, 1 cm tall, along the bottom edge',
              see: 'The far side jumps by well over 10 dB. The slot looks tiny, but sound pours through it and the loss collapses.',
            },
            {
              do: 'Seal the slot with acoustic caulk',
              see: 'The reading falls right back to 57 dB. Sealing the gaps is worth more than any extra layer.',
            },
          ],
          record: 'In your own words: why did a thin slot do more damage than a second layer of drywall could repair?',
          after: 'That is why acoustic installers obsess over caulk, door seals and outlet boxes.',
        },
      },
      {
        say: 'A heavy wall alone only goes so far. Better walls use four ideas together, and you will meet them in every acoustic detail drawing.',
        board: {
          title: 'Four ideas for a better wall',
          lines: [
            '1. Mass: heavy layers',
            '2. Decoupling: split the faces, double studs, resilient channels',
            '3. Absorption: fill the cavity with fiberglass or mineral wool',
            '4. Airtightness: seal every gap and joint',
          ],
        },
      },
      {
        solve: {
          title: 'The mass law',
          prompt: 'A wall layer has a mass of 20 kg/m². Use the mass law, TL = 20 log10(f · m) − 47, to find its transmission loss at 1,000 Hz in dB.',
          answer: 39,
          tolerance: 0.5,
          unit: 'dB',
          hints: [
            'f × m = 1,000 × 20 = 20,000.',
            'log10(20,000) is about 4.301. Multiply by 20, then subtract 47.',
          ],
          solution: 'TL = 20 log10(1000 × 20) − 47 = 20 × 4.301 − 47 = 86.02 − 47 = 39.0 dB. Check against the lesson’s example: 10 kg/m² at 500 Hz is 27 dB, and doubling both mass and frequency adds 12 more.',
          after: 'About 39 dB. Real walls miss this a little, and a heavy wall dips at one frequency, but it is a solid first estimate.',
        },
      },
      {
        solve: {
          title: 'A door with a gap',
          prompt: 'A wall of 10 m² has TL = 40 dB. A gap under the door makes up 0.01 m² of the area, with full transmission. Find the composite TL in dB. Answer to one decimal.',
          answer: 29.6,
          tolerance: 0.3,
          unit: 'dB',
          hints: [
            'The wall is 9.99 m² with τ = 0.0001. The gap is 0.01 m² with τ = 1.',
            'τ avg = (9.99 × 0.0001 + 0.01 × 1) / 10 = 0.0011. Then TL = 10 log10(1 / τ avg).',
          ],
          solution: 'τ avg = (9.99 × 0.0001 + 0.01 × 1) / 10 = (0.000999 + 0.01) / 10 = 0.0011. TL = 10 log10(1 / 0.0011) = 10 × 2.959 = 29.6 dB. A gap of only 0.1 percent of the area lost 10 dB.',
          after: 'Ten decibels lost to a crack you could slide a card through. Weatherstripping pays for itself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does sealing gaps matter more than adding another layer to a wall that already has a leak?',
          look: ['gap', 'energy', 'leak', 'transmission', 'mass'],
          model: 'Sound energy passes through a gap almost freely, so a small opening dominates the average and sets a ceiling on the wall’s transmission loss. Extra mass only helps once the leak is sealed.',
        },
      },
    ],
    recap: [
      'Absorbing sound and blocking sound are different jobs. Blocking takes mass, then decoupling, cavity absorption and an airtight seal.',
      'The mass law: TL ≈ 20 log10(f m) − 47 dB. Doubling mass or frequency adds about 6 dB. STC rates a wall in one number from 125 to 4,000 Hz.',
      'TL combines by energy, so a 1 percent gap caps any wall at about 20 dB. Seal every opening.',
    ],
    words: [
      { term: 'transmission loss', means: 'TL, the decibels a partition removes from sound passing through it' },
      { term: 'mass law', means: 'TL ≈ 20 log10(f m) − 47 dB for a limp, single-layer wall' },
      { term: 'STC', means: 'Sound Transmission Class, one rating for a wall’s airborne isolation' },
      { term: 'flanking', means: 'Sound getting around a wall by another route, such as ducts or a shared ceiling' },
      { term: 'decoupling', means: 'Separating a wall’s two faces so vibration cannot pass straight through' },
      { term: 'IIC', means: 'Impact Insulation Class, the rating of how well a floor blocks footsteps' },
    ],
    homework: {
      deed: 'Do a leak walk on a door and test the fix with a meter app',
      how: 'Play steady music or pink noise from your phone in a closed room. Stand in the next room with a sound level meter app and read the level with the door closed. Then seal the gap under the door with a rolled towel and read again. Look for other leaks too: outlets, vents, the keyhole. Write down the dB change and the leak you would fix first.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acou302-3',
    title: 'Noise control and silencers',
    minutes: 14,
    goals: [
      'Plan noise control from the source, the path and the receiver',
      'Estimate the benefit of added absorption and of a barrier',
      'Choose and size a simple reactive or dissipative silencer',
    ],
    steps: [
      {
        say: 'Noise is just sound somebody does not want. Engineers treat it like any problem: find the cause, then work through the options in order.',
        board: {
          title: 'Noise control',
          lines: [
            'Source, path, receiver',
            'Absorption and barriers',
            'Silencers: dissipative and reactive',
            'Noise criteria: how quiet is quiet enough',
          ],
        },
      },
      {
        say: 'Every noise problem has three parts. A source makes it, a path carries it, and a receiver, a person, hears it. You can act on any of the three.',
        board: {
          title: 'Source, path, receiver',
          lines: [
            'Source: quieter machine, slower fan, vibration mounts',
            'Path: enclosure, barrier, absorption, distance',
            'Receiver: earplugs, a better location, a schedule',
            'Always try the source first. It is usually cheapest.',
          ],
        },
      },
      { say: 'Why the source first? Because a quieter machine helps everyone, everywhere, forever. Earplugs help only the person who remembers to wear them.' },
      { say: 'How quiet is quiet enough? Engineers use noise criteria, NC curves. Pick a number for the room, then check the design against it.' },
      { say: 'Rough targets: concert halls NC 15 to 20, bedrooms and classrooms about 25 to 30, private offices 30 to 35, restaurants 40 and up.' },
      {
        say: 'Now the path. In a room, much of the noise you hear is reflected. Absorption lowers that reflected part, but not the direct sound.',
        board: {
          title: 'More absorption in a room',
          lines: [
            'Reverberant level drops by ΔL = 10 log10( A2 / A1 )',
            'A from 20 to 40 m² sabins:  10 log10(2) = 3 dB',
            'A from 20 to 80:  10 log10(4) = 6 dB',
            'Direct sound near the machine does not change',
          ],
        },
      },
      {
        check: {
          ask: 'A workshop has A = 40 m² sabins. You add ceiling panels that bring it to 160. How much does the reverberant noise fall?',
          replies: ['3 dB', '4 dB', '6 dB', '12 dB'],
          right: 2,
          why: 'A rises by a factor of 4, and 10 log10(4) = 6 dB. Each doubling of absorption gives 3 dB, so two doublings give 6.',
        },
      },
      {
        say: 'A barrier works outdoors or in a big room. Sound must bend over the top. The longer the detour against the wavelength, the more insertion loss.',
        board: {
          title: 'A barrier, simplest estimate',
          lines: [
            'δ = extra path over the top, compared with straight through',
            'N = 2δ / λ    (Fresnel number)',
            'Attenuation ≈ 10 log10( 3 + 20 N )   (Maekawa)',
            'Example: δ = 0.5 m, 500 Hz, λ = 0.686 m: N = 1.46',
            '10 log10( 3 + 29 ) ≈ 15 dB',
          ],
        },
      },
      { say: 'Low frequencies bend around barriers easily, so a barrier does the least for the rumble. Real barriers top out around 20 dB, however tall.' },
      { pause: 'Any questions so far? Next we get to silencers, which is where the pipe resonances from Fundamentals come back.' },
      {
        say: 'A silencer quiets a duct or exhaust. A dissipative one lines it with absorbent fill and turns sound into a little heat. It works over a broad band.',
      },
      { say: 'It does best at mid and high frequencies. A reactive silencer uses chambers that reflect sound back, and suits low tones at chosen frequencies.' },
      {
        say: 'The classic reactive silencer is an expansion chamber, like a car muffler. The pipe widens, then narrows again, and the change in area reflects sound.',
        board: {
          title: 'Expansion chamber',
          lines: [
            'm = area of chamber / area of pipe',
            'TL = 10 log10[ 1 + ¼ (m − 1/m)² sin²(kL) ],  k = 2π f / c',
            'Best at kL = π/2, so L = λ / 4, i.e. f = c / (4L)',
            'No effect at kL = π, so f = c / (2L)',
            'm = 9: peak TL = 10 log10(1 + 19.75) ≈ 13 dB',
          ],
        },
      },
      { say: 'Notice the quarter wavelength again, as in the pipes we met earlier. The chamber is tuned by its length, on purpose.' },
      {
        check: {
          ask: 'An expansion chamber is 0.5 m long, with c = 343 m/s. At which frequency is it most effective?',
          replies: ['About 86 Hz', 'About 171 Hz', 'About 343 Hz', 'About 686 Hz'],
          right: 1,
          why: 'The best frequency is f = c / (4L) = 343 / 2.0 = 171.5 Hz. At 343 Hz, c / (2L), the chamber does nothing at all.',
        },
      },
      { say: 'Let’s hear it. Teo has a pipe on the demonstration table with an expansion chamber we can switch in, and a microphone at the pipe’s outlet.' },
      {
        lab: {
          title: 'An expansion chamber at work',
          at: 0,
          intro: 'Come to the demonstration table. A pipe carries fan noise. A 0.5 m expansion chamber can be switched in, and a microphone sits at the outlet.',
          steps: [
            {
              do: 'Sweep a tone through the plain pipe',
              see: 'The outlet level is steady, apart from small bumps from the pipe’s own resonances. This is the baseline.',
            },
            {
              do: 'Switch in the chamber and sweep again at 171 Hz',
              see: 'At 171 Hz the outlet level drops by about 13 dB. The chamber is working at its quarter-wavelength frequency.',
            },
            {
              do: 'Sweep up to 343 Hz',
              ask: 'The chamber is 0.5 m long. What happens to the reduction at 343 Hz, where kL = π?',
              replies: ['It is at its best', 'It vanishes, and the chamber does nothing', 'It doubles'],
              right: 1,
              why: 'At 343 Hz, sin(kL) = 0, so the formula gives TL = 0. Reactive silencers have gaps in their coverage, so a designer must know the noise’s frequencies.',
            },
            {
              do: 'Add absorbent lining to the chamber',
              see: 'The dead spots at 343 Hz fill in, and the reduction becomes smoother. Lining adds the broad coverage that a bare chamber lacks.',
            },
          ],
          record: 'In your own words: when would you pick a reactive silencer, and when a lined, dissipative one?',
          after: 'Mufflers combine both kinds for exactly that reason. Reactive for the tone, absorbent for the rest.',
        },
      },
      {
        solve: {
          title: 'Quieter by absorption',
          prompt: 'A mechanical room has A = 50 m² sabins. A lined ceiling raises it to 125 m² sabins. By how many decibels does the reverberant noise fall? Give a number to one decimal.',
          answer: 4,
          tolerance: 0.1,
          unit: 'dB',
          hints: [
            'ΔL = 10 log10(A2 / A1). First, A2 / A1 = 125 / 50.',
            '125 / 50 = 2.5, and log10(2.5) = 0.398.',
          ],
          solution: 'ΔL = 10 log10(125 / 50) = 10 log10(2.5) = 10 × 0.398 = 3.98 dB, about 4 dB. Direct sound from the machine is unchanged, so a person standing next to it hears little difference.',
          after: 'Four decibels is noticeable, but not dramatic. Absorption helps most in rooms where the reverberant sound dominates.',
        },
      },
      {
        solve: {
          title: 'Sizing an expansion chamber',
          prompt: 'A fan hums strongly at 100 Hz. How long, in meters, should an expansion chamber be to peak at that frequency? Use L = c / (4f) with c = 343 m/s.',
          answer: 0.86,
          tolerance: 0.01,
          unit: 'm',
          hints: [
            'The chamber is a quarter wavelength long at its best frequency.',
            'λ = 343 / 100 = 3.43 m. A quarter of that is the answer.',
          ],
          solution: 'λ = c / f = 343 / 100 = 3.43 m. L = λ / 4 = 0.8575 m, about 0.86 m. Check: f = 343 / (4 × 0.86) = 99.7 Hz. Real chambers are tuned by test, since end effects shift the peak.',
          after: 'Nearly a meter. That is why low-frequency silencers are big, and why fan hum is hard to cure.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the order you would try to control a noise, and one example of each step.',
          example: 'Source first: a quieter fan. Path next: an enclosure or absorption. Receiver last: moving the desk, or earplugs. I would try each in that order.',
        },
      },
    ],
    recap: [
      'Treat noise at the source first, then the path, then the receiver. Choose a target such as NC 30 for the room.',
      'Added absorption lowers reverberant noise by 10 log10(A2 / A1). A barrier gives roughly 10 log10(3 + 20N), and little at low frequency.',
      'A reactive silencer, such as an expansion chamber, peaks at f = c / (4L) and has gaps at c / (2L). Dissipative linings work broadly.',
    ],
    words: [
      { term: 'source, path, receiver', means: 'The three places to act on a noise problem' },
      { term: 'noise criterion', means: 'NC, a rated curve that sets how loud a room’s background may be' },
      { term: 'insertion loss', means: 'The decibels a barrier or silencer removes at the receiver' },
      { term: 'dissipative silencer', means: 'A silencer that turns sound into heat with absorbent material' },
      { term: 'reactive silencer', means: 'A silencer that works by reflecting sound, such as an expansion chamber' },
      { term: 'Fresnel number', means: 'N = 2δ / λ, how much a barrier’s detour counts against the wavelength' },
    ],
    homework: {
      deed: 'Find one household noise and plan source, path and receiver fixes',
      how: 'Pick a noise that bothers you: a fridge hum, a fan, a neighbor’s TV. Write one idea for the source, one for the path and one for the receiver. Try the cheapest one, such as rubber feet, a rug, a towel on a gap or moving the speaker. Measure before and after with a sound level meter app and note how many dB you gained.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acou302-4',
    title: 'Measuring and modeling spaces',
    minutes: 14,
    goals: [
      'Describe how an impulse response is captured and what it shows',
      'Work out T30, critical distance and the Schroeder frequency',
      'Say when Sabine is good enough and when a model is needed',
    ],
    steps: [
      {
        say: 'Formulas guess. Measurements know. Today: how consultants capture a real room with a speaker and microphone, and how they model rooms not yet built.',
        board: {
          title: 'Measuring and modeling spaces',
          lines: [
            'The impulse response',
            'Reverberation, clarity and speech scores',
            'Critical distance and Schroeder frequency',
            'Models: Eyring, rays and images',
          ],
        },
      },
      {
        say: 'The key idea is the impulse response, IR. Picture a perfect, instant click in the room. What a microphone records afterward is the room’s fingerprint.',
        board: {
          title: 'The impulse response',
          lines: [
            '1. Direct sound: the first spike',
            '2. Early reflections: a few clear echoes in 50 to 80 ms',
            '3. Reverberant tail: dense, fading decay',
            'The IR holds everything: T60, clarity, echo, tone',
          ],
        },
      },
      { say: 'A balloon pop is not precise. The modern method plays a sine sweep from a good loudspeaker, records it, and computes the IR in software.' },
      { say: 'Use an omnidirectional source and an omnidirectional measurement microphone, at several seat positions. One position can mislead. Average several.' },
      {
        say: 'From the IR, software plots the energy decay. Reading T60 directly needs 60 dB of clean decay, which noise rarely allows. So we measure part of it.',
        board: {
          title: 'Reading T60 from a decay',
          lines: [
            'EDT: early decay time, 0 to −10 dB, then ×6',
            'T20: −5 to −25 dB, then ×3',
            'T30: −5 to −35 dB, then ×2',
            'Standards: ISO 3382-1 (halls), ISO 3382-2 (rooms)',
          ],
        },
      },
      {
        check: {
          ask: 'A decay falls from −5 dB to −35 dB in 0.9 s. What is T30, and so the estimated T60?',
          replies: ['0.45 s', '0.9 s', '1.8 s', '5.4 s'],
          right: 2,
          why: 'T30 is the time for 30 dB, extrapolated to 60 dB. That is twice 0.9 s, or 1.8 s. T20 would be multiplied by 3, EDT by 6.',
        },
      },
      { say: 'Reverberation is not the only score. Clarity compares early energy to late: C50 for speech, C80 for music. Positive means clear.' },
      { say: 'The Speech Transmission Index, STI, runs from 0 to 1. Roughly, 0.60 to 0.75 is good and above 0.75 is excellent.' },
      { pause: 'Questions on the measurements? The next part brings in two distances and frequencies worth remembering.' },
      {
        say: 'Close to a talker, you hear mostly direct sound. Far away, mostly reverberant sound. The distance where the two are equal is the critical distance.',
        board: {
          title: 'Critical distance',
          lines: [
            'rc = 0.057 · √( Q V / T60 )     (meters)',
            'Q = directivity: 1 for a source that spreads evenly',
            'V = 240 m³, T60 = 1.44 s:  rc ≈ 0.74 m',
            'Stone cathedral, V = 20,000, T60 = 6 s:  rc ≈ 3.3 m',
          ],
        },
      },
      { say: 'Beyond the critical distance, louder does not help speech, since it raises the reverb too. Listeners there need absorption or a closer speaker.' },
      {
        say: 'In Fundamentals you found room modes. At low frequencies they are far apart. Above the Schroeder frequency they overlap and the room acts smooth.',
        board: {
          title: 'Schroeder frequency',
          lines: [
            'fs = 2000 · √( T60 / V )     (Hz, V in m³)',
            'Below fs: separate room modes, bass is uneven',
            'Above fs: crowded modes, Sabine works well',
            'V = 240, T60 = 1.44:  fs = 2000 × 0.0775 ≈ 155 Hz',
          ],
        },
      },
      {
        check: {
          ask: 'You double a room’s volume but keep T60 the same. What happens to its Schroeder frequency?',
          replies: [
            'It doubles',
            'It stays the same',
            'It falls to about 71 percent',
            'It is cut in half',
          ],
          right: 2,
          why: 'fs = 2000 √(T60 / V). Doubling V divides the root by √2, so fs falls to about 0.71 of its old value. Big rooms have their modes crowded together at lower frequencies.',
        },
      },
      {
        say: 'To predict a room before it is built, use a model. Sabine falls short when the room is very absorbent, so Eyring improves on it.',
        board: {
          title: 'Predicting a room',
          lines: [
            'Sabine: T60 = 0.161 V / A',
            'Eyring: T60 = 0.161 V / ( −S ln(1 − ᾱ) ),  ᾱ = A / S',
            'V = 240, S = 268, ᾱ = 0.1:  Sabine 1.44 s, Eyring 1.37 s',
            'ᾱ small: nearly the same. ᾱ large: Eyring is shorter.',
          ],
        },
      },
      { say: 'For real halls with balconies and odd shapes, consultants build a computer model. Rays or image sources track reflections. Wave models handle bass.' },
      { say: 'The payoff: convolve a dry recording with a room’s IR and you hear the song as if played in that hall. A hall is heard before it is built.' },
      {
        lab: {
          title: 'Capturing an impulse response',
          at: 2,
          intro: 'Come to the mixing desk. Teo has a measurement mic in the chamber and a laptop running sweep software. We will capture a real impulse response.',
          steps: [
            {
              do: 'Play the sine sweep and record it',
              see: 'A tone slides from low to high over ten seconds, and the microphone records the sweep with the room’s reverberation smeared through it.',
            },
            {
              do: 'Deconvolve the recording to get the IR',
              see: 'The software outputs a sharp first spike, a few distinct reflections, and then a dense fading tail. The room’s whole acoustic personality is in that one picture.',
            },
            {
              do: 'Plot the energy decay and fit the slope',
              ask: 'The decay falls from −5 dB to −35 dB in 1.5 s. What T60 does the software report from this T30?',
              replies: ['1.5 s', '3.0 s', '0.75 s'],
              right: 1,
              why: 'T30 measures 30 dB of fall. T60 is twice that: 3.0 s. This is how real instruments report a long decay without needing 60 dB of clean signal.',
            },
            {
              do: 'Move the microphone closer to the speaker',
              ask: 'Now the microphone is well inside the critical distance. What dominates the sound it hears?',
              replies: ['The direct sound', 'The reverberant sound'],
              right: 0,
              why: 'Inside the critical distance the direct sound is stronger than the reverberant field. That is why a microphone placed close sounds drier.',
            },
          ],
          record: 'In your own words: what an impulse response contains, and why a measurement may use several microphone positions.',
          after: 'That one file is what consultants send to a client. From it you can compute nearly every acoustic score in the book.',
        },
      },
      {
        solve: {
          title: 'Critical distance',
          prompt: 'A lecture room has V = 500 m³ and T60 = 1.0 s. A talker has directivity Q = 1. Using rc = 0.057 √(Q V / T60), find the critical distance in meters. Answer to two decimals.',
          answer: 1.27,
          tolerance: 0.03,
          unit: 'm',
          hints: [
            'Q V / T60 = 1 × 500 / 1.0 = 500.',
            '√500 = 22.36. Multiply by 0.057.',
          ],
          solution: 'rc = 0.057 × √(1 × 500 / 1.0) = 0.057 × 22.36 = 1.27 m. Beyond about a meter and a quarter from the talker, reverberant sound outweighs direct sound, so a closer microphone or loudspeaker, or more absorption, helps the back rows.',
          after: 'Barely over a meter. In a live room almost every listener sits beyond the critical distance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an impulse response contain nearly everything about how a room sounds, and what would you use it for?',
          look: ['impulse', 'direct', 'reflections', 'decay', 'T60'],
          model: 'The impulse response is the room’s reply to a single click: the direct sound, then early reflections, then the reverberant tail. From it you can compute T60, clarity and speech scores, or convolve it with music to hear the room.',
        },
      },
    ],
    recap: [
      'An impulse response is a room’s reply to a click: direct sound, early reflections, then a tail. A sine sweep and omni mic capture it.',
      'T30 is the time for a 30 dB fall, doubled to give T60. Critical distance is rc = 0.057 √(Q V / T60). The Schroeder frequency is 2000 √(T60 / V).',
      'Sabine works for moderate absorption in diffuse rooms. Eyring does better when ᾱ is large, and computer models handle real halls.',
    ],
    words: [
      { term: 'impulse response', means: 'A room’s recorded reply to a single click: its acoustic fingerprint' },
      { term: 'EDT', means: 'Early decay time, from the first 10 dB of decay, scaled to 60 dB' },
      { term: 'clarity', means: 'C50 or C80: early energy compared with late energy, in dB' },
      { term: 'critical distance', means: 'The distance where direct and reverberant sound are equally strong' },
      { term: 'Schroeder frequency', means: 'The frequency above which a room’s modes overlap, fs = 2000 √(T60 / V)' },
      { term: 'auralization', means: 'Playing back a recording as if it were heard in a modeled room' },
    ],
    homework: {
      deed: 'Record a clap or balloon pop and estimate your room’s decay',
      how: 'In a quiet room, pop a balloon or clap sharply once while recording on your phone. Open the file in the free program Audacity and switch to a dB waveform view. Read the time for the tail to fall about 20 dB, then multiply by 3 for a rough T60. Compare it with a Sabine estimate from the room’s volume and surfaces.',
      link: 'https://www.audacityteam.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lecture room has a volume of 300 m³ and a total absorption of 60 m² sabins. What is its T60, by Sabine’s formula?',
    replies: ['1.24 s', '0.8 s', '4.8 s', '0.2 s'],
    right: 1,
    why: 'T60 = 0.161 V / A = 0.161 × 300 / 60 = 0.805 s. The units help: cubic meters over square meters give meters, and 0.161 turns that into seconds.',
  },
  {
    ask: 'A room has a 50 m² wood floor (α 0.10), a 50 m² tile ceiling (α 0.70) and 100 m² of wall (α 0.05). What is its total absorption?',
    replies: ['45 m² sabins', '0.85 m² sabins', '200 m² sabins', '90 m² sabins'],
    right: 0,
    why: 'A = 50(0.10) + 50(0.70) + 100(0.05) = 5 + 35 + 5 = 45 m² sabins. Multiply each area by its α, then add. Do not add the alphas.',
  },
  {
    ask: 'A drywall partition has TL = 28 dB at 1,000 Hz. By the mass law, what is TL at 1,000 Hz if the mass per area is doubled?',
    replies: ['About 14 dB', 'About 56 dB', 'About 34 dB', 'About 29 dB'],
    right: 2,
    why: 'Doubling the mass adds about 6 dB: 28 + 6 = 34 dB. The loss goes up with the logarithm of mass, so it never doubles when the mass does.',
  },
  {
    ask: 'A 10 m² wall has TL = 50 dB, but an open vent of 0.1 m² cuts through it. About what is the composite TL?',
    replies: ['About 50 dB', 'About 40 dB', 'About 30 dB', 'About 20 dB'],
    right: 3,
    why: 'The vent is 1 percent of the area and passes all the energy, so τ avg is about 0.01 and TL is about 20 dB. A small opening dominates the average.',
  },
  {
    ask: 'Wall A is rated STC 35 and Wall B STC 52. Which statement is the best reading of those ratings?',
    replies: [
      'A blocks more sound than B',
      'B blocks airborne sound much better than A',
      'They are the same, since both are above 30',
      'B is the better wall for bass below 125 Hz',
    ],
    right: 1,
    why: 'A higher STC means more airborne sound blocked across 125 to 4,000 Hz. STC says little about bass below 125 Hz, so the last reply is not safe.',
  },
  {
    ask: 'A noisy pump makes a hum in an office. By the usual order of noise control, what do you try first?',
    replies: [
      'Quiet or isolate the pump itself',
      'Hand out earplugs to the staff',
      'Hang absorbent panels in the office',
      'Build a barrier around the desks',
    ],
    right: 0,
    why: 'Source first, then path, then receiver. A quieter pump helps everyone permanently. Earplugs are the last resort.',
  },
  {
    ask: 'A workshop has A = 30 m² sabins. New panels raise it to 120 m². How much does the reverberant noise level fall?',
    replies: ['3 dB', '4 dB', '12 dB', '6 dB'],
    right: 3,
    why: 'ΔL = 10 log10(120 / 30) = 10 log10(4) = 6 dB. Two doublings of absorption give 3 dB each.',
  },
  {
    ask: 'An expansion chamber 0.25 m long, with c = 343 m/s, is meant to peak at f = c / (4L). What frequency is that?',
    replies: ['172 Hz', '686 Hz', '343 Hz', '1,372 Hz'],
    right: 2,
    why: 'f = 343 / (4 × 0.25) = 343 Hz. At twice that, 686 Hz, kL = π and the chamber does nothing.',
  },
  {
    ask: 'A measured decay falls from −5 dB to −35 dB in 1.2 s. What T60 is estimated from this T30?',
    replies: ['0.6 s', '1.2 s', '4.8 s', '2.4 s'],
    right: 3,
    why: 'T30 is the time for 30 dB, and T60 is twice that, 2.4 s. Do not use 0.6 s; that would be half of what was measured.',
  },
  {
    ask: 'A hall of 500 m³ has T60 = 2.0 s. About what is its Schroeder frequency, fs = 2000 √(T60 / V)?',
    replies: ['32 Hz', '127 Hz', '400 Hz', '1,000 Hz'],
    right: 1,
    why: 'fs = 2000 × √(2.0 / 500) = 2000 × 0.0632 = 126.5 Hz. Below that frequency the room has separate, uneven modes.',
  },
];
