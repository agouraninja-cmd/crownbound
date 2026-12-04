// OPT 303 — Optical Systems Design & Measurement. Professor Ravi Anantharam, the Prism Room (the
// Beacon Hall, Ironhold). Specifying a lens system; ray tracing and optimization;
// interferometry and precision measurement; cameras, lidar and sensor systems. Builds on OPT 301
// (thin lenses, aberrations, diffraction, interference). Its stations: 0 the demonstration
// table (a lens kit and a printed spec sheet), 1 the optical table (lenses, a camera sensor,
// a flat to test), 2 the laser bench (the interferometer, a pulsed diode and a fast detector).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'opt303-1',
    title: 'Specifying a lens system',
    minutes: 13,
    goals: [
      'Turn a customer’s need into numbers: field of view, f-number and resolution',
      'Compute the focal length a sensor and field of view require',
      'Compare the diffraction blur of a lens with the size of a sensor’s pixels',
    ],
    steps: [
      {
        say: 'Welcome to the last course in the optics series. Until now you analyzed lenses somebody gave you. Today you start the other way: what lens do we need?',
        board: {
          title: 'OPT 303 · Lesson 1: Specifying a lens system',
          lines: [
            'From a need to a specification',
            'Field of view and focal length',
            'f-number, light and depth of field',
            'Resolution: pixels, diffraction and MTF',
          ],
        },
      },
      { say: 'Nobody orders a lens by its curvatures. A customer says, “I want a camera that reads a license plate at 20 meters.” You turn that into numbers.' },
      {
        say: 'A good specification is measurable. It lists what the system must do, plus the limits it must stay within. Every line can be tested on a bench.',
        board: {
          title: 'What an optical specification holds',
          lines: [
            'Field of view (angle) and working distance',
            'Sensor size and pixel pitch',
            'f-number (light, depth of field)',
            'Resolution: MTF at a stated spatial frequency',
            'Wavelength band, distortion limit, size, weight, cost',
          ],
        },
      },
      { say: 'Start with field of view. A lens focused on a far scene forms its image one focal length behind. The sensor’s width then covers an angle set by f.' },
      {
        say: 'Half the sensor width over the focal length is the tangent of half the angle. Solve it either way. A wider view means a shorter lens.',
        board: {
          title: 'Field of view',
          lines: [
            'FOV = 2 × arctan( w ÷ 2f )   (w = sensor width)',
            'f = (w ÷ 2) ÷ tan(FOV ÷ 2)',
            'Sensor 6.4 mm wide, FOV 60°: f = 3.2 ÷ tan 30° = 5.54 mm',
            'Same sensor, f = 12 mm: FOV = 29.9°',
          ],
        },
      },
      {
        check: {
          ask: 'Same sensor, but you swap in a lens with twice the focal length. What happens to the field of view, roughly?',
          replies: ['It doubles', 'It stays the same', 'It gets about half as wide', 'It becomes zero'],
          right: 2,
          why: 'For small angles FOV ≈ w ÷ f, so doubling f roughly halves the field. At wide angles the arctangent bends it slightly, but the direction is the same: longer lens, narrower view.',
        },
      },
      { say: 'Now light. Gathered light goes as 1 ÷ N², so a system for dusk needs a small f-number. A small N costs money, because the lens gets large.' },
      { say: 'Two lenses with the same f-number let in the same light per pixel area. That is why f-number, not diameter alone, goes on the spec.' },
      { say: 'It also costs depth of field: a lower f-number thins the range of sharp distances. A parking camera wants deep focus, so a higher N is fair.' },
      {
        say: 'Resolution is the hard line. The sensor has pixels of pitch p. Its finest pattern is one cycle per two pixels: the Nyquist frequency, 1 ÷ (2p).',
        board: {
          title: 'Sensor resolution',
          lines: [
            'Nyquist frequency = 1 ÷ (2p)',
            'p = 2 μm = 0.002 mm: 1 ÷ 0.004 = 250 line pairs per mm',
            'The lens must deliver contrast at that frequency',
            'MTF: contrast of the image ÷ contrast of the object',
            'A spec says, e.g., “MTF ≥ 30% at 100 lp/mm”',
          ],
        },
      },
      {
        check: {
          ask: 'A sensor has 2 μm pixels. Another has 1 μm pixels in the same size sensor. Which has the higher Nyquist frequency, and by how much?',
          replies: ['The 2 μm one, by two times', 'They are equal', 'The 1 μm one, by two times', 'The 1 μm one, by four times'],
          right: 2,
          why: 'Nyquist = 1 ÷ (2p), so halving the pitch doubles it: 250 versus 500 lp/mm. But the lens must also deliver contrast at that frequency, which is often the real limit.',
        },
      },
      { say: 'Even a perfect lens cannot beat diffraction, which you met in OPT 301. A round aperture blurs a point into the Airy disc, which grows with N.' },
      {
        say: 'Out to its first dark ring the disc is 2.44 λ N across. At f/4 and 550 nm that is 5.4 micrometers, wider than a 2 μm pixel.',
        board: {
          title: 'The Airy disc',
          lines: [
            'Airy disc diameter = 2.44 × λ × N',
            'λ = 550 nm = 0.55 μm',
            'f/2.8: 2.44 × 0.55 × 2.8 = 3.76 μm',
            'f/4:   2.44 × 0.55 × 4 = 5.37 μm',
            'Smaller pixels do not help once the Airy disc is bigger',
          ],
        },
      },
      {
        lab: {
          title: 'Does this lens meet the spec?',
          at: 1,
          intro: 'On the optical table Ellis hands you a lens, a sensor and the customer’s spec: field of view near 30°, f/4, pixels no smaller than the blur allows.',
          steps: [
            {
              do: 'Focus a distant window and measure lens-to-sensor distance',
              see: 'The sharp image forms 12.0 mm behind the lens, so the focal length is f = 12.0 mm. The sensor is 6.4 mm wide, with 3.0 μm pixels.',
            },
            {
              do: 'Compute the field of view',
              ask: 'What horizontal field of view does f = 12 mm give on a 6.4 mm sensor?',
              replies: ['About 30°', 'About 15°', 'About 53°'],
              right: 0,
              why: 'FOV = 2 arctan(3.2 ÷ 12) = 2 × 14.9° = 29.9°, so it meets the 30° spec. Forgetting the factor of two gives 15°.',
            },
            {
              do: 'Measure the aperture and find the f-number',
              see: 'The open aperture is 3.0 mm across. N = f ÷ D = 12 ÷ 3.0 = 4.0. The lens is f/4, as specified.',
            },
            {
              do: 'Compare the Airy disc with the pixel',
              ask: 'The Airy disc at f/4 is 5.4 μm and the pixel is 3.0 μm. What does this tell you?',
              replies: ['The pixels are smaller than the best blur, so the lens, not the sensor, limits detail', 'The sensor is the limit and a lens upgrade would help', 'The spec is impossible'],
              right: 0,
              why: 'A perfect f/4 lens already spreads a point across about two pixels. Real aberrations only add to it. The spec is workable, but the detail ceiling comes from the optics.',
            },
          ],
          record: 'In your own words: how would you decide whether to buy a lens with a smaller f-number or a sensor with smaller pixels?',
          after: 'That is a design review in miniature: compute each line of the spec from the parts, then decide which part needs to change.',
        },
      },
      {
        solve: {
          title: 'Focal length for a field of view',
          prompt: 'A full-frame sensor is 36 mm wide. You want a horizontal field of view of 40°, with the lens focused far away. What focal length, in millimeters?',
          answer: 49.5,
          tolerance: 0.5,
          unit: 'mm',
          hints: [
            'Use f = (w ÷ 2) ÷ tan(FOV ÷ 2). Here w ÷ 2 = 18 mm and FOV ÷ 2 = 20°.',
            'tan 20° = 0.364. So f = 18 ÷ 0.364.',
          ],
          solution: 'f = 18 mm ÷ tan 20° = 18 ÷ 0.3640 = 49.5 mm. That is why a nominal 50 mm lens is called “normal” on a full-frame camera.',
          after: 'Fifty millimeters, near what the eye sees as natural.',
        },
      },
      {
        solve: {
          title: 'Airy disc at f/4',
          prompt: 'What is the Airy disc diameter, 2.44 λ N, for a lens at f/4 working in green light of 550 nm? Answer in micrometers.',
          answer: 5.37,
          tolerance: 0.05,
          unit: 'μm',
          hints: [
            'Use λ = 0.55 μm so the answer comes out in micrometers.',
            '2.44 × 0.55 × 4.',
          ],
          solution: 'D = 2.44 × 0.55 μm × 4 = 5.37 μm. At f/8 it would double to 10.7 μm. That is why stopping down too far makes pictures soft, even if the lens is perfect.',
          after: 'Diffraction sets the floor, and no lens beats it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a customer’s wish a bad specification until you turn it into numbers?',
          look: ['measurable', 'test', 'field of view', 'resolution', 'numbers', 'verify'],
          model: 'A wish cannot be tested. Numbers such as field of view, f-number and MTF at a stated frequency can be measured on a bench, so you and the customer can agree whether the design passes.',
        },
      },
      { pause: PAUSE },
      { say: 'We have a spec. Next, software turns it into curvatures and glass, one ray at a time.' },
    ],
    recap: [
      'A specification turns a need into testable numbers: field of view, f-number, resolution, band, and limits on size and cost.',
      'FOV = 2 arctan(w/2f). A longer focal length gives a narrower view.',
      'Sensor Nyquist frequency is 1/(2p). MTF says how much contrast the lens delivers at a frequency.',
      'The Airy disc, 2.44 λ N across, sets a diffraction floor. Lower N gives a smaller blur.',
    ],
    words: [
      { term: 'specification', means: 'a list of measurable requirements a design must meet' },
      { term: 'field of view', means: 'the angle the sensor covers through the lens' },
      { term: 'pixel pitch', means: 'the center-to-center spacing of pixels on the sensor' },
      { term: 'Nyquist frequency', means: 'the finest pattern a sensor can record, 1/(2p)' },
      { term: 'MTF', means: 'modulation transfer function: how much contrast a lens passes at each detail size' },
      { term: 'Airy disc', means: 'the diffraction blur of a point through a round aperture, 2.44 λ N across' },
    ],
    homework: {
      deed: 'Write a specification for a camera you would want, then check a real one',
      how: 'Part 1: pick a use, such as a doorbell camera or a phone macro lens, and write five measurable lines: field of view, f-number, sensor size, resolution target and the distance it must work at. Part 2: find the datasheet of one real camera module or lens and compute its field of view from its focal length and sensor width. Compare with the claimed value and note any difference.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'opt303-2',
    title: 'Ray tracing and optimization',
    minutes: 13,
    goals: [
      'Trace a ray through a refracting surface, paraxially and exactly',
      'Explain a merit function and how an optimizer uses it',
      'Design an achromatic doublet’s element powers from the glasses’ Abbe numbers',
    ],
    steps: [
      {
        say: 'You have a spec. Now choose surfaces and glasses. Nobody does that by hand anymore; ray-trace software does, but you must know what it does.',
        board: {
          title: 'OPT 303 · Lesson 2: Ray tracing and optimization',
          lines: [
            'Tracing a ray surface by surface',
            'Paraxial versus exact rays',
            'The merit function and optimizing',
            'Worked design: the achromatic doublet',
          ],
        },
      },
      { say: 'The idea is plain: send rays from an object point through the surfaces, apply Snell’s law at each, and see where they land. That is ray tracing.' },
      {
        say: 'If every ray ended at one point, the lens would be perfect. How far they miss is the error, and spot diagrams show exactly that.',
      },
      {
        say: 'Quick version first. For rays near the axis, a surface of radius R between indexes n and n′ has a simple rule. Its power is φ = (n′ − n) ÷ R.',
        board: {
          title: 'Paraxial trace, one surface',
          lines: [
            'Power φ = (n′ − n) ÷ R',
            'n′u′ = n u − y φ   (u = ray slope, y = height)',
            'Example: R = 50 mm, n = 1, n′ = 1.5, parallel ray y = 10',
            'n′u′ = −10 × 0.5 ÷ 50 = −0.1, so u′ = −0.0667',
            'Focus at y ÷ |u′| = 150 mm = n′R ÷ (n′ − n)',
          ],
        },
      },
      { say: 'That is the paraxial answer, good for small angles. Now trace the same surface exactly, with a ray 10 mm off axis, using real Snell’s law.' },
      {
        say: 'At height 10 mm, sin i = 10 ÷ 50 = 0.2, so i = 11.54°. Snell: sin r = 0.2 ÷ 1.5 = 0.1333, r = 7.66°. The ray turns toward the axis by i − r = 3.87°.',
      },
      {
        say: 'It crosses the axis 10 ÷ tan 3.87° = 147.7 mm past the surface point, which sits 1.01 mm past the vertex. So it focuses at 148.7 mm, not 150.',
        board: {
          title: 'Exact trace of the same ray',
          lines: [
            'sin i = 10 ÷ 50 = 0.2 → i = 11.54°',
            'sin r = 0.2 ÷ 1.5 = 0.1333 → r = 7.66°',
            'Bend toward axis: i − r = 3.87°',
            'Crosses axis 147.7 mm beyond the surface point',
            'Total from vertex: 148.7 mm. Paraxial said 150 mm.',
          ],
        },
      },
      {
        check: {
          ask: 'The edge ray crossed the axis at 148.7 mm while central rays focus at 150 mm. Which aberration is this?',
          replies: ['Chromatic aberration', 'Distortion', 'Spherical aberration', 'Astigmatism'],
          right: 2,
          why: 'Rays at different heights focus at different points, even for one color on the axis. That is spherical aberration, and the 1.3 mm gap is its longitudinal size here.',
        },
      },
      { say: 'Software traces thousands of rays this way, at several colors and field angles, and reports spot size, wavefront error and MTF.' },
      {
        say: 'To improve, the designer defines a merit function: one number, such as the RMS spot size summed over the field and colors. Lower is better.',
        board: {
          title: 'Optimization',
          lines: [
            'Variables: curvatures, thicknesses, spacing, glass choice',
            'Merit function: weighted sum of squared errors',
            'Constraints: focal length, minimum thickness, total length',
            'Optimizer (damped least squares) changes variables to lower it',
            'It finds a nearby minimum, not always the best one',
          ],
        },
      },
      { say: 'It nudges the variables, retraces, and keeps a change if the merit function drops, then repeats. Zemax OpticStudio and Code V are widely used.' },
      { say: 'The catch: it finds the nearest valley. A poor starting design can end in a poor minimum. Experience gives the start, and the optimizer polishes it.' },
      {
        say: 'Now a classic design by hand. An achromat pairs a crown and a flint whose powers cancel the color error. The Abbe number V measures dispersion.',
        board: {
          title: 'Achromatic doublet',
          lines: [
            'Abbe number V = (n_d − 1) ÷ (n_F − n_C): high V, low dispersion',
            'Condition: φ₁ ÷ V₁ + φ₂ ÷ V₂ = 0   and   φ₁ + φ₂ = φ',
            'φ₁ = φ V₁ ÷ (V₁ − V₂),   φ₂ = −φ V₂ ÷ (V₁ − V₂)',
            'BK7 crown V₁ = 64.2, F2 flint V₂ = 36.4, f = 100 mm',
            'f₁ = 43.3 mm (φ₁ = 0.0231 mm⁻¹), f₂ = −76.4 mm',
          ],
        },
      },
      {
        check: {
          ask: 'An optimizer ends at a design with a decent merit function, but a designer knows a very different layout could do better. Why did the optimizer stop?',
          replies: ['It ran out of rays', 'It reached a local minimum nearby and could not climb out', 'Snell’s law failed', 'The merit function was zero'],
          right: 1,
          why: 'The optimizer moves downhill from its starting design. If it reaches a small valley, every nearby change looks worse, so it stops, even if a deeper valley lies elsewhere.',
        },
      },
      {
        lab: {
          title: 'Singlet versus doublet',
          at: 1,
          intro: 'On the optical table Ellis has a plain singlet and a cemented doublet of about the same focal length, and a camera to see each spot.',
          steps: [
            {
              do: 'Focus a collimated white-light beam through the singlet',
              see: 'The spot is a bright core with a halo, and red and blue fringes. The best focus for red and for blue are about a millimeter apart.',
            },
            {
              do: 'Close the iris in front of the singlet by half',
              see: 'The halo shrinks and the spot gets sharper, but dimmer. The edge rays, which suffer most from spherical aberration, are gone. The color fringes remain.',
            },
            {
              do: 'Swap in the doublet with the iris wide open',
              ask: 'What changes compared with the singlet at full aperture?',
              replies: ['A much tighter spot with little color fringe', 'A bigger, redder spot', 'No change at all'],
              right: 0,
              why: 'The crown and flint disperse in opposite directions so red and blue focus together, and the pair’s shapes also reduce spherical aberration. More glass, more freedom, a tighter spot.',
            },
          ],
          record: 'In your own words: what does stopping down fix, and what does a doublet fix?',
          after: 'More surfaces and glasses mean more variables for the optimizer. That is why camera lenses have so many elements.',
        },
      },
      {
        solve: {
          title: 'Spherical aberration of one surface',
          prompt: 'A single surface, R = 50 mm from air to n = 1.5 glass, focuses paraxial rays at 150 mm. An exact ray at height 10 mm crosses the axis at 148.7 mm from the vertex. How much shorter is that, in mm?',
          answer: 1.3,
          tolerance: 0.15,
          unit: 'mm',
          hints: [
            'Subtract the exact crossing from the paraxial focus.',
            '150 − 148.66.',
          ],
          solution: 'The exact crossing is 148.66 mm from the vertex, so the shortfall is 150 − 148.66 = 1.34 mm, about 1.3 mm. The longitudinal spherical aberration of this ray is about 1.3 mm.',
          after: 'Over a centimeter of beam height, that small shift is the blur an optimizer works to remove.',
        },
      },
      {
        solve: {
          title: 'A doublet’s crown lens',
          prompt: 'Design a 100 mm achromat from BK7 crown (V₁ = 64.2) and F2 flint (V₂ = 36.4). Use φ₁ = φ V₁ ÷ (V₁ − V₂). What focal length, in mm, does the crown element need?',
          answer: 43.3,
          tolerance: 0.3,
          unit: 'mm',
          hints: [
            'The total power is φ = 1 ÷ 100 mm = 0.0100 mm⁻¹, and V₁ − V₂ = 27.8.',
            'φ₁ = 0.0100 × 64.2 ÷ 27.8 = 0.02309. Then f₁ = 1 ÷ φ₁.',
          ],
          solution: 'φ₁ = 0.0100 × 64.2 ÷ 27.8 = 0.02309 mm⁻¹, so f₁ = 43.3 mm. The flint then has φ₂ = 0.0100 − 0.02309 = −0.01309, f₂ = −76.4 mm. Check: φ₁/V₁ + φ₂/V₂ = 0.',
          after: 'A strong positive crown, a weaker negative flint: the same pattern in every achromat.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is a merit function, and why can an optimizer get stuck?',
          look: ['merit', 'error', 'lower', 'variables', 'minimum', 'start'],
          model: 'A merit function is one number that sums up how bad the image is, such as spot size over several colors and field angles. The optimizer changes variables to lower it, but it only follows the slope downhill, so a poor starting design can end in a local minimum that is not the best.',
        },
      },
      { pause: PAUSE },
      { say: 'A design on a screen is a promise. The next lesson shows how we measure whether the glass kept it.' },
    ],
    recap: [
      'Ray tracing applies Snell’s law at each surface. A paraxial trace is a fast estimate; an exact trace shows aberrations like spherical aberration.',
      'A merit function sums image errors into one number. An optimizer varies the design to lower it, and can stall in a local minimum.',
      'An achromatic doublet pairs a positive crown with a negative flint so φ₁/V₁ + φ₂/V₂ = 0.',
      'More elements give more variables, which is why complex lenses can be much sharper.',
    ],
    words: [
      { term: 'ray tracing', means: 'following rays through a system using Snell’s law at each surface' },
      { term: 'paraxial', means: 'describing rays close to the axis and at small angles' },
      { term: 'merit function', means: 'a single number that scores how far a design is from its goals' },
      { term: 'optimization', means: 'varying a design’s parameters automatically to lower the merit function' },
      { term: 'Abbe number', means: 'a measure of a glass’s dispersion; a higher number means less dispersion' },
      { term: 'spot diagram', means: 'a plot of where traced rays land on the image plane' },
    ],
    homework: {
      deed: 'Trace a ray by hand and try a free ray-trace tool',
      how: 'Part 1: pick a glass surface with R = 40 mm, air to n = 1.5, and a ray 8 mm off the axis. Compute sin i = 8 ÷ 40, then Snell’s law for r, then where the exact ray crosses the axis, and compare with the paraxial focus n′R ÷ (n′ − n) = 120 mm. Part 2: search for a free ray-optics tool or a browser simulator of lenses and play with moving a lens and watching the rays. Write down what happened to the spot when you changed one curvature.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'opt303-3',
    title: 'Interferometry and precision measurement',
    minutes: 13,
    goals: [
      'Explain how a Michelson interferometer counts fringes to measure distance',
      'Convert fringes in a flat-surface test into a height error',
      'State why interferometers need coherence and vibration isolation',
    ],
    steps: [
      {
        say: 'You built a design. How do you know the glass matches it? You compare against a wavelength of light. Interferometers measure a fraction of one.',
        board: {
          title: 'OPT 303 · Lesson 3: Interferometry and precision measurement',
          lines: [
            'The Michelson interferometer',
            'Counting fringes as distance',
            'Testing a flat or a lens surface',
            'What it takes: coherence and stillness',
          ],
        },
      },
      { say: 'The Michelson interferometer splits a laser beam in two. Each half goes to a mirror and comes back. They rejoin at a detector, where they interfere.' },
      {
        say: 'If one mirror moves back half a wavelength, that beam’s path grows a whole wavelength, out and back. One cycle of phase: one fringe sweeps past.',
        board: {
          title: 'Counting fringes',
          lines: [
            'Mirror moves d: path changes by 2d',
            'One fringe = one wavelength of path = λ ÷ 2 of mirror motion',
            'N fringes: d = N λ ÷ 2',
            'HeNe, λ = 632.8 nm: one fringe = 316.4 nm',
            '100 fringes = 31.64 μm',
          ],
        },
      },
      {
        lab: {
          title: 'Counting fringes at the laser bench',
          at: 2,
          intro: 'Come to the laser bench. Priya has a Michelson built on the table, a helium-neon laser, and a mirror on a small screw. Goggles on, please.',
          steps: [
            {
              do: 'Switch on and look at the screen where the two beams meet',
              see: 'A set of bright and dark rings, or stripes, fills the screen. The beams interfere because the laser is coherent.',
            },
            {
              do: 'Turn the screw slowly and watch the pattern',
              see: 'Rings appear to grow from the center and flow outward, one after another. Each ring that passes is one fringe.',
            },
            {
              do: 'Count 100 fringes passing and read the screw’s travel',
              ask: 'The mirror moved how far for 100 fringes of a 632.8 nm laser?',
              replies: ['About 31.6 μm', 'About 63.3 μm', 'About 0.63 μm'],
              right: 0,
              why: 'd = N λ ÷ 2 = 100 × 632.8 nm ÷ 2 = 31,640 nm = 31.6 μm. The factor of 2 comes from the light going out and back.',
            },
            {
              do: 'Tap the table lightly and watch the pattern',
              see: 'The fringes shake and blur. A footstep moved a mirror by a fraction of a wavelength. This is why interferometers sit on isolated tables.',
            },
          ],
          record: 'In your own words: why does one fringe correspond to half a wavelength of mirror motion?',
          after: 'A ruler made of light. You just measured a displacement in units smaller than a hair’s width, by counting.',
        },
      },
      {
        say: 'To test a surface, put the part where a mirror was. Fizeau and Twyman–Green interferometers do this. A perfect flat gives straight, even fringes.',
      },
      {
        say: 'Any hill or dip bends a fringe. A fringe that shifts by a fraction of its spacing marks a surface height error of that fraction times λ/2.',
        board: {
          title: 'Reading a flat’s fringes',
          lines: [
            'Straight, even fringes: a flat surface',
            'Fringe bent by a fraction f of its spacing:',
            'height error = f × λ ÷ 2',
            'λ = 632.8 nm, f = 0.4: 0.4 × 316.4 = 126.6 nm',
            'Optics are often specified λ/10 (63 nm) or better',
          ],
        },
      },
      {
        check: {
          ask: 'A test flat shows fringes bent by one full fringe spacing at one edge, using a 632.8 nm laser. About how high or low is that edge?',
          replies: ['632.8 nm', '316.4 nm', '63.3 nm', '1,265 nm'],
          right: 1,
          why: 'A full fringe of bending is one fringe, which is λ/2 of surface height: 316.4 nm. The light travels down and back, so the surface error counts twice in the path.',
        },
      },
      { say: 'Modern interferometers move the reference a quarter fringe at a time, record several pictures, and compute the height at every pixel.' },
      { say: 'One more version: Newton’s rings. A lens resting on a flat plate shows circular fringes where the air gap grows. Opticians use them to check curves.' },
      { say: 'That is phase-shifting interferometry. It reads a surface to about a hundredth of a wavelength, and the output is a color map of hills and valleys.' },
      {
        lab: {
          title: 'Testing a flat on the optical table',
          at: 1,
          intro: 'At the optical table, Ellis has a reference flat and a polished glass flat to compare, a laser and a camera. We will read the part’s fringes.',
          steps: [
            {
              do: 'Lay the test flat against the reference at a slight angle',
              see: 'A pattern of straight, evenly spaced dark lines fills the overlap. Straight lines mean the two surfaces are flat to the same shape.',
            },
            {
              do: 'Look for a bend in the lines near one edge',
              see: 'The lines curve at one edge, bending toward the thin gap by about 40% of the fringe spacing. That edge of the test flat is slightly rolled off.',
            },
            {
              do: 'Estimate the edge error with a 632.8 nm laser',
              ask: 'About how big is the roll-off in height?',
              replies: ['About 127 nm', 'About 253 nm', 'About 630 nm'],
              right: 0,
              why: 'Height error = fraction × λ/2 = 0.4 × 316.4 nm = 126.6 nm, close to λ/5. The spec for the part was λ/10, so it is out of spec and goes back to polishing.',
            },
          ],
          record: 'In your own words: what does a straight, evenly spaced set of fringes tell you about a surface?',
          after: 'Optical shops do this at every stage of polishing. The fringes tell the polisher where to take off glass.',
        },
      },
      { say: 'Interferometers are also used on tough jobs. Telescope mirrors are tested this way before they ever see a star.' },
      { say: 'Interferometers measure more than flats. They test whole lenses in transmission, mirror shapes, and even the flatness of silicon wafers for chips.' },
      {
        check: {
          ask: 'A friend says a footstep near an interferometer should not matter, since the floor moves by only micrometers. What is wrong with that?',
          replies: ['Nothing, the floor is too small a change', 'A fringe is only half a wavelength, about 0.3 μm, so micrometers sweep many fringes', 'The laser turns off', 'Footsteps change the laser’s color'],
          right: 1,
          why: 'One fringe is λ/2, about 316 nm for a HeNe laser. A micrometer of motion sweeps three fringes, which blurs the pattern. That is why tables float on air.',
        },
      },
      {
        say: 'Two conditions make it work. Coherence: the beams must keep a steady phase, so their paths must differ by less than the coherence length. And calm.',
        board: {
          title: 'What an interferometer needs',
          lines: [
            'Coherence length: a HeNe laser reaches tens of centimeters',
            'Keep the two paths nearly equal',
            'Vibration: a shift of λ/10 ruins a measurement',
            'So: heavy tables on air cushions, enclosed beams',
            'Air currents and temperature change the path too',
          ],
        },
      },
      {
        solve: {
          title: 'Counting mirror travel',
          prompt: 'In a Michelson using a 632.8 nm laser, you count 250 fringes while one mirror moves. How far did it move, in micrometers? Use d = N λ ÷ 2.',
          answer: 79.1,
          tolerance: 0.5,
          unit: 'μm',
          hints: [
            'd = N × λ ÷ 2, with λ = 0.6328 μm.',
            '250 × 0.6328 ÷ 2.',
          ],
          solution: 'd = 250 × 0.6328 μm ÷ 2 = 79.1 μm. About the thickness of a human hair, measured by counting 250 stripes.',
          after: 'The same idea at a grander scale: LIGO uses 4 km arms, and its fringes shift for lengths far smaller than a proton.',
        },
      },
      {
        solve: {
          title: 'Height error from fringes',
          prompt: 'A test flat’s fringes bend by 0.40 of the fringe spacing near one edge. The laser is 632.8 nm. What is the height error of that edge, in nm?',
          answer: 126.6,
          tolerance: 1,
          unit: 'nm',
          hints: [
            'One full fringe of bending corresponds to λ ÷ 2 = 316.4 nm of height.',
            'Multiply 316.4 nm by 0.40.',
          ],
          solution: 'Height error = fraction × λ ÷ 2 = 0.40 × 316.4 nm = 126.6 nm. That is about λ/5, worse than a λ/10 spec, so the part would be repolished.',
          after: 'Reading a curve with a ruler, and finding a flaw one-fifth of a wavelength deep.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do interferometers need a coherent source and a vibration-isolated table?',
          look: ['coherent', 'phase', 'fringes', 'vibration', 'path', 'wavelength'],
          model: 'Fringes appear only if the two beams keep a steady phase, which needs a coherent source and nearly equal paths. The fringes shift with path changes of a fraction of a wavelength, so a vibration or air current blurs the pattern and spoils the measurement.',
        },
      },
      { pause: PAUSE },
      { say: 'Fringes measure a surface. For the last lesson, we measure whole scenes: cameras and lidar, and how engineers combine them.' },
    ],
    recap: [
      'A Michelson interferometer splits a beam and recombines it. Moving a mirror by d changes the path by 2d, so N fringes mean d = Nλ/2.',
      'In a flat test, straight even fringes mean a flat surface. A fringe bent by a fraction f marks a height error of f × λ/2.',
      'Phase-shifting interferometers take several pictures to map a surface to about λ/100.',
      'Interferometry needs coherent light and isolation from vibration and drafts.',
    ],
    words: [
      { term: 'interferometer', means: 'an instrument that splits light, recombines it, and measures the fringes' },
      { term: 'fringe', means: 'one bright or dark band of an interference pattern' },
      { term: 'Michelson interferometer', means: 'a two-mirror interferometer whose fringe count measures mirror motion' },
      { term: 'coherence length', means: 'the path difference over which a light source still makes fringes' },
      { term: 'phase-shifting interferometry', means: 'taking several fringe pictures with a moved reference to compute surface height' },
      { term: 'λ/10', means: 'a common surface quality spec: errors no larger than a tenth of a wavelength' },
    ],
    homework: {
      deed: 'See interference fringes and compute a tiny distance',
      how: 'Part 1: look at the colored rings in a soap bubble, a puddle with a thin oil slick, or two clean microscope slides pressed together; the colored bands are interference fringes. Part 2: compute: a Michelson counts 1000 fringes with a 632.8 nm laser, so the mirror moved d = N λ/2. Write the answer in micrometers and compare it with the width of a hair, about 70 μm.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'opt303-4',
    title: 'Cameras, lidar and sensor systems',
    minutes: 13,
    goals: [
      'Explain how an image sensor makes a picture and what limits its noise',
      'Compute range from a lidar’s time of flight and depth from stereo disparity',
      'Compare cameras and lidar, and say why systems often use both',
    ],
    steps: [
      {
        say: 'The last lesson of the series. A lens and a sensor make a camera. Add a pulsed laser and you have lidar. Today we compare them.',
        board: {
          title: 'OPT 303 · Lesson 4: Cameras, lidar and sensor systems',
          lines: [
            'How an image sensor works',
            'Noise: photons and SNR',
            'Lidar: ranging with light',
            'Camera versus lidar, and using both',
          ],
        },
      },
      { say: 'An image sensor is a grid of tiny photodiodes. Light makes electrons in each, and the electrons collected during exposure are read out as a number.' },
      {
        say: 'For color, each pixel sits under a red, green or blue filter. The Bayer pattern has two greens for each red and blue; software fills in the rest.',
        board: {
          title: 'The image sensor',
          lines: [
            'Each pixel: photodiode, collects electrons during exposure',
            'Bayer filter: 50% green, 25% red, 25% blue',
            'Demosaicing: software estimates the missing colors',
            'Quantum efficiency: fraction of photons that make electrons',
            'Readout converts charge to a digital number',
          ],
        },
      },
      { say: 'Light arrives as photons, at random. Even a perfect sensor sees the count in a pixel vary from frame to frame. That is shot noise.' },
      {
        say: 'If the average count is N electrons, the typical fluctuation is √N. So signal-to-noise is N ÷ √N = √N. More photons help only as a square root.',
        board: {
          title: 'Photon noise',
          lines: [
            'N electrons collected: noise = √N',
            'SNR = N ÷ √N = √N',
            'N = 10,000 e⁻: SNR = 100',
            'Twice the exposure: SNR × 1.41',
            'Four frames averaged: SNR × 2',
          ],
        },
      },
      {
        lab: {
          title: 'Noise in a dim picture',
          at: 1,
          intro: 'At the optical table, Ellis has a camera looking at a gray card under very dim light, and a computer to show the pictures.',
          steps: [
            {
              do: 'Take a short exposure of the dim card',
              see: 'The image is grainy, bright and dark speckles all over a card that is really uniform. The grain is shot noise.',
            },
            {
              do: 'Take an exposure four times longer',
              ask: 'About how much better is the signal-to-noise ratio?',
              replies: ['Two times better', 'Four times better', 'No better at all'],
              right: 0,
              why: 'Four times the light gives four times the electrons, and SNR = √N, so it improves by √4 = 2. A noise gain is always a square root.',
            },
            {
              do: 'Average four of the short frames together',
              see: 'The result looks like the long exposure: much smoother. Averaging four frames collects four times the photons, so SNR doubles the same way.',
            },
          ],
          record: 'In your own words: why does making a photograph four times brighter only make it twice as clean?',
          after: 'Night-mode phone photos do exactly this: many short frames, aligned and averaged.',
        },
      },
      {
        check: {
          ask: 'A pixel collects 2,500 electrons in a bright frame. Ignoring all noise but photon noise, what is its SNR?',
          replies: ['25', '50', '2,500', '625'],
          right: 1,
          why: 'SNR = √N = √2,500 = 50. Mixing up N with its root, or squaring it, are the common slips.',
        },
      },
      { say: 'Now lidar, light detection and ranging. A laser sends a short pulse, a detector waits for the echo, and a clock measures the delay.' },
      {
        say: 'Light covers 30 centimeters in a nanosecond. The pulse goes there and back, so distance is half of speed times time.',
        board: {
          title: 'Time-of-flight lidar',
          lines: [
            'Range R = c × t ÷ 2',
            'c = 3.0×10⁸ m/s = 0.30 m per nanosecond',
            't = 667 ns: R = 100 m',
            't = 20 ns: R = 3.0 m',
            'Scan the beam: a point cloud of ranges',
          ],
        },
      },
      {
        lab: {
          title: 'Timing an echo',
          at: 2,
          intro: 'On the laser bench, Priya has a pulsed laser diode, a fast photodiode and an oscilloscope. A white card stands 3 meters away. Goggles on.',
          steps: [
            {
              do: 'Fire a pulse and watch both signals on the scope',
              see: 'Two blips appear: the outgoing pulse, then a faint echo about 20 nanoseconds later. The scope timing reads the gap.',
            },
            {
              do: 'Compute the distance from the 20 ns delay',
              ask: 'What range does a 20 ns round-trip delay give?',
              replies: ['3.0 m', '6.0 m', '1.5 m'],
              right: 0,
              why: 'R = c t ÷ 2 = (0.30 m/ns × 20 ns) ÷ 2 = 3.0 m. Forgetting the half gives 6 m, as if the light only traveled one way.',
            },
            {
              do: 'Move the card to 6 meters',
              see: 'The echo slides to about 40 ns and gets weaker. A distant target returns less light, so range is limited by how little the detector can sense.',
            },
            {
              do: 'Swap in a black card',
              see: 'The echo shrinks a lot but the delay is the same. Time gives range whatever the target’s brightness, as long as an echo can be seen.',
            },
          ],
          record: 'In your own words: why does the echo get weaker with distance, though its timing stays correct?',
          after: 'Every lidar, from a robot vacuum to a car, repeats this measurement hundreds of thousands of times a second.',
        },
      },
      {
        say: 'Lidar uses near-infrared: 905 nm, which silicon sees, or 1550 nm, which the eye’s front tissue absorbs, so more power is allowed. That needs InGaAs.',
      },
      { say: 'Lidar has limits. Heavy fog and rain scatter the pulse, bright sunlight adds background, and very dark or very shiny surfaces return little light.' },
      {
        check: {
          ask: 'A delivery robot must see a painted stop sign and also measure how far a curb is in the dark. Which sensor suits each job?',
          replies: ['Lidar for both', 'Camera for the sign, lidar for the curb', 'Lidar for the sign, camera for the curb in the dark', 'Neither can do either'],
          right: 1,
          why: 'A camera reads color and text, which lidar does not see. Lidar measures range directly with its own light, so it works in the dark. That pairing is why robots use both.',
        },
      },
      {
        say: 'A camera finds depth too, using two views. The farther an object is, the less its position shifts between them. That shift is the disparity.',
        board: {
          title: 'Stereo depth',
          lines: [
            'Depth Z = f × B ÷ d',
            'f: focal length in pixels · B: baseline · d: disparity in pixels',
            'f = 1000 px, B = 0.12 m, d = 20 px: Z = 6.0 m',
            'd = 19 px gives Z = 6.3 m: one pixel is 0.3 m here',
            'Error grows quickly with distance',
          ],
        },
      },
      {
        say: 'Compare them. A camera is passive, cheap, high in resolution, and sees color and text, but it needs light and does not measure range directly.',
        board: {
          title: 'Camera versus lidar',
          lines: [
            'Camera: color, texture, text, fine detail; needs light',
            'Depth only by inference (stereo, learning)',
            'Lidar: direct range, works in the dark, 3D shape',
            'Sparser, no color; fog, rain and glare can hurt it',
            'Self-driving systems often fuse both',
          ],
        },
      },
      {
        solve: {
          title: 'Lidar range',
          prompt: 'A lidar pulse returns 200 nanoseconds after it was sent. How far away is the target, in meters? Use R = c t ÷ 2 with c = 3.0×10⁸ m/s.',
          answer: 30,
          tolerance: 0.3,
          unit: 'm',
          hints: [
            'c × t = 3.0×10⁸ × 200×10⁻⁹ is the total path.',
            'That is 60 m, out and back. Take half.',
          ],
          solution: 'Total path = 3.0×10⁸ m/s × 200×10⁻⁹ s = 60 m. The target is half of that, 30 m away. Light covers 0.3 m per nanosecond, so 200 ns is 60 m of travel.',
          after: 'Thirty meters, measured by a clock that must be good to a nanosecond.',
        },
      },
      {
        solve: {
          title: 'Stereo depth',
          prompt: 'A stereo camera has focal length 1000 pixels and baseline 0.12 m. An object shows a disparity of 20 pixels. Using Z = f B ÷ d, how far away is it, in meters?',
          answer: 6,
          tolerance: 0.1,
          unit: 'm',
          hints: [
            'Z = f × B ÷ d with f = 1000, B = 0.12 and d = 20.',
            '1000 × 0.12 = 120, then divide by 20.',
          ],
          solution: 'Z = 1000 × 0.12 m ÷ 20 = 6.0 m. If the object were twice as far, the disparity would drop to 10 pixels, so a one-pixel error then means a much bigger depth error.',
          after: 'Depth from two eyes, as your own vision does it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do many robots and cars use both cameras and lidar?',
          look: ['camera', 'lidar', 'range', 'color', 'dark', 'fusion'],
          model: 'Each covers the other’s weakness. A camera sees color, signs and fine detail but gives no direct range and needs light. Lidar measures range directly, even in the dark, but is sparse and has no color. Combining them gives a more reliable picture.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the optics series. You can specify a lens, trace it, test it and sense with it. Go build something, and keep your goggles on.' },
    ],
    recap: [
      'An image sensor is a grid of photodiodes under color filters, usually a Bayer pattern. Shot noise limits it: SNR = √N.',
      'Four times the light, or four averaged frames, doubles the signal-to-noise ratio.',
      'Time-of-flight lidar finds range as R = ct/2. Stereo cameras find depth as Z = fB/d.',
      'Cameras give color and detail but need light and infer depth. Lidar measures range directly. Systems often fuse them.',
    ],
    words: [
      { term: 'Bayer filter', means: 'the red, green and blue filter mosaic over a color image sensor' },
      { term: 'shot noise', means: 'the random fluctuation in the number of photons detected' },
      { term: 'signal-to-noise ratio', means: 'the size of a signal compared with the size of its noise' },
      { term: 'lidar', means: 'light detection and ranging; measuring distance by timing a laser pulse’s echo' },
      { term: 'time of flight', means: 'the time a pulse takes to reach a target and return' },
      { term: 'disparity', means: 'the shift in an object’s position between two camera views' },
      { term: 'sensor fusion', means: 'combining data from several sensors into one picture of the world' },
    ],
    homework: {
      deed: 'Measure noise in your phone’s camera and try a depth app',
      how: 'Part 1: in a dim room, photograph a plain wall once at your phone’s default setting. Zoom in to the pixels and note the grain. Then take a few photos and average them in any free editor, or use your phone’s night mode, and compare. Part 2: if your phone has a depth or lidar app, measure the distance to a wall and check it with a tape measure. Write down the error and what might have caused it.',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'A sensor is 4.8 mm wide. You need a horizontal field of view of about 53°. Roughly what focal length does the lens need?',
    replies: ['9.6 mm', '4.8 mm', '2.4 mm', '4.8 cm'],
    right: 1,
    why: 'f = (w ÷ 2) ÷ tan(FOV ÷ 2) = 2.4 ÷ tan 26.5° = 2.4 ÷ 0.4986 = 4.8 mm. A longer lens, such as 9.6 mm, would narrow the view to about 28°.',
  },
  {
    ask: 'A sensor has 1.4 μm pixels. What is its Nyquist frequency, 1 ÷ (2p)?',
    replies: ['About 360 line pairs per mm', 'About 710 line pairs per mm', 'About 1,400 line pairs per mm', 'About 180 line pairs per mm'],
    right: 0,
    why: '1 ÷ (2 × 0.0014 mm) = 357 lp/mm. Taking 1 ÷ p instead gives 714, which counts every pixel as a line, not a pair.',
  },
  {
    ask: 'A lens at f/2 and another at f/4 are used at 550 nm. Which has the smaller diffraction Airy disc, and by how much?',
    replies: ['f/4, by half', 'f/2, by a factor of four', 'f/2, by half', 'They are equal'],
    right: 2,
    why: 'The Airy disc is 2.44 λ N, proportional to N. At f/2 it is 2.7 μm and at f/4 it is 5.4 μm. Fast lenses diffract less, though real aberrations are larger when opened wide.',
  },
  {
    ask: 'An exact ray through a lens surface crosses the axis nearer than the paraxial focus. What is that called?',
    replies: ['Chromatic aberration', 'Distortion', 'Coma', 'Spherical aberration'],
    right: 3,
    why: 'Rays at different heights focusing at different points, in one color, is spherical aberration. Stopping down or using an aspheric surface reduces it.',
  },
  {
    ask: 'What does a merit function do in lens design software?',
    replies: ['Prices the lens', 'Sets the glass’s index', 'Draws the lens’s outline', 'Scores the design as one number the optimizer tries to lower'],
    right: 3,
    why: 'A merit function combines errors, such as spot size across colors and field angles, into one number. The optimizer varies curvatures and spacings to lower it.',
  },
  {
    ask: 'An achromatic doublet pairs two glasses. What must be true of the two elements?',
    replies: ['Both are positive with equal power', 'Both are negative', 'One is positive crown and one is weaker negative flint', 'Both are the same glass'],
    right: 2,
    why: 'A positive crown with high Abbe number and a negative flint with lower one disperse in opposite ways, canceling color error while the net power stays positive.',
  },
  {
    ask: 'In a Michelson interferometer with a 500 nm laser, you count 400 fringes as a mirror moves. How far did it move?',
    replies: ['200 μm', '50 μm', '100 μm', '400 μm'],
    right: 2,
    why: 'd = N λ ÷ 2 = 400 × 500 nm ÷ 2 = 100,000 nm = 100 μm. Using N × λ gives 200 μm and forgets that the light travels out and back.',
  },
  {
    ask: 'Using a 632.8 nm laser, a flat’s fringes bend by 0.25 of the spacing at one edge. What is the height error?',
    replies: ['158 nm', '79 nm', '316 nm', '632 nm'],
    right: 1,
    why: 'Error = fraction × λ/2 = 0.25 × 316.4 nm = 79 nm. A full fringe of bend would be 316 nm, which is half the wavelength.',
  },
  {
    ask: 'You average 16 identical frames of a dim scene dominated by photon noise. By what factor does the signal-to-noise ratio improve?',
    replies: ['4', '16', '2', '256'],
    right: 0,
    why: 'Sixteen frames collect sixteen times the photons, and SNR = √N, so it improves by √16 = 4. Gaining by the full number of frames is a common error.',
  },
  {
    ask: 'A lidar pulse returns after 400 nanoseconds. About how far is the target?',
    replies: ['60 m', '120 m', '30 m', '12 m'],
    right: 0,
    why: 'R = c t ÷ 2 = (0.30 m/ns × 400 ns) ÷ 2 = 60 m. The 120 m answer forgets that the pulse travels there and back.',
  },
];
