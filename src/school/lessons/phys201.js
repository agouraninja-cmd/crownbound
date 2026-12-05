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
  // ───────────────────────────────────────────── Lesson 5
  {
    id: 'phys201-5',
    title: 'Standing waves in practice: strings and pipes',
    minutes: 14,
    goals: [
      'Find a string’s or a pipe’s resonances from its length and the wave speed',
      'Use the odd-harmonic rule for a pipe closed at one end',
      'Check a result for size before you trust it',
    ],
    steps: [
      {
        say: 'Welcome back. Unit two is practice: the same waves, harder cases, and you doing the work. Today we use real instruments.',
        board: {
          title: 'PHYS 201 · Lesson 5: Standing waves in practice',
          lines: [
            'Strings: f = v ÷ (2L), and what a fret does',
            'Closed pipes: f = n v ÷ (4L), odd n only',
            'Checking a result before you trust it',
            'The mistakes people really make',
          ],
        },
      },
      { say: 'You met f = nv/(2L) in lesson 2. Now a real guitar. A string 0.648 m long, played open, sounds the high E at 329.6 Hz.' },
      {
        say: 'The fundamental fits half a wavelength between the ends, so λ = 2L. Then v = fλ gives the speed of the wave along the string.',
        board: {
          title: 'Worked: wave speed on a guitar string',
          lines: [
            'λ = 2L = 2 × 0.648 = 1.296 m',
            'v = f λ = 329.6 × 1.296 ≈ 427 m/s',
            'That is the wave on the string, not sound in air',
            'Sound in air at 20 °C is only 343 m/s',
          ],
        },
      },
      { say: 'Press the string at a fret and you shorten the part that vibrates. Tension and thickness have not changed, so v has not. Shorter L means higher f.' },
      {
        say: 'Keep v = 427 m/s. Press so the free length is two thirds of the whole. The pitch rises by a ratio of 3 to 2, which musicians call a fifth.',
        board: {
          title: 'Worked: fretting a string',
          lines: [
            'New L = 0.432 m (two thirds of 0.648 m)',
            'f = v ÷ (2L) = 427 ÷ 0.864 ≈ 494 Hz',
            'Ratio 494 ÷ 330 = 1.5: a musical fifth up',
            'Half the length, L = 0.324 m: 659 Hz, one octave up',
          ],
        },
      },
      { say: 'Touch the string lightly at its middle and a node is forced there. It now vibrates in two halves, n = 2, at 659 Hz. Guitarists call that a harmonic.' },
      {
        check: {
          ask: 'A string sounds 200 Hz. You shorten its vibrating length to one fifth, tension unchanged. What is its frequency now?',
          replies: ['40 Hz', '200 Hz', '1000 Hz', '800 Hz'],
          right: 2,
          why: 'Frequency goes as 1 ÷ L. One fifth of the length gives five times the frequency, 1000 Hz. Dividing by five is the common slip: shorter strings go higher, not lower.',
        },
      },
      {
        say: 'Now pipes. If one end is closed, the air cannot move there: a node. The open end is an antinode. So only a quarter wavelength fits, not a half.',
        board: {
          title: 'Closed at one end: the odd-harmonic rule',
          lines: [
            'Closed end = node. Open end = antinode',
            'Lowest note: f₁ = v ÷ (4L)',
            'Resonances: f₁, 3f₁, 5f₁ ... never 2f₁',
            'Open at both ends: f₁ = v ÷ (2L), then 2f₁, 3f₁ ...',
          ],
        },
      },
      { say: 'Worked: a pipe 0.25 m long, closed at one end, in air at 343 m/s. f₁ = 343 ÷ (4 × 0.25) = 343 Hz. The next resonance is 3 × 343 = 1029 Hz.' },
      { say: 'The speed of sound moves with temperature: about 331 + 0.6T meters per second, T in Celsius. At 0 °C that is 331 m/s. Cold wind instruments play flat.' },
      {
        check: {
          ask: 'A pipe closed at one end has its lowest resonance at 100 Hz. Which pair are its next two resonances?',
          replies: ['200 Hz and 300 Hz', '300 Hz and 500 Hz', '200 Hz and 400 Hz', '150 Hz and 200 Hz'],
          right: 1,
          why: 'A closed pipe makes only odd multiples of its lowest note: 100, 300, 500 Hz. Even multiples need an antinode at both ends, which a closed end cannot give.',
        },
      },
      {
        lab: {
          title: 'A string driven to resonance',
          at: 0,
          intro: 'Come to the demonstration table. A vibrator drives a string 0.80 m long, held at both ends. We will hunt for its resonances.',
          steps: [
            {
              do: 'Slowly raise the vibrator frequency from zero',
              see: 'At 25 Hz the string suddenly swings in one big loop with calm ends. That is the fundamental, n = 1. Between resonances it barely moves.',
            },
            {
              do: 'Keep raising it and count loops at 75 Hz',
              ask: 'More big responses come at 50 Hz and 75 Hz. How many loops does the 75 Hz pattern have?',
              replies: ['Three', 'Two', 'Four'],
              right: 0,
              why: 'The resonances are f = n × 25 Hz, so 75 Hz is n = 3: three loops, with nodes between them.',
            },
            {
              do: 'Find the wave speed from the fundamental',
              ask: 'The fundamental is 25 Hz and L = 0.80 m. What is the wave speed on the string?',
              replies: ['20 m/s', '80 m/s', '40 m/s'],
              right: 2,
              why: 'v = fλ and λ = 2L = 1.60 m, so v = 25 × 1.60 = 40 m/s.',
            },
            {
              do: 'Clamp the string at its middle, same tension',
              ask: 'The speed is still 40 m/s but L is now 0.40 m. Where is the new fundamental?',
              replies: ['25 Hz', '50 Hz', '100 Hz'],
              right: 1,
              why: 'f = v ÷ (2L) = 40 ÷ 0.80 = 50 Hz. Half the length, twice the frequency.',
            },
          ],
          record: 'In your own words: what did you change to move the resonances, and what stayed the same?',
          after: 'Length and wave speed set the notes. A guitarist changes L with a finger. A piano maker sets v with tension and thickness.',
        },
      },
      { say: 'Common mistakes: using 2L for a closed pipe, listing even harmonics for it, and mixing up the wave on a string with sound in air.' },
      { say: 'Always check size. A pipe 0.25 m long, closed at one end, sounds near the F above middle C. If your answer says 40 Hz, an error crept in.' },
      {
        solve: {
          title: 'A closed pipe’s lowest note',
          prompt: 'A pipe 0.50 m long is closed at one end. Air is at 20 °C, where sound moves at 343 m/s. What is its lowest resonance, in Hz?',
          answer: 171.5,
          tolerance: 2,
          unit: 'Hz',
          hints: [
            'Closed at one end, so f₁ = v ÷ (4L), not v ÷ (2L).',
            'f₁ = 343 ÷ (4 × 0.50) = 343 ÷ 2.0.',
          ],
          solution: 'f₁ = v ÷ (4L) = 343 m/s ÷ (4 × 0.50 m) = 343 ÷ 2.0 = 171.5 Hz. That is a little below the F just under middle C.',
          after: 'Size check: a longer pipe than our 0.25 m example, so a lower note. It fits.',
        },
      },
      {
        solve: {
          title: 'The next resonance',
          prompt: 'The same pipe, 0.50 m long and closed at one end, in air at 343 m/s. What is the next resonance above its lowest, in Hz?',
          answer: 514.5,
          tolerance: 3,
          unit: 'Hz',
          hints: [
            'A closed pipe has only odd harmonics: f₁, then 3f₁, then 5f₁.',
            'The next one is 3 × 171.5 Hz.',
          ],
          solution: 'The resonances are 171.5, 514.5 and 857.5 Hz: odd multiples only. The one after the lowest is 3 × 171.5 = 514.5 Hz. Doubling to 343 Hz is the trap.',
          after: 'Odd multiples only. That is the whole sound of a clarinet, which acts much like a closed pipe.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a pipe closed at one end only make odd multiples of its lowest note?',
          look: ['node', 'antinode', 'quarter', 'odd', 'closed'],
          model: 'The closed end must be a node and the open end an antinode. That fits a quarter wavelength, then three quarters, then five quarters, so only odd multiples of the lowest note fit.',
        },
      },
      { pause: PAUSE },
      { say: 'Strings and pipes, done properly. Next we put numbers on loudness, distance and the pitch of a passing siren.' },
    ],
    recap: [
      'For a string fixed at both ends, f = nv/(2L). Shorter length means higher pitch, and v on the string is set by tension and thickness.',
      'A pipe closed at one end has f₁ = v/(4L) and only odd harmonics: f₁, 3f₁, 5f₁. An open pipe has v/(2L) and every multiple.',
      'The speed of sound is about 331 + 0.6T m/s, so pipes play flat in the cold.',
      'Always check a result for size and for the right formula before you trust it.',
    ],
    words: [
      { term: 'fundamental', means: 'the lowest resonant frequency of a string or pipe, with n = 1' },
      { term: 'harmonic', means: 'a resonance at a whole-number multiple of the fundamental' },
      { term: 'node', means: 'a point on a standing wave that does not move' },
      { term: 'antinode', means: 'a point on a standing wave that moves the most' },
      { term: 'closed pipe', means: 'a pipe closed at one end, with f = nv/(4L) and odd n only' },
      { term: 'octave', means: 'a doubling of frequency; halving a string’s length raises it one octave' },
    ],
    homework: {
      deed: 'Predict and measure the pitch of a cardboard tube, open and covered',
      how: '1) Find a cardboard tube, such as the one inside a paper-towel roll. Measure its length in meters. 2) Predict the pitch with f = 343 ÷ (2L) for both ends open. 3) Install a free tuner app on your phone. Hold the tube loosely and slap one end against your open palm: it gives a short pop. Read the pitch. It will be a little lower than predicted, because the air just outside each end also moves. 4) Now seal one end firmly with your palm and blow gently across the other end, as you would across a bottle top. The pitch should be about an octave lower. Compare with f = 343 ÷ (4L). 5) Write down your length, predicted and measured pitches in a small table.',
    },
  },

  // ───────────────────────────────────────────── Lesson 6
  {
    id: 'phys201-6',
    title: 'Decibels, distance and beats in practice',
    minutes: 14,
    goals: [
      'Convert between decibels and intensity ratios',
      'Predict a sound level at a new distance or with more sources',
      'Use beats and Doppler shifts on real numbers',
    ],
    steps: [
      {
        say: 'Today we put exact numbers on sound. Loudness, distance, tuning and a passing train. Same ideas as lesson 2, more care.',
        board: {
          title: 'PHYS 201 · Lesson 6: Sound on real numbers',
          lines: [
            'Decibels: from a ratio to dB and back',
            'Distance: how fast a sound fades',
            'Adding sources: why 80 + 80 is 83',
            'Beats and the Doppler effect, with numbers',
          ],
        },
      },
      { say: 'In lesson 2 you learned that plus ten decibels means ten times the intensity. Now the exact rule, so you can handle any ratio, not just tens.' },
      {
        say: 'Level change is ten times the base-ten logarithm of the intensity ratio. Your calculator has a log key.',
        board: {
          title: 'The decibel, exactly',
          lines: [
            'ΔL = 10 log₁₀ (I₂ ÷ I₁)',
            'Ratio 2: +3.0 dB. Ratio 5: +7.0 dB. Ratio 10: +10 dB',
            'Ratio 100: +20 dB. Ratio ½: −3.0 dB',
            'Each factor of ten in intensity is ten decibels',
          ],
        },
      },
      { say: 'Check it: five identical speakers instead of one is a ratio of 5. Ten times log 5 is 7.0 dB. Louder by seven decibels, not by five times.' },
      { say: 'Sound spreads as it travels. In open air with nothing to bounce off, intensity falls as one over distance squared. Double the distance, get a quarter.' },
      {
        say: 'A quarter of the intensity is minus six decibels. So every doubling of distance costs six decibels, outdoors.',
        board: {
          title: 'Distance in the open',
          lines: [
            'I ∝ 1 ÷ r². Double the distance: −6 dB',
            'Four times the distance: −12 dB. Ten times: −20 dB',
            'Worked: 90 dB at 1 m, so at 8 m (three doublings): 72 dB',
            'Indoors, walls bounce sound back, so it fades slower',
          ],
        },
      },
      { say: 'Adding sources. Intensities add, not decibels. Two equal sources double the intensity: plus 3 dB. Two machines at 85 dB make 88 dB, not 170.' },
      {
        say: 'With unequal sources, the louder one dominates. A quiet one barely counts.',
        board: {
          title: 'Combining sources',
          lines: [
            'N equal sources add 10 log₁₀ N dB',
            'Two: +3 dB. Four: +6 dB. Ten: +10 dB',
            'Unequal: the louder wins. 80 dB + 70 dB ≈ 80.4 dB',
            'Never add decibel numbers directly',
          ],
        },
      },
      {
        check: {
          ask: 'Two separate machines each measure 70 dB at your seat. What do you measure with both running?',
          replies: ['140 dB', '73 dB', '72 dB', '70 dB'],
          right: 1,
          why: 'Equal sources double the intensity, and a ratio of 2 is +3 dB. 70 + 3 = 73 dB. Adding 70 + 70 would treat a logarithmic scale as if it were linear.',
        },
      },
      { say: 'Perception is its own thing. Roughly, ten more decibels sounds about twice as loud to a listener, even though the intensity went up tenfold.' },
      { say: 'Beats next. Two strings at 440 and 436 Hz beat four times a second. A tuner listens for the beats to slow down and stop.' },
      {
        check: {
          ask: 'Against a 440 Hz reference your string gives 3 beats a second. Tightening it slows the beats to 1 a second. What was its first frequency?',
          replies: ['443 Hz', '440 Hz', '437 Hz', '434 Hz'],
          right: 2,
          why: 'Tightening raises the frequency. Slowing beats means moving toward 440 Hz, so it started below: 440 − 3 = 437 Hz. If it had been 443 Hz, tightening would have sped the beats up.',
        },
      },
      { say: 'Doppler with numbers. A train horn sounds 400 Hz and the train comes toward you at 25 m/s. f′ = 400 × 343 ÷ (343 − 25) = 400 × 343 ÷ 318 = 431 Hz.' },
      {
        lab: {
          title: 'A moving dipper in the ripple tank',
          at: 2,
          intro: 'Come to the ripple tank. Dev will slide a dipper across the water while it taps, and we can measure the Doppler effect in the ripples.',
          steps: [
            {
              do: 'Tap with the dipper held still',
              see: 'Circular ripples spread evenly. At 10 Hz and a wave speed of 20 cm/s, the wavelength is 2.0 cm in every direction.',
            },
            {
              do: 'Slide the dipper right at 5 cm/s while it taps',
              see: 'The ripples bunch up ahead of the dipper and stretch out behind it. The rings no longer share a center.',
            },
            {
              do: 'Measure the wavelength ahead of the dipper',
              ask: 'Use λ = (v − v_s) ÷ f with v = 20 cm/s, v_s = 5 cm/s and f = 10 Hz. What is λ ahead?',
              replies: ['2.0 cm', '1.5 cm', '2.5 cm'],
              right: 1,
              why: 'λ = (20 − 5) ÷ 10 = 1.5 cm. The dipper chases its own crests, so each is laid down closer to the last.',
            },
            {
              do: 'Measure the wavelength behind the dipper',
              ask: 'Behind it the dipper runs away from its crests. Use λ = (v + v_s) ÷ f. What is λ behind?',
              replies: ['1.5 cm', '2.0 cm', '2.5 cm'],
              right: 2,
              why: 'λ = (20 + 5) ÷ 10 = 2.5 cm. A listener ahead meets shorter waves, so a higher frequency. One behind meets longer ones, a lower frequency.',
            },
          ],
          record: 'In your own words: why do waves bunch ahead of a moving source and stretch behind it?',
          after: 'The same bunching gives the siren its swoop, and radar guns and ultrasound blood-flow scans read it as a speed.',
        },
      },
      {
        solve: {
          title: 'The band across the field',
          prompt: 'A band measures 94 dB at 2 m in an open field. What level would you measure at 16 m, in dB? Assume nothing reflects the sound.',
          answer: 76,
          tolerance: 0.5,
          unit: 'dB',
          hints: [
            'From 2 m to 16 m is a factor of 8, which is three doublings of distance.',
            'Each doubling costs 6 dB. So subtract 3 × 6 from 94.',
          ],
          solution: '16 ÷ 2 = 8 = 2 × 2 × 2, three doublings. Each is −6 dB, so the level falls by 18 dB: 94 − 18 = 76 dB. Indoors the drop would be smaller.',
          after: 'Size check: farther away, quieter. It fits. Indoors the walls would keep it louder than this.',
        },
      },
      {
        solve: {
          title: 'The car horn',
          prompt: 'A car horn sounds 500 Hz. The car drives straight toward you at 20 m/s, and sound moves at 343 m/s. What frequency do you hear, in Hz?',
          answer: 531,
          tolerance: 3,
          unit: 'Hz',
          hints: [
            'Approaching, so f′ = f × v ÷ (v − v_source).',
            'The ratio is 343 ÷ (343 − 20) = 343 ÷ 323. Multiply by 500.',
          ],
          solution: 'f′ = 500 × 343 ÷ (343 − 20) = 500 × 343 ÷ 323 = 531 Hz. After the car passes it drops to 500 × 343 ÷ 363 = 472 Hz.',
          after: 'Higher while coming, lower going. Size check passed: the pitch rose.',
        },
      },
      {
        note: {
          prompt: 'Write the three mistakes people make with decibels, and one way to avoid each.',
          example: 'Adding dB numbers directly: add intensities instead. Forgetting distance: −6 dB per doubling. Mixing perception and intensity: ten dB sounds about twice as loud.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson is light again: mirrors, lens power and the sign rules that keep your answers honest.' },
    ],
    recap: [
      'The exact rule is ΔL = 10 log₁₀(I₂/I₁). Ratios of 2, 5 and 10 are +3, +7 and +10 dB.',
      'In open air each doubling of distance costs 6 dB. Indoors the drop is smaller, because walls reflect the sound.',
      'Add intensities, never decibel numbers: two equal sources add 3 dB, and a much quieter one adds almost nothing.',
      'Beats are |f₁ − f₂|, and a moving source shifts the frequency you hear by f′ = f v ÷ (v ∓ v_s).',
    ],
    words: [
      { term: 'intensity', means: 'the power of a wave per square meter, which falls as 1/r² in open air' },
      { term: 'sound level', means: 'loudness measured in decibels, relative to the quietest sound we hear' },
      { term: 'inverse-square law', means: 'the way intensity falls as one over the distance squared' },
      { term: 'logarithm', means: 'the power to which ten is raised to give a number; it turns ratios into steps' },
      { term: 'beat frequency', means: 'the pulsing rate heard from two close tones, equal to the difference in their frequencies' },
      { term: 'Doppler shift', means: 'the change in heard frequency caused by motion of the source or listener' },
    ],
    homework: {
      deed: 'Measure how a steady sound fades as you step away from it',
      how: '1) Install a free sound-level meter app on your phone. Phone microphones are not precise, so you are looking at differences, not exact numbers. 2) Find a steady source: a fan, or a speaker playing a steady tone or noise at a moderate volume you would be comfortable listening to for an hour. 3) Measure the level at 0.5 m, 1 m, 2 m and 4 m, holding the phone steady for about 10 seconds each time. 4) Compare each doubling with the open-air prediction of −6 dB. Indoors you will probably see a smaller drop. 5) Write the four readings and one sentence on why they differ from the prediction.',
    },
  },

  // ───────────────────────────────────────────── Lesson 7
  {
    id: 'phys201-7',
    title: 'Mirrors, lens power and the image sign rules',
    minutes: 14,
    goals: [
      'Use the mirror equation with its sign rules',
      'Convert between focal length and lens power in diopters',
      'Find the final image through two lenses in a row',
    ],
    steps: [
      {
        say: 'Today: curved mirrors, the power of eyeglass lenses and two lenses in a row. All of it runs on the thin-lens equation you already know.',
        board: {
          title: 'PHYS 201 · Lesson 7: Mirrors and lens power',
          lines: [
            'Curved mirrors use the lens equation, f = R ÷ 2',
            'The sign rules that catch most errors',
            'Lens power in diopters, and eyeglasses',
            'Two lenses in a row',
          ],
        },
      },
      { say: 'In lesson 3 you used the thin-lens equation. A curved mirror obeys the very same one. Only what the signs mean on the mirror side changes.' },
      {
        say: 'A concave mirror curves inward, like a spoon’s bowl. Its f is half its radius of curvature. A convex mirror curves outward, and its f is negative.',
        board: {
          title: 'Curved mirrors',
          lines: [
            '1/f = 1/d_o + 1/d_i      m = − d_i ÷ d_o',
            'Concave: f = +R ÷ 2. Convex: f = −R ÷ 2',
            'd_i > 0: real image, in FRONT of the mirror',
            'd_i < 0: virtual image, behind the mirror, upright',
          ],
        },
      },
      { say: 'Worked: a shaving mirror, radius 60 cm, so f = 30 cm. Your face is 10 cm away. 1/d_i = 1/30 − 1/10 = −2/30, so d_i = −15 cm. m = +1.5.' },
      { say: 'Negative d_i, positive m: virtual, upright and enlarged by half again. That is what a shaving mirror does. Back off past 30 cm and you flip.' },
      {
        say: 'Now a convex mirror, the kind on a car’s passenger side. Its image is always small, upright and virtual.',
        board: {
          title: 'Worked: the passenger-side mirror',
          lines: [
            'Convex, f = −1.0 m. A car is 10 m behind you',
            '1/d_i = 1/(−1.0) − 1/10 = −1.1, so d_i = −0.91 m',
            'm = −d_i ÷ d_o = +0.091: upright, one eleventh size',
            'Small image, wide view: closer than it appears',
          ],
        },
      },
      {
        check: {
          ask: 'A convex mirror watches a driveway. Which describes every image it forms of a real object?',
          replies: ['Real, inverted, enlarged', 'Virtual, upright, reduced', 'Virtual, upright, enlarged', 'Real, upright, reduced'],
          right: 1,
          why: 'With f negative and d_o positive, 1/d_i is always negative, so the image is virtual and behind the mirror. And |m| is always below 1, so the image is reduced.',
        },
      },
      { say: 'Now lens power, which opticians use daily. Power is P = 1 ÷ f, with f in meters, in diopters. A lens with f = 0.50 m has power +2.0 diopters.' },
      {
        say: 'Converging lenses are positive, diverging lenses are negative. Lenses held together add their powers, which is how a lab stacks a prescription.',
        board: {
          title: 'Lens power',
          lines: [
            'P = 1 ÷ f   (f in METERS). Unit: diopter (D)',
            'Converging: P > 0. Diverging: P < 0',
            'f = 25 cm = 0.25 m gives P = +4.0 D',
            'Lenses touching add their powers: P = P₁ + P₂',
          ],
        },
      },
      { say: 'A nearsighted eye cannot focus beyond its far point. The fix is a diverging lens with f equal to minus that distance. Far point 0.67 m: about −1.5 D.' },
      {
        check: {
          ask: 'A reading lens has a focal length of 40 cm. What is its power?',
          replies: ['+0.025 D', '+2.5 D', '+40 D', '−2.5 D'],
          right: 1,
          why: 'Convert to meters first: f = 0.40 m, so P = 1 ÷ 0.40 = +2.5 D. Using 40 directly gives 0.025, the classic unit slip.',
        },
      },
      { say: 'Two lenses in a row. The image from the first lens becomes the object for the second. Find d_i1, use the gap to get d_o2, then find d_i2.' },
      {
        say: 'Write each step down. Most errors come from skipping the gap between the lenses.',
        board: {
          title: 'Worked: two lenses',
          lines: [
            'f₁ = 20 cm, object 30 cm away: 1/d_i1 = 1/20 − 1/30',
            'd_i1 = 60 cm past lens 1',
            'Lens 2 (f = 10 cm) is 100 cm from lens 1: d_o2 = 40 cm',
            '1/d_i2 = 1/10 − 1/40 = 3/40: d_i2 = 13.3 cm. m = +0.67',
          ],
        },
      },
      { say: 'If the first image falls beyond the second lens, d_o2 comes out negative. That is a virtual object, and the equation still works. Trust the signs.' },
      { say: 'A habit that saves marks: before you calculate, decide what kind of image you expect. Then the sign of your answer tells you if you slipped.' },
      {
        solve: {
          title: 'A concave mirror',
          prompt: 'A concave mirror has a radius of curvature of 40 cm. An object stands 50 cm in front of it. How far in front of the mirror is the image, in cm?',
          answer: 33.3,
          tolerance: 0.5,
          unit: 'cm',
          hints: [
            'f = R ÷ 2 = 20 cm. The object is outside f, so expect a real image.',
            '1/d_i = 1/20 − 1/50 = 5/100 − 2/100 = 3/100.',
          ],
          solution: 'f = 40 ÷ 2 = 20 cm. 1/d_i = 1/20 − 1/50 = 3/100, so d_i = 33.3 cm. Positive, so real and in front of the mirror, and m = −0.67: inverted.',
          after: 'Positive d_i, as expected for an object beyond the focal point. Sign check passed.',
        },
      },
      {
        solve: {
          title: 'A nearsighted prescription',
          prompt: 'A person cannot focus on anything beyond 80 cm. Her glasses need a diverging lens whose focal length is minus that distance. How strong is it in diopters? Give the size, without the sign.',
          answer: 1.25,
          tolerance: 0.03,
          unit: 'D',
          hints: [
            'The focal length has size 0.80 m. Keep it in meters.',
            'P = 1 ÷ 0.80 m.',
          ],
          solution: 'f = −0.80 m, so P = 1 ÷ (−0.80) = −1.25 D. It is a −1.25 diopter lens, and the size is 1.25 D. Real prescriptions are written in steps of a quarter diopter.',
          after: 'An optician rounds to the nearest quarter diopter, so that is the lens she would be fitted with.',
        },
      },
      {
        solve: {
          title: 'Two lenses, found step by step',
          prompt: 'Lens 1 has f = 15 cm and an object 30 cm in front of it. Lens 2 has f = 10 cm and stands 50 cm behind lens 1. How far past lens 2 is the final image, in cm?',
          answer: 20,
          tolerance: 0.3,
          unit: 'cm',
          hints: [
            'First lens: 1/d_i1 = 1/15 − 1/30. That gives d_i1.',
            'Then d_o2 = 50 − d_i1, and 1/d_i2 = 1/10 − 1/d_o2.',
          ],
          solution: '1/d_i1 = 1/15 − 1/30 = 1/30, so d_i1 = 30 cm. Lens 2 is 50 cm away, so d_o2 = 50 − 30 = 20 cm. 1/d_i2 = 1/10 − 1/20 = 1/20, so d_i2 = 20 cm.',
          after: 'Both lenses made inverted images, so the final image is upright. Each real image flips it once.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do cars carry a convex mirror on the passenger side, and what is the price?',
          look: ['wide', 'smaller', 'closer', 'view', 'convex'],
          model: 'A convex mirror shows a wide field of view because it spreads light out. The price is that everything looks smaller, and therefore farther away than it really is.',
        },
      },
      { pause: PAUSE },
      { say: 'Mirrors and lens power done. The last practice lesson of the unit goes back to heat, with mixing, melting and engines.' },
    ],
    recap: [
      'A curved mirror obeys 1/f = 1/d_o + 1/d_i with f = ±R/2: positive for a concave mirror, negative for a convex one.',
      'Positive d_i is a real image in front of the mirror, negative is virtual and behind it. A convex mirror always gives a small, upright, virtual image.',
      'Lens power P = 1/f in diopters needs f in meters. Powers of lenses in contact add.',
      'With two lenses, the first image is the object of the second, and its distance depends on the gap between them.',
    ],
    words: [
      { term: 'concave mirror', means: 'a mirror that curves inward, with a positive focal length' },
      { term: 'convex mirror', means: 'a mirror that curves outward, with a negative focal length' },
      { term: 'radius of curvature', means: 'the radius of the sphere a mirror is cut from, twice its focal length' },
      { term: 'diopter', means: 'the unit of lens power, one over the focal length in meters' },
      { term: 'far point', means: 'the farthest distance an eye can focus on without help' },
      { term: 'virtual object', means: 'light already converging toward a point past the lens, with a negative object distance' },
    ],
    homework: {
      deed: 'Test the mirror sign rules with a metal spoon',
      how: '1) Take a shiny metal spoon. Its inside is a concave mirror, its back a convex one. 2) Look at your face in the inside (the bowl) at three distances: very close, at arm’s length and far away. Write down whether the image is upright or upside down and bigger or smaller each time. 3) Do the same on the back of the spoon. 4) Predict with the sign rules: which side can make a real, inverted image, and which side never can? 5) Write your six observations in a table and one sentence saying whether the physics matched what you saw.',
    },
  },

  // ───────────────────────────────────────────── Lesson 8
  {
    id: 'phys201-8',
    title: 'Heat in practice: mixing, melting and engine budgets',
    minutes: 14,
    goals: [
      'Solve a mixing problem with the energy balance',
      'Check whether ice melts completely before you calculate',
      'Work out the energy budget of a heat engine',
    ],
    steps: [
      {
        say: 'Last practice lesson of the unit. Heat, on messy cases: hot meeting cold, ice in a drink, and where an engine’s energy goes.',
        board: {
          title: 'PHYS 201 · Lesson 8: Heat on real numbers',
          lines: [
            'Mixing: heat lost = heat gained',
            'Ice: check the melting before the temperature',
            'Energy budgets for engines and plants',
            'Mistakes that cost the most points',
          ],
        },
      },
      { say: 'Unit one gave you Q = mcΔT and Q = mL. Practice means using them together. The trick is always the same: write the energy balance first.' },
      {
        say: 'In an insulated mix, whatever the hot side loses, the cold side gains. That is conservation of energy, and it is the whole method.',
        board: {
          title: 'The mixing recipe',
          lines: [
            'Heat lost by hot = heat gained by cold',
            'm₁c₁(T₁ − T_f) = m₂c₂(T_f − T₂)',
            'Same material: T_f = (m₁T₁ + m₂T₂) ÷ (m₁ + m₂)',
            'T_f always lands between the two start temperatures',
          ],
        },
      },
      { say: 'Worked: 0.20 kg of water at 80 °C into 0.30 kg at 20 °C. T_f = (0.20 × 80 + 0.30 × 20) ÷ 0.50 = 44 °C. Nearer the cold, since there is more of it.' },
      { say: 'Celsius is fine in a mixing problem, since only differences matter. Kelvins matter for ratios, like Carnot efficiency from unit one.' },
      {
        check: {
          ask: 'You mix 1.0 kg of water at 10 °C with 1.0 kg of water at 50 °C in an insulated cup. What is the final temperature?',
          replies: ['60 °C', '40 °C', '30 °C', '20 °C'],
          right: 2,
          why: 'Equal masses of the same liquid just average: (10 + 50) ÷ 2 = 30 °C. A result outside 10 to 50 °C would be impossible.',
        },
      },
      {
        lab: {
          title: 'The calorimeter',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has a foam calorimeter cup, a thermometer and two jugs of water. We will test the energy balance.',
          steps: [
            {
              do: 'Pour in 0.30 kg of water at 20 °C and note it',
              see: 'The thermometer settles at 20.0 °C. The foam cup keeps heat from leaking to the bench for the few minutes we need.',
            },
            {
              do: 'Add 0.20 kg of water at 80 °C and stir',
              ask: 'Use the mixing recipe. Which final temperature should the thermometer show?',
              replies: ['50 °C', '44 °C', '40 °C'],
              right: 1,
              why: 'T_f = (0.20 × 80 + 0.30 × 20) ÷ 0.50 = 22 ÷ 0.50 = 44 °C. Not the plain average of 50, because the masses are not equal.',
            },
            {
              do: 'Read the thermometer after stirring',
              see: 'It reads 43 °C. That is a degree below the prediction. The cup and the thermometer soaked up a little heat, and a little escaped to the air.',
            },
            {
              do: 'Repeat with 0.60 kg of cold water and 0.20 kg of hot',
              ask: 'Predict the final temperature before you read it.',
              replies: ['35 °C', '50 °C', '28 °C'],
              right: 0,
              why: 'T_f = (0.20 × 80 + 0.60 × 20) ÷ 0.80 = (16 + 12) ÷ 0.80 = 35 °C. Three times as much cold water drags the result down toward 20.',
            },
          ],
          record: 'In your own words: why was the measured temperature slightly below the prediction?',
          after: 'Real measurements always lose a little. Good scientists predict first, measure, and then explain the gap.',
        },
      },
      {
        say: 'Ice is where students get caught. Check first whether the warm water can melt all of it.',
        board: {
          title: 'Ice: check before you calculate',
          lines: [
            'Ice at 0 °C melts: Q = m L_f, L_f = 334 kJ/kg',
            'Steam to water: L_v = 2260 kJ/kg',
            'Ask: can the warm water give enough heat to melt it all?',
            'If not, the mix stays at 0 °C with ice left over',
          ],
        },
      },
      { say: 'Worked: 0.10 kg of ice at 0 °C into 0.25 kg of water at 20 °C. Melting it all needs 0.10 × 334 = 33.4 kJ. The water gives 0.25 × 4.186 × 20 = 20.9 kJ.' },
      { say: 'Only 20.9 kJ is on offer and 33.4 are needed, so not all the ice melts, and the drink ends at exactly 0 °C. Skip this check and you get nonsense.' },
      {
        check: {
          ask: 'A tiny 0.01 kg ice cube at 0 °C goes into 0.50 kg of water at 20 °C. Before any math, what do you expect?',
          replies: ['All the ice melts and the water ends a little below 20 °C', 'Some ice is left and the mix is at 0 °C', 'The water freezes', 'The temperature stays exactly 20 °C'],
          right: 0,
          why: 'Melting the cube needs only 0.01 × 334 = 3.3 kJ, while the water can give up 0.50 × 4.186 × 20 = 42 kJ in cooling to 0 °C. Plenty, so the ice melts and the water cools a little.',
        },
      },
      {
        say: 'Engines have a budget too. Heat in equals work out plus heat rejected. The rejected heat has to go somewhere.',
        board: {
          title: 'The engine budget',
          lines: [
            'Q_h = W + Q_c   (energy in = work + waste)',
            'Efficiency e = W ÷ Q_h',
            'Plant: 500 MW electric at 40% needs Q_h = 1250 MW',
            'Waste heat Q_c = 1250 − 500 = 750 MW',
          ],
        },
      },
      { say: 'That waste is no small thing. A big plant sheds more heat than it makes electricity, and rivers or cooling towers must carry it off.' },
      {
        check: {
          ask: 'A car engine takes in fuel energy at a rate of 80 kW and delivers 20 kW to the wheels. How much heat leaves as waste each second?',
          replies: ['20 kJ', '60 kJ', '80 kJ', '100 kJ'],
          right: 1,
          why: 'Energy in = work + waste, so waste = 80 − 20 = 60 kW. That is 60 kJ every second, which is why engines run hot and need radiators.',
        },
      },
      { say: 'Mistakes that cost points: forgetting that a container absorbs heat, mixing joules and kilojoules, and using Celsius in a Carnot formula.' },
      {
        solve: {
          title: 'Hot copper in water',
          prompt: 'A 0.15 kg piece of copper at 100 °C drops into 0.20 kg of water at 20 °C in an insulated cup. Copper’s specific heat is 385 J/(kg·K) and water’s is 4186. What is the final temperature, in °C?',
          answer: 25.2,
          tolerance: 0.3,
          unit: '°C',
          hints: [
            'Heat lost by copper = heat gained by water: 0.15 × 385 × (100 − T) = 0.20 × 4186 × (T − 20).',
            'That is 57.75 (100 − T) = 837.2 (T − 20). Multiply out and collect the T terms on one side.',
          ],
          solution: '5775 − 57.75 T = 837.2 T − 16,744. So 22,519 = 894.95 T and T = 25.2 °C. It lies between 20 and 100, as it must, and close to 20 because water holds so much more heat per degree.',
          after: 'A small rise, since water’s specific heat is so large. That is why water cools engines.',
        },
      },
      {
        solve: {
          title: 'Ice in a drink',
          prompt: 'Insulated: 0.10 kg of ice at 0 °C goes into 0.25 kg of water at 20 °C. Use c = 4186 J/(kg·K) and L_f = 334,000 J/kg. How many grams of ice melt before things settle?',
          answer: 62.7,
          tolerance: 1,
          unit: 'g',
          hints: [
            'First check: how much heat can the water give by cooling to 0 °C, and how much does melting all the ice need?',
            'The water gives 0.25 × 4186 × 20 = 20,930 J, less than the 33,400 J needed. So melted mass = 20,930 ÷ 334,000.',
          ],
          solution: 'Cooling the water to 0 °C releases 0.25 × 4186 × 20 = 20,930 J. Melting all the ice needs 0.10 × 334,000 = 33,400 J, which is more. So the mix ends at 0 °C, and 20,930 ÷ 334,000 = 0.0627 kg, or 62.7 g, melts.',
          after: 'The drink ends at exactly 0 °C with ice left. A formula forced onto this case would have given a temperature below freezing.',
        },
      },
      {
        note: {
          prompt: 'Write the first check you will make on any ice problem, and why it saves you from a wrong answer.',
          example: 'Compare the heat the warm water can give up by cooling to 0 °C with the heat needed to melt all the ice. That tells me whether the final temperature is above or at 0 °C.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the practice unit. Next, unit three: how people paid to do this work do it, starting with a room that sounds bad.' },
    ],
    recap: [
      'In an insulated mix, heat lost by the hot side equals heat gained by the cold side. The final temperature falls between the two starting ones.',
      'With ice, first check whether the warm water can melt it all. If not, the mix ends at 0 °C with ice left over.',
      'An engine’s budget is Q_h = W + Q_c. A plant with 40% efficiency throws away more heat than it turns into electricity.',
      'Check sizes and units: Celsius works for differences, kelvins for ratios, and joules must not be mixed with kilojoules.',
    ],
    words: [
      { term: 'calorimeter', means: 'an insulated container used to measure heat exchanged in a mix or a reaction' },
      { term: 'energy balance', means: 'the statement that heat lost by one body equals heat gained by another' },
      { term: 'latent heat of fusion', means: 'the energy per kilogram to melt a solid at its melting point; 334 kJ/kg for ice' },
      { term: 'waste heat', means: 'heat an engine must reject to the cold side, Q_c' },
      { term: 'insulated', means: 'arranged so that almost no heat flows in or out' },
      { term: 'thermal equilibrium', means: 'the state where all parts have reached the same temperature' },
    ],
    homework: {
      deed: 'Mix hot and cold tap water and test the energy balance',
      how: '1) Use a foam or insulated cup, a kitchen thermometer and a measuring cup. Use hot tap water only, never boiling water, to avoid scalds. 2) Measure 0.20 liters (0.20 kg) of hot tap water and note its temperature. Measure 0.30 liters (0.30 kg) of cold water and note its temperature. 3) Predict the final temperature with T_f = (m₁T₁ + m₂T₂) ÷ (m₁ + m₂). 4) Mix, stir and read the thermometer after a minute. 5) Write the predicted and measured values, the difference, and one reason for it, such as heat lost to the cup and the air.',
    },
  },
  // ───────────────────────────────────────────── Lesson 9
  {
    id: 'phys201-9',
    title: 'On the job: an acoustics check for a small studio',
    minutes: 14,
    goals: [
      'Run a first acoustic survey of a small room',
      'Estimate reverberation time with Sabine’s formula',
      'Write the findings up as a short client email',
    ],
    steps: [
      {
        say: 'Unit three is the working world. Each lesson is one real case, with the tools and the report. First case: a room that sounds bad.',
        board: {
          title: 'PHYS 201 · Lesson 9: An acoustics check',
          lines: [
            'The case: Priya’s spare room, a podcast studio',
            'What a consultant measures, and with what',
            'Reverberation time and room modes',
            'The result, told in an email',
          ],
        },
      },
      { say: 'Meet Priya. She records a podcast in a spare room, 5.0 by 4.0 by 3.0 meters. Her voice sounds boomy and echoey, and she wants to know why.' },
      { say: 'A good consultant starts with questions, not products. What is the room for, how loud is it empty, what is the budget? Then comes measuring.' },
      {
        say: 'The kit is modest. A tape measure, a sound meter, and a microphone with free software. The best first test needs only your hands.',
        board: {
          title: 'The consultant’s toolkit',
          lines: [
            'Tape measure: room dimensions, then volume V',
            'Sound level meter or app: background noise',
            'Measurement microphone + free software such as Room EQ Wizard',
            'Clap test: a quick check of how long a room rings',
          ],
        },
      },
      { say: 'Size first. V = 5.0 × 4.0 × 3.0 = 60 m³. Floor and ceiling are 20 m² each and walls 54 m²: 94 m² in all, mostly hard and reflective.' },
      { say: 'Reverberation time, RT60, is how long sound takes to fade by 60 decibels after the source stops. Too long smears speech. Too short sounds dead.' },
      {
        say: 'Sabine’s formula, from the 1890s, still works as a first estimate. It needs the room’s volume and its total absorption.',
        board: {
          title: 'Sabine’s formula',
          lines: [
            'RT60 = 0.161 V ÷ A   (V in m³, A in m², RT60 in s)',
            'A = total absorption = sum of (area × α)',
            'α runs from 0 (reflects all) to 1 (absorbs all)',
            'Hard wall ≈ 0.05 to 0.1. Heavy curtain ≈ 0.4 to 0.6',
          ],
        },
      },
      { say: 'Priya’s room, with an average α near 0.10: A = 94 × 0.10 = 9.4 sabins. RT60 = 0.161 × 60 ÷ 9.4 = 1.03 seconds. That is a long ring for a voice studio.' },
      { say: 'For speech recording, a common rule is well under half a second. For classrooms, a U.S. standard (ANSI/ASA S12.60) asks about 0.6 s.' },
      {
        check: {
          ask: 'Priya adds absorbing material, so the room’s total absorption A goes up. What happens to RT60?',
          replies: ['It gets longer', 'It gets shorter', 'It stays the same', 'It depends only on the ceiling height'],
          right: 1,
          why: 'A is in the denominator of RT60 = 0.161 V ÷ A. More absorption means a shorter ring. That is the whole reason people hang curtains and lay rugs.',
        },
      },
      {
        say: 'The boom is a different problem. Between parallel walls, standing waves form at certain low notes, as in a pipe. These are room modes.',
        board: {
          title: 'Room modes',
          lines: [
            'Between parallel walls: f = n v ÷ (2L)',
            '5.0 m: 34 Hz. 4.0 m: 43 Hz. 3.0 m: 57 Hz (for n = 1)',
            'Notes near these boom in some spots and fade in others',
            'Fix by placement and thick corner absorbers',
          ],
        },
      },
      { say: 'That is one reason low notes in her room boom. Thin foam does almost nothing at 40 hertz. Thick corner absorbers, called bass traps, are what work.' },
      {
        check: {
          ask: 'Priya’s recording has a boom near 43 Hz. Which fix is best aimed at that problem?',
          replies: ['Thin foam on the walls', 'Thick absorbers in the corners', 'A smaller microphone', 'Painting the walls'],
          right: 1,
          why: 'A wave at 43 Hz is about 8 m long, so only thick absorbers, placed where low-note pressure builds in the corners, can do much. Thin foam handles high frequencies.',
        },
      },
      {
        lab: {
          title: 'The clap test',
          at: 0,
          intro: 'Come to the demonstration table. We have a small test room, a recorder and a thick blanket. We will run the check a consultant runs first.',
          steps: [
            {
              do: 'Clap once in the bare test room',
              see: 'A bright flutter rings on for about a second. The recording shows the level sliding steadily downward from the clap into the room noise.',
            },
            {
              do: 'Read how long the level takes to fall 20 dB',
              ask: 'The level falls 20 dB in 0.35 s. RT60 is a 60 dB fall, so what is the estimate?',
              replies: ['0.12 s', '1.05 s', '7.0 s'],
              right: 1,
              why: '20 dB is a third of 60 dB. So RT60 is about three times the time you measured: 3 × 0.35 = 1.05 s.',
            },
            {
              do: 'Hang a thick blanket on the back wall and clap again',
              see: 'The ring is shorter and the clap sounds drier. Now the level falls 20 dB in 0.25 s, an RT60 of about 0.75 s.',
            },
            {
              do: 'Compare the two results',
              ask: 'Which statement fits the data?',
              replies: ['The blanket added absorption, so RT60 fell from 1.05 s to 0.75 s', 'The blanket made the room bigger', 'Nothing changed; it is only noise'],
              right: 0,
              why: 'More absorbing area gives a bigger A and a shorter RT60, as Sabine says. A 0.3 s drop is far bigger than the small scatter between claps.',
            },
          ],
          record: 'In your own words: what did the blanket change, and how could you tell the change was real?',
          after: 'That is a real first survey: size, a quick test, one change, and a number. Consultants do the same with better microphones.',
        },
      },
      { say: 'Keep test sounds moderate: NIOSH advises 85 dBA for an eight-hour day, less time as it gets louder. And never promise what you cannot measure.' },
      {
        say: 'Now the part that gets you paid: telling Priya. The email leads with the answer, gives the numbers, and ranks the fixes by effort.',
        board: {
          title: 'The email to Priya',
          lines: [
            'Lead with the answer: the room rings about 1.0 s',
            'Give the numbers, and say how you measured',
            'Rank fixes by cost: rug and curtains first',
            'Say what you are unsure of, and what comes next',
          ],
        },
      },
      { say: 'Keep it plain. Priya is not an engineer. She wants to know what to do, in what order, and what you will check afterward.' },
      {
        code: {
          title: 'The email to Priya',
          kind: 'write',
          prompt: 'Write a short email to Priya, 60 to 140 words. Say her room’s measured RT60 is about 1.0 second and too long for speech, name a first fix (a rug or curtains), and say what you will measure next.',
          starter: 'Hi Priya,\n\n',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Gives the RT60 or reverberation time', uses: 'RT60|reverberation|echo', flags: 'i' },
            { name: 'States about 1.0 second', uses: '1\\.0|one second|1 second', flags: 'i' },
            { name: 'Names a first fix', uses: 'rug|curtain|blanket', flags: 'i' },
            { name: 'Says what you will measure next', uses: 'measure', flags: 'i' },
          ],
          hints: [
            'Open with the finding: the room rings about 1.0 second, and say what that means for her voice.',
            'Then one cheap first fix, such as a rug or heavy curtains, and one line on what you will measure after it is in place.',
          ],
          solution: 'Hi Priya,\n\nI measured your room today. Its reverberation time, RT60, is about 1.0 second, which means sound rings on for a full second after a clap. For speech that is too long, and it is why your voice sounds echoey.\n\nThe cheapest first fix is a thick rug on the floor and heavy curtains on the window wall. These soak up sound and should shorten the ring. Next I will measure again with them in place and send you the new number. The boominess on low notes needs a different fix, and I will explain that afterward.\n\nBest,\nSam',
          review: 'Look for: the finding up front with its number and unit, a plain explanation of what RT60 means for her voice, a cheap first fix, and an honest next measurement. No jargon she cannot follow.',
          after: 'Number first, advice second, plain words. A client can act on that.',
        },
      },
      {
        solve: {
          title: 'Priya adds a rug',
          prompt: 'Priya’s room has V = 60 m³ and total absorption A = 9.4 m². She lays a 12 m² rug with α = 0.30 over bare floor with α = 0.05. What is the new RT60, in seconds?',
          answer: 0.78,
          tolerance: 0.02,
          unit: 's',
          hints: [
            'The rug changes absorption by 12 × (0.30 − 0.05) = 3.0 m². So A rises from 9.4.',
            'New A = 12.4. RT60 = 0.161 × 60 ÷ 12.4.',
          ],
          solution: 'Added absorption = 12 × (0.30 − 0.05) = 3.0 m². New A = 9.4 + 3.0 = 12.4. RT60 = 0.161 × 60 ÷ 12.4 = 9.66 ÷ 12.4 = 0.78 s, down from 1.03 s.',
          after: 'A rug alone takes it from 1.03 s to 0.78 s. Curtains would carry it further.',
        },
      },
      {
        note: {
          prompt: 'Write two questions you would ask a client before you measure anything in their room.',
          example: 'What is the room used for? What bothers you most: echo, boom or noise from outside? What can I move or add, and what is the budget?',
        },
      },
      { pause: PAUSE },
      { say: 'A room, a number and an email. Next case: light, in a glass fiber two kilometers long, and a sheet that says whether it passes.' },
    ],
    recap: [
      'A consultant starts with questions, then measures: the room’s size, its background noise and a quick clap test.',
      'Sabine’s formula RT60 = 0.161V/A gives the ring time. More absorption A means a shorter ring.',
      'Room modes f = nv/(2L) cause boom at low notes. Thin foam does little there; thick corner absorbers help.',
      'A good client email gives the finding and its number first, ranks fixes by effort, and says what is still uncertain.',
    ],
    words: [
      { term: 'RT60', means: 'reverberation time: how long sound takes to fade by 60 decibels' },
      { term: 'absorption coefficient', means: 'the share of sound energy a surface absorbs, α from 0 to 1' },
      { term: 'sabin', means: 'a unit of absorption, one square meter of perfectly absorbing surface' },
      { term: 'room mode', means: 'a standing wave between a room’s walls that makes certain notes boom' },
      { term: 'bass trap', means: 'a thick absorber placed in a corner to reduce low-note boom' },
      { term: 'noise floor', means: 'the background sound level of a room when nothing is happening' },
    ],
    homework: {
      deed: 'Log the background noise of two rooms and write a five-line client note',
      how: '1) Install a free sound-level meter app on your phone. 2) Read the level for 30 seconds in a quiet room at home and again in a busy place such as a kitchen with an appliance running or a café, asking permission if it is not yours. Note the lowest and highest readings each time. 3) Compare the quiet room with the U.S. classroom standard of about 35 dBA: phone microphones are rough, and many apps cannot read below about 35 to 40 dB, so treat it as a guide and read a number near that as "at or below". 4) Write a five-line note to an imaginary client for the quiet room: the finding with numbers, how you measured, one fix, one uncertainty and your next step. Save it as a file or photo.',
    },
  },

  // ───────────────────────────────────────────── Lesson 10
  {
    id: 'phys201-10',
    title: 'On the job: testing and reporting a fiber link',
    minutes: 14,
    goals: [
      'Explain how light stays inside an optical fiber',
      'Compute link loss in decibels and compare it with a budget',
      'Hand over a clear pass or fail result',
    ],
    steps: [
      {
        say: 'Second case. The internet runs through glass thinner than a hair, and someone has to test it. Light, refraction and decibels in one job.',
        board: {
          title: 'PHYS 201 · Lesson 10: A fiber link test',
          lines: [
            'The case: 2 km of fiber between two buildings',
            'Why the light stays inside the glass',
            'Power in dBm, loss in dB, the loss budget',
            'The test sheet handed to the customer',
          ],
        },
      },
      { say: 'Meet Dana, a network installer. A school has a new 2.0 km fiber cable between two buildings. Before it pays, Dana tests it and hands over a sheet.' },
      { say: 'A fiber is a glass core inside glass of slightly lower index, the cladding. Light along the core meets the wall at a shallow angle and reflects fully.' },
      {
        say: 'That is total internal reflection from lesson 3. The numbers are typical, and real cables are specified on their data sheets.',
        board: {
          title: 'Why the light stays in',
          lines: [
            'Core n ≈ 1.48. Cladding n ≈ 1.46 (typical values)',
            'sin θc = 1.46 ÷ 1.48, so θc ≈ 80.6° from the normal',
            'Rays hitting the wall past 80.6° reflect totally',
            'So only light running almost along the fiber is guided',
          ],
        },
      },
      { say: 'Some light is still lost: absorbed by the glass, scattered by tiny flaws, and lost at every connector and splice. Dana measures how much, in decibels.' },
      {
        say: 'Fiber people use dBm for power, a decibel scale that counts from one milliwatt. Loss in dB is just a difference of two levels.',
        board: {
          title: 'Power and loss',
          lines: [
            'Level in dBm = 10 log₁₀ (P ÷ 1 mW)',
            '0 dBm = 1 mW. −10 dBm = 0.1 mW. −20 dBm = 0.01 mW',
            'Loss (dB) = source level (dBm) − received level (dBm)',
            '3 dB of loss leaves about half the power',
          ],
        },
      },
      { say: 'Tools: a light source at one end and a power meter at the other. Dana first joins them with a short cable to set a reference, then tests the link.' },
      { say: 'For a long cable she may also use an OTDR, an instrument that sends pulses and maps where along the cable the loss happens.' },
      {
        say: 'Before testing, the installer adds up what loss is allowed. That sum is the loss budget, built from the cable length, the connectors and the splices.',
        board: {
          title: 'The loss budget (a typical case)',
          lines: [
            'Fiber: 0.35 dB per km × 2.0 km = 0.70 dB',
            'Connectors: 2 mated pairs × 0.50 dB = 1.00 dB',
            'Splice: 1 × 0.10 dB = 0.10 dB',
            'Budget = 1.80 dB. The measured loss must not exceed it',
          ],
        },
      },
      {
        check: {
          ask: 'The meter reads −4.0 dBm and the source put out −1.0 dBm. What is the link loss?',
          replies: ['5.0 dB', '−5.0 dB', '4.0 dB', '3.0 dB'],
          right: 3,
          why: 'Loss = source level − received level = −1.0 − (−4.0) = 3.0 dB. Remember loss is a difference of levels, and it is reported as a positive number.',
        },
      },
      { say: 'Dana’s reading: source −1.0 dBm, meter −3.1 dBm. Loss = 2.1 dB. The budget is 1.80 dB. It fails by 0.3 dB. A fail is information, not a disaster.' },
      { say: 'What next? The usual culprit is a dirty connector: dust or a fingerprint on a glass face a hair wide. She inspects with a scope, cleans and retests.' },
      {
        check: {
          ask: 'A link fails its loss budget by 0.3 dB. What should the installer do first?',
          replies: ['Replace the whole cable', 'Inspect and clean the connectors, then test again', 'Raise the budget until it passes', 'Tell the customer it passed'],
          right: 1,
          why: 'Dirt is the usual cause, and cleaning is cheap. Changing the budget to pass would be dishonest, and replacing the cable is far too costly a first move.',
        },
      },
      { say: 'Safety first: telecom fiber light is infrared, so you cannot see it. Never look into a live fiber end or connector. Follow your firm’s laser rules.' },
      {
        lab: {
          title: 'Light in a glass rod',
          at: 0,
          intro: 'Come to the demonstration table. Ingrid has a laser pointer, a glass rod and a bendable acrylic rod. We will watch light stay in glass, and escape.',
          steps: [
            {
              do: 'Shine the laser pointer into one end of the straight rod',
              see: 'A bright spot appears at the far end. The sides of the rod glow only faintly, so most of the light is trapped inside.',
            },
            {
              do: 'Bend the acrylic rod gently, then sharply',
              see: 'Gently, the spot at the end stays bright. Sharply, the sides glow where light now hits the wall at less than the critical angle and leaks out.',
            },
            {
              do: 'Join two rods end to end across a small gap',
              ask: 'Some light is lost across the gap. If the gap loses 3 dB, how much of the power gets across?',
              replies: ['All of it', 'About half', 'About a tenth'],
              right: 1,
              why: 'Loss of 3 dB is a factor of two in power, so about half arrives. A joint with this much loss is a bad one.',
            },
            {
              do: 'Press a fingerprint on one joined end',
              see: 'The spot at the far end dims noticeably. A tiny smear scatters and absorbs light at the joint. That is why installers clean every connector.',
            },
          ],
          record: 'In your own words: name two ways light is lost in a fiber link.',
          after: 'Trapped by reflection, lost at joints and flaws. A test sheet is that story told in numbers.',
        },
      },
      {
        say: 'The test sheet is the deliverable. Dana leaves it with the school, so a technician years later can compare today’s numbers with theirs.',
        board: {
          title: 'The test sheet',
          lines: [
            'Link name, date, who tested, which meter and source',
            'Wavelength tested: 1310 nm or 1550 nm',
            'Measured loss against budget: 2.1 dB against 1.8 dB',
            'Result: FAIL. Cleaned, retested: 1.6 dB, PASS',
          ],
        },
      },
      { say: 'A good sheet says what was tested, how, and the numbers. If a test failed first and passed after a fix, it says so. Customers trust that.' },
      {
        solve: {
          title: 'A shorter link’s budget',
          prompt: 'A link has 0.5 km of fiber at 0.35 dB per km, with 3 mated connector pairs at 0.50 dB each and no splices. What is its loss budget, in dB?',
          answer: 1.68,
          tolerance: 0.02,
          unit: 'dB',
          hints: [
            'Fiber loss = 0.35 × 0.5. Connector loss = 3 × 0.50.',
            'Add them: 0.175 + 1.50.',
          ],
          solution: 'Fiber: 0.35 × 0.5 = 0.175 dB. Connectors: 3 × 0.50 = 1.50 dB. Budget = 0.175 + 1.50 = 1.675, about 1.68 dB. Note the connectors cost far more than the short fiber.',
          after: 'On short links the connectors dominate the budget, not the glass.',
        },
      },
      {
        solve: {
          title: 'How far over?',
          prompt: 'A link’s loss budget is 1.7 dB. The source puts out 0 dBm and the meter reads −1.9 dBm. By how many dB does the measured loss exceed the budget?',
          answer: 0.2,
          tolerance: 0.03,
          unit: 'dB',
          hints: [
            'Measured loss = source level − meter level = 0 − (−1.9).',
            'That is 1.9 dB. Subtract the 1.7 dB budget.',
          ],
          solution: 'Measured loss = 0 − (−1.9) = 1.9 dB. Over budget by 1.9 − 1.7 = 0.2 dB. That is a fail by a hair, and the first move is to inspect and clean the connectors.',
          after: 'A near miss like this is often a speck of dust. Clean, retest, and write both results.',
        },
      },
      {
        note: {
          prompt: 'In two sentences, write what you would tell the school if the link failed once and passed after cleaning.',
          example: 'The first test showed 2.1 dB, over the 1.8 dB budget, from a dirty connector. After cleaning, it measures 1.6 dB and passes. Both tests are on the attached sheet.',
        },
      },
      { pause: PAUSE },
      { say: 'Light in glass, a number and a sheet. Next case is heat: a house that leaks it, and what the leak costs.' },
    ],
    recap: [
      'A fiber guides light by total internal reflection: the core’s index is slightly above the cladding’s, so rays grazing the wall reflect fully.',
      'Power level in dBm is 10 log₁₀(P/1 mW). Link loss in dB is the source level minus the received level. 3 dB leaves about half.',
      'A loss budget adds the cable, connector and splice losses. The measured loss must not exceed it.',
      'A failed test usually points to a dirty connector. Clean, retest, and report both results honestly. Never look into a live fiber.',
    ],
    words: [
      { term: 'core', means: 'the thin glass center of a fiber that carries the light' },
      { term: 'cladding', means: 'the glass around the core, with a slightly lower index of refraction' },
      { term: 'dBm', means: 'a power level in decibels relative to one milliwatt' },
      { term: 'link loss', means: 'the decibels of light power lost between the source and the receiver' },
      { term: 'loss budget', means: 'the total loss allowed for a link, from its cable, connectors and splices' },
      { term: 'OTDR', means: 'an instrument that sends light pulses to map where loss occurs along a fiber' },
    ],
    homework: {
      deed: 'Build a loss-budget spreadsheet for an imaginary fiber link',
      how: '1) Open a spreadsheet (Google Sheets or Excel). 2) Make a table with rows for fiber length (km), loss per km, connector pairs, loss per pair, splices and loss per splice. Use 0.35 dB/km, 0.50 dB per connector pair and 0.10 dB per splice as typical values. 3) Pick a made-up link, say 1.2 km with 2 connector pairs and 1 splice, and add a formula cell that sums the budget. 4) Add cells for source level and meter reading in dBm, with a formula for the measured loss, and a cell that shows PASS or FAIL with an IF formula. 5) Try one reading that passes and one that fails. Save the file or a screenshot.',
    },
  },

  // ───────────────────────────────────────────── Lesson 11
  {
    id: 'phys201-11',
    title: 'On the job: a home heat-loss estimate',
    minutes: 14,
    goals: [
      'Estimate heat loss through a window or ceiling with U or R',
      'Turn a power in watts into energy and a cost',
      'Write findings ranked by payback',
    ],
    steps: [
      {
        say: 'Third case: a house that leaks heat. This is energy-audit work, and it uses conduction, power and a bill you can read.',
        board: {
          title: 'PHYS 201 · Lesson 11: A heat-loss estimate',
          lines: [
            'The case: Marcus’s house and its winter bill',
            'Heat loss P = A ΔT ÷ R = U A ΔT',
            'Watts to kilowatt-hours to dollars',
            'The one-page findings and the payback',
          ],
        },
      },
      { say: 'Meet Marcus. His winter electric bill is high and the house feels drafty. An auditor visits with a checklist, a thermal imager and last year’s bills.' },
      { say: 'The auditor starts with the bills, which record energy in kilowatt-hours. Then the building: windows, attic, walls, doors, air leaks and the heater.' },
      { say: 'Heat flows out through every surface. For a wall or window, the rate is area times temperature difference over its resistance. Bigger R, slower leak.' },
      {
        say: 'You met conduction in lesson 4. Now we count it. Mind the units: U.S. insulation labels use a different R than the physics books.',
        board: {
          title: 'Conduction through a surface',
          lines: [
            'P = A ΔT ÷ R   (watts); R in m²·K/W',
            'U = 1 ÷ R, so P = U A ΔT',
            'U.S. labels: 1 unit of R-value = 0.176 m²·K/W',
            'So R-19 ≈ 3.3 and R-49 ≈ 8.6 in m²·K/W',
          ],
        },
      },
      { say: 'Worked: a window of 1.5 m² with U = 2.8 W/(m²·K), 20 °C inside and 0 °C outside. P = 2.8 × 1.5 × 20 = 84 W. All day: 84 × 24 = 2016 Wh, about 2.0 kWh.' },
      { say: 'Watts times hours is watt-hours. A kilowatt-hour is 1000 of them, the bill’s unit. At 16 cents a kWh, that window costs about 32 cents on a 0 °C day.' },
      {
        check: {
          ask: 'A ceiling loses heat at 600 W. You add insulation that doubles its R, with the same temperatures. About what is the loss now?',
          replies: ['1200 W', '600 W', '300 W', '150 W'],
          right: 2,
          why: 'P = A ΔT ÷ R, so doubling R halves P: 300 W. A heat loss that is still 600 W would mean the insulation did nothing.',
        },
      },
      {
        say: 'The auditor’s tools are simple. Most of the value is in reading bills, looking carefully and measuring a few surfaces.',
        board: {
          title: 'The auditor’s tools',
          lines: [
            'Utility bills: kWh or therms, month by month',
            'Infrared thermometer or thermal camera: surface temperatures',
            'Blower door (professional): measures air leakage',
            'A checklist and a camera for the report',
          ],
        },
      },
      { say: 'Air leaks often cost as much as thin insulation. A thermal camera shows cold streaks at gaps, but reads surface temperature, which shiny metal fools.' },
      { say: 'Safety: never guess at old insulation. Loose gray vermiculite in an attic may contain asbestos. Leave it alone and call a licensed professional.' },
      {
        check: {
          ask: 'What is the best first step to learn where a house loses the most heat?',
          replies: ['Replace all the windows now', 'Read a year of bills, then inspect each surface', 'Buy a bigger furnace', 'Foam the attic first'],
          right: 1,
          why: 'Bills show how much energy goes in and when. Then you inspect the surfaces and put numbers on each. Spending money before measuring is how people fix the wrong thing.',
        },
      },
      {
        say: 'Findings are ranked by payback: a job’s cost divided by its yearly saving. Here is a house like Marcus’s attic, assuming electric resistance heat.',
        board: {
          title: 'Findings: rank by payback',
          lines: [
            'Payback (years) = job cost ÷ yearly savings',
            'Attic R-19 to R-49 saves about 373 W of loss',
            'Over 120 heating days at 16¢/kWh: about $172 a year',
            'A $1,500 job: 1500 ÷ 172 ≈ 8.7 years',
          ],
        },
      },
      { say: 'That assumes electric heat and a steady 20 K gap all winter, which is generous. Audits use degree-days. Other heaters change dollars, not physics.' },
      { say: 'Tell Marcus the order: air sealing and the attic are often first, and windows often last, since replacing them usually costs most per watt saved.' },
      {
        solve: {
          title: 'The attic today',
          prompt: 'Marcus’s attic floor is 100 m² with R = 3.3 m²·K/W. It is 20 °C inside and 0 °C in the attic. What is its heat loss, in watts?',
          answer: 606,
          tolerance: 5,
          unit: 'W',
          hints: [
            'Use P = A ΔT ÷ R, with ΔT = 20 K.',
            'P = 100 × 20 ÷ 3.3.',
          ],
          solution: 'P = A ΔT ÷ R = 100 × 20 ÷ 3.3 = 2000 ÷ 3.3 = 606 W. At R = 8.6 it would be 233 W, a saving of about 373 W.',
          after: 'Six hundred watts all winter, like six 100-watt bulbs left burning, leaking straight up.',
        },
      },
      {
        solve: {
          title: 'The yearly saving',
          prompt: 'The new insulation saves 373 W of heat loss for 24 hours a day over 120 heating days. Electric heat costs $0.16 per kWh. What is the saving per year, in dollars?',
          answer: 172,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            'Energy saved = 0.373 kW × 24 h × 120 days. That gives kWh.',
            'About 1074 kWh. Multiply by $0.16.',
          ],
          solution: 'Energy saved = 0.373 kW × 24 h × 120 days = 1074 kWh. Cost saved = 1074 × $0.16 = $172 a year. A $1,500 job pays back in about 8.7 years.',
          after: 'A payback of about nine years. For a house kept for decades, it is worth doing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does insulation lower a heating bill, and why can it never stop heat loss entirely?',
          look: ['resistance', 'slower', 'temperature', 'difference', 'heat'],
          model: 'Insulation raises the resistance R, so heat leaves more slowly for the same temperature difference. As long as it is colder outside than inside, some heat still flows, so the loss is never zero.',
        },
      },
      { pause: PAUSE },
      { say: 'A leak, a number and a payback. Last case: the machine that moves heat uphill, and whether it earns its price.' },
    ],
    recap: [
      'Heat loss through a surface is P = A ΔT ÷ R, or U A ΔT. Doubling R halves the loss.',
      'U.S. R-values convert to metric by multiplying by 0.176 m²·K/W. R-19 is about 3.3, R-49 about 8.6.',
      'Watts times hours is energy. Kilowatt-hours times the rate in dollars per kWh is cost.',
      'Findings are ranked by payback, cost divided by yearly savings, and measure first. Leave suspect insulation to licensed professionals.',
    ],
    words: [
      { term: 'R-value', means: 'thermal resistance of a layer; a higher R slows heat flow more' },
      { term: 'U-value', means: 'heat flow per square meter per kelvin, the inverse of R' },
      { term: 'kilowatt-hour', means: 'the energy of 1000 watts used for an hour, the unit of an electric bill' },
      { term: 'payback', means: 'the years it takes for savings to repay the cost of a job' },
      { term: 'thermal camera', means: 'a camera that shows surface temperatures, used to find leaks and gaps' },
      { term: 'blower door', means: 'a fan fitted in a doorway that measures how leaky a house is' },
    ],
    homework: {
      deed: 'Read your winter and summer utility bills and estimate one window’s loss',
      how: '1) Find two electric or gas bills at home, one from a cold month and one from a mild month (ask the person who pays them, or use your own). Write the kWh or therms and the cost for each. 2) Compute how much more energy the cold month used. 3) Measure one window (width × height in meters). Take U = 2.8 W/(m²·K) for a typical double-pane window. 4) For a 0 °C day with 20 °C inside, compute its heat loss in watts, then in kWh over 24 hours, then in cents at your rate. 5) Write your numbers and one sentence on what you learned. Do not go into an attic or onto a roof, and leave any old insulation alone.',
      link: 'https://www.energy.gov/energysaver',
    },
  },

  // ───────────────────────────────────────────── Lesson 12
  {
    id: 'phys201-12',
    title: 'On the job: comparing a heat pump and electric heat',
    minutes: 14,
    goals: [
      'Compute the coefficient of performance of a heat pump or refrigerator',
      'Compare running costs from the COP and the electric rate',
      'Explain why a heat pump does not break the first law',
    ],
    steps: [
      {
        say: 'Last case of the unit: heat pumps. The second law says you cannot turn heat into work perfectly, but it lets you move heat uphill for a fee.',
        board: {
          title: 'PHYS 201 · Lesson 12: Heat pumps and the COP',
          lines: [
            'The case: Elena’s quote for a heat pump',
            'COP: heat moved per unit of electricity',
            'The Carnot ceiling, and why real units fall short',
            'The comparison, told on one page',
          ],
        },
      },
      { say: 'Meet Elena. She heats with electric baseboards, and a contractor quotes a heat pump. She asks what every customer asks: will it really save money?' },
      { say: 'A heat pump is a refrigerator working for the other side: electric work moves heat from cold outdoor air indoors, delivering more than the work paid.' },
      {
        say: 'The measure is the coefficient of performance, COP: what you get out per unit of electricity put in. A baseboard heater gets exactly one.',
        board: {
          title: 'Coefficient of performance',
          lines: [
            'Heating: COP = Q_hot ÷ W (heat delivered per electricity)',
            'Cooling: COP = Q_cold ÷ W (heat removed per electricity)',
            'First law: Q_hot = Q_cold + W',
            'Baseboard heater: COP = 1. Heat pump: often 2 to 4',
          ],
        },
      },
      { say: 'Worked: a heat pump uses 1.5 kW of electricity and delivers 4.5 kW of heat. COP = 4.5 ÷ 1.5 = 3.0. Of that heat, 3.0 kW was pulled from the outdoors.' },
      { say: 'Does that break the first law? No. It moves energy, it does not make it. Of the 4.5 kW, 1.5 is electricity and 3.0 is outdoor heat carried indoors.' },
      {
        check: {
          ask: 'A refrigerator removes 300 W of heat from inside using 100 W of electricity. How much heat does it release into the kitchen?',
          replies: ['200 W', '300 W', '400 W', '100 W'],
          right: 2,
          why: 'Q_hot = Q_cold + W = 300 + 100 = 400 W. A refrigerator warms the kitchen by the heat it removes plus the electricity it uses.',
        },
      },
      {
        say: 'The second law caps the COP. The best heating COP depends only on the two temperatures, in kelvins.',
        board: {
          title: 'The Carnot ceiling',
          lines: [
            'Best heating COP = T_hot ÷ (T_hot − T_cold), kelvins',
            'Inside 21 °C (294 K), outside 0 °C (273 K): 294 ÷ 21 = 14',
            'Real units reach a fraction of that, often 2 to 4',
            'The bigger the temperature gap, the lower the COP',
          ],
        },
      },
      { say: 'Why does reality fall short? Compressors and fans waste energy, heat exchangers need a temperature gap, and the outdoor coil can frost in damp cold.' },
      { say: 'Ratings in the U.S.: HSPF2 for heating, SEER2 for cooling, plus ENERGY STAR. They are seasonal averages, so ask about your coldest days.' },
      {
        check: {
          ask: 'What happens to a heat pump’s real COP as the outdoor air gets colder?',
          replies: ['It rises, since there is more cold to draw from', 'It falls, since the temperature gap it must lift grows', 'It stays at 3.0 always', 'It becomes exactly 1.0 above freezing'],
          right: 1,
          why: 'The Carnot limit T_hot ÷ (T_hot − T_cold) falls as the gap widens, and real units follow it down. That is why cold-climate models are rated at low temperatures.',
        },
      },
      {
        say: 'Now Elena’s comparison. Say she needs 8,000 kWh of heat in a winter and pays 16 cents a kWh. Assume a seasonal COP of 3.0.',
        board: {
          title: 'Running cost for 8,000 kWh of heat',
          lines: [
            'Baseboard: 8000 × $0.16 = $1,280 a year',
            'Heat pump, COP 3.0: 8000 ÷ 3.0 = 2667 kWh ≈ $427',
            'Saving ≈ $853 a year (if the seasonal COP is 3.0)',
            'Payback = installed cost ÷ yearly saving, less rebates',
          ],
        },
      },
      { say: 'Refrigerant is not a homework topic. In the U.S., EPA rules require certified technicians to handle it, and the wiring is a licensed trade too.' },
      { say: 'Be fair in the comparison. State your assumptions: her electric rate, the climate, the unit’s COP on the coldest days, and that rates can change.' },
      { say: 'A tidy page for Elena: two options, the yearly cost of each, the upfront cost, the payback, and one line on what could change the answer.' },
      {
        solve: {
          title: 'Elena’s yearly saving',
          prompt: 'Elena needs 8,000 kWh of heat a year at $0.16 per kWh. Baseboards turn each kWh of electricity into one kWh of heat. A heat pump has a seasonal COP of 3.0. How many dollars a year does she save with the heat pump?',
          answer: 853,
          tolerance: 5,
          unit: 'dollars',
          hints: [
            'Baseboard cost = 8000 × 0.16. Heat pump electricity = 8000 ÷ 3.0 kWh, then times 0.16.',
            '$1,280 for the baseboards and about $427 for the heat pump. Subtract.',
          ],
          solution: 'Baseboard: 8000 × 0.16 = $1,280. Heat pump: 8000 ÷ 3.0 = 2667 kWh, and 2667 × 0.16 = $427. Saving = 1280 − 427 = $853 a year.',
          after: 'A saving of about $850 a year, if the seasonal COP holds. A payback calculation would use the installed price.',
        },
      },
      {
        solve: {
          title: 'The Carnot ceiling outdoors at 5 °C',
          prompt: 'Outdoors it is 5 °C and indoors 20 °C. What is the greatest possible heating COP between those temperatures? Convert to kelvins first (add 273.15).',
          answer: 19.5,
          tolerance: 0.3,
          hints: [
            'T_hot = 293.15 K and T_cold = 278.15 K. The gap is 15 K.',
            'COP = T_hot ÷ (T_hot − T_cold) = 293.15 ÷ 15.',
          ],
          solution: 'COP_max = T_hot ÷ (T_hot − T_cold) = 293.15 ÷ (293.15 − 278.15) = 293.15 ÷ 15 = 19.5. Real units reach perhaps 3 to 4 here, a small fraction of the ceiling.',
          after: 'The ceiling is high, and real machines reach only a fraction of it. Always ask for the rated COP.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a heat pump deliver more heat than the electricity it uses, without breaking the first law?',
          look: ['moves', 'outdoor', 'electricity', 'energy', 'heat'],
          model: 'The heat pump does not make the heat. It uses electricity to move heat from the cold outdoors to the warm indoors. The delivered heat equals the electricity plus the heat taken from outside, so energy is conserved.',
        },
      },
      { pause: PAUSE },
      { say: 'That is unit three: sound, light and heat as paid work. Now unit four. You choose one real project, and you keep it.' },
    ],
    recap: [
      'COP for heating is Q_hot ÷ W, and for cooling Q_cold ÷ W. A baseboard heater has COP 1, and a heat pump often 2 to 4.',
      'The first law gives Q_hot = Q_cold + W. A heat pump moves heat, so it can deliver more than the electricity it uses.',
      'The Carnot ceiling T_hot ÷ (T_hot − T_cold) falls as the temperature gap grows. Real units reach only a fraction of it.',
      'Compare options with running cost, upfront cost and payback, state your assumptions, and leave refrigerant to certified technicians.',
    ],
    words: [
      { term: 'coefficient of performance', means: 'heat delivered or removed per unit of electrical work, COP' },
      { term: 'heat pump', means: 'a machine that uses work to move heat from a colder place to a warmer one' },
      { term: 'refrigerant', means: 'the fluid that carries heat around a heat pump or refrigerator' },
      { term: 'seasonal rating', means: 'an efficiency averaged over a season, such as HSPF2 or SEER2' },
      { term: 'baseboard heater', means: 'an electric resistance heater, which turns each kWh into one kWh of heat' },
      { term: 'installed cost', means: 'the total price of buying and fitting equipment, used with savings to find payback' },
    ],
    homework: {
      deed: 'Cost an appliance’s year and compare it with a heat pump scenario',
      how: '1) Find your electric rate in dollars per kWh from a bill (or use $0.16). 2) Pick one appliance at home that shows its energy use, such as a refrigerator’s EnergyGuide label in kWh per year, or a space heater’s watts on its label. 3) Compute its yearly cost: kWh per year times the rate, or watts times hours of use divided by 1000, times the rate. 4) For a space heater, imagine the same heat from a heat pump at COP 3.0 and compute the cost again. 5) Put the numbers in a small table, add one sentence of assumptions, and save it as a file or photo.',
      link: 'https://www.energystar.gov',
    },
  },
  // ───────────────────────────────────────────── Lesson 13
  {
    id: 'phys201-13',
    title: 'Project 1: plan your room sound survey',
    minutes: 14,
    goals: [
      'State a measurable question and a prediction for your room',
      'Compute volume, modes and a predicted RT60 before measuring',
      'Write a one-page plan with tools, steps and safety',
    ],
    steps: [
      {
        say: 'Unit four is your own project, in four sittings. You measure how a room sounds, change one thing, measure again and report it. Today, the plan.',
        board: {
          title: 'PHYS 201 · Lesson 13: Plan your project',
          lines: [
            'The project: measure and improve one room’s sound',
            'Four sittings: plan, measure, improve, show',
            'A question you can measure, and a prediction',
            'Today’s output: a one-page plan',
          ],
        },
      },
      { say: 'Pick a small room you can use: a bedroom, a study, a bathroom. It must be yours or have permission, and you must be able to change one thing in it.' },
      { say: 'Keep it small on purpose. A big hall is harder to measure, and a small room lets one blanket or rug make a change you can actually hear.' },
      { say: 'Start with a question numbers can answer. “Does my room sound good?” is not one. “How long does a clap ring, before and after a blanket?” is.' },
      {
        check: {
          ask: 'Which is the best question for the project?',
          replies: ['Is my bedroom a good room?', 'How much does a 4 m² curtain shorten the ring time of my study?', 'Which acoustic foam brand is best?', 'Is sound always louder at night?'],
          right: 1,
          why: 'It names one measurable quantity, the ring time, and one change, the curtain. You can measure it before and after. The others are opinions or too broad to answer from your room.',
        },
      },
      {
        say: 'The plan fits on one page. Each part answers a question a reader would ask.',
        board: {
          title: 'The plan in one page',
          lines: [
            'Question: one measurable thing, one change',
            'Measure: room size, background noise, clap decay',
            'Predict: V, RT60 from Sabine, first modes',
            'Safety: moderate volumes, your room, your permission',
          ],
        },
      },
      {
        say: 'Worked example: a study 3.6 by 3.0 by 2.5 meters. Compute its volume and surfaces, then guess an average absorption coefficient from lesson 9’s table.',
        board: {
          title: 'Worked: the room’s numbers',
          lines: [
            'Room 3.6 × 3.0 × 2.5 m: V = 27 m³',
            'Surface area = 10.8 + 10.8 + 33 = 54.6 m²',
            'Guess α ≈ 0.12, so A = 54.6 × 0.12 = 6.55 m²',
            'RT60 = 0.161 × 27 ÷ 6.55 = 0.66 s',
          ],
        },
      },
      { say: 'The first axial modes of that room: 3.6 m gives 47.6 Hz, 3.0 m gives 57.2 Hz, 2.5 m gives 68.6 Hz. Write predictions down before you measure.' },
      { say: 'Why predict first? A prediction can be wrong, and that is how you learn. A measurement with no prediction cannot tell you whether your model works.' },
      {
        say: 'Now choose the one change, and predict what it does. Predict the new absorption, then the new RT60.',
        board: {
          title: 'The change and its prediction',
          lines: [
            'One change only: hang a 4 m² curtain on one wall',
            'α: wall 0.10 becomes curtain 0.40, so ΔA = 4 × 0.30 = 1.2',
            'New A = 7.75. New RT60 = 4.35 ÷ 7.75 = 0.56 s',
            'Prediction: about 0.1 s shorter, a drop near 15%',
          ],
        },
      },
      { say: 'Tools, free or nearly: a tape measure, your phone’s recorder, a free audio editor such as Audacity, a sound-meter app, and your own hands to clap.' },
      { say: 'Safety and fairness: no loud tones, no popping balloons near ears, and tell those you share the room with. Your hearing cannot be replaced.' },
      {
        check: {
          ask: 'Why change only one thing between the before and after measurements?',
          replies: ['It makes the report shorter', 'So any difference can be blamed on that change', 'Because acoustics has only one variable', 'To save money on materials'],
          right: 1,
          why: 'If you change two things, you cannot tell which one caused the difference. Changing one thing at a time is what makes an experiment a fair test.',
        },
      },
      {
        code: {
          title: 'Your plan statement',
          kind: 'write',
          prompt: 'Write 3 to 5 sentences: your room, your one change, and your prediction in numbers, a predicted RT60 before and after.',
          starter: 'My room is',
          tests: [
            { name: '40 to 130 words', words: [40, 130] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'Mentions RT60 or the ring time', uses: 'RT60|ring', flags: 'i' },
            { name: 'Says you predict something', uses: 'predict', flags: 'i' },
            { name: 'Names the one change', uses: 'curtain|rug|blanket|hang|add|lay', flags: 'i' },
            { name: 'Gives numbers', uses: '[0-9]\\.[0-9]|[0-9]+ ?(s|seconds)' },
          ],
          hints: [
            'Say what room it is and its size, then name the one change, such as a blanket or a rug.',
            'End with the numbers: “I predict the RT60 will fall from about 0.7 s to about 0.6 s.”',
          ],
          solution: 'My room is a small study, 3.6 by 3.0 by 2.5 meters, with a volume of about 27 cubic meters. I will change one thing: hang a heavy 4 m² curtain on the longest wall. From Sabine’s formula I predict the RT60 will fall from about 0.66 s to about 0.56 s. I will measure it with repeated claps recorded on my phone.',
          review: 'Look for: one room, one change, a numeric prediction with units, and how it will be measured. It should be something a reader could check afterward.',
          after: 'A prediction with numbers is a promise you can keep or break honestly. That is science.',
        },
      },
      {
        solve: {
          title: 'Predict another room',
          prompt: 'A room is 4.5 m × 3.5 m × 2.4 m, with total absorption A = 8.0 m². Find its volume first. What is its predicted RT60, in seconds?',
          answer: 0.76,
          tolerance: 0.02,
          unit: 's',
          hints: [
            'V = 4.5 × 3.5 × 2.4. That is 15.75 × 2.4.',
            'V = 37.8 m³. RT60 = 0.161 × 37.8 ÷ 8.0.',
          ],
          solution: 'V = 4.5 × 3.5 × 2.4 = 37.8 m³. RT60 = 0.161 × 37.8 ÷ 8.0 = 6.086 ÷ 8.0 = 0.76 s.',
          after: 'Under a second, so this room rings moderately. Compare it with Priya’s 1.0 s.',
        },
      },
      {
        solve: {
          title: 'The lowest mode',
          prompt: 'For the 4.5 m dimension of that room, what is the lowest axial room mode, f = v ÷ (2L)? Use v = 343 m/s. Answer in Hz.',
          answer: 38.1,
          tolerance: 0.5,
          unit: 'Hz',
          hints: [
            'Axial mode for L = 4.5 m with n = 1: f = v ÷ (2L).',
            'f = 343 ÷ 9.0.',
          ],
          solution: 'f = v ÷ (2L) = 343 ÷ (2 × 4.5) = 343 ÷ 9.0 = 38.1 Hz. That is a deep note, just below the lowest string of a bass guitar (about 41 Hz).',
          after: 'Lower than most phone speakers can play. You will hear it more as a boom in the room than from any tone.',
        },
      },
      {
        note: {
          prompt: 'Write the question your project will answer, in one sentence with a number in it.',
          example: 'How much does a 4 m² heavy curtain shorten the clap-decay time of my study, from a predicted 0.66 s?',
        },
      },
      { pause: PAUSE },
      { say: 'Plan done. Next sitting, you collect your baseline numbers with a clean routine you can repeat.' },
    ],
    recap: [
      'A good project question names one measurable quantity and one change, such as the ring time before and after a curtain.',
      'Predict before measuring: compute V, estimate A, get RT60 = 0.161V/A, and list the first modes f = v/(2L) for each dimension.',
      'Change one thing at a time, so any difference belongs to that change.',
      'Keep the plan to a page with tools, steps and safety: moderate volumes, your own room, and your hearing protected.',
    ],
    words: [
      { term: 'hypothesis', means: 'a prediction you can test, stated before you measure' },
      { term: 'variable', means: 'something that can change in an experiment, such as the curtain or the room’s absorption' },
      { term: 'baseline', means: 'your measurement before any change, which later results are compared with' },
      { term: 'axial mode', means: 'a standing wave between one pair of parallel walls' },
      { term: 'fair test', means: 'an experiment where only the one thing under test is changed' },
    ],
    homework: {
      deed: 'Write the one-page plan for your room sound survey',
      how: '1) Choose a small room you may use. 2) Measure its length, width and height with a tape measure and write them down in meters. 3) Compute the volume and the total surface area (floor, ceiling and four walls). 4) Guess an average absorption coefficient from lesson 9 (hard rooms 0.08 to 0.12; furnished rooms a bit higher), compute A and the predicted RT60 = 0.161 V ÷ A. 5) Compute the first axial mode for each dimension. 6) Name your one change, such as a heavy blanket or curtain of known area, and predict the new RT60. 7) Write it on one page with your question, tools, safety notes and permission. Save a photo or file.',
      link: 'https://www.audacityteam.org',
    },
  },

  // ───────────────────────────────────────────── Lesson 14
  {
    id: 'phys201-14',
    title: 'Project 2: collect your baseline data',
    minutes: 14,
    goals: [
      'Run a clap test and a noise check you can repeat',
      'Read a decay time from a recording',
      'Keep a clean data log with repeats',
    ],
    steps: [
      {
        say: 'Today you take the baseline: the room as it stands. Everything later is compared with it, so we do it carefully, and more than once.',
        board: {
          title: 'PHYS 201 · Lesson 14: The baseline',
          lines: [
            'Today: the baseline, before any change',
            'Noise floor, then claps, repeated',
            'Reading T20 from a recording',
            'Keeping a log you can trust',
          ],
        },
      },
      { say: 'Keep the log on paper or a spreadsheet: date, time, spot, reading, units and notes. If it is not written down, it did not happen.' },
      {
        say: 'Step one is the noise floor. Door shut, devices off, read a sound-meter app for 30 seconds at two or three spots, and write the range.',
        board: {
          title: 'The noise floor',
          lines: [
            'Door shut, devices off, 30 s a spot, 2 or 3 spots',
            'Write the range, such as 32 to 36 dB',
            'A clap’s peak should be 30 dB or more above that',
            'If not: a quieter time, or a sharper clap',
          ],
        },
      },
      { say: 'Why? A clap must be far louder than the room’s own noise, or you cannot watch it fade. Aim for at least 30 dB between the peak and the noise floor.' },
      {
        say: 'Step two is the clap test. Same routine every time, so your numbers are comparable before and after.',
        board: {
          title: 'The clap test, step by step',
          lines: [
            'Phone recording on, held still about 1 m from you',
            'Stand in the middle, one sharp clap, then silence',
            'Wait 5 s and repeat: five claps at each of two spots',
            'Write the time, spots and anything that hums',
          ],
        },
      },
      { say: 'Switch off fans and noisy machines, close the window, ask for quiet, and note what you could not stop. Turn off auto-level and noise cancelling.' },
      { say: 'Do not rush. A good baseline takes about twenty minutes of calm, and the minutes you save here are the ones you pay for later.' },
      {
        check: {
          ask: 'The clap’s peak is only 15 dB above the room noise. What should you do?',
          replies: ['Use the data as it is', 'Make the room quieter or the clap sharper, then repeat', 'Divide the result by two', 'Delete the noise from the file'],
          right: 1,
          why: 'With so little range, the end of the decay is buried in noise and your T20 will be wrong. Fix the measurement conditions, rather than trusting a bad recording.',
        },
      },
      { say: 'Reading the recording: open it in Audacity or another editor, zoom in on one clap, show decibels. Find the peak, then the point 20 dB below it.' },
      {
        say: 'That time is our T20 (standards start 5 dB below the peak). Because a full decay is 60 dB, we triple it for an estimate of RT60.',
        board: {
          title: 'From T20 to RT60',
          lines: [
            'T20 = time for the level to fall 20 dB after the peak',
            'RT60 ≈ 3 × T20 (a 60 dB fall, from a 20 dB piece)',
            'Example: T20 = 0.22 s gives RT60 ≈ 0.66 s',
            'Use the average of your repeats, and note the spread',
          ],
        },
      },
      { say: 'A hand clap is a rough source and a phone a rough microphone, so your numbers will wobble. That is fine if you repeat and report the spread honestly.' },
      {
        check: {
          ask: 'Why record five claps at each spot rather than one?',
          replies: ['To see the scatter and average out chance', 'To measure five different rooms', 'To use up the phone’s memory', 'Because one clap is too quiet to record'],
          right: 0,
          why: 'No single clap is perfect. Several show how much the result varies, and their average is more reliable than any one of them.',
        },
      },
      { say: 'Optional hum test: hum low to high and notice which pitches boom. Most voices stop near 80 Hz, so you meet the second and third modes, not the first.' },
      {
        lab: {
          title: 'A practice clap test',
          at: 0,
          intro: 'Come to the demonstration table. The lab has a test booth and a recorder. Practice the whole routine here before you do it at home.',
          steps: [
            {
              do: 'Read the noise floor in the booth',
              see: 'The meter settles near 30 dB. Any clap you record should peak at least 30 dB above that, so near 60 dB or more.',
            },
            {
              do: 'Clap once and view the decay on the screen',
              ask: 'The level falls from 70 dB to 50 dB in 0.21 s. What is the RT60 estimate?',
              replies: ['0.07 s', '0.21 s', '0.63 s'],
              right: 2,
              why: 'A 20 dB fall took 0.21 s, so a 60 dB fall takes about three times that: 3 × 0.21 = 0.63 s.',
            },
            {
              do: 'Clap four more times and read each T20',
              see: 'The T20 readings are 0.21, 0.23, 0.20, 0.22 and 0.24 s. They scatter by a few hundredths of a second. That scatter is normal.',
            },
            {
              do: 'Average the five readings',
              ask: 'What is the mean of 0.21, 0.23, 0.20, 0.22 and 0.24 s?',
              replies: ['0.20 s', '0.22 s', '0.24 s'],
              right: 1,
              why: 'The sum is 1.10 s, and 1.10 ÷ 5 = 0.22 s. Report it with its spread, about plus or minus 0.02 s.',
            },
          ],
          record: 'In your own words: how will you know your own clap data is good enough?',
          after: 'Noise floor, repeats, an average and a spread. That routine is what makes a measurement believable.',
        },
      },
      {
        solve: {
          title: 'From a decay to RT60',
          prompt: 'In your clap recording the level falls 20 dB in 0.35 s. What is your estimate of RT60, in seconds?',
          answer: 1.05,
          tolerance: 0.03,
          unit: 's',
          hints: [
            'A full RT60 is a 60 dB fall. Your 20 dB piece is a third of it.',
            'RT60 ≈ 3 × 0.35.',
          ],
          solution: 'RT60 ≈ 3 × T20 = 3 × 0.35 = 1.05 s. That is a roomy, echoey space, like a bare kitchen.',
          after: 'Just over a second. A hard-walled room often rings about that long.',
        },
      },
      {
        solve: {
          title: 'How big is the scatter?',
          prompt: 'Five T20 readings are 0.30, 0.34, 0.32, 0.36 and 0.28 s. Report the spread as half the range, the highest minus the lowest, divided by two. What is it, in seconds?',
          answer: 0.04,
          tolerance: 0.005,
          unit: 's',
          hints: [
            'The highest reading is 0.36 s and the lowest is 0.28 s.',
            'The range is 0.36 − 0.28 = 0.08 s. Half of that.',
          ],
          solution: 'Range = 0.36 − 0.28 = 0.08 s, and half the range is 0.04 s. The mean is 0.32 s, so you would report 0.32 s plus or minus 0.04 s.',
          after: 'Mean 0.32 s, plus or minus 0.04 s. A later difference must be bigger than that to count.',
        },
      },
      {
        note: {
          prompt: 'Draw the table you will use for your log: the columns, the units and a place for notes.',
          example: 'Columns: date, time, spot (A or B), clap number, T20 in s, notes (fan on, window open). One row per clap.',
        },
      },
      { pause: PAUSE },
      { say: 'Next sitting you change one thing and measure again, then ask whether the difference is real.' },
    ],
    recap: [
      'Measure the noise floor first. The clap’s peak should be at least 30 dB above it, or the decay is buried.',
      'Use the same routine every time: same spots, same clap, same phone position. Record five claps per spot.',
      'T20 is the time to fall 20 dB after the peak, and RT60 ≈ 3 × T20. Average the repeats and report the spread.',
      'Log date, time, spot, readings, units and notes, and save the raw recordings.',
    ],
    words: [
      { term: 'noise floor', means: 'the background sound level a measurement must rise above' },
      { term: 'T20', means: 'the time for a sound to fall 20 decibels after its peak' },
      { term: 'spread', means: 'how much repeated readings differ, such as half the range' },
      { term: 'repeatable', means: 'done the same way each time so results can be compared' },
      { term: 'raw data', means: 'the original recordings and readings, kept before any calculation' },
    ],
    homework: {
      deed: 'Collect the baseline clap and noise data for your room',
      how: '1) Quiet the room: close windows, switch off fans and devices you can, and tell housemates. 2) Read a sound-meter app for 30 seconds at two spots and write the range. 3) With your phone recording about 1 m away, stand in the middle and clap once, sharply, then stay silent for 5 seconds. Repeat to get five claps at spot A, then move and do five at spot B. 4) Open the recording in Audacity (free) or any audio editor, view the waveform in decibels (the track’s name menu offers Waveform (dB)), then drag-select from the peak to the point 20 dB down and read the length in the selection bar: that is T20. 5) Compute RT60 ≈ 3 × T20 for each, the average and the spread. 6) Save the raw recordings and your table, and take a photo of the setup.',
      link: 'https://www.audacityteam.org',
    },
  },

  // ───────────────────────────────────────────── Lesson 15
  {
    id: 'phys201-15',
    title: 'Project 3: check the data, change one thing',
    minutes: 14,
    goals: [
      'Judge whether a difference is bigger than the scatter',
      'Predict and test the effect of one change',
      'Compare measured and predicted RT60 honestly',
    ],
    steps: [
      {
        say: 'You have a baseline. Today you check it, change one thing, measure again, and decide honestly whether the change worked.',
        board: {
          title: 'PHYS 201 · Lesson 15: Check and improve',
          lines: [
            'Today: check, change one thing, measure again',
            'Scatter: is the difference real?',
            'Predicted versus measured',
            'Writing down the surprises',
          ],
        },
      },
      { say: 'Before you change anything, look at the baseline. Do your five readings agree? If one is wild, think about what happened that time, and note it.' },
      { say: 'Now compare with your prediction. Sabine’s formula assumes sound spreads evenly, so in small rooms and at low notes it is only roughly right.' },
      {
        say: 'Expect some gap. Your absorption guesses came from a table, and your room holds books, a bed and a window.',
        board: {
          title: 'Does the prediction match?',
          lines: [
            'Measured 0.72 s against predicted 0.66 s: a 9% gap',
            'Within about 30% is a decent first agreement',
            'A big gap means a bad α guess or a flat clap',
            'Say which, and how you would check',
          ],
        },
      },
      { say: 'A gap is not a failure. Report it and your best explanation. An honest gap beats a number nudged to look right.' },
      { say: 'Now the change: one thing, such as a heavy blanket or curtain, or a rug. Keep its size and place as in your plan, and take a photo of it.' },
      { say: 'Predict first, again. Added absorption is area times the change in α. A 4 m² curtain at 0.40 over wall at 0.10 adds 1.2: A = 7.75, RT60 = 0.56 s.' },
      {
        say: 'Now test whether the change is real. A simple rule: if the after readings sit clearly apart from the before readings, trust it.',
        board: {
          title: 'Is the change real?',
          lines: [
            'Before: 0.62, 0.66, 0.70 s (mean 0.66, spread ±0.04)',
            'After: 0.52, 0.55, 0.58 s (mean 0.55, spread ±0.03)',
            'Difference 0.11 s: bigger than either spread, so real',
            'If the ranges overlapped, you could not say',
          ],
        },
      },
      {
        check: {
          ask: 'Before readings span 0.60 to 0.72 s. After readings span 0.58 to 0.70 s. What can you say?',
          replies: ['The change worked well', 'The ranges overlap, so no clear effect', 'The change made it worse', 'The room gained volume'],
          right: 1,
          why: 'The after range sits inside the before range, so the shift is smaller than the scatter. You cannot claim an effect. Collect more data or report that you cannot tell.',
        },
      },
      { say: 'If the after number is longer than before, do not hide it. Ask what else changed: a door, a fan, a different spot. Redo it. Surprises are data.' },
      {
        check: {
          ask: 'You predicted 0.56 s and measured 0.55 s. What is the best conclusion?',
          replies: ['Sabine’s formula is always exact', 'Good agreement for this room and this change; it is one test', 'The microphone is perfect', 'The room cannot be improved'],
          right: 1,
          why: 'Close agreement is encouraging, but it is one room and one change, with a rough microphone. Say the model worked here and what would make you trust it more.',
        },
      },
      { say: 'Log what else changed too: time of day, background noise, who was in the room. Same spots, same clap, same phone placement as in the baseline.' },
      {
        say: 'Before you leave the room, save everything. Data you cannot find later is data you did not take.',
        board: {
          title: 'Checklist before you leave the room',
          lines: [
            'Photos of the before and after setups',
            'Raw recordings saved with clear file names',
            'A table: each reading, units, spot, notes',
            'A backup of the files in a second place',
          ],
        },
      },
      {
        solve: {
          title: 'The absorption behind a measurement',
          prompt: 'A baseline test gives RT60 = 0.90 s in a room of V = 40 m³. What total absorption A does that imply, in m²? Use RT60 = 0.161 V ÷ A.',
          answer: 7.16,
          tolerance: 0.1,
          unit: 'm²',
          hints: [
            'Rearrange: A = 0.161 V ÷ RT60.',
            'A = 0.161 × 40 ÷ 0.90 = 6.44 ÷ 0.90.',
          ],
          solution: 'A = 0.161 V ÷ RT60 = 0.161 × 40 ÷ 0.90 = 6.44 ÷ 0.90 = 7.16 m². So the room soaks up as much as 7.2 square meters of perfect absorber.',
          after: 'You have turned a clap into an absorption number. That is how consultants work backward from a measurement.',
        },
      },
      {
        solve: {
          title: 'Predict after a rug',
          prompt: 'A rug adds ΔA = 3.0 m² of absorption to that same room (V = 40 m³, A = 7.16 m²). What RT60 do you predict now, in seconds?',
          answer: 0.63,
          tolerance: 0.02,
          unit: 's',
          hints: [
            'New A = 7.16 + 3.0.',
            'RT60 = 0.161 × 40 ÷ 10.16 = 6.44 ÷ 10.16.',
          ],
          solution: 'New A = 7.16 + 3.0 = 10.16 m². RT60 = 6.44 ÷ 10.16 = 0.634, about 0.63 s, down from 0.90 s. Then you would measure to see whether it did.',
          after: 'A drop from 0.90 s to 0.63 s is well beyond a typical scatter of a few hundredths. A real change, if it measures so.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you know your improvement is real and not just noise?',
          look: ['scatter', 'repeat', 'range', 'overlap', 'difference'],
          model: 'I repeat the measurement several times before and after, and compare the ranges. If the after readings sit clearly apart from the before readings, and the difference is bigger than the scatter, the change is real. If the ranges overlap, I cannot claim it.',
        },
      },
      { pause: PAUSE },
      { say: 'One sitting to go: turning your numbers into a one-page report, a résumé line and a thirty-second story.' },
    ],
    recap: [
      'Check the baseline first: do the repeats agree? Note any wild reading and its cause.',
      'Compare with Sabine’s prediction. Within about 30% is a decent first agreement; report any gap and your best explanation.',
      'Change one thing, predict its effect with ΔA = area × change in α, then measure again the same way.',
      'A difference is real only if it is bigger than the scatter. If the ranges overlap, say you cannot tell.',
    ],
    words: [
      { term: 'scatter', means: 'how much repeated readings vary from one another' },
      { term: 'prediction', means: 'a number worked out from theory before measuring' },
      { term: 'overlap', means: 'when two sets of readings cover some of the same values, so a difference cannot be claimed' },
      { term: 'control', means: 'keeping everything else the same so one change can be tested' },
      { term: 'raw recording', means: 'the saved original audio file, before any analysis' },
    ],
    homework: {
      deed: 'Make your one change, measure again and compare with your prediction',
      how: '1) Without moving anything else, make the one change from your plan: hang the blanket or curtain, or lay the rug. Take a photo. 2) Repeat the baseline routine exactly: the same spots, the same clap and the same phone position, five claps at each spot, with the noise floor checked first. 3) Read each T20, compute RT60 ≈ 3 × T20, and the average and spread for after. 4) Put before and after side by side in a table and draw one simple chart in a spreadsheet or on paper. 5) Write three sentences: the measured change, whether it is bigger than the scatter, and how it compares with your prediction. Save the files and photos.',
    },
  },

  // ───────────────────────────────────────────── Lesson 16
  {
    id: 'phys201-16',
    title: 'Project 4: report it and put it to work',
    minutes: 14,
    goals: [
      'Write a one-page report with a result and its limits',
      'Turn the project into a résumé line and an interview answer',
      'Name what to study next',
    ],
    steps: [
      {
        say: 'Last sitting. You measured a room, predicted, changed one thing and measured again: a consultant’s work in miniature. Now make it readable.',
        board: {
          title: 'PHYS 201 · Lesson 16: Finish and show',
          lines: [
            'Today: finish and show',
            'One page, from question to result',
            'Résumé line, portfolio, interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report is one page. The result goes at the very top, because a reader gives you ten seconds before deciding to go on.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-sentence result at the top',
            'Question and method: room size, tools, spots',
            'Table or chart: before and after, with spread',
            'Limits and next step; photos at the bottom',
          ],
        },
      },
      { say: 'Lead with the answer. “A 4 m² curtain cut my study’s RT60 from 0.66 s to 0.55 s” beats a paragraph of background every time.' },
      { say: 'Do not hide the method. A reader should be able to repeat what you did tomorrow, in their own room, and compare their number with yours.' },
      { say: 'Show the spread: write 0.55 s plus or minus 0.03. And be plain about limits: a phone mic is not calibrated, and a clap is not a standard source.' },
      {
        say: 'Here are the numbers for the headline, worked out so every claim is checkable.',
        board: {
          title: 'The numbers for the headline',
          lines: [
            'Before 0.66 s, after 0.55 s',
            'Drop = 0.11 s, or 0.11 ÷ 0.66 ≈ 17%',
            'Predicted 0.56 s: agreed within 0.01 s',
            'Limits: phone mic, hand clap, one room',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best headline for the report?',
          replies: ['I did acoustics and it worked', 'A curtain shortened my study’s RT60 from 0.66 to 0.55 s (±0.03), about 17%', 'Sound measurements are interesting', 'The room sounds much better now'],
          right: 1,
          why: 'It names the change, the quantity, before and after with units, the uncertainty and the percent. A reader knows exactly what you found and how firm it is.',
        },
      },
      { say: 'A résumé line is one sentence with a verb, a number and a tool: “Cut a 27 m³ room’s reverberation time 17% using Audacity and Sabine’s formula.”' },
      {
        say: 'The project can live in three places, and each wants a different shape.',
        board: {
          title: 'Where the project lives',
          lines: [
            'Résumé: one line under Projects',
            'Portfolio: the one-page PDF, the data file, photos',
            'Interview: 30 seconds: question, action, result, lesson',
            'Honest scope: a home survey, not a professional one',
          ],
        },
      },
      { say: 'The 30-second interview answer has four parts: the question, what you did, the result with a number, and what you would do next. Say it aloud.' },
      {
        check: {
          ask: 'Which claim is honest on a résumé for this project?',
          replies: ['Acoustic engineer', 'Measured and cut the reverberation time of a home room 17% using free tools', 'Fixed all noise problems for clients', 'Certified acoustics consultant'],
          right: 1,
          why: 'It says what you did, with a number and the tools. The other lines claim a job, clients or a certificate you do not have. Honest scope is what makes a project believable.',
        },
      },
      { say: 'Next steps. PHYS 202 takes you into modern physics, and the Acoustical & Audio Engineering and Optical & Photonics degrees take waves much further.' },
      { say: 'Outside the game, the Acoustical Society of America and the Audio Engineering Society offer free resources. Room EQ Wizard is a free next tool.' },
      {
        code: {
          title: 'The headline sentence',
          kind: 'write',
          prompt: 'Write the headline sentence of your report, one or two sentences of 20 to 45 words: what you changed, the before and after RT60 in seconds, and the percent change.',
          starter: 'Hanging a curtain',
          tests: [
            { name: '20 to 45 words', words: [20, 45] },
            { name: '1 or 2 sentences', sentences: [1, 2] },
            { name: 'Mentions RT60, reverberation or ring time', uses: 'RT60|reverberation|ring', flags: 'i' },
            { name: 'Gives before and after in seconds', uses: 'seconds|[0-9] ?s\\b', flags: 'i' },
            { name: 'Gives a decimal number', uses: '[0-9]\\.[0-9]+' },
            { name: 'Gives a percent', uses: '%|percent', flags: 'i' },
          ],
          hints: [
            'Name what you changed, then the quantity: “cut my study’s RT60 from … to …”.',
            'Finish with the percent: “a drop of about 17 percent”.',
          ],
          solution: 'Hanging a 4 m² curtain on one wall cut my study’s RT60 from 0.66 seconds to 0.55 seconds, a drop of about 17 percent, measured with repeated claps in a free audio editor.',
          review: 'Look for: the change named, the quantity with before and after values and units, a percent that matches the numbers, and the way it was measured.',
          after: 'One sentence, all the facts. That is the line a reader remembers.',
        },
      },
      {
        solve: {
          title: 'The percent drop',
          prompt: 'Before, your RT60 was 0.66 s. After, it was 0.55 s. By what percent did it fall? Give it to the nearest tenth.',
          answer: 16.7,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'The drop is 0.66 − 0.55 = 0.11 s.',
            'Percent = 0.11 ÷ 0.66 × 100.',
          ],
          solution: 'Drop = 0.66 − 0.55 = 0.11 s. Percent = 0.11 ÷ 0.66 × 100 = 16.7%. Always divide by the before value, the baseline.',
          after: 'About 17 percent. Dividing by the after value instead would give 20 percent, a common slip.',
        },
      },
      {
        solve: {
          title: 'How close was the prediction?',
          prompt: 'You predicted 0.56 s and measured 0.55 s. What is the difference as a percent of the prediction, to the nearest tenth?',
          answer: 1.8,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The difference is 0.56 − 0.55 = 0.01 s.',
            'Percent = 0.01 ÷ 0.56 × 100.',
          ],
          solution: 'The difference is 0.01 s. As a percent of the prediction, 0.01 ÷ 0.56 × 100 = 1.8%. Excellent agreement, though it is one room and one test.',
          after: 'Under two percent. Say it was close, and be honest that one room is one test.',
        },
      },
      {
        explain: {
          ask: 'In your own words, as a thirty-second interview answer: what did you do in this project, and what did you find?',
          look: ['measured', 'reverberation', 'curtain', 'seconds', 'predicted'],
          model: 'I wanted to know whether hanging a curtain would shorten the ring time of my study. I measured it with repeated claps and an audio editor, predicted a drop with Sabine’s formula, then measured again. The ring time fell from 0.66 to 0.55 seconds, close to my prediction.',
        },
      },
      { pause: PAUSE },
      { say: 'That completes Waves, Light and Heat. Modern Physics comes next, where relativity and the quantum break these older rules. Well done.' },
    ],
    recap: [
      'A one-page report leads with the result and its number, then the question, the method, a table or chart with spread, the limits and the next step.',
      'Show uncertainty and limits plainly: a phone microphone and a hand clap give honest estimates, not laboratory values.',
      'A résumé line has a verb, a number and a tool, and claims only what you did. The 30-second answer is question, action, result, next time.',
      'Next steps: PHYS 202, the Acoustical & Audio Engineering and Optical & Photonics degrees, and free tools and societies outside the game.',
    ],
    words: [
      { term: 'headline result', means: 'the one-sentence finding put first in a report, with its numbers' },
      { term: 'uncertainty', means: 'how firm a measured number is, such as plus or minus 0.03 s' },
      { term: 'portfolio', means: 'a collection of your work, such as a report, data and photos, that you can show' },
      { term: 'limitation', means: 'a plain statement of what a method cannot tell you' },
      { term: 'percent change', means: 'the change divided by the starting value, times 100' },
    ],
    homework: {
      deed: 'Finish your one-page report, save it as a PDF and send it to one person',
      how: '1) Put your headline result at the top with numbers, units and the percent change. 2) Add the question, the method (the room size, your tools, the spots), a table of before and after readings with the spread, and one chart. 3) Add a short Limits section: phone microphone, hand clap, one room, anything that changed. 4) Add two photos and one line on what you would try next. 5) Save it as a PDF and send it to a friend, a teacher or a family member, asking for one comment on what was clear or unclear. 6) Write one résumé line for the project and say your thirty-second story aloud once. Keep the PDF and the data files together.',
      link: 'https://acousticalsociety.org',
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
  {
    ask: 'A pipe is closed at one end and its lowest resonance is 343 Hz. What is its second resonance?',
    replies: ['686 Hz', '1029 Hz', '343 Hz', '1372 Hz'],
    right: 1,
    why: 'A pipe closed at one end makes only odd multiples of its lowest note: 343, 1029, 1715 Hz. Doubling to 686 Hz would need an antinode at both ends.',
  },
  {
    ask: 'A guitar string plays 330 Hz open. You press a fret so the vibrating length is three quarters of the whole, tension unchanged. What is the new frequency?',
    replies: ['247 Hz', '330 Hz', '495 Hz', '440 Hz'],
    right: 3,
    why: 'Frequency goes as 1 ÷ L. Three quarters the length gives 4/3 the frequency: 330 × 4/3 = 440 Hz. Multiplying by 3/4 gives 247 Hz, the wrong direction.',
  },
  {
    ask: 'A speaker measures 80 dB at 1 m in open air with nothing to reflect the sound. About what level would you measure at 4 m?',
    replies: ['68 dB', '74 dB', '76 dB', '60 dB'],
    right: 0,
    why: 'Four times the distance is two doublings, and each doubling costs 6 dB. 80 − 12 = 68 dB.',
  },
  {
    ask: 'A concave mirror has radius of curvature 40 cm. An object is 60 cm in front of it. Where is the image?',
    replies: ['15 cm, virtual', '60 cm, real', '30 cm, real', '30 cm, virtual'],
    right: 2,
    why: 'f = 20 cm. 1/d_i = 1/20 − 1/60 = 2/60, so d_i = 30 cm. Positive means a real image in front of the mirror.',
  },
  {
    ask: 'You mix 0.10 kg of water at 90 °C with 0.40 kg of water at 20 °C in an insulated cup. What is the final temperature?',
    replies: ['20 °C', '34 °C', '55 °C', '48 °C'],
    right: 1,
    why: 'T_f = (0.10 × 90 + 0.40 × 20) ÷ 0.50 = (9 + 8) ÷ 0.50 = 34 °C. It is near the cold water’s temperature, since there is four times as much of it.',
  },
  {
    ask: 'An attic floor of 80 m² has R = 4.0 m²·K/W. It is 20 K warmer below than above. What is its heat loss?',
    replies: ['16,000 W', '100 W', '400 W', '1,600 W'],
    right: 2,
    why: 'P = A ΔT ÷ R = 80 × 20 ÷ 4.0 = 400 W. Forgetting to divide by R gives 1,600 W.',
  },
  {
    ask: 'A room has V = 100 m³ and total absorption A = 20 m². By Sabine’s formula, what is its RT60?',
    replies: ['0.8 s', '1.2 s', '8.0 s', '0.4 s'],
    right: 0,
    why: 'RT60 = 0.161 V ÷ A = 0.161 × 100 ÷ 20 = 0.81 s. More absorption in the denominator makes the room less echoey.',
  },
  {
    ask: 'A fiber test has a source level of −2.0 dBm and the meter reads −5.5 dBm. What is the link loss?',
    replies: ['7.5 dB', '5.5 dB', '2.75 dB', '3.5 dB'],
    right: 3,
    why: 'Loss = source level − received level = −2.0 − (−5.5) = 3.5 dB. Adding the two readings, or quoting just one of them, is a common slip.',
  },
  {
    ask: 'A heat pump uses 1.5 kW of electricity and delivers 4.5 kW of heat. What is its COP?',
    replies: ['0.33', '1.5', '3.0', '6.0'],
    right: 2,
    why: 'COP = heat delivered ÷ work = 4.5 ÷ 1.5 = 3.0. The other 3.0 kW came from the outdoor air, so no energy was created.',
  },
  {
    ask: 'Before a change, three clap tests gave 0.62, 0.66 and 0.70 s. Which set of after readings is the best evidence the change really helped?',
    replies: ['0.60, 0.65, 0.70 s', '0.50, 0.53, 0.56 s', 'A single reading of 0.40 s', '0.62, 0.66, 0.70 s'],
    right: 1,
    why: 'Every after reading lies below every before reading, so the difference is larger than the scatter. The first set overlaps almost completely, and a single reading shows no scatter at all.',
  },
];
