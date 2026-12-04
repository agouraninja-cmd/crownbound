// PHYS 201 — Waves, Light & Heat. Professor Caleb Osterhaus, the Tide Room (the Hall of
// Mathematics & Physics). Oscillations and waves; sound, interference and resonance;
// reflection, refraction and lenses; heat, temperature and the laws of thermodynamics —
// the introductory course as it is taught today, algebra and a little trig, no calculus.
// SI units. Its stations: 0 the demonstration table (ray box, glass block, lenses, the
// calorimeter), 1 the dynamics track (the spring cart), 2 the ripple tank. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'phys201-1',
    title: 'Oscillations and waves',
    minutes: 13,
    goals: [
      'Describe an oscillation with period, frequency and amplitude',
      'Use the pendulum and spring formulas to find a period',
      'Use v = fλ to relate wave speed, frequency and wavelength',
    ],
    steps: [
      {
        say: "Welcome to the Tide Room. I learned waves on the open sea, so this term starts with the simplest thing there is: something going back and forth.",
        board: {
          title: 'PHYS 201 · Lesson 1: Oscillations and waves',
          lines: [
            'Period, frequency and amplitude',
            'Two natural clocks: the pendulum and the spring',
            'What a wave is, and what it carries',
            'v = f λ: the one equation every wave obeys',
          ],
        },
      },
      { say: 'Picture a child on a swing. Out, back, out, back. Anything that repeats its motion like that is an oscillation, and the swing is a good one.' },
      {
        say: "Three numbers describe it. Period: time for one cycle. Frequency: cycles per second. Amplitude: the biggest distance from rest.",
        board: {
          title: 'Describing an oscillation',
          lines: [
            'Period T: seconds for one full cycle',
            'Frequency f = 1 ÷ T: cycles per second, in hertz (Hz)',
            'Amplitude A: largest displacement from equilibrium',
            'Example: T = 0.25 s means f = 4 Hz',
          ],
        },
      },
      { say: "Why does it come back? A restoring force points toward the middle. If it grows with displacement, the motion is called simple harmonic." },
      { say: 'A spring does exactly that. Stretch it twice as far and it pulls back twice as hard. A pendulum does it too, as long as the swings stay small.' },
      {
        say: 'Here are the two formulas for the period. Notice what is missing from both: the amplitude. A bigger swing is faster, so it takes the same time.',
        board: {
          title: 'Two natural clocks',
          lines: [
            'Pendulum (small swings): T = 2π √(L ÷ g)',
            'Mass on a spring: T = 2π √(m ÷ k)',
            'L = length, g = 9.8 m/s², m = mass, k = spring stiffness',
            'No amplitude in either. A heavier pendulum bob: same T',
          ],
        },
      },
      { say: 'Try one. A pendulum 1.0 meter long: T = 2π √(1.0 ÷ 9.8) = 2.0 seconds. Galileo is said to have timed swings of a lamp like this against his own pulse.' },
      { say: 'Pendulums kept time for centuries. Christiaan Huygens built the first pendulum clock in 1656, and it beat the clocks before it by a wide margin.' },
      {
        check: {
          ask: 'You make a pendulum four times as long. What happens to its period?',
          replies: ['It stays the same', 'It doubles', 'It becomes four times longer', 'It halves'],
          right: 1,
          why: 'T depends on the square root of L. Four times the length gives √4 = 2 times the period. The square root is what makes the change gentler than you might guess.',
        },
      },
      {
        lab: {
          title: 'The spring cart',
          at: 1,
          intro: 'Come over to the dynamics track. Ingrid has a cart held between two springs. We will time it and see what the period really depends on.',
          steps: [
            {
              do: 'Pull the cart 5 cm, release it, and time ten cycles',
              see: 'Ten cycles take 8.0 seconds on the stopwatch. One cycle, the period, is 0.80 seconds. Timing ten and dividing keeps your reaction time from mattering much.',
            },
            {
              do: 'Pull the cart 10 cm and time ten cycles again',
              ask: 'The cart now travels twice as far each swing. What do you read for ten cycles?',
              replies: ['About 4 s, since it moves faster', 'About 8 s, the same as before', 'About 16 s, since it goes farther'],
              right: 1,
              why: 'The restoring force grows with the stretch, so the cart goes faster in just the right proportion. The period does not depend on amplitude. That is the signature of simple harmonic motion.',
            },
            {
              do: 'Clamp a second, identical cart on top, doubling the mass',
              see: 'Ten cycles now take about 11.3 seconds, a period of 1.13 s. That is 0.80 times 1.41, close to the square root of two.',
            },
            {
              do: 'Predict: what mass would give a period of 1.60 s?',
              ask: 'The period doubled from 0.80 s to 1.60 s. How many times the original mass is that?',
              replies: ['Two times', 'Four times', 'Eight times'],
              right: 1,
              why: 'T goes as the square root of m. To double the period you need four times the mass, just as four times the length doubled the pendulum.',
            },
          ],
          record: 'In your own words: what changed the period of the cart, and what did not?',
          after: 'Mass and stiffness set the rhythm. How far you pull sets only how big the swing is. Engineers use that fact in every clock and sensor.',
        },
      },
      {
        say: "Now waves. A wave is a disturbance that travels and carries energy, not material. A cork on a lake bobs while the ripple moves past.",
        board: {
          title: 'Waves',
          lines: [
            'A wave carries energy, not matter',
            'Transverse: motion at right angles to travel (a rope, light)',
            'Longitudinal: motion along travel (sound, a slinky push)',
            'Wavelength λ: crest to next crest, in meters',
          ],
        },
      },
      {
        say: "Count the crests passing a post each second: that is the frequency. Multiply by the distance between crests and you have the speed.",
        board: {
          title: 'The wave equation',
          lines: [
            'v = f λ   (speed = frequency × wavelength)',
            'Source sets f. The medium sets v.',
            'Crossing into a new medium: f stays, v and λ change',
            'Example: f = 5.0 Hz, λ = 0.30 m, so v = 1.5 m/s',
          ],
        },
      },
      { say: "On a stretched string, speed is the square root of tension over mass per length. Tighten a guitar string and the pitch rises." },
      {
        check: {
          ask: 'A wave keeps the same frequency but moves into a medium where its speed is cut in half. What happens to its wavelength?',
          replies: ['It doubles', 'It stays the same', 'It is cut in half', 'It quadruples'],
          right: 2,
          why: 'The frequency is fixed by the source. From v = fλ, if v halves and f is the same, λ must halve too. This is why waves bunch up as they enter shallow water.',
        },
      },
      {
        solve: {
          title: 'Build a seconds pendulum',
          prompt: 'How long must a pendulum be to have a period of exactly 2.00 s, so that each swing across takes one second? Use T = 2π√(L ÷ g) with g = 9.80 m/s². Answer in meters.',
          answer: 0.993,
          tolerance: 0.02,
          unit: 'm',
          hints: [
            'Solve for L first. Square both sides: T² = 4π² L ÷ g, so L = g T² ÷ (4π²).',
            'T² = 4.00 and 4π² = 39.48. So L = 9.80 × 4.00 ÷ 39.48.',
          ],
          solution: 'L = g T² ÷ (4π²) = 9.80 × (2.00)² ÷ 39.48 = 39.2 ÷ 39.48 = 0.993 m, about 0.99 m. That is why a seconds pendulum is just under a meter long.',
          after: 'Almost exactly a meter. People once proposed defining the meter this way, before it was tied to light.',
        },
      },
      {
        solve: {
          title: 'Ocean swell',
          prompt: 'Crests of an ocean swell are 40 m apart, and one crest passes a buoy every 5.0 seconds. How fast are the waves moving, in m/s?',
          answer: 8,
          tolerance: 0.1,
          unit: 'm/s',
          hints: [
            'The period is 5.0 s, so the frequency is f = 1 ÷ T = 0.20 Hz.',
            'v = f λ = 0.20 × 40.',
          ],
          solution: 'f = 1 ÷ 5.0 s = 0.20 Hz. v = f λ = 0.20 × 40 m = 8.0 m/s, about 18 mph. You can also say it directly: one wavelength every period, 40 m ÷ 5.0 s.',
          after: 'At sea, a long gap between crests meant a swell born in a distant storm.',
        },
      },
      { say: 'Everything in this course is a wave of some kind: sound, light, ripples, even earthquakes. The same equation, v = fλ, runs through all of them.' },
      {
        explain: {
          ask: 'In your own words: when a wave passes a floating cork, what moves along with the wave and what does not?',
          look: ['energy', 'wave', 'cork', 'matter', 'up'],
          model: 'The wave carries energy and the pattern along. The cork only bobs up and down in place, so the water itself does not travel with the wave.',
        },
      },
      { pause: PAUSE },
      { say: 'Back and forth, and the wave that spreads from it. Next lesson we ask what happens when two waves meet, and why a singer can break a glass.' },
    ],
    recap: [
      'An oscillation has a period T, a frequency f = 1/T and an amplitude. In simple harmonic motion the period does not depend on amplitude.',
      'A pendulum has T = 2π√(L/g) and a spring has T = 2π√(m/k). Four times the length or mass doubles the period.',
      'A wave carries energy without carrying matter. It may be transverse or longitudinal.',
      'Every wave obeys v = fλ. The source sets f, the medium sets v, and a change of medium changes λ.',
    ],
    words: [
      { term: 'period', means: 'the time for one complete cycle of an oscillation, in seconds' },
      { term: 'frequency', means: 'cycles per second, f = 1/T, measured in hertz (Hz)' },
      { term: 'amplitude', means: 'the greatest displacement from the equilibrium position' },
      { term: 'simple harmonic motion', means: 'oscillation under a restoring force proportional to displacement' },
      { term: 'wavelength', means: 'the distance from one crest of a wave to the next, in meters' },
      { term: 'transverse wave', means: 'a wave whose motion is at right angles to the direction it travels' },
      { term: 'longitudinal wave', means: 'a wave whose motion is along the direction it travels' },
    ],
    homework: {
      deed: 'Time a homemade pendulum at two lengths and compare with the formula',
      how: 'Tie a washer or nut to a string. Hang it from a doorframe with a length of 25 cm to the center of the weight. Time 20 swings (back and forth each counts as one) with a phone stopwatch and divide by 20. Repeat at 100 cm. Compute T = 2π√(L/9.8) for each and see how close you got. The longer one should take twice as long.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'phys201-2',
    title: 'Sound, interference and resonance',
    minutes: 14,
    goals: [
      'State the speed of sound and what pitch and loudness mean',
      'Predict constructive and destructive interference from a path difference',
      'Find the notes a string or a pipe will resonate at',
    ],
    steps: [
      {
        say: "Last time: the wave equation. Today we use it on sound, then let two waves meet. That explains music and noise-cancelling headphones.",
        board: {
          title: 'PHYS 201 · Lesson 2: Sound and interference',
          lines: [
            'Sound: speed, pitch, loudness',
            'Interference: waves adding up',
            'Beats and the Doppler effect',
            'Standing waves and resonance',
          ],
        },
      },
      { say: "Sound is a longitudinal wave. A speaker cone squeezes air together and pulls it apart, and the squeezes travel outward. No air, no sound." },
      {
        say: 'How fast? In air at 20 degrees Celsius, about 343 meters per second. It is faster in denser, stiffer materials like water and steel.',
        board: {
          title: 'Facts about sound',
          lines: [
            'Air at 20 °C: v ≈ 343 m/s (about 770 mph)',
            'Water ≈ 1480 m/s. Steel ≈ 5000 to 6000 m/s',
            'Pitch is frequency. Hearing spans about 20 Hz to 20 kHz',
            'Middle C is about 262 Hz; concert A is 440 Hz',
          ],
        },
      },
      { say: "A trick: count seconds between a lightning flash and its thunder. Sound covers about a kilometer in three seconds, so nine seconds is three km." },
      {
        say: 'Loudness is measured in decibels, a logarithmic scale. Every 10 decibels is ten times the sound intensity. Three decibels is about double.',
        board: {
          title: 'The decibel scale',
          lines: [
            '+10 dB = 10 × the intensity. +3 dB ≈ 2 ×',
            'Quiet room ≈ 30 dB. Conversation ≈ 60 dB',
            'Heavy traffic ≈ 80 dB',
            'In the U.S., long exposure at 85 dB or more can damage hearing',
          ],
        },
      },
      {
        check: {
          ask: 'One machine makes 80 dB. You switch on nine more identical machines, ten in all. About how loud is the room now?',
          replies: ['About 800 dB', 'About 90 dB', 'About 83 dB', 'About 160 dB'],
          right: 1,
          why: 'Ten machines put out ten times the intensity of one, and ten times is +10 dB. Decibels are logarithmic, so loudness numbers do not simply multiply or add by machine.',
        },
      },
      { say: "Now the central idea. When two waves overlap, you add them point by point. That is superposition, and afterward they pass through each other." },
      {
        say: 'Two identical sources, such as two speakers, are the clearest case. At any spot, what matters is the difference in the distances to the two sources.',
        board: {
          title: 'Interference from two sources',
          lines: [
            'Constructive (louder): path difference = 0, λ, 2λ, ...',
            'Destructive (quiet): path difference = ½λ, 1½λ, ...',
            'Crest meets crest: sum is bigger',
            'Crest meets trough: they cancel',
          ],
        },
      },
      {
        lab: {
          title: 'Two dippers in the ripple tank',
          at: 2,
          intro: 'Come over to the ripple tank. Dev has two dippers tapping the water at the same frequency. We can see interference with our own eyes.',
          steps: [
            {
              do: 'Switch on one dipper and watch the rings',
              see: 'Circular ripples spread out evenly. Dev counts a wavelength of about 1.0 cm by looking at the stroboscope pattern frozen on the screen.',
            },
            {
              do: 'Switch on the second dipper, 4 cm from the first',
              see: 'Lines of strong, bright ripples fan out from between the dippers. Between them are calm lines where the water hardly moves. The pattern holds still.',
            },
            {
              do: 'Pick a calm point and measure its distances to the dippers',
              ask: 'The point is 3.0 cm from one dipper and 4.5 cm from the other. The wavelength is 1.0 cm. What does that path difference say?',
              replies: ['Constructive: a whole number of wavelengths', 'Destructive: one and a half wavelengths', 'Nothing: the path difference is not what matters'],
              right: 1,
              why: 'The path difference is 4.5 − 3.0 = 1.5 cm, which is 1.5 wavelengths. A half-odd number of wavelengths puts crest on trough, so the water stays calm.',
            },
            {
              do: 'Raise the frequency so the wavelength shortens',
              see: 'The calm and busy lines crowd closer together and more of them appear. Shorter wavelength means the same path difference spans more wavelengths.',
            },
          ],
          record: 'In your own words: why are there calm lines even though both dippers are always moving?',
          after: 'Two sources can add up to nothing. Light does exactly this too, and that is how we first knew light was a wave.',
        },
      },
      { say: 'Noise-cancelling headphones use it on purpose. A microphone hears the noise, and the headphone plays the same wave upside down, so crest meets trough.' },
      {
        say: 'Two tones that differ only slightly make the volume pulse. Those are beats, at the difference in frequency: 440 and 444 Hz give 4 beats a second.',
      },
      { say: 'Piano tuners listen for beats. When the pulsing slows and stops, the two strings match.' },
      {
        say: "Next, a wave trapped in a space. It reflects and overlaps itself, and at certain frequencies forms a standing wave with fixed nodes.",
        board: {
          title: 'Standing waves and resonance',
          lines: [
            'String fixed at both ends, or an open pipe: f = n v ÷ (2L)',
            'n = 1, 2, 3 ... (n = 1 is the fundamental)',
            'Pipe closed at one end: f = n v ÷ (4L), n = 1, 3, 5 ...',
            'Drive a system at one of these and it rings: resonance',
          ],
        },
      },
      { say: "Resonance is a push timed to a natural rhythm, like pumping a swing. A singer holding a glass's own note can make it ring until it breaks." },
      {
        say: "One more effect. A source moving toward you bunches the waves up, so the pitch rises. Moving away, it falls. That is the Doppler effect.",
        board: {
          title: 'The Doppler effect (moving source)',
          lines: [
            'Approaching: f′ = f × v ÷ (v − v_source)',
            'Receding: f′ = f × v ÷ (v + v_source)',
            'An ambulance is high-pitched on the way in, lower going out',
            'Medical ultrasound and radar guns use it',
          ],
        },
      },
      {
        check: {
          ask: 'An organ pipe is open at both ends. You swap it for an open pipe twice as long. What happens to its lowest note?',
          replies: ['It is twice as high', 'It is one octave lower, half the frequency', 'It stays the same', 'It is one fourth the frequency'],
          right: 1,
          why: 'For an open pipe f = v ÷ (2L). Double the length and the frequency halves. Halving frequency drops the note by exactly one octave.',
        },
      },
      {
        solve: {
          title: 'The flute\'s lowest note',
          prompt: 'A simple flute acts like an open pipe 0.60 m long, in air where sound moves at 343 m/s. What is the frequency of its fundamental (n = 1), in Hz?',
          answer: 285.8,
          tolerance: 2,
          unit: 'Hz',
          hints: [
            'For an open pipe, f = n v ÷ (2L). The fundamental has n = 1.',
            'f = 343 ÷ (2 × 0.60) = 343 ÷ 1.20.',
          ],
          solution: 'f = v ÷ (2L) = 343 m/s ÷ (2 × 0.60 m) = 343 ÷ 1.20 = 286 Hz. That falls above middle C (262 Hz), between the C-sharp and the D above it.',
          after: 'Real flutes add finger holes to change L. Opening a hole shortens the vibrating air, so the pitch rises.',
        },
      },
      {
        solve: {
          title: 'The siren coming at you',
          prompt: 'An ambulance siren sounds at 700 Hz. The ambulance drives straight toward you at 30 m/s and sound travels at 343 m/s. What frequency do you hear, in Hz?',
          answer: 767,
          tolerance: 3,
          unit: 'Hz',
          hints: [
            'It is approaching, so use f′ = f × v ÷ (v − v_source).',
            'The ratio is 343 ÷ (343 − 30) = 343 ÷ 313. Multiply by 700.',
          ],
          solution: "f′ = 700 × 343 ÷ (343 − 30) = 700 × 343 ÷ 313 = 767 Hz. Once it passes you, f′ = 700 × 343 ÷ 373 = 644 Hz, a drop you can hear.",
          after: 'Between a half step and a whole step above the true pitch while it approaches, and about as far below it after. That is the swoop you hear.',
        },
      },
      {
        note: {
          prompt: 'Write down one resonance you have met in daily life. What is being pushed, and at what rhythm?',
          example: 'A child on a swing: I push once every swing, in time with its natural period, so each push adds to the motion.',
        },
      },
      { pause: PAUSE },
      { say: 'Sound and the meeting of waves. Next lesson we move to light, where the same wave ideas bend into lenses and images.' },
    ],
    recap: [
      'Sound is a longitudinal wave, about 343 m/s in air at 20 °C. Pitch is frequency, and every +10 dB is ten times the intensity.',
      'Waves add by superposition. A path difference of whole wavelengths gives constructive interference, and half-odd wavelengths give destructive.',
      'Two close frequencies make beats at |f₁ − f₂|. A string or open pipe resonates at f = nv/(2L), and a closed pipe at odd multiples of v/(4L).',
      'A source moving toward you raises the pitch you hear, and one moving away lowers it. That is the Doppler effect.',
    ],
    words: [
      { term: 'superposition', means: 'when waves overlap, their displacements add point by point' },
      { term: 'interference', means: 'the pattern of reinforcing and cancelling when waves overlap' },
      { term: 'beats', means: 'a pulsing in loudness heard when two close frequencies sound together' },
      { term: 'standing wave', means: 'a fixed pattern of nodes and antinodes formed by waves reflecting in a space' },
      { term: 'resonance', means: 'a large response when a system is driven at its natural frequency' },
      { term: 'decibel', means: 'a logarithmic unit of sound level; +10 dB is ten times the intensity' },
      { term: 'Doppler effect', means: 'a shift in the frequency heard when source and listener move relative to each other' },
    ],
    homework: {
      deed: 'Find and hear a standing wave with a jar and a tuning app',
      how: 'Use a free tuner or spectrum app on your phone. Use a tall, straight-sided jar or glass, not a narrow-necked bottle, which behaves differently. Blow gently across the top and note the frequency it shows. Pour in water to shorten the air column, blow again, and see the pitch rise. Measure the air column length L each time. For a pipe closed at one end, f = 343 ÷ (4L) should be close to the number on your phone, a little high because the air just past the rim also moves. Adding 0.3 times the jar\'s width to L gets closer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'phys201-3',
    title: 'Light: reflection, refraction and lenses',
    minutes: 14,
    goals: [
      'Apply the law of reflection and Snell\'s law of refraction',
      'Find the critical angle for total internal reflection',
      'Use the thin-lens equation to locate and describe an image',
    ],
    steps: [
      {
        say: "Light is a wave too, the electromagnetic kind from last term. But around objects much bigger than its wavelength, we can draw it as straight rays.",
        board: {
          title: 'PHYS 201 · Lesson 3: Light and lenses',
          lines: [
            'Reflection: the mirror law',
            "Refraction: Snell's law",
            'Total internal reflection and fiber optics',
            'Lenses: where the image forms',
          ],
        },
      },
      {
        say: 'In a vacuum light travels at 3.00 × 10⁸ m/s. Visible light runs from violet near 400 nanometers to red near 700 nanometers.',
        board: {
          title: 'Light facts',
          lines: [
            'c = 3.00 × 10⁸ m/s in vacuum',
            'Visible: about 400 nm (violet) to 700 nm (red)',
            'In a material v = c ÷ n, where n is the index of refraction',
            'Inside glass, f stays the same; λ gets shorter',
          ],
        },
      },
      { say: "Reflection first. Angles are measured from the normal, a line at right angles to the surface. Angle in equals angle out." },
      { say: 'In a flat mirror you see a virtual image. It seems to sit as far behind the glass as the object stands in front. No light actually goes there.' },
      {
        say: 'Refraction is the bending of light as it enters a new material. It bends because it changes speed. Snell\'s law says exactly how much.',
        board: {
          title: "Snell's law",
          lines: [
            'n₁ sin θ₁ = n₂ sin θ₂   (angles from the normal)',
            'Air 1.00 · water 1.33 · glass ≈ 1.5 · diamond 2.42',
            'Into a slower material (larger n): bends toward the normal',
            'Out of it: bends away from the normal',
          ],
        },
      },
      { say: "That is why a straw looks broken at the water line, and a pool looks shallower than it is. The light bends as it leaves the water." },
      {
        say: "Going from a slow material to a fast one, a ray bends away from the normal. At the critical angle it skims the surface. Beyond it, all light reflects.",
        board: {
          title: 'Total internal reflection',
          lines: [
            'Only from higher n to lower n (water to air, glass to air)',
            'sin θc = n₂ ÷ n₁',
            'Water to air: θc = 48.8°. Glass (1.5) to air: 41.8°',
            'Past θc: all the light reflects. Fiber optics use this',
          ],
        },
      },
      {
        check: {
          ask: 'A ray in air strikes a glass window at an angle to the normal. Inside the glass, which way does it bend?',
          replies: ['Away from the normal', 'It does not bend', 'Toward the normal', 'Straight along the surface'],
          right: 2,
          why: 'Glass has a higher index than air, so light is slower there. Entering a slower medium, the ray bends toward the normal, so the angle inside is smaller.',
        },
      },
      {
        lab: {
          title: 'Rays through a glass block',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has a ray box with a thin beam, a glass block, a half-round block and an angle scale.',
          steps: [
            {
              do: 'Send the beam straight along the normal into the glass block',
              see: 'The beam goes straight through without bending, and a faint reflection bounces back. With no angle, there is nothing to bend.',
            },
            {
              do: 'Tilt the beam to 30° from the normal, entering the glass',
              ask: 'The glass has n = 1.5. Which angle do you read for the beam inside the glass?',
              replies: ['About 45°, bent away', 'About 19°, bent toward the normal', 'Still 30°'],
              right: 1,
              why: 'sin θ₂ = sin 30° ÷ 1.5 = 0.333, so θ₂ = 19.5°. The slower glass bends the ray toward the normal.',
            },
            {
              do: 'Aim the beam from inside the half-round block at 30°',
              see: 'The beam leaves and bends away from the normal, to about 49°. A weaker beam also reflects back inside the glass.',
            },
            {
              do: 'Raise the angle inside the glass to 50°',
              ask: 'The critical angle for glass to air is about 42°. What does the beam do at 50°?',
              replies: ['Leaves the glass at a steep angle', 'Reflects completely back inside the glass'],
              right: 1,
              why: 'Past the critical angle there is no refracted ray at all. The glass face acts as a perfect mirror. Fiber optic cables keep light inside by hitting the wall at angles like this.',
            },
          ],
          record: 'In your own words: why does the beam bend toward the normal in glass but away from it coming out?',
          after: 'Everything from your glasses to the internet cable under the ocean rests on Snell\'s law and a beam that cannot get out.',
        },
      },
      { say: 'Now lenses. A converging lens is thicker in the middle. It bends parallel rays to meet at a point, the focal point, a distance f from the lens.' },
      {
        say: "For any image use the thin-lens equation. Object distance d_o, image distance d_i. A positive d_i is a real image on the far side.",
        board: {
          title: 'The thin-lens equation',
          lines: [
            '1/f = 1/d_o + 1/d_i      m = − d_i ÷ d_o',
            'Converging lens: f > 0. Diverging: f < 0',
            'd_i > 0: real image, inverted (m negative)',
            'd_i < 0: virtual image, upright (m positive)',
          ],
        },
      },
      {
        say: "Example: f = 10 cm, candle at 30 cm. 1/d_i = 1/10 − 1/30 = 2/30, so d_i = 15 cm. Magnification −0.5: half size, upside down.",
      },
      {
        say: "Now put the object inside f, at 5 cm. 1/d_i = 1/10 − 1/5 = −1/10, so d_i = −10 cm and m = +2. Virtual, upright, doubled: a magnifying glass.",
      },
      {
        check: {
          ask: 'An object sits 20 cm from a converging lens with f = 10 cm. Where is the image, and what is it like?',
          replies: ['At 20 cm, real, inverted and the same size', 'At 10 cm, real and upright', 'At 20 cm, virtual and upright', 'There is no image'],
          right: 0,
          why: '1/d_i = 1/10 − 1/20 = 1/20, so d_i = 20 cm. m = −20 ÷ 20 = −1. An object at twice the focal length makes an inverted real image of the same size, on the same distance beyond the lens.',
        },
      },
      { say: "Your eye is a lens with the retina as screen. A nearsighted eye focuses short of the retina; a diverging glasses lens moves the image back." },
      {
        solve: {
          title: "Snell's law at a window",
          prompt: 'Light in air hits glass (n = 1.50) at 30.0° from the normal. At what angle from the normal does it travel inside the glass, in degrees? Use n₁ sin θ₁ = n₂ sin θ₂ with n for air = 1.00.',
          answer: 19.5,
          tolerance: 0.3,
          unit: 'degrees',
          hints: [
            'sin θ₂ = (1.00 × sin 30°) ÷ 1.50. Remember sin 30° = 0.500.',
            'sin θ₂ = 0.500 ÷ 1.50 = 0.333. Take the inverse sine on your calculator.',
          ],
          solution: 'sin θ₂ = n₁ sin θ₁ ÷ n₂ = (1.00)(0.500) ÷ 1.50 = 0.3333. θ₂ = sin⁻¹(0.3333) = 19.5°. The ray bends toward the normal, as it should in glass.',
          after: 'Check the direction too: 19.5° is smaller than 30°, so it bent toward the normal. Always do that sanity check.',
        },
      },
      {
        solve: {
          title: 'Where does the image form?',
          prompt: 'A converging lens has focal length 15 cm. An object stands 40 cm in front of it. How far from the lens is the image, in cm?',
          answer: 24,
          tolerance: 0.3,
          unit: 'cm',
          hints: [
            'Use 1/d_i = 1/f − 1/d_o = 1/15 − 1/40.',
            'The common denominator is 120: 8/120 − 3/120 = 5/120.',
          ],
          solution: '1/d_i = 1/15 − 1/40 = 8/120 − 3/120 = 5/120, so d_i = 24 cm. The magnification is −24 ÷ 40 = −0.60: real, inverted, 60% the size.',
          after: 'Real and inverted. A projector, a camera and your own eye all make images this way.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a ray of light bend when it passes from air into water?',
          look: ['speed', 'slower', 'normal', 'bend', 'index'],
          model: 'Light travels more slowly in water than in air. When a ray enters at an angle, one side slows first, so the ray turns toward the normal. Snell\'s law gives the amount from the two indices.',
        },
      },
      { pause: PAUSE },
      { say: 'Rays, mirrors and lenses. In the last lesson we leave waves and look at the thing that makes your coffee go cold: heat.' },
    ],
    recap: [
      'For a mirror the angle of reflection equals the angle of incidence, both measured from the normal.',
      "Snell's law: n₁ sin θ₁ = n₂ sin θ₂. Light bends toward the normal in a slower, higher-index medium.",
      'Past the critical angle, sin θc = n₂/n₁, light going from high to low index reflects totally. Fiber optics rely on this.',
      'A thin lens obeys 1/f = 1/d_o + 1/d_i, with m = −d_i/d_o. A negative d_i means a virtual, upright image.',
    ],
    words: [
      { term: 'refraction', means: 'the bending of light as it passes from one material into another' },
      { term: 'index of refraction', means: 'n = c/v, how much slower light travels in a material than in vacuum' },
      { term: 'normal', means: 'the line at right angles to a surface, from which angles are measured' },
      { term: 'critical angle', means: 'the angle beyond which light is totally reflected inside a denser material' },
      { term: 'focal length', means: 'the distance from a lens to the point where parallel rays meet' },
      { term: 'real image', means: 'an image formed where light actually converges, which a screen can show' },
      { term: 'virtual image', means: 'an image that only appears to be where light seems to come from' },
    ],
    homework: {
      deed: 'Measure the focal length of a magnifying glass with a window',
      how: 'Hold a magnifying glass or reading glass between a bright window (far away) and a sheet of paper. Move the paper until a sharp small image of the window appears. Measure the lens-to-paper distance in centimeters: that is its focal length f. Then put a small object 1.5 f from the lens and see where the image forms. Check with 1/f = 1/d_o + 1/d_i.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'phys201-4',
    title: 'Heat, temperature and the laws of thermodynamics',
    minutes: 14,
    goals: [
      'Tell heat from temperature and use Q = mcΔT and Q = mL',
      'State the first and second laws of thermodynamics',
      'Find the greatest possible efficiency of a heat engine',
    ],
    steps: [
      {
        say: "We end with heat. It runs engines, warms your house and sets the climate. The rules are few, and the second one is the strangest in physics.",
        board: {
          title: 'PHYS 201 · Lesson 4: Heat and thermodynamics',
          lines: [
            'Temperature versus heat',
            'Q = m c ΔT and phase changes',
            'The laws of thermodynamics',
            'Engines and the limit on efficiency',
          ],
        },
      },
      { say: "Temperature measures how vigorously molecules jiggle, on average. Heat is energy moving between things because of a temperature difference." },
      {
        say: 'For calculations we use kelvins. The size of a kelvin equals a Celsius degree, but zero is absolute zero, where molecular motion is at its minimum.',
        board: {
          title: 'Temperature scales',
          lines: [
            'T (K) = T (°C) + 273.15',
            'Absolute zero: 0 K = −273.15 °C',
            'Water freezes at 273.15 K, boils at 373.15 K',
            'Use kelvins in any ratio, such as engine efficiency',
          ],
        },
      },
      { say: "Heat moves three ways. Conduction: through contact, like a spoon in hot soup. Convection: with moving fluid. Radiation: as light, like the sun." },
      {
        say: 'To warm something takes energy proportional to its mass and the temperature rise. The constant is the specific heat. Water\'s is unusually large.',
        board: {
          title: 'Specific heat',
          lines: [
            'Q = m c ΔT',
            'Water: c = 4186 J/(kg·K)',
            'Aluminum ≈ 900 · copper ≈ 385 J/(kg·K)',
            'Example: 0.50 kg water, 20 °C to 80 °C: Q = 1.26 × 10⁵ J',
          ],
        },
      },
      { say: "Water holds a lot of heat per kilogram, so oceans warm and cool slowly. That is why coastal towns have milder weather than continental interiors." },
      {
        say: "Melting and boiling are different. The heat goes into breaking bonds, not raising temperature, so it stays flat until the change is complete.",
        board: {
          title: 'Phase changes',
          lines: [
            'Q = m L   (temperature does not change)',
            'Melting ice: L = 3.34 × 10⁵ J/kg',
            'Boiling water: L = 2.26 × 10⁶ J/kg',
            'Steam burns badly: it also gives up L as it condenses',
          ],
        },
      },
      {
        check: {
          ask: 'A pot of ice and water sits on a steady burner. While some ice is still left, what does the thermometer read?',
          replies: ['It rises slowly the whole time', 'It stays at 0 °C until the ice is gone', 'It falls below 0 °C', 'It jumps to 100 °C right away'],
          right: 1,
          why: 'The heat goes into melting, Q = mL, and not into raising the temperature. Only after all the ice is gone does the water begin to warm.',
        },
      },
      {
        lab: {
          title: 'Hot metal in cool water',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has a foam-cup calorimeter and a 0.20 kg aluminum block heated to 100 °C in boiling water.',
          steps: [
            {
              do: 'Read the cup: 0.20 kg of water at 20 °C',
              see: 'The thermometer reads 20.0 °C. The foam cup is a poor conductor, so very little heat will leak to the room while we work.',
            },
            {
              do: 'Drop the 100 °C aluminum block in and stir gently',
              see: 'The thermometer climbs fast, then slows and levels off. The block and the water have reached one temperature and the flow of heat stops.',
            },
            {
              do: 'Read the final temperature',
              ask: 'Equal masses of aluminum and water. Aluminum c is 900, water 4186 J/(kg·K). What is the final temperature closest to?',
              replies: ['60 °C, halfway between', '34 °C, closer to the water', '90 °C, closer to the metal'],
              right: 1,
              why: 'Water needs far more heat for each degree. The block loses 900 J/K per kg while the water takes 4186. So the water changes little: (900 × 100 + 4186 × 20) ÷ 5086 = 34 °C.',
            },
            {
              do: 'Compare heat lost by the block with heat gained by the water',
              see: 'The block lost about 11,850 J (0.20 × 900 × 65.84 K). The water gained about 11,850 J (0.20 × 4186 × 14.16 K). They match: energy was conserved.',
            },
          ],
          record: 'In your own words: why did the final temperature end up so much closer to the water\'s?',
          after: 'That is calorimetry. Heat lost by one thing equals heat gained by the other, and every measure of food energy was first done this way.',
        },
      },
      { say: "Now the laws, numbered from zero. The zeroth: if A and B are each in equilibrium with C, they share a temperature. That is why thermometers work." },
      {
        say: 'The first law is conservation of energy. The internal energy of a system rises by the heat put in and falls by the work it does on its surroundings.',
        board: {
          title: 'The first law',
          lines: [
            'ΔU = Q − W',
            'Q: heat added to the system. W: work done BY the system',
            'Gas takes in 500 J and pushes a piston with 200 J of work',
            'ΔU = 500 − 200 = 300 J: the gas heats up',
          ],
        },
      },
      {
        say: 'The second law says which way things go. Heat flows from hot to cold by itself, never the other way. No engine can turn all its heat into work.',
        board: {
          title: 'The second law',
          lines: [
            'Heat never flows from cold to hot with no outside work',
            'A heat engine must reject some heat to a cold place',
            'Efficiency e = W ÷ Q_hot = 1 − Q_cold ÷ Q_hot',
            'Best possible (Carnot): e = 1 − T_cold ÷ T_hot (kelvins)',
          ],
        },
      },
      { say: "A heat engine takes heat from a hot place, turns part into work and dumps the rest in a cold place. That dump is not a flaw. It is required." },
      { say: "Example: hot side 500 K, cold side 300 K. Best possible: 1 − 300/500 = 40 percent. Real car engines turn roughly a quarter to a third into work." },
      { say: "A refrigerator is an engine run backward. Electric work moves heat from the cold box into your kitchen. It does not create cold; it moves heat uphill." },
      {
        check: {
          ask: 'An engine takes in 800 J from a hot source and rejects 600 J to the cold side. What is its efficiency?',
          replies: ['75%', '25%', '60%', '133%'],
          right: 1,
          why: 'The work out is 800 − 600 = 200 J. Efficiency is W ÷ Q_hot = 200 ÷ 800 = 25%. The 75% figure is the fraction thrown away.',
        },
      },
      {
        check: {
          ask: 'An inventor claims an engine running between 400 K and 300 K that is 50% efficient. What do you say?',
          replies: ['Fine, that is plausible', 'Impossible: the Carnot limit is 25%', 'Only possible if the engine is huge', 'Possible with better lubricating oil'],
          right: 1,
          why: 'Carnot e = 1 − 300/400 = 25%. No design, however clever, can beat it between those temperatures. Claims like this one break the second law.',
        },
      },
      {
        solve: {
          title: 'Heating water for tea',
          prompt: 'How much heat is needed to warm 0.50 kg of water from 20 °C to 80 °C? Use c = 4186 J/(kg·K). Answer in joules.',
          answer: 125580,
          tolerance: 1000,
          unit: 'J',
          hints: [
            'Q = m c ΔT. First find ΔT = 80 − 20 = 60 K (a Celsius change equals a kelvin change).',
            'Q = 0.50 × 4186 × 60.',
          ],
          solution: 'Q = m c ΔT = 0.50 kg × 4186 J/(kg·K) × 60 K = 125,580 J, about 1.26 × 10⁵ J. A 1000 W kettle supplies that in about 126 seconds.',
          after: 'Only kelvin differences matter here, so Celsius works. For ratios like efficiency, you must switch to kelvins.',
        },
      },
      {
        solve: {
          title: 'A power plant\'s limit',
          prompt: 'A steam plant takes in steam at 400 °C and cools it at 100 °C. What is the greatest efficiency any engine could reach between those, as a percentage? Remember to use kelvins.',
          answer: 44.6,
          tolerance: 0.4,
          unit: '%',
          hints: [
            'Convert: T_hot = 400 + 273 = 673 K and T_cold = 100 + 273 = 373 K.',
            'e = 1 − 373 ÷ 673 = 300 ÷ 673.',
          ],
          solution: 'T_hot = 673 K and T_cold = 373 K. e = 1 − T_c ÷ T_h = 1 − 373 ÷ 673 = 300 ÷ 673 = 0.446, or 44.6%. A real plant reaches somewhat less than this ceiling.',
          after: 'Using 400 and 100 straight would have given 75%, badly wrong. Always convert to kelvins for ratios.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can no engine turn all the heat it takes in into useful work?',
          look: ['second law', 'cold', 'reject', 'heat', 'work'],
          model: 'By the second law, an engine has to run between a hot and a cold place. Some heat must always flow out to the cold side. Only the difference becomes work, so efficiency is below 100 percent.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes waves, light and heat. Next, in Modern Physics, we meet the two ideas that broke the older rules: relativity and the quantum.' },
    ],
    recap: [
      'Temperature is the average molecular motion. Heat is energy transferred by a temperature difference. Use kelvins: T(K) = T(°C) + 273.15.',
      'Q = mcΔT warms a body, and Q = mL changes its phase at constant temperature. Water\'s specific heat is 4186 J/(kg·K).',
      'First law: ΔU = Q − W, energy is conserved. Second law: heat flows hot to cold, and no engine turns all its heat to work.',
      'The best efficiency possible between two temperatures is the Carnot limit, 1 − T_cold/T_hot, with temperatures in kelvins.',
    ],
    words: [
      { term: 'temperature', means: 'a measure of the average random kinetic energy of the molecules' },
      { term: 'heat', means: 'energy that flows between bodies because of a temperature difference' },
      { term: 'specific heat', means: 'the energy needed to raise one kilogram of a material by one kelvin' },
      { term: 'latent heat', means: 'the energy per kilogram to change phase with no change in temperature' },
      { term: 'internal energy', means: 'the total of the molecular kinetic and potential energy in a system' },
      { term: 'heat engine', means: 'a device that turns part of a heat flow from hot to cold into work' },
      { term: 'Carnot limit', means: 'the greatest efficiency possible between two temperatures, 1 − T_c/T_h' },
    ],
    homework: {
      deed: 'Measure the specific heat of water with a kettle and a clock',
      how: 'Pour exactly 1.0 liter (1.0 kg) of cold tap water into an electric kettle. Note the starting temperature with a kitchen thermometer, switch on and time how long it takes to reach 60 °C. Multiply the kettle\'s power in watts (on its label) by the seconds to get joules. Divide by 1.0 kg and the temperature rise to estimate c. It should come out near 4186 J/(kg·K), a bit high because of heat the kettle itself absorbs.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A pendulum has a period of 2.0 s. You make a new pendulum with a bob of twice the mass at the same length. What is its period?',
    replies: ['4.0 s', '2.0 s', '1.4 s', '1.0 s'],
    right: 1,
    why: 'The period depends only on length and g, T = 2π√(L/g). Mass cancels out, so the heavier bob swings with the same period.',
  },
  {
    ask: 'A wave on a pond has frequency 2.0 Hz and wavelength 0.50 m. How fast does it travel?',
    replies: ['0.25 m/s', '4.0 m/s', '2.5 m/s', '1.0 m/s'],
    right: 3,
    why: 'v = fλ = 2.0 × 0.50 = 1.0 m/s. Dividing instead of multiplying would give 4.0 m/s.',
  },
  {
    ask: 'Two speakers play the same tone. You stand where the distance to one is exactly half a wavelength longer than to the other. What do you hear?',
    replies: ['A much quieter sound, near silence', 'A louder sound', 'The same loudness as one speaker', 'A higher pitch'],
    right: 0,
    why: 'A path difference of half a wavelength puts crest on trough, so the waves cancel. This is destructive interference.',
  },
  {
    ask: 'A guitarist plays a 440 Hz string against a second string that is slightly out of tune and hears three beats per second. What could the second string\'s frequency be?',
    replies: ['437 Hz or 443 Hz', '440 Hz exactly', '443 Hz only', '1320 Hz'],
    right: 0,
    why: 'The beat rate is the difference in frequency, |f₁ − f₂| = 3 Hz. The other string is either 3 Hz above or 3 Hz below, 443 or 437 Hz.',
  },
  {
    ask: 'A ray in water (n = 1.33) hits the surface from below at an angle larger than 49 degrees from the normal. What happens?',
    replies: ['It leaves the water, bending toward the normal', 'It travels straight on without bending', 'It is absorbed by the surface', 'It is totally reflected back into the water'],
    right: 3,
    why: 'The critical angle for water to air is about 48.8°. Beyond it no ray can refract out, so all the light reflects. This is total internal reflection.',
  },
  {
    ask: 'A converging lens has f = 20 cm. An object is 10 cm from it. What kind of image forms?',
    replies: ['Real and inverted', 'Virtual, upright and enlarged', 'Real and upright', 'Virtual and inverted'],
    right: 1,
    why: '1/d_i = 1/20 − 1/10 = −1/20, so d_i = −20 cm. Negative means virtual and on the same side as the object. m = +2, upright and enlarged: a magnifying glass.',
  },
  {
    ask: 'Light of frequency 5.0 × 10¹⁴ Hz goes from air into glass with n = 1.5. What is its frequency in the glass?',
    replies: ['3.3 × 10¹⁴ Hz', '7.5 × 10¹⁴ Hz', '5.0 × 10¹⁴ Hz', '2.5 × 10¹⁴ Hz'],
    right: 2,
    why: 'The frequency is set by the source and never changes. The speed and wavelength both drop by the factor 1.5 in the glass.',
  },
  {
    ask: 'You add 2000 J of heat to 1.0 kg of a metal with c = 500 J/(kg·K). By how many kelvins does its temperature rise?',
    replies: ['1000 K', '0.25 K', '40 K', '4.0 K'],
    right: 3,
    why: 'ΔT = Q ÷ (m c) = 2000 ÷ (1.0 × 500) = 4.0 K. Dividing by the mass and the specific heat, not multiplying, is the move here.',
  },
  {
    ask: 'A gas absorbs 300 J of heat and does 120 J of work on its surroundings. What is the change in its internal energy?',
    replies: ['+420 J', '+180 J', '−180 J', '+120 J'],
    right: 1,
    why: 'ΔU = Q − W = 300 − 120 = +180 J. The work the gas does carries energy away, so only part of the heat stays inside.',
  },
  {
    ask: 'Which heat engine is impossible, according to the second law?',
    replies: ['One at 20% between 600 K and 300 K', 'One that rejects heat to a cold reservoir', 'One at 100% that turns all its heat into work', 'One at 40% between 500 K and 300 K'],
    right: 2,
    why: 'An engine must always reject some heat to the cold side. A 100% efficient engine would break the second law. The others are at or below their Carnot limits.',
  },
];
