// ACOU 302 — Architectural & Environmental Acoustics. Professor Marisol Quispe,
// the Echo Room, in the Proving Works. Sixteen lessons in four units and the final test; the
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
  // ═════════════════════ Unit 2 · Practice ═════════════════════
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acou302-5',
    title: 'Reverberation band by band',
    minutes: 13,
    goals: [
      'Work Sabine’s formula in octave bands, not at one frequency',
      'Spot a room that booms in the bass while sounding dry up top',
      'Choose an absorber that works at the frequency you need',
    ],
    steps: [
      {
        say: 'In unit 1 you worked Sabine’s formula at 500 Hz. Real rooms do not have one T60. They have one for every octave band, and they rarely agree.',
        board: {
          title: 'Practice: T60 by octave band',
          lines: [
            'Bands: 125, 250, 500, 1k, 2k, 4k Hz',
            'Each material has an α for each band',
            'Same room, different decay in each band',
            'Fix the band that is wrong, not the average',
          ],
        },
      },
      { say: 'Data sheets list α in six octave bands. Carpet is nearly a mirror at 125 Hz and quite soft at 4 kHz. Gypsum board on studs is the other way round.' },
      {
        say: 'Here is a worked example: a 7.5 by 5 by 4 meter room with concrete walls, a carpeted floor and a tile ceiling. Watch the two bands.',
        board: {
          title: 'Worked example: V = 150 m³',
          lines: [
            'Floor 37.5 m² carpet: α 0.05 at 125, 0.37 at 1k',
            'Ceiling 37.5 m² tile: α 0.40 at 125, 0.70 at 1k',
            'Walls 100 m² concrete: α 0.01 at 125, 0.02 at 1k',
            'A(1k) = 13.9 + 26.3 + 2.0 = 42.1 → T60 0.57 s',
            'A(125) is much smaller → T60 much longer',
          ],
        },
      },
      { say: 'At 1 kHz the room is fine for speech. Now you do the 125 Hz band yourself. Same room, same formula, different alphas.' },
      { say: 'Set it up as a table: one row per surface, one column per band. A spreadsheet does the multiplying; you check the alphas.' },
      {
        solve: {
          title: 'The bass band',
          prompt: 'The same room: V = 150 m³. At 125 Hz the floor (37.5 m²) has α 0.05, the ceiling (37.5 m²) α 0.40 and the walls (100 m²) α 0.01. Find T60 at 125 Hz with Sabine’s formula.',
          answer: 1.35,
          tolerance: 0.02,
          unit: 's',
          hints: [
            'A = 37.5 × 0.05 + 37.5 × 0.40 + 100 × 0.01.',
            'A = 1.875 + 15 + 1 = 17.875. Then T60 = 0.161 × 150 / 17.875.',
          ],
          solution: 'A(125) = 1.875 + 15 + 1 = 17.875 m². T60 = 0.161 × 150 / 17.875 = 24.15 / 17.875 = 1.35 s. More than twice the 1 kHz value: the room will boom.',
          after: 'Right. Speech is clear in the middle, but every footstep and deep voice hangs in the air. Clients describe that as “boomy”.',
        },
      },
      { say: 'A useful yardstick: the bass T60 may run a little longer than the mid, but not double. Twice the mid value is a problem to fix.' },
      {
        check: {
          ask: 'To shorten the 125 Hz decay, the client wants to add more thin foam squares. What do you tell them?',
          replies: [
            'Good idea: foam works at all frequencies equally',
            'Thin foam mostly absorbs highs; low bass needs depth or a membrane absorber',
            'Bass cannot be absorbed at all',
          ],
          right: 1,
          why: 'A porous absorber works best where it is thick compared with a quarter wavelength. At 125 Hz a quarter wavelength is about 0.7 m, so thin foam barely touches it.',
        },
      },
      {
        say: 'Why does depth matter? Air in a sound wave moves fastest a quarter wavelength from a hard wall. A porous absorber has to sit where the air is moving.',
        board: {
          title: 'Matching absorber to band',
          lines: [
            'Thin porous (25 mm foam, fabric): mid and high',
            'Thick porous, spaced off the wall: down to ~250 Hz',
            'Panel or membrane absorber: tuned to the low bass',
            'Helmholtz resonator: one narrow band',
            'Quarter wavelength at 125 Hz ≈ 343 / 500 ≈ 0.69 m',
          ],
        },
      },
      { say: 'So a 50 mm mineral wool panel spaced 50 mm off the wall reaches lower than the same panel glued flat. The air gap is cheap depth.' },
      { say: 'In big halls the air itself absorbs high frequencies too. Add a term 4mV to A, where m grows with frequency and falls with humidity.' },
      {
        say: 'For a small room you can ignore the air. For a concert hall at 4 kHz it can be the largest absorber in the room. Note it in your spreadsheet.',
        board: {
          title: 'Air absorption (large rooms)',
          lines: [
            'T60 = 0.161 V / (A + 4mV)',
            '4m ≈ 0.02 per m at 4 kHz in ordinary room air',
            'Negligible below about 1 kHz',
            'Matters in halls of thousands of m³',
          ],
        },
      },
      {
        check: {
          ask: 'A 20,000 m³ hall at 4 kHz has A = 1,200 m² from its surfaces. With 4m = 0.02 per meter, how big is the air’s share?',
          replies: ['About 40 m²', 'About 400 m²', 'About 4,000 m²'],
          right: 1,
          why: '4mV = 0.02 × 20,000 = 400 m² sabins, a third as much again as the surfaces. In a big hall you cannot leave the air out at high frequencies.',
        },
      },
      { say: 'One more check before you trust a band: people and seats absorb too. An empty room and a full one can differ by a lot at mid and high bands.' },
      { pause: 'Questions? Band-by-band work is where most spreadsheets go wrong, so it is worth asking.' },
      { say: 'Let’s hear it. Teo has the chamber set up with a band-filtered sweep, so the software reports T60 in each octave.' },
      {
        lab: {
          title: 'Band-by-band decay in the chamber',
          at: 1,
          intro: 'Come to the reverberation chamber. We will measure T60 in each octave band, then treat it two ways and see which band moves.',
          steps: [
            {
              do: 'Measure the bare chamber by octave band',
              see: 'The report shows T60 about 5 s at 125 Hz, falling to about 3 s at 4 kHz. Hard rooms are longest in the bass.',
            },
            {
              do: 'Lay 10 m² of 25 mm foam on the floor',
              ask: 'Which bands do you expect to fall the most?',
              replies: ['125 and 250 Hz', '2k and 4k Hz', 'All bands equally'],
              right: 1,
              why: 'Thin foam is a mid-and-high absorber. The 2k and 4k decays drop sharply; 125 Hz barely moves.',
            },
            {
              do: 'Swap the foam for a membrane panel in a corner',
              see: 'Now 125 Hz falls by over a second while the highs hardly change. Corners are where bass pressure is greatest, so bass absorbers go there.',
            },
            {
              do: 'Compare both reports side by side',
              ask: 'A client’s room booms at 125 Hz but is fine at 2 kHz. What do you recommend?',
              replies: ['More thin foam', 'A corner bass absorber', 'A glass window'],
              right: 1,
              why: 'Treat the band that is wrong. A membrane or thick spaced absorber in a corner works low without making the highs dead.',
            },
          ],
          record: 'In your own words: why did the foam and the corner panel change different bands?',
          after: 'That is the habit to keep: look at every band, then pick the absorber that works in the bad one.',
        },
      },
      {
        note: {
          prompt: 'Write the rule you will use from now on for choosing an absorber, with one example of a low and one of a high fix.',
          example: 'Look at T60 in every band. Highs too long: thin fabric panels or carpet. Bass too long: a thick panel spaced off the wall, or a membrane absorber in a corner.',
        },
      },
    ],
    recap: [
      'A room has a T60 in each octave band. Work Sabine’s formula once per band with that band’s alphas.',
      'Thin porous absorbers work on mid and high frequencies. Bass needs depth, an air gap or a membrane absorber.',
      'In large halls add air absorption, 4mV, at high frequencies.',
    ],
    words: [
      { term: 'octave band', means: 'A range of frequencies whose top is twice its bottom, named by its center (125 Hz, 250 Hz …)' },
      { term: 'porous absorber', means: 'Fibrous or open-cell material that turns air motion into heat: foam, mineral wool, fabric' },
      { term: 'membrane absorber', means: 'A panel over a sealed air space that vibrates at low frequencies and soaks up bass' },
      { term: 'air absorption', means: 'Loss of high-frequency sound in the air itself, the 4mV term in large rooms' },
    ],
    homework: {
      deed: 'Find one product’s absorption data in six octave bands and chart it',
      how: 'Search a maker’s site for an acoustic ceiling tile or wall panel and open its data sheet (it lists α at 125–4000 Hz, often as “sound absorption coefficients”). Copy the six numbers into a spreadsheet and make a line chart. Write one sentence on which band it is weakest in and what you would pair it with. Save the file.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acou302-6',
    title: 'Walls with doors, and double walls',
    minutes: 13,
    goals: [
      'Combine the parts of a wall into one composite transmission loss',
      'Find the mass-air-mass resonance of a double wall',
      'Rank fixes to a real partition by how much they help',
    ],
    steps: [
      {
        say: 'In unit 1 you met the mass law and STC. Today you work real partitions: a wall with a door in it, and a wall made of two leaves.',
        board: {
          title: 'Practice: real partitions',
          lines: [
            'Composite TL: wall + door + window',
            'Average the τ, never the dB',
            'Double walls and their resonance',
            'Which fix is worth the money?',
          ],
        },
      },
      { say: 'A wall is only as good as its weakest part, weighted by area. You add up the energy each part lets through, then turn the total back into decibels.' },
      {
        say: 'Here is the method. Turn each part’s TL into τ, multiply by its area, add, divide by the total area, then take the log.',
        board: {
          title: 'Composite transmission loss',
          lines: [
            'τ = 10^(−TL / 10)',
            'τ_avg = (S1τ1 + S2τ2 + …) / S_total',
            'TL_composite = 10 log10(1 / τ_avg)',
            'Never average the decibels directly',
          ],
        },
      },
      { say: 'A worked one. A 10 m² wall of TL 50 dB holds a 2 m² window of TL 30 dB. The window lets through a hundred times more energy per square meter.' },
      { say: 'Wall: 8 × 0.00001 = 0.00008. Window: 2 × 0.001 = 0.002. Total 0.00208 over 10 m² gives τ 0.000208, and TL about 36.8 dB.' },
      {
        check: {
          ask: 'In that example, which upgrade helps the composite TL more?',
          replies: [
            'Make the wall 10 dB better',
            'Make the window 10 dB better',
            'Both help the same amount',
          ],
          right: 1,
          why: 'The window passes about 96% of the energy. Improve it 10 dB and the total falls to about 0.00028, about 45.5 dB. A better wall barely moves the result.',
        },
      },
      { say: 'Your turn: a wall with a door, the most common weak link in offices and hotels.' },
      { say: 'Keep four or five digits in τ while you work. Rounding 0.00316 to 0.003 early moves the answer by a few tenths of a decibel.' },
      {
        solve: {
          title: 'A wall with a door',
          prompt: 'A 12 m² partition includes a 2 m² door. The wall itself (10 m²) has TL 50 dB. The door has TL 25 dB. Find the composite TL, to one decimal.',
          answer: 32.7,
          tolerance: 0.3,
          unit: 'dB',
          hints: [
            'Wall: τ = 10^−5, times 10 m² = 0.0001. Door: τ = 10^−2.5 = 0.00316, times 2 m² = 0.00632.',
            'τ_avg = (0.0001 + 0.00632) / 12 = 0.000535. TL = 10 log10(1 / 0.000535).',
          ],
          solution: 'Wall 10 × 0.00001 = 0.0001. Door 2 × 0.003162 = 0.006325. Sum 0.006425 ÷ 12 = 0.0005354. TL = 10 log10(1868) = 32.7 dB. The door, a sixth of the area, sets the result.',
          after: 'A 50 dB wall became a 33 dB wall. A solid-core door with seals is the fix, not a thicker wall.',
        },
      },
      {
        say: 'Now double walls. Two leaves with an air gap beat one heavy leaf, except at one low frequency where the air acts like a spring between two masses.',
        board: {
          title: 'Mass-air-mass resonance',
          lines: [
            'f0 ≈ 60 √( (m1 + m2) / (m1 · m2 · d) )',
            'm in kg/m², d = gap in meters',
            'Below f0: acts like one wall. At f0: a dip.',
            'Above f0: much better than the mass law',
            'Keep f0 low: heavier leaves, wider gap',
          ],
        },
      },
      { say: 'Two 10 kg/m² leaves with a 90 mm gap: 20 over 100 times 0.09 is 2.22. Root is 1.49, times 60 is about 89 Hz. Well below most speech.' },
      {
        check: {
          ask: 'A designer halves the cavity from 90 mm to 45 mm to save floor space. What happens to f0?',
          replies: ['It halves', 'It rises by about 41%', 'It stays the same'],
          right: 1,
          why: 'f0 goes as one over the square root of d. Halving d multiplies f0 by √2, about 1.41: from 89 Hz to about 126 Hz, right in the bass of music and voices.',
        },
      },
      {
        say: 'Three things make a double wall work: insulation in the cavity, separate studs so the leaves share no frame, and seals at every edge.',
        board: {
          title: 'Rank the fixes',
          lines: [
            '1. Seal gaps and the door first (cheap, big)',
            '2. Insulation in the cavity (damps the resonance)',
            '3. Decouple: staggered or double studs, clips',
            '4. Add mass: a second layer of drywall',
          ],
        },
      },
      { say: 'A common mistake is to spend money on the wall while the door has a 10 mm gap underneath it. Always check the weakest path first.' },
      { say: 'Last, check your answer the lazy way: the composite TL must land between the best and worst parts, nearer the worst.' },
      { pause: 'Any questions on composite walls or the resonance? Ask before we go on.' },
      {
        explain: {
          ask: 'In your own words: why does a small door ruin a good wall, and what would you fix first?',
          look: ['energy', 'area', 'weakest', 'door', 'seal'],
          model: 'Sound energy adds by area, so the part that lets through the most energy per square meter dominates. A door with TL 25 passes far more than a 50 dB wall, so fit a solid door with seals before touching the wall.',
        },
      },
    ],
    recap: [
      'Composite TL: convert each part to τ, weight by area, add, divide by total area, convert back. Never average dB.',
      'The weakest element by energy, usually a door, window or gap, sets the composite TL. Fix it first.',
      'Double walls dip at f0 ≈ 60 √((m1 + m2)/(m1 m2 d)). Heavier leaves and wider gaps keep f0 low.',
    ],
    words: [
      { term: 'composite transmission loss', means: 'The TL of a wall made of several parts, found by area-weighting their τ' },
      { term: 'transmission coefficient', means: 'τ, the fraction of sound energy that passes through a part' },
      { term: 'mass-air-mass resonance', means: 'The low frequency where a double wall’s air gap acts like a spring and isolation dips' },
      { term: 'decoupling', means: 'Keeping two leaves of a wall from sharing a rigid connection, so vibration does not bridge across' },
    ],
    homework: {
      deed: 'Find the weakest part of one wall at home and work its composite TL',
      how: 'Pick one wall between two rooms. Measure the wall area and the door or window in it. Guess TL from typical values (stud wall with drywall about 35 dB, hollow-core door about 20 dB, solid door with seals about 30 dB). Work the composite TL on paper or in a spreadsheet, then work it again with an upgraded door. Write down both numbers.',
    },
  },
  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acou302-7',
    title: 'Adding noise levels and reading NC',
    minutes: 13,
    goals: [
      'Add and subtract sound levels the right way',
      'Correct a measurement for background noise',
      'Read a room’s noise against dBA and NC targets',
    ],
    steps: [
      {
        say: 'Noise control from unit 1 always ends with numbers from a meter. Today you practice the arithmetic of those numbers until it is automatic.',
        board: {
          title: 'Practice: adding and subtracting dB',
          lines: [
            'Decibels are logarithms: they do not add plainly',
            'Adding sources, removing background',
            'dBA and NC: two ways to rate a room',
            'Lab: a meter at the demonstration table',
          ],
        },
      },
      { say: 'Two fans at 70 dB each do not make 140 dB. You add their energies, not their decibels, and the answer is 73 dB.' },
      {
        say: 'Here is the formula, and three rules of thumb that let you check it in your head.',
        board: {
          title: 'Adding levels',
          lines: [
            'L_total = 10 log10( Σ 10^(Li / 10) )',
            'Two equal sources: +3 dB',
            '6 dB apart: about +1 dB on the louder',
            '10 dB apart: about +0.4 dB — the quiet one hardly counts',
          ],
        },
      },
      { say: 'Worked: 70 dB plus 80 dB. 10^7 plus 10^8 is 1.1 × 10^8. Ten times its log is 80.4 dB. The louder source sets the answer.' },
      {
        check: {
          ask: 'Two identical printers each read 65 dBA on their own. What do they read together?',
          replies: ['65 dBA', '68 dBA', '130 dBA', '71 dBA'],
          right: 1,
          why: 'Doubling the energy adds 10 log10(2) = 3 dB. Two equal sources always add 3 dB, never double the number.',
        },
      },
      { say: 'Your turn, with three machines of different levels. Work it on paper first, then check it against the rules of thumb.' },
      { say: 'A tip for the calculator: divide each level by 10 first, raise 10 to that power, then add. Most slips come from skipping the divide.' },
      {
        solve: {
          title: 'Three machines in a shop',
          prompt: 'Three machines measure 82 dBA, 85 dBA and 88 dBA, each on its own at the same spot. What is the total level with all three running? Answer to one decimal.',
          answer: 90.4,
          tolerance: 0.1,
          unit: 'dBA',
          hints: [
            'Turn each into energy: 10^8.2, 10^8.5, 10^8.8.',
            '1.585e8 + 3.162e8 + 6.310e8 = 1.106e9. Then 10 log10 of that.',
          ],
          solution: '10^8.2 + 10^8.5 + 10^8.8 = 1.585 × 10^8 + 3.162 × 10^8 + 6.310 × 10^8 = 1.106 × 10^9. 10 log10(1.106 × 10^9) = 90.4 dBA. Only 2.4 dB above the loudest machine.',
          after: 'Notice: turning off the 82 dBA machine saves under a decibel (90.4 to 89.8). Quiet the loudest one first.',
        },
      },
      { say: 'Subtracting is the same idea backward. You measure a machine with the room’s background noise in the reading, and you want the machine alone.' },
      {
        say: 'Measure with the source on, then off. The difference tells you whether the reading can be trusted.',
        board: {
          title: 'Background correction',
          lines: [
            'L_source = 10 log10( 10^(L_on/10) − 10^(L_off/10) )',
            'Difference 10 dB or more: no correction needed',
            'Difference 3 to 10 dB: correct it',
            'Under 3 dB: the source cannot be measured reliably',
          ],
        },
      },
      { say: 'Worked: 75 dB on, 70 dB off. 10^7.5 minus 10^7 is 2.16 × 10^7, which is 73.4 dB. The machine alone is 73.4.' },
      {
        say: 'Now rating a room. dBA is one number that weights frequencies roughly as your ear does at moderate levels. NC curves check each octave band.',
        board: {
          title: 'Background noise targets (NC)',
          lines: [
            'Concert hall, recording studio: NC 15–20',
            'Classroom, conference room: NC 25–30',
            'Private office: NC 30–35',
            'Open-plan office: NC 35–40',
            'NC rating = highest curve the band levels touch',
          ],
        },
      },
      {
        check: {
          ask: 'A conference room reads a quiet 33 dBA, but people complain of a low rumble from the air handler. Why might dBA miss it?',
          replies: [
            'A-weighting turns down low frequencies, so a bass rumble can hide in a low dBA number',
            'dBA only measures high frequencies above 4 kHz',
            'The meter was broken',
          ],
          right: 0,
          why: 'A-weighting cuts 125 Hz by about 16 dB. A rumble can annoy people while dBA looks fine. Octave bands and an NC check reveal it.',
        },
      },
      { say: 'NC asks for octave-band levels, so on a real job you set the meter to bands and plot each one against the curves on a chart.' },
      { pause: 'Questions on the formulas? Next we use a real meter, so ask now.' },
      { say: 'Come to the demonstration table. Bea has two small fans and a Class 1 sound level meter set to dBA, slow response.' },
      {
        lab: {
          title: 'Adding fans with a sound level meter',
          at: 0,
          intro: 'At the demonstration table: two fans, a meter on a stand one meter away. We will check the 3 dB rule and the background correction for real.',
          steps: [
            {
              do: 'Read the room with both fans off',
              see: 'The meter settles at 38 dBA: the room’s background, from the building’s ventilation.',
            },
            {
              do: 'Switch on fan A alone',
              ask: 'The meter reads 44 dBA. What is fan A by itself, corrected for background?',
              replies: ['About 42.7 dBA', 'About 44 dBA', 'About 6 dBA'],
              right: 0,
              why: '10 log10(10^4.4 − 10^3.8) = 10 log10(25,119 − 6,310) = 42.7 dBA. The difference is 6 dB, inside the 3–10 dB band, so correct it.',
            },
            {
              do: 'Switch on fan B as well (same model)',
              ask: 'Both fans are the same. Roughly what should the meter read now?',
              replies: ['About 46.5 dBA', 'About 88 dBA', 'About 44 dBA'],
              right: 0,
              why: 'Two fans of 42.7 make 45.7, plus the 38 background gives about 46.4 dBA. The meter shows 46.5, close enough for a slow meter.',
            },
          ],
          record: 'Write the three readings and your corrected fan level, and say which rule of thumb you could have used instead.',
          after: 'The meter agrees with the arithmetic. That is the confidence you want before you write a number in a client’s report.',
        },
      },
      { say: 'One habit to keep: always write down the weighting and the response with a level. “44 dBA, slow” means something; “44 dB” alone does not.' },
      {
        note: {
          prompt: 'Write the three rules of thumb for adding levels and the rule for background noise, in your own words.',
          example: 'Equal sources add 3 dB. 6 dB apart adds about 1. 10 apart adds almost nothing. If the background is within 3 dB of the reading, the source cannot be measured.',
        },
      },
    ],
    recap: [
      'Add levels by energy: L = 10 log10 Σ 10^(L/10). Equal sources add 3 dB; a source 10 dB quieter adds almost nothing.',
      'Correct for background when on and off differ by 3 to 10 dB; under 3 dB the source cannot be measured reliably.',
      'dBA is one ear-weighted number; NC checks each octave band and catches low rumble that dBA hides.',
    ],
    words: [
      { term: 'A-weighting', means: 'A filter that turns down low and very high frequencies, roughly as the ear does at moderate levels' },
      { term: 'background noise', means: 'The sound in a space with the source under study switched off' },
      { term: 'NC curve', means: 'Noise Criteria: a family of octave-band curves used to rate background noise in rooms' },
      { term: 'sound level meter', means: 'An instrument that reads sound pressure level; Class 1 is precision grade, Class 2 general purpose' },
    ],
    homework: {
      deed: 'Measure two sound sources at home and check the 3 dB rule',
      how: 'Install a free sound level meter app (for example NIOSH SLM on iPhone; on Android pick a well-reviewed one and treat it as rough). Stand in one spot. Read the background, then source A alone, then source B alone, then both (a fan and a faucet work). Correct each for background and compute what both together should read. Write the four readings and your prediction in a note.',
      link: 'https://www.cdc.gov/niosh/noise/about/app.html',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acou302-8',
    title: 'Checking your own acoustics work',
    minutes: 13,
    goals: [
      'Name the mistakes people really make in room and noise calculations',
      'Run quick sanity checks on any acoustic answer',
      'Know when Sabine misleads and the inverse-square law does not apply',
    ],
    steps: [
      {
        say: 'A consultant’s numbers go into contracts and buildings, and a wrong one costs real money. Today you learn to catch your own mistakes first.',
        board: {
          title: 'Checking your own work',
          lines: [
            'The slips people really make',
            'Energy averages vs plain averages',
            'Sanity checks that take ten seconds',
            'When a formula stops being true',
          ],
        },
      },
      {
        say: 'Here are the five slips I see most, in student work and in professional reports alike.',
        board: {
          title: 'Five common slips',
          lines: [
            '1. Feet with the metric constant (0.161 vs 0.049)',
            '2. Averaging decibels as plain numbers',
            '3. One band’s α used for every band',
            '4. Forgetting people, seats and furniture',
            '5. Sabine in a very absorbent room',
          ],
        },
      },
      { say: 'Units first. In meters the constant is 0.161. In feet it is 0.049. Mix them and your answer is off by more than three times.' },
      {
        check: {
          ask: 'A student enters V in cubic feet and A in square-foot sabins, but uses 0.161. What happens to the T60?',
          replies: ['It is about 3.3 times too long', 'It is about 3.3 times too short', 'It is unchanged'],
          right: 0,
          why: '0.161 ÷ 0.049 ≈ 3.3. With feet you must use 0.049; using 0.161 makes T60 about 3.3 times too long. A 1 s room comes out 3.3 s.',
        },
      },
      { say: 'Second, averaging. You measure noise at two seats: 60 and 70 dB. The average is not 65. The louder seat carries most of the energy.' },
      {
        say: 'Levels average by energy. Times do not: an average of T60 readings in seconds is a plain average.',
        board: {
          title: 'Two kinds of average',
          lines: [
            'Levels:  L_avg = 10 log10( (Σ 10^(Li/10)) / n )',
            'Times (T60):  plain mean of the seconds',
            '60 and 70 dB → not 65',
            '0.8 s and 1.0 s → 0.9 s',
          ],
        },
      },
      {
        solve: {
          title: 'An energy average',
          prompt: 'Noise is measured at two seats in a restaurant: 60 dBA and 70 dBA. What is the energy-average level? Answer to one decimal.',
          answer: 67.4,
          tolerance: 0.1,
          unit: 'dBA',
          hints: [
            '10^6 + 10^7 = 1.1 × 10^7. Divide by 2.',
            '5.5 × 10^6. Then 10 log10 of that.',
          ],
          solution: '(10^6 + 10^7) / 2 = 5.5 × 10^6. 10 log10(5.5 × 10^6) = 67.4 dBA. It sits much nearer the louder seat than a plain average of 65.',
        },
      },
      { say: 'Third, sanity checks. Before you trust a number, ask whether it is in a believable range and moved the right way.' },
      {
        say: 'These take ten seconds and catch most errors.',
        board: {
          title: 'Ten-second sanity checks',
          lines: [
            'Bedroom or office T60 under 1 s? Hall 1.5–2.5 s?',
            'More absorption gave a SHORTER T60?',
            'Composite TL between its best and worst parts?',
            'A sum of levels at least the loudest source?',
            'Two equal sources: exactly +3 dB?',
          ],
        },
      },
      { say: 'Fourth, a formula’s limits. Sabine assumes a lively, diffuse room. When the average alpha passes about 0.3, Eyring’s formula is closer.' },
      {
        check: {
          ask: 'A studio with average α = 0.5 gives T60 = 0.50 s by Sabine. Eyring scales that by ᾱ / (−ln(1 − ᾱ)). About what does Eyring give?',
          replies: ['0.36 s', '0.50 s', '0.69 s', '1.0 s'],
          right: 0,
          why: '−ln(0.5) = 0.693. 0.50 × 0.5 / 0.693 = 0.36 s. In a dead room Sabine overestimates T60 by almost 40%, so you would buy more panels than the room needs.',
        },
      },
      { say: 'Fifth, distance. Outdoors, sound from a small source falls 6 dB each time you double the distance. That is the inverse-square law.' },
      { say: 'Indoors it stops working beyond the critical distance from unit 1, where the reverberant field takes over and the level barely falls.' },
      {
        solve: {
          title: 'Inverse square, outdoors',
          prompt: 'A generator measures 85 dBA at 1 m in an open field. Assume a small source and free-field spreading. What level do you predict at 8 m? Answer to one decimal.',
          answer: 66.9,
          tolerance: 0.2,
          unit: 'dBA',
          hints: [
            'The change is 20 log10(r2 / r1) = 20 log10(8).',
            '20 log10(8) = 18.1 dB. Subtract from 85.',
          ],
          solution: 'ΔL = 20 log10(8 / 1) = 18.06 dB. 85 − 18.1 = 66.9 dBA. Three doublings of distance, 6 dB each, is the quick check: 85 − 18 = 67.',
          after: 'Good. Inside a reverberant room, that same walk might lower the level only a few decibels.',
        },
      },
      { say: 'So outdoors, use the inverse-square law. Indoors, near the source use it; far from it, use the reverberant level instead.' },
      { pause: 'Any questions? Bring me a calculation you have done this week if you want a second pair of eyes.' },
      { say: 'The last check is the best one: work it a second way, or hand it to a colleague. Every good firm has someone check calculations before they leave.' },
      {
        explain: {
          ask: 'In your own words: which two of today’s checks would have caught the most mistakes in your own earlier work, and why?',
          look: ['units', 'energy', 'average', 'sanity', 'range'],
          model: 'Checking units and the constant catches the 3.3× error at once. Asking whether the answer is in a believable range, and moved the right way, catches nearly everything else before it reaches a client.',
        },
      },
    ],
    recap: [
      'The common slips: the wrong constant for the units, plain-averaging dB, one band for all, leaving out people, Sabine in dead rooms.',
      'Levels average by energy; T60 readings average plainly.',
      'Run a ten-second sanity check on every answer, and have a second person or method check work that goes to a client.',
    ],
    words: [
      { term: 'energy average', means: 'An average of levels taken on their energies, then turned back into dB' },
      { term: 'Eyring formula', means: 'T60 = 0.161 V / (−S ln(1 − ᾱ)), better than Sabine when the room is very absorbent' },
      { term: 'inverse-square law', means: 'In a free field a small source’s level falls 6 dB for each doubling of distance' },
      { term: 'sanity check', means: 'A quick test of whether an answer is in a believable range and moved the right way' },
    ],
    homework: {
      deed: 'Re-check your bedroom T60 from lesson 1 with today’s checklist',
      how: 'Find your bedroom T60 estimate from the first homework. Go down the five slips: units and constant, energy vs plain averages, bands, people and furniture, Sabine vs Eyring. Recompute it at 125 Hz and 1 kHz with two sets of alphas, and with Eyring if the room is soft. Write what you changed and why, in a short note or a spreadsheet tab.',
    },
  },
  // ═════════════════════ Unit 3 · On the Job ═════════════════════
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acou302-9',
    title: 'On the job: a classroom no one can hear in',
    minutes: 13,
    goals: [
      'Judge a classroom against the U.S. classroom acoustics standard',
      'Plan a site visit and size an absorption fix from it',
      'Say plainly what absorption can and cannot fix',
    ],
    steps: [
      {
        say: 'Unit 3 is the work as consultants do it. First case: a school principal writes that teachers in Room 14 are hoarse by Friday.',
        board: {
          title: 'On the job: Room 14',
          lines: [
            'The client: a school district',
            'The complaint: students cannot follow; teachers strain',
            'The standard the district names',
            'Site visit, numbers, a fix, its limits',
          ],
        },
      },
      { say: 'Children need clearer sound than adults to understand speech, and many have mild hearing loss or are learning English. Classrooms matter.' },
      {
        say: 'In the U.S. the reference is ANSI/ASA S12.60, Part 1. States and districts adopt it in different ways, so check which edition the contract names.',
        board: {
          title: 'ANSI/ASA S12.60-2010, Part 1 (core rooms)',
          lines: [
            'Up to 283 m³ (10,000 ft³): T60 ≤ 0.6 s',
            '283 to 566 m³ (20,000 ft³): T60 ≤ 0.7 s',
            'Background ≤ 35 dBA, room empty, HVAC running',
            'Check your state’s or district’s adopted version',
          ],
        },
      },
      { say: 'You visit after school, so the room is empty, as the standard asks. You bring a laser measure, a Class 1 meter, a speaker and your laptop.' },
      {
        say: 'A good site visit is a checklist, so nothing is missed and the next consultant could repeat it.',
        board: {
          title: 'Site visit checklist',
          lines: [
            'Dimensions and a sketch; photo every surface',
            'Calibrate the meter before and after',
            'T60 at three or more positions, octave bands',
            'Background with HVAC on, then off',
            'Note doors, vents, windows, what is next door',
          ],
        },
      },
      { say: 'Your results: the room is 9 by 7 by 3.2 meters, 201.6 cubic meters. Mid-frequency T60 averages 1.1 s. Background is 41 dBA with the heat pump running.' },
      {
        check: {
          ask: 'Under S12.60 Part 1, what T60 limit applies to this 201.6 m³ room?',
          replies: ['0.6 s', '0.7 s', '1.0 s', '2.0 s'],
          right: 0,
          why: '201.6 m³ is under 283 m³, so the limit is 0.6 s. The room at 1.1 s is nearly twice the limit, which matches the complaints.',
        },
      },
      { say: 'Write the measurements down at once, with the time and the meter’s serial number. A number with no record behind it is not evidence.' },
      { say: 'Work backward. The absorption you need is 0.161 V / 0.6. The absorption you have is 0.161 V / 1.1. The difference is what you must add.' },
      {
        solve: {
          title: 'How much ceiling tile?',
          prompt: 'Room 14: V = 201.6 m³, measured T60 = 1.1 s, target 0.6 s. Its old ceiling (α 0.05) will be replaced with tile of α 0.85. How many m² of tile, to one decimal, bring it to 0.6 s?',
          answer: 30.7,
          tolerance: 0.5,
          unit: 'm²',
          hints: [
            'A needed = 0.161 × 201.6 / 0.6 = 54.1. A now = 0.161 × 201.6 / 1.1 = 29.5. Add about 24.6.',
            'Each m² swapped gains 0.85 − 0.05 = 0.80. Divide 24.6 by 0.80.',
          ],
          solution: 'A needed = 32.46 / 0.6 = 54.10 m². A now = 32.46 / 1.1 = 29.51 m². Add 24.59 m². Each m² of new tile adds 0.80, so 24.59 / 0.80 = 30.7 m² — about half of the 63 m² ceiling.',
          after: 'Half the ceiling would do it. Most consultants would replace the whole grid anyway: it costs little more and gives margin.',
        },
      },
      {
        say: 'Tile is sold by its NRC, a single number. It is the average of α at 250, 500, 1,000 and 2,000 Hz, rounded to the nearest 0.05.',
        board: {
          title: 'The fix, and its limits',
          lines: [
            'Replace the ceiling with tile of NRC 0.85 or more',
            'Check the 125 Hz band too: NRC ignores it',
            'Absorption fixes the echo; the 41 dBA hum drops only ~3 dB',
            'HVAC noise: refer to the mechanical engineer',
          ],
        },
      },
      { say: 'So specify the tile by its full band data, not only its NRC, and ask for the 125 Hz value on the submittal the contractor sends.' },
      { say: 'The background noise is the other half. Panels shorten the echo but lower the heat pump’s noise only a few decibels. That needs the HVAC side.' },
      {
        check: {
          ask: 'The 41 dBA background comes from a heat pump above the ceiling. What do you recommend?',
          replies: [
            'More absorptive tile will bring it under 35 dBA',
            'Work with a mechanical engineer: a quieter unit, slower fan, lined duct or relocation',
            'Tell the teacher to speak louder',
          ],
          right: 1,
          why: 'From unit 1, ΔL = 10 log10(A2 / A1): even doubling A cuts only 3 dB, so 41 dBA stays above 35. It needs work at the source and path: mechanical design.',
        },
      },
      { say: 'Say so in writing. Promising that panels will cure a noisy unit is how consultants lose trust and get sued. Promise only what your numbers show.' },
      { pause: 'Questions on the standard or the site visit? This exact job comes up every summer, when schools are empty.' },
      { say: 'Next lesson is a different client, and after that we write Room 14’s report together. Keep your numbers.' },
      {
        note: {
          prompt: 'Write Room 14’s findings as three bullet points: what you measured, what the standard asks, and what you would fix first.',
          example: 'T60 1.1 s against a 0.6 s limit; background 41 dBA against 35. Replace the ceiling with NRC 0.85 tile (about 31 m² needed). Refer the heat pump to the mechanical engineer.',
        },
      },
    ],
    recap: [
      'In the U.S., ANSI/ASA S12.60 Part 1 asks core classrooms up to 283 m³ for T60 ≤ 0.6 s and background ≤ 35 dBA. Check the adopted version.',
      'Size a fix backward: absorption needed at the target T60, minus absorption now, divided by the α gained per m².',
      'Absorption shortens echo but does not quiet HVAC. Say what your fix will and will not do, and refer what is outside your field.',
    ],
    words: [
      { term: 'ANSI/ASA S12.60', means: 'The U.S. standard for classroom acoustics: reverberation and background noise limits' },
      { term: 'NRC', means: 'Noise Reduction Coefficient: α averaged over 250–2,000 Hz, rounded to 0.05' },
      { term: 'site visit', means: 'A visit to measure and record a space as it really is' },
      { term: 'calibrator', means: 'A device that plays a known level (often 94 dB at 1 kHz) to check a meter before and after measuring' },
    ],
    homework: {
      deed: 'Do a site-visit sheet for one real room you use, like a consultant',
      how: 'Pick a classroom, meeting room or library room you can use (ask first if it is not yours). Fill in a one-page sheet: dimensions, a sketch, each surface and its material, the HVAC and windows, and what is next door. With a phone meter app, note the background level in dBA (rough). Estimate its T60 and compare it with the S12.60 limit. Keep the sheet.',
    },
  },
  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acou302-10',
    title: 'On the job: testing an apartment party wall',
    minutes: 14,
    goals: [
      'Know what the U.S. model building code asks of walls between homes',
      'Run and work a field sound-isolation test',
      'Find flanking paths and report a failing result honestly',
    ],
    steps: [
      {
        say: 'Second case. A developer is finishing an apartment building and needs the walls tested before the city signs off. You are hired to test them.',
        board: {
          title: 'On the job: the party wall',
          lines: [
            'The client: a developer, before occupancy',
            'What the code asks of walls and floors',
            'The field test, step by step',
            'Flanking, and a failing result',
          ],
        },
      },
      { say: 'This is unit 1’s STC and unit 2’s composite walls, now with a contract, a deadline and a building inspector waiting on your report.' },
      {
        say: 'Most U.S. cities adopt the International Building Code, which has a section on sound between homes. Cities amend it, so check the local edition.',
        board: {
          title: 'IBC Section 1206 (dwelling units)',
          lines: [
            'Walls and floors, airborne: STC 50 in the lab',
            '…or 45 when tested in the field',
            'Floors, impact: IIC 50 in the lab, 45 in the field',
            'Check the edition and amendments your city uses',
          ],
        },
      },
      { say: 'Why is the field number lower? A built wall has outlets, gaps and flanking paths a lab sample never has, and workmanship is never perfect.' },
      {
        say: 'The field method is ASTM E336. You make loud noise on one side, measure both sides in bands, and correct for the receiving room’s absorption.',
        board: {
          title: 'Field test (ASTM E336, in outline)',
          lines: [
            'L1: source room level, averaged, by band',
            'L2: receiving room level, averaged, by band',
            'A2 = 0.161 V2 / T60 of the receiving room',
            'Apparent TL = L1 − L2 + 10 log10( S / A2 )',
            'Rated as ASTC (NIC comes from the raw L1 − L2)',
          ],
        },
      },
      { say: 'Safety first. The test signal is near 100 dB in the source room. Wear hearing protection, keep people out, and tell the site manager first.' },
      { say: 'Let’s run one. Teo has the chamber wired to a small test room behind it, with a typical stud wall between them.' },
      {
        lab: {
          title: 'A field isolation test',
          at: 1,
          intro: 'At the reverberation chamber: it is the source room today, and the small room behind it is the receiving room. Ear defenders on.',
          steps: [
            {
              do: 'Play pink noise and average L1 at five points',
              see: 'The source room averages 98 dB in the 500 Hz band. Moving the mic changes it by only a decibel or two: a diffuse field.',
            },
            {
              do: 'Average L2 in the receiving room',
              ask: 'L2 averages 52 dB at 500 Hz. What is the noise reduction, L1 − L2?',
              replies: ['46 dB', '150 dB', '52 dB'],
              right: 0,
              why: 'NR = 98 − 52 = 46 dB. Then you correct it for the wall’s area and the receiving room’s absorption to get the apparent TL.',
            },
            {
              do: 'Measure the receiving room’s T60',
              ask: 'The 30 m³ room has T60 = 0.5 s. What is its absorption A2?',
              replies: ['About 9.7 m²', 'About 97 m²', 'About 0.97 m²'],
              right: 0,
              why: 'A2 = 0.161 × 30 / 0.5 = 9.66 m² sabins. That goes into the 10 log10(S / A2) term.',
            },
            {
              do: 'Listen along the wall with a stethoscope mic',
              see: 'One spot is much louder: two electrical boxes set back to back in the same stud bay. That is a flanking leak, and it will drag the rating down.',
            },
          ],
          record: 'Record L1, L2, the T60 and the leak you found, as you would in a field log.',
          after: 'That is the shape of every field test. The arithmetic is easy; careful averaging and good notes are the skill.',
        },
      },
      { say: 'Now work one band of a test from the numbers alone.' },
      { say: 'Keep the bands straight: a 500 Hz L1 goes with a 500 Hz L2 and the 500 Hz T60. Mixing bands is the classic field-sheet error.' },
      {
        solve: {
          title: 'Apparent transmission loss',
          prompt: 'At 500 Hz: L1 = 95 dB, L2 = 48 dB. The party wall is 12 m², and the receiving room’s absorption is A2 = 10 m² sabins. Find the apparent TL with ATL = L1 − L2 + 10 log10(S / A2), to one decimal.',
          answer: 47.8,
          tolerance: 0.2,
          unit: 'dB',
          hints: [
            'L1 − L2 = 47 dB.',
            '10 log10(12 / 10) = 10 log10(1.2) = 0.79. Add it.',
          ],
          solution: 'ATL = 95 − 48 + 10 log10(12 / 10) = 47 + 0.79 = 47.8 dB. The same is done in every band from 125 to 4,000 Hz, and the set is fitted to the STC curve to give the ASTC.',
        },
      },
      {
        check: {
          ask: 'The wall is rated STC 53 in the lab, but your field test gives ASTC 41. What do you suspect first?',
          replies: [
            'The lab report is fake',
            'Flanking paths and leaks: back-to-back outlets, gaps at the floor, shared framing or ducts',
            'Your meter adds 12 dB',
          ],
          right: 1,
          why: 'A big drop from lab to field almost always means sound is going around or through holes in the wall. Find the leaks before you doubt the wall.',
        },
      },
      {
        say: 'These are the flanking paths you look for on every job.',
        board: {
          title: 'Common flanking paths',
          lines: [
            'Electrical boxes back to back in one stud bay',
            'Gaps at the floor and ceiling lines, unsealed',
            'A continuous floor, ceiling or plenum across the wall',
            'Shared ducts and pipes with no isolation',
          ],
        },
      },
      { say: 'The cures are cheap if found before the drywall is finished: offset the boxes into different bays, seal with acoustic sealant, and gasket the base.' },
      { say: 'For footsteps, a tapping machine drops hammers on the floor above, and the IIC is rated from the level below. Higher IIC is better.' },
      { say: 'Ethics. If the wall fails, it fails. You report what you measured, find the cause, and re-test after the fix. Your name is on that report.' },
      {
        check: {
          ask: 'The developer asks you to leave the failing wall out of the report and send only the passing ones. What do you do?',
          replies: [
            'Leave it out, since the client pays',
            'Report every test as measured, and offer to re-test once it is fixed',
            'Change the numbers a little so it passes',
          ],
          right: 1,
          why: 'Leaving out or altering results is dishonest and can put tenants in a building that breaks the code. Report it all; a re-test after a fix gives the developer a clean path.',
        },
      },
      { pause: 'Questions? Field testing is a common first job for new acoustic engineers, so this is worth asking about.' },
      {
        explain: {
          ask: 'In your own words: why can a wall that passes in the lab fail in a real building, and what would you check?',
          look: ['flanking', 'leaks', 'outlets', 'gaps', 'field'],
          model: 'A lab sample is sealed and isolated, but a real wall has outlets, gaps at its edges and floors or ducts that carry sound around it. I would listen along it for leaks, check back-to-back boxes and the floor line, fix them and re-test.',
        },
      },
    ],
    recap: [
      'The IBC asks about STC 50 between dwelling units (45 in the field), and IIC 50 for floors (45 in the field). Cities amend it: check.',
      'A field test: average L1 and L2 by band, measure the receiving room’s T60, and ATL = L1 − L2 + 10 log10(S / A2).',
      'A big lab-to-field drop means flanking or leaks. Report every result honestly and re-test after fixes.',
    ],
    words: [
      { term: 'party wall', means: 'A wall shared by two separate homes or tenants' },
      { term: 'ASTC', means: 'Apparent STC: a sound-isolation rating from a field test, flanking included' },
      { term: 'IIC', means: 'Impact Insulation Class: how well a floor stops footstep noise; higher is better' },
      { term: 'flanking path', means: 'A way sound goes around or through a partition other than straight through it' },
      { term: 'tapping machine', means: 'A standard device that drops small hammers on a floor to test impact noise' },
    ],
    homework: {
      deed: 'Do a flanking walk on one shared wall and log what you find',
      how: 'Pick a wall between two rooms in your own home. With a friend or a speaker playing music on the other side at a normal level, walk along the wall listening closely at outlets, the floor line, the ceiling line, doors and vents. Mark each leak on a sketch and rank them. Suggest a fix for the worst (gasket, sealant, door sweep) without opening any outlet or wiring.',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acou302-11',
    title: 'On the job: workplace and community noise',
    minutes: 13,
    goals: [
      'Apply the U.S. workplace noise limits and work an exposure time',
      'Explain day-night level and the limits used for homes near roads',
      'Keep yourself safe and your measurements honest on site',
    ],
    steps: [
      {
        say: 'Two clients this week: a small factory worried about its workers’ hearing, and a town board deciding on a new road beside a neighborhood.',
        board: {
          title: 'On the job: noise that reaches people',
          lines: [
            'Workplace: hearing loss limits',
            'Community: noise around homes',
            'Long-term monitoring',
            'Safety and ethics in the field',
          ],
        },
      },
      { say: 'Noise-induced hearing loss is permanent and very common. It is also almost entirely preventable, which is why this work matters.' },
      {
        say: 'In the U.S., OSHA sets the legal limit and NIOSH, a research agency, sets a stricter recommendation. Many employers follow NIOSH.',
        board: {
          title: 'U.S. workplace noise (8-hour shift)',
          lines: [
            'OSHA PEL: 90 dBA, 5 dB exchange rate',
            'OSHA action level 85 dBA: hearing program required',
            'NIOSH REL: 85 dBA, 3 dB exchange rate',
            'NIOSH time: T = 8 / 2^((L − 85) / 3) hours',
          ],
        },
      },
      { say: 'The exchange rate is the trade between level and time. With NIOSH, every 3 dB louder halves the safe time, because 3 dB is double the energy.' },
      {
        solve: {
          title: 'A safe time at 91 dBA',
          prompt: 'A worker runs a planer at 91 dBA with no other noise exposure. By the NIOSH recommendation (85 dBA for 8 hours, 3 dB exchange rate), how many hours a day may they be exposed without protection?',
          answer: 2,
          unit: 'hours',
          accept: ['2 h', '2 hours'],
          hints: [
            '91 is 6 dB above 85. Each 3 dB halves the time.',
            'Two halvings: 8 → 4 → 2.',
          ],
          solution: 'T = 8 / 2^((91 − 85) / 3) = 8 / 2^2 = 2 hours. Under OSHA’s 5 dB rule the same level would allow about 7 hours, which shows how much stricter NIOSH is.',
          after: 'Two hours. The planer needs an enclosure, a quieter blade, or hearing protection for anyone near it.',
        },
      },
      { say: 'The fix follows the same order as unit 1: engineering controls first, then how work is scheduled, and hearing protection last.' },
      {
        check: {
          ask: 'The factory owner wants to just hand out earplugs. What do you recommend first?',
          replies: [
            'Earplugs are enough; nothing else is needed',
            'Quiet the source or enclose it, then limit time near it, with protection as the last layer',
            'Move the workers’ break room next to the machine',
          ],
          right: 1,
          why: 'Earplugs only work if worn right all day. Quieting the machine protects everyone, every shift. That is the hierarchy of controls OSHA and NIOSH both teach.',
        },
      },
      { say: 'Now the road. Around homes, noise is judged over a whole day, and night noise counts more because it wakes people.' },
      {
        say: 'The U.S. uses the day-night level, DNL. HUD and the FAA both use 65 dB DNL as their key line for homes.',
        board: {
          title: 'Community noise',
          lines: [
            'DNL: 24-hour average, +10 dB added 10 PM–7 AM',
            'HUD homes: ≤ 65 DNL acceptable; 65–75 normally not',
            'Above 75 DNL: unacceptable for homes (HUD)',
            'Europe uses Lden: +5 evening, +10 night',
            'Cities also have noise ordinances: check yours',
          ],
        },
      },
      {
        check: {
          ask: 'A house by the road averages 60 dBA over the 15 daytime hours and 55 dBA over the 9 night hours. About what is its DNL?',
          replies: ['57.5 dB', '62.6 dB', '65.0 dB', '70.0 dB'],
          right: 1,
          why: 'Night gets +10, so 65. DNL = 10 log10((15 × 10^6 + 9 × 10^6.5) / 24) = 62.6 dB. Under HUD’s 65 line, but with the penalty the 9 night hours outweigh the 15 day hours.',
        },
      },
      { say: 'Community levels need long-term monitors: a weatherproof meter left for a week, logging every hour. Note rain and wind, and leave those hours out.' },
      {
        say: 'Field work has rules of its own.',
        board: {
          title: 'Safety and ethics in the field',
          lines: [
            'Hearing protection above 85 dBA, yours included',
            'Site safety: a vest, permission, a buddy by roads',
            'Place monitors by the standard, not by the client',
            'Report every period measured, with its conditions',
          ],
        },
      },
      { say: 'A client may hint that the monitor should sit behind the quiet side of a building. Place it where the method says, and write down why.' },
      { say: 'And know your limits. You measure exposure; an audiologist tests hearing. You never tell a worker whether their hearing is damaged.' },
      { pause: 'Questions? Workplace and community noise surveys are a large share of real acoustics work.' },
      { say: 'Next lesson: the report that carries all of this to a client.' },
      {
        note: {
          prompt: 'Write the NIOSH rule and the DNL rule in your own words, with one example of each from today.',
          example: 'NIOSH: 85 dBA for 8 hours, half the time for every 3 dB more, so 91 dBA is 2 hours. DNL: a day’s average with 10 dB added at night; HUD calls homes above 65 a problem.',
        },
      },
    ],
    recap: [
      'U.S. workplace: OSHA allows 90 dBA for 8 h (5 dB exchange, action at 85); NIOSH recommends 85 dBA (3 dB exchange).',
      'Controls go source first, then scheduling, then hearing protection last.',
      'Community noise uses DNL, with +10 dB at night. HUD treats up to 65 DNL as acceptable for homes. Check local ordinances.',
      'Protect your own hearing, place monitors by the method, report every result, and leave hearing tests to audiologists.',
    ],
    words: [
      { term: 'PEL', means: 'Permissible exposure limit: OSHA’s legal limit, 90 dBA over 8 hours' },
      { term: 'REL', means: 'Recommended exposure limit: NIOSH’s 85 dBA over 8 hours' },
      { term: 'exchange rate', means: 'The dB increase that halves the allowed time: 5 dB for OSHA, 3 dB for NIOSH' },
      { term: 'DNL', means: 'Day-night average sound level, with 10 dB added to night hours' },
      { term: 'hierarchy of controls', means: 'Fix the hazard at the source first, then by procedure, then with protective gear' },
    ],
    homework: {
      deed: 'Log your own noise exposure for one day and check it against NIOSH',
      how: 'With a free meter app (NIOSH SLM on iPhone, or a well-reviewed Android app treated as rough), take a reading in each loud place you spend time today: commute, gym, kitchen, a concert. For earbuds, use your phone’s own headphone-level report (on iPhone, Health > Hearing; many Android phones have one in sound settings). Note minutes at each level. Compare each against the NIOSH time rule and write one change you will make.',
      link: 'https://www.cdc.gov/niosh/noise/about/app.html',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acou302-12',
    title: 'On the job: the report and the handoff',
    minutes: 14,
    goals: [
      'Write findings to a client who is not an acoustician',
      'Turn sabins into a count of real products',
      'Hand the work on: specification, install and a re-test',
    ],
    steps: [
      {
        say: 'Back to Room 14. Your numbers are good. Now they have to reach a principal who has never heard of Sabine, in a way she can act on.',
        board: {
          title: 'On the job: the report',
          lines: [
            'Write for the reader, not for yourself',
            'The tools of the trade',
            'From sabins to a product count',
            'After the email: install and re-test',
          ],
        },
      },
      {
        say: 'A client email has a shape. The answer goes first. A busy reader should know what to do after two sentences.',
        board: {
          title: 'The shape of a client email',
          lines: [
            '1. The bottom line and the recommendation',
            '2. What you measured, against the standard',
            '3. The fix, a rough cost, and what it will not fix',
            '4. The next step and who does it',
          ],
        },
      },
      { say: 'Use the plain word next to the technical one: “echo, measured as reverberation time.” Give numbers, but say what they mean for teachers.' },
      {
        check: {
          ask: 'Which opening line is best for the principal’s email?',
          replies: [
            'Per ANSI/ASA S12.60-2010, the T60 at 500 Hz exceeded criteria by 0.5 s.',
            'Room 14 has too much echo for clear teaching; I recommend new ceiling tiles this summer.',
            'Thank you for the opportunity to visit your lovely school last Tuesday.',
          ],
          right: 1,
          why: 'It gives the problem and the action in plain words. The standard and the numbers come next, as evidence. Thanks can close the email.',
        },
      },
      {
        say: 'The tools behind the report have common names you will see in job ads.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'Class 1 sound level meter (IEC 61672-1) + calibrator',
            'Room EQ Wizard (free) for impulse responses',
            'ODEON, CATT-Acoustic, EASE: room modeling',
            'A spreadsheet: Sabine by band, every surface',
            'CAD drawings marked with where products go',
          ],
        },
      },
      { say: 'A client cannot buy sabins. They buy panels and tiles. So turn your absorption into a count, and always round up.' },
      { say: 'Here is a music practice room that needs 13 more square-meter sabins at 500 Hz to reach its target.' },
      {
        solve: {
          title: 'How many panels?',
          prompt: 'A practice room needs 13 m² sabins more absorption at 500 Hz. Each fabric panel is 1.2 m × 0.6 m with α = 0.90 at 500 Hz, mounted on bare painted wall (α 0.05 — ignore what it covers). How many whole panels must be ordered?',
          answer: 21,
          accept: ['21 panels'],
          hints: [
            'One panel adds 1.2 × 0.6 × 0.90 = 0.648 m² sabins.',
            '13 / 0.648 = 20.06. You cannot order part of a panel, and 20 falls short.',
          ],
          solution: 'One panel: 0.72 m² × 0.90 = 0.648 m² sabins. 13 / 0.648 = 20.06, so 20 panels give only 12.96. Order 21. (Counting the wall it covers, each panel gains 0.72 × 0.85 = 0.612, and 22 would be needed — say which you assumed.)',
          after: 'Twenty-one, and you say why in the report. Rounding down is how a room ends up just missing its target.',
        },
      },
      { say: 'Now write Room 14’s email yourself, at your writing desk.' },
      { say: 'Keep it short. If the principal has to scroll, the important line is lost. Two or three short paragraphs carry everything here.' },
      {
        code: {
          title: 'The email to the principal',
          kind: 'write',
          prompt: 'Write the email to the principal about Room 14: the bottom line first, the numbers against the 0.6 s limit, your recommendation, and what it will not fix. A greeting, two or three short paragraphs, and a sign-off.',
          starter: 'Hi,\n\nThe T60 was bad.',
          tests: [
            { name: 'between 80 and 180 words', words: [80, 180] },
            { name: 'three to five paragraphs, greeting and sign-off included', paragraphs: [3, 5] },
            { name: 'names the 0.6 second limit', uses: '0\\.6' },
            { name: 'gives the measured 1.1 seconds', uses: '1\\.1' },
            { name: 'makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'says what it will not fix (the noise or HVAC)', uses: 'heat pump|HVAC|ventilation|background', flags: 'i' },
            { name: 'promises nothing it cannot keep', lacks: 'guarantee|100%|completely silent', flags: 'i' },
          ],
          hints: [
            'Start with one sentence of the problem in plain words and one of what you recommend.',
            'Then: “I measured an echo time of 1.1 seconds; the national classroom standard asks for 0.6 or less.” Then say the heat pump noise needs the mechanical engineer.',
          ],
          solution: 'Dear Ms. Alvarez,\n\nRoom 14 has too much echo for clear teaching, and I recommend replacing its ceiling tiles this summer with high-absorption tile (NRC 0.85 or better).\n\nOn my visit the echo, measured as reverberation time, averaged 1.1 seconds. The U.S. classroom standard, ANSI/ASA S12.60, asks for 0.6 seconds or less in a room this size. New tile over the whole ceiling should bring it to about 0.4 seconds.\n\nThe new ceiling will lower the noise of the heat pump above it by only a few decibels; it measured 41 dBA against a 35 dBA limit. That needs your mechanical engineer, and I am glad to work with them. I will re-test the room once the work is done.\n\nBest regards,\nJordan Lee',
          review: 'The answer comes first in plain words; the numbers are given against the standard; the limits of the fix are honest; a next step is named.',
          after: 'That is an email a principal can forward to her facilities manager as it stands.',
        },
      },
      {
        say: 'Then the handoff. The fix becomes a specification, the contractor submits the product, you check it, it goes in, and you test again.',
        board: {
          title: 'After the email',
          lines: [
            'Specification: product, band data, area',
            'Submittal review: is that the product asked for?',
            'Installation, then a re-test',
            'Close-out letter with before and after numbers',
          ],
        },
      },
      {
        check: {
          ask: 'After the new ceiling, Room 14 re-tests at T60 = 0.58 s. What does your close-out letter say?',
          replies: [
            'Reverberation now meets the 0.6 s limit; the background noise is still open',
            'The room now fully meets the standard',
            'Nothing — once installed, no letter is needed',
          ],
          right: 0,
          why: 'Report what was shown: reverberation now passes. The 35 dBA background is a separate requirement, still open, so you cannot say the whole standard is met.',
        },
      },
      { say: 'Attach the evidence, not in the email body: the data, the standard’s clause and a marked-up plan. Readers who want detail can open them.' },
      { say: 'A re-test is the only real proof. Predictions are good, but rooms surprise you: a contractor swaps a product, or leaves a tile out.' },
      { say: 'One more professional habit: client data is confidential. Ask before you put a client’s room, photos or name in your portfolio.' },
      { pause: 'Questions on reports or handoffs? Next is unit 4, where you run a project of your own from start to finish.' },
      { say: 'In unit 4 you will write a report like this one about a room of your own. Keep this email as your model.' },
      {
        explain: {
          ask: 'In your own words: why does the recommendation go first in a client email, and why do you re-test after the work?',
          look: ['reader', 'first', 'decide', 're-test', 'proof'],
          model: 'The reader is busy and must decide, so the answer and the action come first and the numbers follow as evidence. A re-test is the only proof the fix worked, because installs differ from plans.',
        },
      },
    ],
    recap: [
      'A client email puts the bottom line first, then numbers against the standard, the fix and its limits, and the next step.',
      'Turn sabins into whole products and always round up; say what you assumed.',
      'The handoff runs: specification, submittal review, install, re-test, close-out letter. Keep client data confidential.',
    ],
    words: [
      { term: 'specification', means: 'The written description of exactly what product and performance the contractor must supply' },
      { term: 'submittal', means: 'The product data a contractor sends for approval before installing' },
      { term: 'close-out letter', means: 'The final report of a job, with before-and-after results' },
      { term: 'Room EQ Wizard', means: 'Free software for measuring impulse responses, T60 and frequency response' },
    ],
    homework: {
      deed: 'Send a one-paragraph findings email about a room to a real person',
      how: 'Take the room from your lesson 9 site-visit sheet. Write a short email in today’s shape: bottom line first, your rough T60 and background numbers against the standard, one fix and what it will not fix, the next step. Send it to someone who uses that room (a roommate, a teacher, a club leader) and ask if it was clear. Save the email and the reply.',
    },
  },
  // ═════════════════════ Unit 4 · Your Project ═════════════════════
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acou302-13',
    title: 'Your project: plan a room to tune',
    minutes: 14,
    goals: [
      'Choose one real room and write a brief with clear acoustic targets',
      'Predict its reverberation before you touch it',
      'Plan the measurements, the budget and the safety rules',
    ],
    steps: [
      {
        say: 'Unit 4 is one project of your own, carried through four lessons: you will tune a real room in your home and prove it with measurements.',
        board: {
          title: 'Your project: tune one room',
          lines: [
            '13 · Plan it: brief, prediction, safety',
            '14 · Do it: measure the room as it is',
            '15 · Check and improve: treat it, measure again',
            '16 · Finish and show: report, résumé, next steps',
          ],
        },
      },
      { say: 'Good choices: a home office where calls sound echoey, a bedroom, a room where you practice an instrument or record a podcast.' },
      { say: 'Choose a room you are allowed to change. If you rent or live with family, ask before anything goes on a wall.' },
      {
        say: 'Every consulting job starts with a brief. Yours is one paragraph that answers these questions.',
        board: {
          title: 'The brief',
          lines: [
            'Which room, and what is it used for?',
            'What is wrong now, in plain words?',
            'Targets: T60 at 500 Hz, background in dBA',
            'Budget, deadline, and what you may change',
          ],
        },
      },
      { say: 'Set targets from the use, as in unit 1: about 0.3 to 0.5 s for calls, recording or a small studio. A bedroom wants quiet more than a short decay.' },
      {
        check: {
          ask: 'You are tuning a 35 m³ home office for video calls. Which target T60 at 500 Hz makes sense?',
          replies: ['About 0.4 s', 'About 1.5 s', 'About 2.0 s', 'As close to 0 s as possible'],
          right: 0,
          why: 'Calls and recording want a short decay, about 0.3 to 0.5 s. A room near 0 s feels oppressive and is not needed; 1.5 s would sound like a hall.',
        },
      },
      { say: 'Before you measure, predict. A prediction tells you what to expect and catches a bad measurement later. Work Sabine at 500 Hz, as in lesson 1.' },
      {
        solve: {
          title: 'Predict your room first',
          prompt: 'A home office is 4 m × 3.5 m × 2.5 m. Its surfaces add up to A = 7.5 m² sabins at 500 Hz. Predict its T60 at 500 Hz with Sabine’s formula, to two decimals.',
          answer: 0.75,
          tolerance: 0.02,
          unit: 's',
          hints: [
            'V = 4 × 3.5 × 2.5 = 35 m³.',
            'T60 = 0.161 × 35 / 7.5.',
          ],
          solution: 'V = 35 m³. T60 = 0.161 × 35 / 7.5 = 5.635 / 7.5 = 0.75 s. Nearly twice a 0.4 s target, so the room needs roughly twice its absorption.',
          after: 'Write that number in your brief. In lesson 15 you will compare it with what you measure.',
        },
      },
      {
        say: 'Plan how you will measure it, so the before and after can be compared fairly. Unit 2 taught why each of these matters.',
        board: {
          title: 'The measurement plan',
          lines: [
            'Free software: Room EQ Wizard, or Audacity',
            'A balloon pop, or a sweep through a speaker',
            'Three or more positions, a meter from walls',
            'Background level in dBA with a phone app',
            'Same positions and settings before and after',
          ],
        },
      },
      {
        say: 'Safety and permission are part of the plan, not an afterthought.',
        board: {
          title: 'Safety and permission',
          lines: [
            'Owner’s or landlord’s OK before any fixing',
            'No ladder work alone; no tools you are not trained on',
            'Mineral wool only with gloves, mask, eye protection',
            'Keep vents, heaters and exits clear',
            'Fabrics and panels rated for fire (Class A)',
          ],
        },
      },
      { say: 'Write down what you will NOT do too. A clear limit, like “no drilling”, saves an argument with a landlord later.' },
      { say: 'Start cheap. Most rooms improve a lot with what you already own: a rug, curtains, a full bookcase, a sofa, a heavy blanket.' },
      {
        check: {
          ask: 'You rent your apartment. What is the best first step to absorb sound?',
          replies: [
            'Glue foam squares to the ceiling',
            'Add a rug, heavy curtains and a filled bookcase',
            'Drill into the walls to hang heavy panels',
          ],
          right: 1,
          why: 'Soft furnishings are cheap, safe, removable and need no tools or landlord fight. Glue and drilling can cost your deposit and need permission first.',
        },
      },
      { say: 'Now write your brief at your writing desk. Use your own room’s numbers if you have them; the example numbers are fine for practice.' },
      {
        code: {
          title: 'Your project brief',
          kind: 'write',
          prompt: 'Write a one-paragraph brief for your room: what it is for and what is wrong, your target T60 and background, how you will measure before and after, your budget, and the permission or safety limits you will keep.',
          starter: 'I will fix my room so it sounds better.',
          tests: [
            { name: 'between 50 and 140 words', words: [50, 140] },
            { name: 'gives a target reverberation time', uses: 'T60|reverberation', flags: 'i' },
            { name: 'uses real numbers', count: '\\d', min: 3 },
            { name: 'says how you will measure', uses: 'measur', flags: 'i' },
            { name: 'names a budget', uses: '\\$|budget|cost', flags: 'i' },
            { name: 'names permission or safety', uses: 'permission|landlord|parent|safe', flags: 'i' },
          ],
          hints: [
            'One sentence each: the room and its use; what is wrong; the targets; how you will measure; budget and deadline; permission.',
            'For example: “My target is a T60 of 0.4 s at 500 Hz and a background under 35 dBA.”',
          ],
          solution: 'Project: tune my home office for video calls. The room is 4 m × 3.5 m × 2.5 m (35 m³) with a wood floor and bare walls, and my voice sounds echoey on calls. My target is a T60 of 0.4 s at 500 Hz and a background under 35 dBA. I will measure before and after at three positions with Room EQ Wizard, then add curtains, a rug and panels on a $150 budget, and finish in four weeks. My landlord has given permission for removable hooks only, and I will keep the vent and the door clear.',
          review: 'Clear use and problem, numeric targets, a fair before-and-after plan, a budget and the permission or safety limits.',
          after: 'That brief is your contract with yourself. Everything in the next three lessons should trace back to it.',
        },
      },
      { pause: 'Questions on the plan? It is easier to change it now than halfway through.' },
      { say: 'Homework is to make the brief real: your own room’s dimensions, surfaces and prediction. Bring them to lesson 14.' },
      {
        note: {
          prompt: 'Write your room’s target T60, your predicted T60, and the one safety or permission rule that matters most in your home.',
          example: 'Target 0.4 s at 500 Hz. Predicted 0.75 s. My landlord allows removable hooks only, so I will use curtains, a rug and freestanding panels.',
        },
      },
    ],
    recap: [
      'Your project: one real room, tuned and proven with before-and-after measurements, over four lessons.',
      'A brief names the use, the problem, targets for T60 and background, the budget and what you may change.',
      'Predict with Sabine before measuring, plan fair repeatable measurements, and get permission and keep safe first.',
    ],
    words: [
      { term: 'brief', means: 'A short statement of a project’s purpose, targets, budget and limits' },
      { term: 'target', means: 'The number the finished room must reach, such as T60 ≤ 0.4 s at 500 Hz' },
      { term: 'prediction', means: 'A calculated value made before measuring, used to check the measurement' },
      { term: 'Class A', means: 'The best U.S. flame-spread rating for interior finishes and acoustic products' },
    ],
    homework: {
      deed: 'Write your room project’s brief with real dimensions and a predicted T60',
      how: 'Choose your room and get permission if it is not only yours. Measure length, width and height; list each surface with its area and an alpha at 500 Hz (use lesson 1’s table or a data sheet). Predict T60 with Sabine. Write a one-paragraph brief: use, problem, target T60 and background, budget, deadline, permission and safety limits. Save it as the first page of a project folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acou302-14',
    title: 'Your project: measure the room as it is',
    minutes: 14,
    goals: [
      'Measure background noise and reverberation in your own room',
      'Average readings from several positions correctly',
      'Keep a measurement log another person could repeat',
    ],
    steps: [
      {
        say: 'Today is the “before.” Without it, nothing you do in lesson 15 can be proven. Measure the room exactly as it is now.',
        board: {
          title: 'Step 2: measure the room as it is',
          lines: [
            'Background level first',
            'Then the decay at three or more positions',
            'Average, and compare with your prediction',
            'Log everything',
          ],
        },
      },
      {
        say: 'Your kit is free or cheap. You do not need a lab; you need care.',
        board: {
          title: 'Your kit',
          lines: [
            'Laptop with Room EQ Wizard (free), or phone + Audacity',
            'A balloon or two flat boards to clap',
            'A tape measure and a phone meter app',
            'A notebook or spreadsheet for the log',
          ],
        },
      },
      { say: 'Background first. Shut the windows, switch off what you safely can, and read the level in dBA for a minute. Write the number and what was running.' },
      { say: 'Then the decay. Pop a balloon or play REW’s sweep at a moderate level. Stand the microphone at ear height, at least a meter from any wall.' },
      { say: 'Mind your ears. A balloon pop near your head is very loud: hold it at arm’s length, and keep a sweep at a comfortable level.' },
      {
        say: 'One position is not enough. A room is not the same everywhere, especially in the bass, so you average several spots.',
        board: {
          title: 'Positions',
          lines: [
            'Three or more mic positions, a meter or more apart',
            'Not in corners; at least a meter from walls',
            'Two source spots if you can',
            'Mark each spot with tape for lesson 15',
          ],
        },
      },
      {
        check: {
          ask: 'Why do you mark the measuring spots with tape?',
          replies: [
            'So the after-measurement uses the same spots, and the comparison is fair',
            'Because tape absorbs sound',
            'The software needs tape to work',
          ],
          right: 0,
          why: 'Readings change from place to place. Measuring at the same spots before and after means any change is the treatment, not the microphone moving.',
        },
      },
      { say: 'Let’s practice in the chamber first, with Teo, so you know what good data looks like.' },
      {
        lab: {
          title: 'A before-measurement, done right',
          at: 1,
          intro: 'At the reverberation chamber we will rehearse your home measurement: background, range, positions, and one mistake to avoid.',
          steps: [
            {
              do: 'Read the background for one minute',
              see: 'The meter settles at 35 dBA. You log it with the time and note that the ventilation was running.',
            },
            {
              do: 'Pop a balloon and read the peak',
              ask: 'The pop peaks at 95 dB over a 35 dB background. Is that enough range for a T30?',
              replies: ['Yes: 60 dB is more than the 45 dB a T30 needs', 'No: it needs 100 dB of range', 'Range does not matter'],
              right: 0,
              why: 'A T30 reads the fall from −5 to −35 dB, and that must stay well above the background: about 45 dB of clean decay. 60 dB is plenty.',
            },
            {
              do: 'Measure at four marked positions',
              see: 'The software reports 0.82, 0.78, 0.86 and 0.74 s at 500 Hz. The spread is normal; that is why you average.',
            },
            {
              do: 'Try one reading tucked into a corner',
              see: 'The corner reading shows a much louder, longer bass. Corners pile up low-frequency energy, so a corner position would bias your average.',
            },
          ],
          record: 'Write the four readings, the background and the range, laid out as you will log your own room.',
          after: 'Four honest positions, a clean range and a written log. That is a measurement you can defend.',
        },
      },
      { say: 'Done right at home, it takes about half an hour. Most of that is waiting for quiet: a passing car can spoil one decay, so just take it again.' },
      { say: 'Now average the four. Remember unit 2: T60 values are seconds, so a plain average is right here.' },
      {
        solve: {
          title: 'Average the positions',
          prompt: 'Four positions give T60 at 500 Hz of 0.82 s, 0.78 s, 0.86 s and 0.74 s. What is the room’s average T60, to two decimals?',
          answer: 0.8,
          tolerance: 0.005,
          unit: 's',
          accept: ['0.80'],
          hints: [
            'Add the four: 0.82 + 0.78 + 0.86 + 0.74.',
            'The sum is 3.20. Divide by 4.',
          ],
          solution: '(0.82 + 0.78 + 0.86 + 0.74) / 4 = 3.20 / 4 = 0.80 s. A plain mean, because these are times, not decibel levels.',
        },
      },
      {
        check: {
          ask: 'You predicted 0.75 s in lesson 13 and measured 0.80 s. What does that tell you?',
          replies: [
            'The prediction was good, within about 7%; the room behaves as Sabine expects',
            'The measurement must be wrong because it differs',
            'Sabine’s formula does not work in homes',
          ],
          right: 0,
          why: 'Within 10 to 20% is a good agreement for real rooms and rough alphas. A big gap would mean checking your alphas, volume or measurement.',
        },
      },
      {
        say: 'Finally, the log. Write it so someone else could stand in your room and repeat it.',
        board: {
          title: 'The measurement log',
          lines: [
            'Date, time, who measured, room state',
            'A sketch with source and mic spots',
            'Background, range and each reading, by band',
            'Software, settings and file names',
          ],
        },
      },
      { say: 'If you can, read the 125 Hz band too. Bass is where small rooms go wrong, and you will want it when you choose treatment.' },
      { say: 'Save the raw files with clear names, like “office-before-pos2.mdat”. You will want to open them again in lesson 16.' },
      { pause: 'Questions on measuring? If REW will not see your microphone, ask now — it is the most common snag.' },
      {
        explain: {
          ask: 'In your own words: what makes a before-measurement fair to compare with an after-measurement later?',
          look: ['same', 'positions', 'settings', 'background', 'log'],
          model: 'The same marked positions, the same software settings and source, a similar background with doors and windows the same, and a written log of it all. Then any change in T60 comes from the treatment.',
        },
      },
    ],
    recap: [
      'Measure the background first, then the decay with enough range: about 45 dB clean for a T30.',
      'Use three or more marked positions away from walls and corners, and average the T60 values plainly.',
      'Compare with your prediction, and keep a log another person could repeat.',
    ],
    words: [
      { term: 'noise floor', means: 'The background level a measurement cannot reach below' },
      { term: 'dynamic range', means: 'How far a test signal rises above the background, in dB' },
      { term: 'spatial average', means: 'An average of readings taken at several positions in a room' },
      { term: 'measurement log', means: 'A written record of how, where and when each reading was taken' },
    ],
    homework: {
      deed: 'Measure your project room’s background and T60 at three positions',
      how: 'Install Room EQ Wizard (free) on a laptop, or use Audacity with a phone recording. Mark three spots with tape, a meter from the walls. Read the background in dBA for a minute. Take a decay at each spot (a balloon at arm’s length or REW’s sweep at a moderate level) and read T60 or T30 at 500 Hz, and at 125 Hz if you can. Average, compare with your prediction, and save the log and files.',
      link: 'https://www.roomeqwizard.com/',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acou302-15',
    title: 'Your project: treat the room and measure again',
    minutes: 14,
    goals: [
      'Work out how much absorption your room needs to reach its target',
      'Choose and place treatment that works in the right bands',
      'Re-measure fairly and judge whether the target was met',
    ],
    steps: [
      {
        say: 'You have a brief, a prediction and a fair “before.” Today you close the gap to your target, then measure again the same way.',
        board: {
          title: 'Step 3: improve and re-measure',
          lines: [
            'How much absorption is missing?',
            'Which treatment, and where',
            'Flutter echo and the bass band',
            'The “after,” measured fairly',
          ],
        },
      },
      { say: 'The example room measured 0.80 s against a 0.4 s target. Use unit 3’s method: absorption needed, minus absorption now.' },
      {
        say: 'Work it from the measurement, not the prediction: the measured T60 already includes everything in the room.',
        board: {
          title: 'The gap',
          lines: [
            'A_now = 0.161 V / T60_measured',
            'A_target = 0.161 V / T60_target',
            'Add: A_target − A_now',
          ],
        },
      },
      {
        solve: {
          title: 'How much absorption to add?',
          prompt: 'Your home office is 35 m³. It measured T60 = 0.80 s at 500 Hz, and your target is 0.40 s. How many m² sabins must you add at 500 Hz? Answer to two decimals.',
          answer: 7.04,
          tolerance: 0.05,
          unit: 'm² sabins',
          hints: [
            'A_now = 0.161 × 35 / 0.80 = 7.04.',
            'A_target = 0.161 × 35 / 0.40 = 14.09. Subtract.',
          ],
          solution: 'A_now = 5.635 / 0.80 = 7.04 m². A_target = 5.635 / 0.40 = 14.09 m². Add 14.09 − 7.04 = 7.04 m² sabins: you must double the room’s absorption, as halving T60 always needs.',
          after: 'Double the absorption to halve the decay: the rule from unit 1 lab, now in your own room.',
        },
      },
      { say: 'About seven square-meter sabins. Here is how ordinary things add up at 500 Hz, counting what each one covers.' },
      {
        say: 'Rough gains at 500 Hz. Data sheets give better numbers for products you buy.',
        board: {
          title: 'Spending seven sabins',
          lines: [
            'Heavy curtains, 4 m² over glass: about +1.8',
            'Thick rug with a pad, 4 m² on wood: about +1.0',
            'Six 50 mm fabric panels, 0.72 m² each: about +3.7',
            'A sofa or upholstered chair: about +0.5 to 1',
            'Total: about 7 — the target',
          ],
        },
      },
      { say: 'Spread the treatment around the room rather than covering one wall. Absorption works on the whole sound field, and spreading it also tames echoes.' },
      {
        check: {
          ask: 'You clap between two bare, parallel walls and hear a fast buzzing ring. What is it, and what is the fix?',
          replies: [
            'Flutter echo; treat or break up one of the two parallel walls',
            'A broken speaker; replace it',
            'Normal reverberation; add more to the ceiling only',
          ],
          right: 0,
          why: 'Sound bouncing fast between two hard parallel surfaces makes flutter echo. A panel, a bookcase or curtains on one of the pair breaks the path.',
        },
      },
      { say: 'Panel the first reflection point, where your voice bounces off a side wall into the mic: a mirror slid along the wall shows it from the mic.' },
      { say: 'Let’s see a real before and after. Teo has one from a student’s room loaded on the mixing desk.' },
      {
        lab: {
          title: 'Before and after a room treatment',
          at: 2,
          intro: 'At the mixing desk: a student’s office, measured before and after curtains, a rug and six panels. Same spots, same settings.',
          steps: [
            {
              do: 'Play and plot the “before” impulse response',
              see: 'A long tail and a rapid zing in it: flutter echo between the bare side walls. The software reads T60 0.80 s at 500 Hz.',
            },
            {
              do: 'Play and plot the “after” response',
              see: 'The tail is shorter and the zing is gone. Your voice in the recording sounds closer, as if the mic moved nearer.',
            },
            {
              do: 'Predict the new T60 from the added absorption',
              ask: 'About 7.1 m² sabins were added to 7.04. With V = 35 m³, what T60 do you expect?',
              replies: ['About 0.40 s', 'About 0.80 s', 'About 0.10 s'],
              right: 0,
              why: 'A = 14.1, so T60 = 0.161 × 35 / 14.1 = 0.40 s. The software measures 0.41 s: the prediction holds.',
            },
            {
              do: 'Look at the 125 Hz band',
              see: 'Still about 0.7 s. Curtains and thin panels barely touch the bass, as unit 2 showed. Thicker corner absorbers would be the next step.',
            },
          ],
          record: 'Write the before and after T60 at 500 Hz and 125 Hz, and one sentence on why the bass barely changed.',
          after: 'The mid band met its target; the bass did not. That honest split is exactly what goes in the report.',
        },
      },
      { say: 'If the bass is still long and it bothers you, a thick panel spaced off the wall in a corner helps most. If not, note it and move on.' },
      {
        say: 'For the “after” to mean anything, keep it the same as the “before” in every way but the treatment.',
        board: {
          title: 'A fair before and after',
          lines: [
            'Same taped positions and source spots',
            'Same software, signal and volume',
            'Doors and windows as before',
            'Similar background (same time of day)',
          ],
        },
      },
      {
        check: {
          ask: 'For the after-test you measure only in the middle of the room, where it sounds best. Is the comparison fair?',
          replies: [
            'No: use the same positions as before, or the change may come from moving the mic',
            'Yes: the middle is always correct',
          ],
          right: 0,
          why: 'Picking the best-sounding spot flatters the result. Same positions, same settings: then the difference is the treatment, and you can say so honestly.',
        },
      },
      { say: 'Missed the target by a little? Add a bit more, or accept a near miss and explain it. Both are professional; hiding it is not.' },
      { say: 'Keep your receipts and a photo of each change. Next lesson they go into your report, with what each step cost.' },
      { pause: 'Questions on treatment or the re-test? Bring your own numbers if you have them.' },
      {
        note: {
          prompt: 'Write your room’s before and after T60 (or your plan for it), what you added, and whether you met the target.',
          example: 'Before 0.80 s, after 0.41 s at 500 Hz, target 0.40 — met. Added curtains, a rug and six panels for $140. 125 Hz still 0.7 s.',
        },
      },
    ],
    recap: [
      'Absorption to add = 0.161 V / T60_target − 0.161 V / T60_measured. Halving T60 needs double the absorption.',
      'Spread soft treatment around; break up flutter between parallel walls; bass needs thick or corner absorbers.',
      'Re-measure at the same spots with the same settings, and report a near miss honestly.',
    ],
    words: [
      { term: 'flutter echo', means: 'A fast buzzing repeat between two hard parallel surfaces' },
      { term: 'first reflection point', means: 'The spot on a wall that bounces sound from a source straight to a listener or microphone' },
      { term: 'room treatment', means: 'Absorbers and diffusers added to change how a room sounds' },
      { term: 'after-measurement', means: 'The re-test, made the same way as the before, that proves a change worked' },
    ],
    homework: {
      deed: 'Treat your project room, then re-measure at the same three spots',
      how: 'Work out how much absorption you need from your measured T60. Add treatment safely and with permission: curtains, a rug, a bookcase, freestanding or removable panels (no ladder work alone, no cutting mineral wool without gloves, mask and eye protection). Keep vents and exits clear. Then re-measure at your taped spots with the same settings. Log before, after, cost and photos.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acou302-16',
    title: 'Your project: report it and show it',
    minutes: 13,
    goals: [
      'Write a one-page report of your room project',
      'Name the project on a résumé, in a portfolio and in an interview',
      'Choose what to learn next in acoustics',
    ],
    steps: [
      {
        say: 'The last step: finish and show. A project counts when someone else can see it and understand it in a minute.',
        board: {
          title: 'Step 4: finish and show',
          lines: [
            'A one-page report',
            'A line for your résumé',
            'A story for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Your report has the same bones as unit 3’s client email, with room for your data.',
        board: {
          title: 'The one-page report',
          lines: [
            'The brief: room, use, problem, targets',
            'Before: background and T60 by band',
            'What you did, where, and what it cost',
            'After: a before-and-after table and plot',
            'What met the target, what did not, what next',
          ],
        },
      },
      { say: 'A small table by band, before and after, says more than a paragraph. Add the two decay plots from Room EQ Wizard side by side.' },
      { say: 'Lead with the result in numbers. “Cut by about half” is a good phrase, but work out the real percentage first.' },
      {
        solve: {
          title: 'The headline number',
          prompt: 'Your room went from T60 = 0.80 s to 0.41 s at 500 Hz. By what percentage did the reverberation time fall? Answer to one decimal.',
          answer: 48.8,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'The fall is 0.80 − 0.41 = 0.39 s.',
            'Divide 0.39 by the starting 0.80, then multiply by 100.',
          ],
          solution: '(0.80 − 0.41) / 0.80 = 0.39 / 0.80 = 0.4875, about 48.8%. “Nearly halved” is honest; “cut by 50%” would round it the flattering way.',
        },
      },
      {
        check: {
          ask: 'You measured background with a phone app. How do you state it in your report?',
          replies: [
            'As an exact certified level, to one decimal',
            'As an approximate level from a phone app, likely within a few dB',
            'Leave it out entirely so no one asks',
          ],
          right: 1,
          why: 'Say what the tool is and how far to trust it. Honest limits make the rest of the report more believable, not less.',
        },
      },
      {
        say: 'Then name it for an employer. A résumé line is an action verb, what you did, and a number.',
        board: {
          title: 'Naming your project',
          lines: [
            'Résumé: verb + what + number',
            'Portfolio: the one-pager, photos, plots',
            'Interview: situation, task, action, result',
            'Ask before showing anyone else’s room or data',
          ],
        },
      },
      { say: 'Write your résumé line now, at your writing desk.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your room project: start with an action verb, say what you did and give the measured result as numbers.',
          starter: 'Did a project about sound in my room.',
          tests: [
            { name: 'between 12 and 40 words', words: [12, 40] },
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'starts with a strong action verb', uses: '^(Measured|Reduced|Cut|Designed|Improved|Tuned|Treated|Planned|Led)\\b' },
            { name: 'names reverberation or T60', uses: 'T60|reverberation|echo', flags: 'i' },
            { name: 'gives at least two numbers', count: '\\d+(\\.\\d+)?', min: 2 },
          ],
          hints: [
            'Begin with a verb such as “Measured” or “Reduced”.',
            'For example: “Measured and treated a 35 m³ home office, cutting reverberation time from 0.80 s to 0.41 s for $140.”',
          ],
          solution: 'Measured and treated a 35 m³ home office, cutting its reverberation time (T60) from 0.80 s to 0.41 s with $140 of curtains, a rug and six panels.',
          review: 'An action verb first, a concrete thing done, and the measured before-and-after numbers.',
          after: 'That line would make an acoustics firm want to ask you about it. Which is the point.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, what you did, the result — and one thing that went wrong and what you learned.' },
      { say: 'The bass that did not move is a good story. It shows you measured honestly and understand why thin absorbers miss it.' },
      {
        say: 'What next? Here is where this road goes.',
        board: {
          title: 'What to learn next',
          lines: [
            'ACOU 303: microphones, speakers, digital audio',
            'Acoustical Society of America: student membership',
            'INCE-USA: noise control and board certification',
            'Modeling software: ODEON or CATT-Acoustic demos',
            'Jobs: consultant, field test technician, audio',
          ],
        },
      },
      { say: 'Acoustic consultants usually hold an engineering or physics degree, and many earn an engineering license. Your project is a real first step.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Interested in acoustics and room sound.',
            'Responsible for various acoustic improvements in a home setting.',
            'Reduced a home office’s reverberation time from 0.80 s to 0.41 s on a $140 budget.',
          ],
          right: 2,
          why: 'It starts with an action, names a real result in numbers, and hints at method. The others say nothing a reader can check.',
        },
      },
      { say: 'Share it: send the one-pager to the person who uses the room, or post it with your plots. Feedback makes the next report better.' },
      { pause: 'Questions about the report, résumés or careers? This is the last lesson, so ask anything.' },
      { say: 'You have done a consultant’s whole job: brief, prediction, measurement, treatment, re-test and report. Well done. Go and listen to rooms.' },
      {
        explain: {
          ask: 'In your own words: how would you describe your room project to an interviewer in under a minute?',
          look: ['measured', 'target', 'treatment', 'result', 'learned'],
          model: 'My office echoed on calls. I set a 0.4 s target, predicted and measured 0.80 s, added curtains, a rug and panels on a budget, and re-measured 0.41 s. The bass stayed long, which taught me thin absorbers miss low frequencies.',
        },
      },
    ],
    recap: [
      'A one-page report: the brief, before, what you did and its cost, after in a table and plot, and what is left.',
      'State your tools’ limits honestly, and round results the honest way.',
      'Résumé: verb + what + number. Interview: situation, task, action, result, and a lesson learned.',
      'Next: ACOU 303, the Acoustical Society of America, INCE-USA, and modeling software.',
    ],
    words: [
      { term: 'portfolio', means: 'A collection of your finished work that shows what you can do' },
      { term: 'STAR', means: 'Situation, task, action, result: a way to tell a project story in an interview' },
      { term: 'INCE-USA', means: 'The Institute of Noise Control Engineering of the USA, which offers board certification' },
      { term: 'ASA', means: 'The Acoustical Society of America, the main professional society for acoustics in the U.S.' },
    ],
    homework: {
      deed: 'Finish your room project’s one-page report and résumé line',
      how: 'Make one page: the brief, before numbers, what you did with photos and cost, a before-and-after table by band and the two decay plots, and what is left to do. Write a résumé bullet and a one-minute interview story. Send the page to the person who uses the room or a friend and ask what was unclear. Save it in your portfolio folder.',
      link: 'https://acousticalsociety.org/',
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
  {
    ask: 'A room has T60 = 0.6 s at 1 kHz but 1.4 s at 125 Hz. Which treatment best fixes it without making the highs dead?',
    replies: ['Thick or membrane absorbers in the corners', 'More 25 mm foam on the walls', 'A second glass window', 'A harder floor'],
    right: 0,
    why: 'The problem is the bass band. Thin foam absorbs mainly mid and high frequencies; thick, spaced or membrane absorbers in corners work low.',
  },
  {
    ask: 'A 10 m² wall of TL 50 dB holds a 2 m² window of TL 30 dB. About what is the composite TL?',
    replies: ['40 dB', '48 dB', '37 dB', '30 dB'],
    right: 2,
    why: 'τ: 8 × 10^−5 + 2 × 10^−3 = 0.00208, over 10 m² = 0.000208. TL = 10 log10(1/0.000208) ≈ 36.8 dB. The window carries almost all the energy.',
  },
  {
    ask: 'Two leaves of 10 kg/m² each are separated by a 90 mm air gap. About what is the mass-air-mass resonance, f0 ≈ 60 √((m1 + m2)/(m1 m2 d))?',
    replies: ['9 Hz', '89 Hz', '300 Hz', '890 Hz'],
    right: 1,
    why: '(10 + 10) / (10 × 10 × 0.09) = 2.22; √2.22 = 1.49; × 60 ≈ 89 Hz. A wider gap or heavier leaves would push it lower.',
  },
  {
    ask: 'A machine reads 75 dB with it running and 70 dB with it off. What is the machine alone?',
    replies: ['5 dB', '75 dB', '72 dB', '73.4 dB'],
    right: 3,
    why: '10 log10(10^7.5 − 10^7) = 10 log10(2.16 × 10^7) = 73.4 dB. The 5 dB difference is in the 3–10 dB range, so the correction is needed.',
  },
  {
    ask: 'Noise is measured at two seats: 60 dBA and 70 dBA. What is their energy-average level?',
    replies: ['67.4 dBA', '65.0 dBA', '70.0 dBA', '130 dBA'],
    right: 0,
    why: '(10^6 + 10^7) / 2 = 5.5 × 10^6, and 10 log10 of that is 67.4 dBA. Levels average by energy, so the louder seat dominates.',
  },
  {
    ask: 'Under ANSI/ASA S12.60 Part 1, what reverberation limit applies to a core classroom of 200 m³?',
    replies: ['0.3 s', '1.0 s', '0.6 s', '1.5 s'],
    right: 2,
    why: 'Core learning spaces up to 283 m³ (10,000 ft³) are held to T60 ≤ 0.6 s, with background noise ≤ 35 dBA.',
  },
  {
    ask: 'A field test gives L1 = 95 dB, L2 = 48 dB, a 12 m² wall and A2 = 10 m² sabins. What is the apparent TL in that band?',
    replies: ['47 dB', '47.8 dB', '57 dB', '143 dB'],
    right: 1,
    why: 'ATL = L1 − L2 + 10 log10(S / A2) = 47 + 10 log10(1.2) = 47.8 dB.',
  },
  {
    ask: 'By the NIOSH recommendation (85 dBA for 8 hours, 3 dB exchange rate), how long may a worker be exposed to 91 dBA each day?',
    replies: ['2 hours', '4 hours', '6 hours', '8 hours'],
    right: 0,
    why: '91 is 6 dB over 85: two halvings of 8 hours gives 2 hours. OSHA’s legal limit, with a 5 dB exchange, is less strict.',
  },
  {
    ask: 'A home office of 35 m³ measures T60 = 0.80 s. About how much absorption must be added to reach 0.40 s?',
    replies: ['About 0.4 m² sabins', 'About 14 m² sabins', 'About 28 m² sabins', 'About 7 m² sabins'],
    right: 3,
    why: 'A now = 0.161 × 35 / 0.80 = 7.04; A target = 0.161 × 35 / 0.40 = 14.09. Add about 7.04: halving T60 doubles the absorption.',
  },
  {
    ask: 'You treat a room and re-test it. What makes the before-and-after comparison fair?',
    replies: [
      'Measuring after only in the best-sounding spot',
      'Using different software to double-check',
      'The same marked positions, settings and room conditions both times',
      'Measuring the after on a louder day',
    ],
    right: 2,
    why: 'Only one thing should change between the two tests: the treatment. Same spots, settings, doors and windows make the difference honest.',
  },
];
