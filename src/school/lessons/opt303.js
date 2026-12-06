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
          intro: 'On the optical table Ellis hands you a lens, a sensor and the customer’s spec: a field of view near 30° at f/4. We check each line.',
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
              see: 'The spot is a bright core with a halo, and red and blue fringes. The best focus for red and for blue lie a millimeter or two apart.',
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
          after: 'A ruler made of light. You just measured a motion smaller than a hair’s width, by counting.',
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
      { say: 'One older version: Newton’s rings. A lens resting on a flat plate shows circular fringes where the air gap grows. Opticians use them to check curves.' },
      { say: 'Modern interferometers move the reference a quarter fringe at a time, record several pictures, and compute the height at every pixel.' },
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
        check: {
          ask: 'A delivery robot must see a painted stop sign and also measure how far a curb is in the dark. Which sensor suits each job?',
          replies: ['Lidar for both', 'Camera for the sign, lidar for the curb', 'Lidar for the sign, camera for the curb in the dark', 'Neither can do either'],
          right: 1,
          why: 'A camera reads color and text, which lidar does not see. Lidar measures range directly with its own light, so it works in the dark. That pairing is why robots use both.',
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

  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'opt303-5',
    title: 'A spec for a close-up camera, worked through',
    minutes: 13,
    goals: [
      'Find the focal length for a camera that looks at a near object, not a far one',
      'Turn pixel pitch into the smallest feature the camera can see on the part',
      'Estimate depth of field and catch the common spec-sheet traps',
    ],
    steps: [
      {
        say: 'In lesson 1 you sized a lens for a far scene. Most paid work is closer: a camera 30 cm above a conveyor. Today we redo the spec for that case.',
        board: {
          title: 'OPT 303 · Lesson 5: A close-up spec, worked',
          lines: [
            'Magnification from sensor and field',
            'Focal length for a near object',
            'Pixel size on the part',
            'Depth of field, and three spec-sheet traps',
          ],
        },
      },
      { say: 'Close up, start with magnification. The sensor must hold the whole field, so m is the sensor width divided by the field width.' },
      {
        say: 'Then the thin-lens equation gives the focal length. With the object a distance D in front of the lens, f = D × m ÷ (1 + m).',
        board: {
          title: 'Focal length for a near object',
          lines: [
            'm = sensor width ÷ field width',
            'f = D × m ÷ (1 + m)   (D = lens to object)',
            'Sensor 7.2 mm, field 144 mm: m = 0.05',
            'D = 300 mm: f = 300 × 0.05 ÷ 1.05 = 14.3 mm',
            'The far-scene shortcut D × m would say 15 mm',
          ],
        },
      },
      { say: 'Five percent off may sound small. But a 15 mm lens at that distance sees a field about 5% narrower, and the edge of the part falls off the sensor.' },
      {
        check: {
          ask: 'Why does f = D × m ÷ (1 + m) give a shorter focal length than the far-scene shortcut D × m?',
          replies: ['Because the image of a near object forms farther behind the lens than f', 'Because the sensor shrinks up close', 'Because diffraction grows at short range', 'It does not; they are always equal'],
          right: 0,
          why: 'A near object images beyond the focal point, at f(1 + m). The lens-to-sensor distance grows, so for the same field you need a slightly shorter lens. Far away, m is tiny and the two agree.',
        },
      },
      {
        say: 'Next, what can the camera see on the part? Divide the pixel pitch by m. That is one pixel’s footprint on the object.',
        board: {
          title: 'Pixel size on the part',
          lines: [
            'object pixel = pixel pitch ÷ m',
            '3.45 μm ÷ 0.05 = 69 μm on the part',
            'Smallest reliable feature: 3 to 4 pixels',
            'So about 0.2 to 0.3 mm here',
            'Two pixels is the Nyquist floor, not a working margin',
          ],
        },
      },
      { say: 'Check it the other way: 144 mm of field ÷ 69 μm = 2,087 pixels. A 7.2 mm sensor of 3.45 μm pixels is 2,087 wide. The numbers agree.' },
      { say: 'Two pixels per feature is the theory. In practice, edges land between pixels and lighting varies, so vision engineers plan on three or four.' },
      {
        solve: {
          title: 'Focal length for a conveyor camera',
          prompt: 'A sensor is 8.0 mm wide. The camera must see a 200 mm wide strip of conveyor from 500 mm away (lens to belt). What focal length, in millimeters? Use f = D × m ÷ (1 + m).',
          answer: 19.23,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'First m = 8.0 ÷ 200 = 0.04.',
            'f = 500 × 0.04 ÷ 1.04.',
          ],
          solution: 'm = 8.0 ÷ 200 = 0.04. f = 500 × 0.04 ÷ 1.04 = 20 ÷ 1.04 = 19.2 mm. Stock lenses come in 16 mm and 25 mm, so you would pick 16 mm and get a field about 20% wider, with coarser pixels on the belt, or move the camera.',
          after: 'And then you check a catalog, because nobody sells a 19.2 mm lens. Real design always ends at a stock part.',
        },
      },
      {
        say: 'Depth of field close up depends on the f-number N, the blur you allow c, and m. A handy formula: total depth ≈ 2 N c (1 + m) ÷ m².',
        board: {
          title: 'Depth of field, close up',
          lines: [
            'DOF ≈ 2 × N × c × (1 + m) ÷ m²',
            'c = allowed blur at the sensor, often 2 pixels',
            'N = 4, c = 6.9 μm, m = 0.05',
            'DOF ≈ 2 × 4 × 0.0069 × 1.05 ÷ 0.0025 = 23 mm',
            'Double N, double the depth, but more diffraction',
          ],
        },
      },
      {
        solve: {
          title: 'How much depth do we get?',
          prompt: 'Same camera as on the board, but stopped down to f/8. N = 8, c = 0.0069 mm, m = 0.05. What is the total depth of field in millimeters, using 2 N c (1 + m) ÷ m²?',
          answer: 46.4,
          tolerance: 0.5,
          unit: 'mm',
          hints: [
            'The top is 2 × 8 × 0.0069 × 1.05.',
            'That is 0.1159. Divide by 0.05² = 0.0025.',
          ],
          solution: '2 × 8 × 0.0069 × 1.05 = 0.1159 mm. Divided by 0.0025 that is 46.4 mm, twice the f/4 value. The Airy disc at f/8 is 10.7 μm, though, about three pixels: a real trade-off.',
          after: 'Depth versus sharpness. That trade shows up in every close-up design review.',
        },
      },
      { say: 'Which do you choose? It depends on the part. If it is flat, use f/4 for sharpness. If it is a bottle with a tall label, you need the depth.' },
      { say: 'Now the traps, because spec sheets are written to sell. First: sensor “type” names like 1/2.3-inch are old tube sizes, not the real diagonal.' },
      {
        say: 'A 1/2.3-inch sensor is about 6.2 × 4.6 mm, a diagonal near 7.7 mm, not 11 mm. Always look up the active area in millimeters.',
        board: {
          title: 'Three spec-sheet traps',
          lines: [
            'Sensor “type” (1/2.3-inch) is not its size: use mm',
            'Field of view: horizontal, vertical or diagonal?',
            'Focal length: real, or “35 mm equivalent”?',
            'Write which one on every line of your spec',
          ],
        },
      },
      {
        check: {
          ask: 'A datasheet says “FOV 90°” and nothing else. Your spec needs 80° horizontal on a 4:3 sensor. What do you do first?',
          replies: ['Accept it, since 90 is more than 80', 'Find out if the 90° is diagonal, because then the horizontal is only about 77°', 'Reject the lens outright', 'Divide 90 by the aspect ratio'],
          right: 1,
          why: 'Wide lenses are often quoted on the diagonal. For a 4:3 frame a 90° diagonal is about 77° horizontal. Ask, or compute from the focal length and sensor width.',
        },
      },
      {
        lab: {
          title: 'Checking a datasheet against the lens',
          intro: 'Come to the demonstration table. Here is a board-camera lens and its one-page datasheet. Let us see what the numbers really mean.',
          steps: [
            { do: 'Read the datasheet', see: 'It says: “f = 6 mm, for 1/2.5-inch sensors, FOV 60°.” Our sensor’s active area is 5.76 × 4.29 mm, with 2.2 μm pixels.' },
            {
              do: 'Compute the horizontal field',
              ask: 'What horizontal FOV does f = 6 mm give on a 5.76 mm wide sensor?',
              replies: ['About 51°', 'About 60°', 'About 26°'],
              right: 0,
              why: 'FOV = 2 arctan(2.88 ÷ 6) = 2 × 25.6° = 51.3°. The 60° on the sheet is the diagonal: 2 arctan(3.59 ÷ 6) is about 62°.',
            },
            { do: 'Image a ruler at 300 mm', see: 'The frame spans 282 mm of ruler. At 300 mm that is about 50°, just under 51° because the ruler is close. Nowhere near 60°: the sheet’s 60° is diagonal.' },
          ],
          record: 'Write the datasheet line again so that nobody could misread it.',
          after: 'Two minutes with a ruler saved a wrong purchase order. Measure what you can before you trust a sheet.',
        },
      },
      { say: 'The third trap is focal length. Phone makers quote a “35 mm equivalent”. It describes the field, not the real lens, which may be 6 mm.' },
      {
        note: {
          prompt: 'Write your own close-up spec checklist: the order you compute things in, from field width to depth of field.',
          example: 'm = sensor ÷ field, f = D m ÷ (1 + m), object pixel = p ÷ m, feature ≥ 3 pixels, DOF ≈ 2 N c (1 + m) ÷ m², then check the sheet’s FOV type.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you trace a two-lens system by hand, the same way the software does, so you can tell when the software is wrong.' },
    ],
    recap: [
      'Close up, m = sensor width ÷ field width, and f = D × m ÷ (1 + m).',
      'One pixel covers pitch ÷ m on the part. Plan on three or four pixels for the smallest feature.',
      'Depth of field ≈ 2 N c (1 + m) ÷ m². Stopping down buys depth and costs diffraction blur.',
      'On every spec line write which FOV (horizontal, vertical, diagonal) and sensor size in millimeters.',
    ],
    words: [
      { term: 'magnification', means: 'image size divided by object size; for a camera, sensor width over field width' },
      { term: 'working distance', means: 'the distance from the front of the lens to the object' },
      { term: 'object-space pixel', means: 'the patch of the object that one pixel sees, pixel pitch divided by m' },
      { term: 'depth of field', means: 'the range of object distances that stay acceptably sharp' },
      { term: 'circle of confusion', means: 'the largest blur spot at the sensor you still accept as sharp' },
      { term: 'sensor type', means: 'an old inch-based name for a sensor size, larger than its real diagonal' },
    ],
    homework: {
      deed: 'Size a close-up camera on paper and check one real lens datasheet',
      how: '1) Pick a real close-up task, such as reading a page of a book from 40 cm. Write the field width you need.\n2) Choose a sensor from a real datasheet (any board camera or machine-vision camera). Write its width in mm and pixel pitch.\n3) Compute m, the focal length with f = D × m ÷ (1 + m), the object-space pixel and the depth of field at f/4.\n4) Find a real stock lens near your focal length and check its FOV line: is it horizontal or diagonal?\n5) Keep the page of numbers. It is the first sheet of your design notebook.',
      link: 'https://www.edmundoptics.com/knowledge-center/application-notes/imaging/understanding-focal-length-and-field-of-view/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'opt303-6',
    title: 'Tracing a two-lens system by hand',
    minutes: 13,
    goals: [
      'Run a paraxial y–u trace through two thin lenses',
      'Find a system’s effective focal length and back focal distance',
      'Check a ray-trace program’s answer with a hand trace',
    ],
    steps: [
      {
        say: 'Lesson 2 traced one surface. Real lenses have many, and the software traces them all. Today you trace two lenses by hand, so you can audit it.',
        board: {
          title: 'OPT 303 · Lesson 6: Tracing two lenses by hand',
          lines: [
            'The y–u trace: height, then angle',
            'Effective focal length (EFL)',
            'Back focal distance (BFD)',
            'A telephoto, worked',
          ],
        },
      },
      { say: 'The paraxial trace uses two numbers per ray: its height y and its angle u. Two rules move it along. A lens bends it; a gap carries it.' },
      {
        say: 'At a thin lens, the new angle is the old one minus y ÷ f. Across a gap d, the new height is the old one plus d times the angle.',
        board: {
          title: 'The y–u trace',
          lines: [
            'At a lens:  u′ = u − y ÷ f',
            'Across a gap:  y₂ = y₁ + d × u′',
            'Start from far away: u = 0, y = any height',
            'EFL = − y₁ ÷ u_last',
            'BFD = − y_last ÷ u_last',
          ],
        },
      },
      { say: 'Let us do a telephoto: a positive lens, f₁ = 100 mm, then a negative one, f₂ = −50 mm, 60 mm behind it. Send in a ray at y = 10 mm.' },
      {
        say: 'Lens 1: u = 0 − 10 ÷ 100 = −0.1. Gap: y = 10 + 60 × (−0.1) = 4. Lens 2: u = −0.1 − 4 ÷ (−50) = −0.02.',
        board: {
          title: 'A telephoto, traced',
          lines: [
            'f₁ = 100, f₂ = −50, d = 60 (mm); ray at y = 10',
            'Lens 1: u = −0.1     Gap: y = 10 − 6 = 4',
            'Lens 2: u = −0.1 + 0.08 = −0.02',
            'EFL = 10 ÷ 0.02 = 500 mm',
            'BFD = 4 ÷ 0.02 = 200 mm; length 260 mm',
          ],
        },
      },
      { say: 'A 500 mm focal length in a package 260 mm long. That is the whole point of a telephoto, and you just proved it with four lines of arithmetic.' },
      {
        check: {
          ask: 'In the trace, the ray hits the second lens at y = 4 mm instead of 10 mm. Why does that matter for the design?',
          replies: ['The second lens can be smaller in diameter', 'The second lens must be stronger', 'The image will be upside down', 'It does not matter at all'],
          right: 0,
          why: 'The bundle has narrowed to 40% of its size by the second lens, so that element can be smaller and cheaper. Ray heights at each surface are exactly what sets lens diameters.',
        },
      },
      {
        say: 'There is a shortcut for two thin lenses: 1 ÷ f = 1 ÷ f₁ + 1 ÷ f₂ − d ÷ (f₁ f₂). Use it to check your trace, not to replace it.',
        board: {
          title: 'The two-lens formula',
          lines: [
            '1/f = 1/f₁ + 1/f₂ − d/(f₁ f₂)',
            'Telephoto: 1/f₁ + 1/f₂ = 0.01 − 0.02 = −0.01',
            'f₁ f₂ = 100 × (−50) = −5000, so − d/(f₁f₂) = +0.012',
            '1/f = 0.002, f = 500 mm, as traced',
          ],
        },
      },
      { say: 'Why trace at all, if the formula works? Because the formula stops at two lenses. The trace goes on for twenty, one step at a time.' },
      { say: 'Notice the trap on the board. The product f₁ f₂ is negative, so subtracting d over it adds. Most wrong answers come from that one sign.' },
      {
        solve: {
          title: 'Two positive lenses: EFL',
          prompt: 'Two thin lenses, each f = 100 mm, sit 50 mm apart. What is the effective focal length of the pair, in mm? Trace a ray at y = 10 or use the two-lens formula.',
          answer: 66.67,
          tolerance: 0.2,
          unit: 'mm',
          hints: [
            'Lens 1: u = −0.1. Gap: y = 10 − 5 = 5. Lens 2: u = −0.1 − 5 ÷ 100.',
            'u = −0.15, so EFL = 10 ÷ 0.15.',
          ],
          solution: 'Trace: u = −0.1, y = 5, u = −0.15. EFL = 10 ÷ 0.15 = 66.7 mm. Formula: 1/f = 0.01 + 0.01 − 50/10,000 = 0.015, f = 66.7 mm. Both agree.',
        },
      },
      {
        solve: {
          title: 'Two positive lenses: BFD',
          prompt: 'For the same pair, how far behind the second lens does the image of a far object form? That is the back focal distance, in mm.',
          answer: 33.33,
          tolerance: 0.2,
          unit: 'mm',
          hints: [
            'BFD = − y_last ÷ u_last. You have y = 5 at the second lens.',
            'BFD = 5 ÷ 0.15.',
          ],
          solution: 'BFD = 5 ÷ 0.15 = 33.3 mm. It is shorter than the EFL, 66.7 mm, because the pair’s principal plane sits between the lenses. The sensor goes 33.3 mm behind lens 2.',
          after: 'EFL sets the field; BFD sets where the sensor goes. A spec needs both.',
        },
      },
      {
        lab: {
          title: 'Build the pair and measure it',
          at: 1,
          intro: 'Over to the optical table. Ellis has two 100 mm lenses on the rail, 50 mm apart. Let us check your hand trace with a ruler.',
          steps: [
            { do: 'Point the pair at the far window', see: 'A sharp image of the window lands on the card 33 to 34 mm behind the second lens. The trace said 33.3 mm.' },
            {
              do: 'Slide lens 2 to 80 mm behind lens 1',
              ask: 'Before you look: with d = 80 mm, will the EFL get longer or shorter than 66.7 mm?',
              replies: ['Shorter', 'Longer', 'The same'],
              right: 1,
              why: '1/f = 0.02 − 80/10,000 = 0.012, so f = 83 mm: longer. Pulling positive lenses apart weakens the pair. The card confirms it: BFD = 16.7 mm, with a larger image.',
            },
            { do: 'Compare with the program', see: 'Ellis enters the same lenses in a ray-trace program. It reports an EFL of 83.3 mm and a BFD of 16.7 mm, matching your hand numbers.' },
          ],
          record: 'Write how you would know the program had a typo in it, such as a wrong spacing.',
          after: 'A hand trace and a ruler are the two ways to catch a typo in a lens file before it becomes a wrong part.',
        },
      },
      { say: 'You predicted the change before you saw it. That habit, predict then look, is what makes a measurement trustworthy.' },
      { say: 'In OpticStudio, CODE V or a free program, a lens file is just a table: radius, thickness, glass, row by row. One wrong thickness wrecks it.' },
      {
        check: {
          ask: 'A colleague’s ray-trace file shows EFL = 52 mm for a design you traced by hand at 500 mm. What is the most likely cause?',
          replies: ['The software is broken', 'Paraxial traces are always wrong by ten times', 'A typo in the file, such as a missing minus sign or a wrong spacing', 'The wavelength is set to red'],
          right: 2,
          why: 'Programs are rarely wrong about paraxial optics. Files often are: a missing sign on f₂ or a wrong thickness changes the EFL completely. Find the row that differs from your hand trace.',
        },
      },
      { say: 'When the numbers disagree, compare row by row. Trace to the first surface where your height or angle differs, and look at that row.' },
      {
        explain: {
          ask: 'In your own words: why should a designer trace a system by hand when software does it in a millisecond?',
          look: ['check', 'typo', 'sign', 'understand', 'audit', 'trust'],
          model: 'A quick hand trace gives the EFL and BFD to compare with the software. If they disagree, there is a typo in the file. It also shows where ray heights shrink, which tells me how big each lens must be.',
        },
      },
      { pause: PAUSE },
      { say: 'Next we read interferograms the way a test lab does: numbers like PV, RMS and Strehl, and the mistakes that fool people.' },
    ],
    recap: [
      'Paraxial trace: at a lens u′ = u − y/f; across a gap y₂ = y₁ + d u′.',
      'EFL = −y₁ ÷ u_last sets the field of view; BFD = −y_last ÷ u_last says where the sensor goes.',
      'Two thin lenses: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂). Watch the sign of f₁f₂.',
      'Check software with a hand trace and a ruler; a disagreement usually means a typo in the file.',
    ],
    words: [
      { term: 'paraxial trace', means: 'a ray trace using small-angle approximations, quick enough to do by hand' },
      { term: 'effective focal length', means: 'the focal length of a whole lens system, which sets its field of view' },
      { term: 'back focal distance', means: 'the distance from the last lens surface to the focus of a far object' },
      { term: 'telephoto', means: 'a lens design shorter than its own focal length, using a positive then a negative group' },
      { term: 'lens file', means: 'the table of radii, thicknesses and glasses that a ray-trace program reads' },
    ],
    homework: {
      deed: 'Trace a two-lens system by hand and check it in a free ray tracer',
      how: '1) On paper, pick two thin lenses, for example f₁ = 150 mm and f₂ = −75 mm, 90 mm apart.\n2) Trace a ray at y = 10 mm: write u and y after each step. Find the EFL and BFD.\n3) Check the EFL with 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).\n4) Enter the same two lenses in a free online ray-optics simulator (such as the one linked) and see where the rays focus.\n5) Photograph your page and a screenshot side by side. Note any difference and its cause.',
      link: 'https://phydemo.app/ray-optics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'opt303-7',
    title: 'Reading an interferogram: PV, RMS and Strehl',
    minutes: 13,
    goals: [
      'Turn an interferometer map into PV and RMS numbers, in waves and nanometers',
      'Convert a surface error tested in reflection to a wavefront error and back',
      'Estimate image quality from RMS wavefront error with the Strehl ratio',
    ],
    steps: [
      {
        say: 'In lesson 3 you counted fringes by eye. A modern interferometer does it with a camera and software. Today you learn to read what it reports.',
        board: {
          title: 'OPT 303 · Lesson 7: Reading an interferogram',
          lines: [
            'From fringes to a height map',
            'PV and RMS: two ways to sum it up',
            'Reflection doubles the error',
            'Strehl ratio: how good is good enough?',
          ],
        },
      },
      { say: 'The software shifts the reference a little at a time, takes several frames, and works out the phase at every pixel. That is phase-shifting.' },
      { say: 'The result is a map: wavefront error at each point, in waves. Before you read it, the software removes piston and tilt, which are just setup.' },
      {
        say: 'Two numbers sum up the map. PV is the highest point minus the lowest. RMS is the root-mean-square of every point’s error from the mean.',
        board: {
          title: 'PV and RMS',
          lines: [
            'PV = peak minus valley, in waves',
            'RMS = √(mean of error²), in waves',
            'Polished optics: PV is often 3 to 5 × RMS',
            'PV is hurt by one bad pixel or speck of dust',
            'RMS predicts image quality better',
          ],
        },
      },
      { say: 'A single dust speck can make PV jump. RMS averages the whole aperture, so it is steadier and ties directly to how sharp the image is.' },
      {
        check: {
          ask: 'A map reads PV 0.60 waves but RMS 0.03 waves, twenty times smaller. What should you suspect first?',
          replies: ['A spike from dust, an edge or a bad pixel inflating the PV', 'A perfect part', 'The laser is the wrong color', 'The RMS is computed wrong'],
          right: 0,
          why: 'For a smooth polished surface PV is usually 3 to 5 times RMS. A ratio of 20 points to a few bad pixels. Look at the map, mask the edge or clean the part, and measure again.',
        },
      },
      {
        say: 'Now the factor that trips up new testers. In reflection, light goes down to the surface and back. A bump of height h adds 2h to the path.',
        board: {
          title: 'Reflection doubles it',
          lines: [
            'Test in reflection: wavefront error = 2 × surface error',
            'Surface error = wavefront error ÷ 2',
            '0.10 wave RMS at 632.8 nm, in reflection:',
            'surface RMS = 0.10 × 632.8 ÷ 2 = 31.6 nm',
            'In transmission, glass bump h adds (n − 1) × h',
          ],
        },
      },
      { say: 'In transmission it is smaller. A window of glass with n = 1.5 turns a 100 nm bump into only 50 nm of wavefront error.' },
      { say: 'So always ask: is the number on the report surface or wavefront? Most software lets you set a scale factor, often 0.5 for surfaces.' },
      {
        solve: {
          title: 'Surface error from a map',
          prompt: 'A mirror is tested in reflection with a 632.8 nm laser. The map shows 0.25 waves PV of wavefront error. What is the surface PV error, in nanometers?',
          answer: 79.1,
          tolerance: 0.5,
          unit: 'nm',
          hints: [
            'First turn waves into nanometers: 0.25 × 632.8.',
            'Then halve it, because reflection doubles the error.',
          ],
          solution: '0.25 × 632.8 = 158.2 nm of wavefront. The surface is half that, 79.1 nm, about λ/8. Forgetting the factor of two would fail a good part.',
          after: 'Half the wavefront. Write “surface” or “wavefront” on every number you report.',
        },
      },
      {
        say: 'How good must it be? The Strehl ratio compares the peak of your blur spot with a perfect lens’s peak. For small errors, S ≈ e^−(2πσ)².',
        board: {
          title: 'Strehl ratio',
          lines: [
            'S ≈ exp( −(2π σ)² ),  σ = RMS wavefront in waves',
            'σ = 0.05 wave:  S ≈ 0.91',
            'σ = 1/14 wave (0.071):  S ≈ 0.82',
            'S ≥ 0.8 is “diffraction-limited” (Maréchal)',
            'Use the wavefront RMS, not the surface RMS',
          ],
        },
      },
      { say: 'Notice the formula wants the wavefront RMS in waves. Use surface numbers and you will rate a mirror twice as good as it is.' },
      { say: 'Above 0.8 the eye or a camera can hardly tell your lens from a perfect one. That is the Maréchal criterion, about λ/14 RMS.' },
      {
        solve: {
          title: 'Strehl from RMS',
          prompt: 'A finished lens shows 0.05 waves RMS of wavefront error. Estimate its Strehl ratio with S ≈ exp(−(2πσ)²). Give a decimal, such as 0.75.',
          answer: 0.906,
          tolerance: 0.005,
          hints: [
            '2π × 0.05 = 0.314. Square it.',
            '0.314² = 0.0987. Now e to the minus that.',
          ],
          solution: '2π × 0.05 = 0.3142; squared, 0.0987. S ≈ e^−0.0987 = 0.906. That is comfortably diffraction-limited.',
        },
      },
      {
        check: {
          ask: 'A mirror’s surface measures 0.05 waves RMS. It is used in reflection. Is the system diffraction-limited by Maréchal?',
          replies: ['Yes, 0.05 is under 0.071', 'No: the wavefront is 0.10 waves RMS, so S ≈ 0.67', 'It cannot be known', 'Yes, S is exactly 1'],
          right: 1,
          why: 'A mirror doubles the error: 0.05 surface becomes 0.10 waves of wavefront. S ≈ exp(−(0.628)²) ≈ 0.67, below 0.8. Strehl must use the wavefront.',
        },
      },
      {
        lab: {
          title: 'A phase-shifting test of a mirror',
          at: 2,
          intro: 'To the laser bench. Priya has a Fizeau interferometer aimed at a small mirror. Its laser is low power and boxed in; keep the cover closed.',
          steps: [
            { do: 'Capture the phase-shifted frames', see: 'Five frames flash by as the reference creeps. The software draws a colored height map, with a red ridge near one edge.' },
            { do: 'Remove piston and tilt', see: 'The map flattens. It reports wavefront PV 0.42 waves and RMS 0.045 waves, at 632.8 nm.' },
            {
              do: 'Find the surface numbers',
              ask: 'What is the surface RMS of the mirror, in nanometers?',
              replies: ['About 14 nm', 'About 28 nm', 'About 57 nm'],
              right: 0,
              why: 'Surface = wavefront ÷ 2 = 0.0225 waves × 632.8 nm = 14.2 nm RMS. The PV of 0.42 is nine times the RMS, so the red edge ridge deserves a closer look.',
            },
            { do: 'Mask the outer 1 mm and remeasure', see: 'The ridge was a rolled edge outside the clear aperture. With it masked, PV falls to 0.19 waves and RMS to 0.040. The part passes inside its clear aperture.' },
          ],
          record: 'Write the result the way a test report would: surface or wavefront, PV and RMS, wavelength and clear aperture.',
          after: 'Every number had a label: surface, wavelength, aperture. Without the labels the numbers are useless to the customer.',
        },
      },
      { say: 'That last step matters. A tester who masks the edge must say so in the report, with the clear aperture used. Hiding it is not allowed.' },
      {
        explain: {
          ask: 'In your own words: why do testers trust RMS more than PV, and why must they say “surface” or “wavefront”?',
          look: ['dust', 'average', 'reflection', 'double', 'image quality', 'Strehl'],
          model: 'PV depends on just two points, so one speck or edge can spoil it. RMS averages the whole aperture and predicts the Strehl ratio. In reflection the wavefront error is twice the surface error, so a number without its label can be off by two.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we do the same kind of budget for sensors: how many photons, how much noise, and how far a lidar can see.' },
    ],
    recap: [
      'A phase-shifting interferometer gives a height map; piston and tilt are removed before reading it.',
      'PV is peak minus valley and is easily spoiled; RMS averages the aperture and tracks image quality.',
      'In reflection the wavefront error is twice the surface error. Label every number.',
      'Strehl ≈ exp(−(2πσ)²). Above 0.8, about λ/14 RMS, a system is diffraction-limited.',
    ],
    words: [
      { term: 'phase-shifting interferometry', means: 'taking several fringe frames with small reference shifts to compute phase at every pixel' },
      { term: 'PV', means: 'peak-to-valley: the highest minus the lowest point of an error map' },
      { term: 'RMS', means: 'root-mean-square: the typical size of the error over the whole aperture' },
      { term: 'Strehl ratio', means: 'the peak brightness of a real blur spot divided by that of a perfect lens' },
      { term: 'Maréchal criterion', means: 'a system is diffraction-limited when its Strehl ratio is at least 0.8, about λ/14 RMS' },
      { term: 'clear aperture', means: 'the part of an optic that must meet the spec; the edge outside it does not count' },
    ],
    homework: {
      deed: 'Compute PV, RMS and Strehl from a small height map you make',
      how: '1) On paper or in a spreadsheet, make a 5 × 5 grid of “wavefront errors” in waves, mostly between −0.05 and 0.05, with one spike of 0.3.\n2) Compute PV and RMS (RMS = square root of the average of the squares, after subtracting the mean).\n3) Compute the Strehl ratio with S ≈ exp(−(2πσ)²).\n4) Remove the spike (replace it with 0) and compute all three again.\n5) Write two sentences on how much one bad point changed PV compared with RMS. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'opt303-8',
    title: 'Signal, noise and range budgets',
    minutes: 13,
    goals: [
      'Compute a pixel’s signal-to-noise ratio with shot noise and read noise',
      'Find a lidar’s range resolution from its pulse length',
      'Scale a lidar return with distance and catch the round-trip mistakes',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you photon noise and the lidar clock. Real sensors add their own noise, and real lidars fight distance. Today we budget both.',
        board: {
          title: 'OPT 303 · Lesson 8: Signal, noise and range budgets',
          lines: [
            'Electrons, not photons: quantum efficiency',
            'SNR with read noise',
            'Range resolution from pulse length',
            'How the return fades with distance',
          ],
        },
      },
      { say: 'A sensor counts electrons. Quantum efficiency, QE, is the share of photons that make one. At 70% QE, 1,000 photons give about 700 electrons.' },
      {
        say: 'Three noises add in quadrature: shot noise √S, dark current noise √D, and read noise R, a fixed number of electrons each time you read.',
        board: {
          title: 'Signal-to-noise ratio',
          lines: [
            'SNR = S ÷ √( S + D + R² )   (all in electrons)',
            'S = 10,000, R = 5:  SNR ≈ 99.9 (shot-limited)',
            'S = 400, R = 5:  SNR = 400 ÷ 20.6 = 19.4',
            'S = 25, R = 5:  SNR = 25 ÷ 7.07 = 3.5',
            'Read noise matters most in the dark',
          ],
        },
      },
      { say: 'In bright light, shot noise wins and SNR is just √S. In dim light the read noise takes over. That is why low-light sensors sell on a low R.' },
      {
        check: {
          ask: 'A pixel collects 100 electrons. Sensor A has 2 e⁻ read noise, sensor B has 10 e⁻. Which statement is right?',
          replies: ['They are the same, since shot noise is 10 either way', 'A gives SNR ≈ 9.8 and B gives ≈ 7.1', 'B is better because it has more noise to average', 'A gives SNR 50, B gives 10'],
          right: 1,
          why: 'A: 100 ÷ √(100 + 4) = 9.8. B: 100 ÷ √(100 + 100) = 7.1. At 100 electrons, a 10 e⁻ read noise is as big as the shot noise itself.',
        },
      },
      {
        solve: {
          title: 'SNR in a dim scene',
          prompt: 'A pixel collects 100 electrons of signal. Dark current is negligible and read noise is 10 electrons. What is the SNR? Use S ÷ √(S + R²).',
          answer: 7.07,
          tolerance: 0.05,
          hints: [
            'S + R² = 100 + 100.',
            '√200 = 14.14. Divide 100 by that.',
          ],
          solution: 'SNR = 100 ÷ √(100 + 10²) = 100 ÷ 14.14 = 7.07. Without read noise it would be √100 = 10.',
        },
      },
      { say: 'Dark current grows with exposure time and with heat, roughly doubling every 6 to 8 °C on many sensors. Long exposures want cool sensors.' },
      { say: 'The common mistake: adding noises directly. 10 + 10 = 20 would give SNR 5. Independent noises add as squares, then you take the root.' },
      { say: 'Now lidar. You know range R = c t ÷ 2. A pulse is not a dot, though; it lasts time τ. Two targets closer than c τ ÷ 2 blur into one echo.' },
      {
        say: 'That is range resolution. A 5 ns pulse gives 0.75 m. Timing precision is separate: 1 ns of jitter is 15 cm of range error.',
        board: {
          title: 'Lidar: resolution and precision',
          lines: [
            'c ≈ 0.30 m per ns',
            'Range resolution ΔR = c × τ ÷ 2',
            '5 ns pulse: 0.30 × 5 ÷ 2 = 0.75 m',
            'Timing error 1 ns → range error 0.15 m',
            'Both have a ÷ 2: the light goes there and back',
          ],
        },
      },
      {
        solve: {
          title: 'A short pulse',
          prompt: 'A lidar fires 2 ns pulses. What is its range resolution, c τ ÷ 2, in meters? Use c = 0.30 m/ns.',
          answer: 0.3,
          tolerance: 0.005,
          unit: 'm',
          hints: [
            'c × τ = 0.30 × 2 = 0.60 m.',
            'Divide by two for the round trip.',
          ],
          solution: 'ΔR = 0.30 m/ns × 2 ns ÷ 2 = 0.30 m. Two objects at least 30 cm apart in range return separate echoes.',
        },
      },
      { say: 'The other mistake: forgetting the ÷ 2. A pulse that returns after 100 ns is 15 m away, not 30 m. The light travels both ways.' },
      { say: 'Distance also costs signal. For a target larger than the beam, such as a wall, the return power falls as 1 ÷ R². Triple the range, a ninth the light.' },
      {
        say: 'For a small target inside the beam, like a thin pole far away, it falls faster, near 1 ÷ R⁴. Specs quote range for a stated target reflectance.',
        board: {
          title: 'The return fades',
          lines: [
            'Large target (wall): P ∝ 1 ÷ R²',
            'Small target in the beam: closer to 1 ÷ R⁴',
            '50 m → 150 m on a wall: 1/9 of the power',
            'Spec range is quoted at a reflectance, e.g. 10%',
            'Dark car paint can be 5–10%',
          ],
        },
      },
      {
        check: {
          ask: 'A datasheet says “range 200 m”. A careful engineer asks one more question first. Which?',
          replies: ['At what target reflectance and what detection probability?', 'What color is the housing?', 'Is the range in feet?', 'How many lasers are inside?'],
          right: 0,
          why: 'A 200 m range on an 80% white board may be 70 m on a 10% dark car. Real specs state reflectance and the chance of detection, for example 90% at 10% reflectance.',
        },
      },
      {
        lab: {
          title: 'Timing echoes on the laser bench',
          at: 2,
          intro: 'Over to the laser bench. Priya has a pulsed 905 nm diode, a fast detector and an oscilloscope. The beam is boxed, so stay outside the curtain.',
          steps: [
            { do: 'Look at the outgoing pulse', see: 'The scope shows a pulse about 4 ns wide at half height.' },
            {
              do: 'Place two cards 0.4 m apart in range',
              ask: 'Will the two echoes show as separate peaks?',
              replies: ['No, they merge: resolution is 0.6 m', 'Yes, clearly', 'Only the far one appears'],
              right: 0,
              why: 'ΔR = 0.30 × 4 ÷ 2 = 0.6 m. Cards 0.4 m apart are closer than that, so the two echoes overlap into one broad bump.',
            },
            { do: 'Move the far card to 1.2 m behind', see: 'Two clear peaks now, 8 ns apart on the scope. 0.30 × 8 ÷ 2 = 1.2 m: the gap you set.' },
            { do: 'Swap the white card for a black one', see: 'The far peak shrinks to about a tenth of its height. The white card reflects about 90%, the black about 8%.' },
          ],
          record: 'Write the two numbers that decide whether this lidar can see a dark car far away.',
          after: 'Pulse width sets what you can separate. Reflectance and distance set whether you see anything at all.',
        },
      },
      { say: 'Check your own work on any budget with two questions: are the units the same everywhere, and did I add noises as squares?' },
      {
        note: {
          prompt: 'Write the two budgets as checklists: the SNR budget for a pixel and the range budget for a lidar.',
          example: 'Pixel: photons × QE = S; noise √(S + D + R²); SNR. Lidar: pulse τ → ΔR = cτ/2; jitter → error; return ∝ 1/R², at a stated reflectance.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends practice. Next unit you take these skills to real jobs: a client’s request, a design review, a test lab and a product decision.' },
    ],
    recap: [
      'Signal in electrons = photons × QE. SNR = S ÷ √(S + D + R²): noises add in quadrature.',
      'Bright scenes are shot-noise limited; in dim scenes read noise decides.',
      'Range resolution is c τ ÷ 2; 1 ns of timing error is 15 cm of range.',
      'Lidar return falls as 1/R² on large targets, faster on small ones; range specs need a reflectance.',
    ],
    words: [
      { term: 'quantum efficiency', means: 'the fraction of photons that a sensor turns into electrons' },
      { term: 'read noise', means: 'noise in electrons added each time a pixel is read out' },
      { term: 'quadrature', means: 'adding independent noises as the square root of the sum of their squares' },
      { term: 'range resolution', means: 'the smallest gap in distance at which a lidar sees two targets as separate' },
      { term: 'reflectance', means: 'the fraction of light a surface sends back' },
    ],
    homework: {
      deed: 'Build a sensor and lidar budget sheet and test it on one datasheet',
      how: '1) In a spreadsheet, make a row for SNR: inputs S (electrons), D and R; output S ÷ √(S + D + R²). Try S = 25, 400 and 10,000 with R = 2 and R = 10.\n2) Add a lidar block: pulse width τ in ns gives ΔR = 0.15 × τ meters; range ratio gives a power ratio of 1/R².\n3) Find one real camera sensor datasheet and one lidar datasheet online. Enter their read noise, pulse width or range at stated reflectance.\n4) Write one line for each saying what limits it in the dark or at long range. Save the sheet.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'opt303-9',
    title: 'A client’s request becomes a requirements table',
    minutes: 13,
    goals: [
      'Turn a client’s email into a numbered requirements table with a test for each line',
      'Set the exposure limit that keeps a moving part from blurring',
      'Write a reply that confirms the numbers and asks the right question',
    ],
    steps: [
      {
        say: 'Welcome to the working half of the course. Each lesson now is a real job. Today an email arrives from Marisol, who runs a canning plant.',
        board: {
          title: 'OPT 303 · Lesson 9: From an email to requirements',
          lines: [
            'Read the request; find the numbers hidden in it',
            'A requirements table: ID, need, how to verify',
            'Motion blur sets the exposure',
            'Reply: confirm, then ask',
          ],
        },
      },
      { say: 'She writes: “We print a date code on every can. Sometimes it smudges. We need a camera to read every code and reject bad cans. The line is fast.”' },
      { say: 'There are numbers hiding in that. On the phone you learn the code is 60 mm long, its thinnest strokes are 0.3 mm, and the line runs 0.5 m/s.' },
      {
        say: 'Engineers keep requirements in a table. Each line has an ID, one testable “shall” sentence, and how it will be verified.',
        board: {
          title: 'A requirements table',
          lines: [
            'R1  Field ≥ 60 mm wide at the can            — test',
            'R2  Resolve 0.3 mm strokes, ≥ 3 pixels each  — test',
            'R3  No visible blur at 0.5 m/s                — test',
            'R4  Fits 300 mm above the belt               — inspection',
            'Verify by test, analysis, inspection or demo',
          ],
        },
      },
      { say: 'Notice R4 is verified by inspection: you just look and measure the mount. Not every line needs a lab test, but every line needs a method.' },
      { say: 'One requirement per line, and every line testable. “Reads codes reliably” is a wish. “Reads 99.9% of 10,000 good cans” is a requirement.' },
      {
        check: {
          ask: 'Which of these is a well-written requirement?',
          replies: ['The camera shall be fast', 'The camera shall be high quality', 'The camera shall read at least 99.9% of codes on 10,000 good cans at 0.5 m/s', 'The camera shall work well in the plant'],
          right: 2,
          why: 'It names a number, a sample size and a condition, so a test can pass or fail it. The others cannot be tested, so nobody can say when the job is done.',
        },
      },
      {
        say: 'Now R2. Three pixels across 0.3 mm means one pixel covers 0.1 mm of can. Across 60 mm of field, that is 600 pixels: a small, cheap sensor.',
        board: {
          title: 'Pixels needed',
          lines: [
            'object pixel ≤ 0.3 mm ÷ 3 = 0.1 mm',
            'pixels across = 60 mm ÷ 0.1 mm = 600',
            'Add margin for placement: aim for ~1,000+',
            'A 1.6 MP sensor (1,440 wide) is plenty',
          ],
        },
      },
      {
        solve: {
          title: 'How many pixels across?',
          prompt: 'A label is 80 mm wide, and its thinnest lines are 0.4 mm. You want 4 pixels across each thin line. How many pixels must the sensor have across the 80 mm field, at least?',
          answer: 800,
          hints: [
            'One pixel may cover 0.4 ÷ 4 = 0.1 mm of the label.',
            '80 mm ÷ 0.1 mm.',
          ],
          solution: 'Object pixel = 0.4 mm ÷ 4 = 0.1 mm. Pixels across = 80 ÷ 0.1 = 800. Add placement margin and a 1,280- or 1,440-pixel-wide sensor fits.',
        },
      },
      { say: 'Why margin? Cans wobble and sit a few millimeters off center. A wider field with more pixels keeps the code inside the frame every time.' },
      { say: 'Now R3, the one people forget. During the exposure the can moves. If it moves more than about one object pixel, the strokes smear.' },
      {
        say: 'So the exposure must be at most one object pixel divided by the speed. At 0.1 mm and 500 mm/s, that is 200 μs. Allow half a pixel: 100 μs.',
        board: {
          title: 'Motion blur sets the exposure',
          lines: [
            't ≤ allowed blur ÷ speed',
            '0.5 m/s = 500 mm/s',
            'One pixel, 0.1 mm: t ≤ 200 μs',
            'Half a pixel, 0.05 mm: t ≤ 100 μs',
            'So short an exposure needs a bright strobe light',
          ],
        },
      },
      {
        solve: {
          title: 'Exposure for a faster line',
          prompt: 'A bottle line runs at 1.2 m/s. One pixel covers 0.06 mm of the bottle, and you allow one pixel of blur. What is the longest exposure, in microseconds?',
          answer: 50,
          unit: 'μs',
          hints: [
            '1.2 m/s = 1,200 mm/s.',
            't = 0.06 mm ÷ 1,200 mm/s, in seconds; then times a million.',
          ],
          solution: 't = 0.06 ÷ 1,200 = 0.00005 s = 50 μs. Room light cannot fill a pixel that fast, so the design needs a strobe synced to the camera.',
        },
      },
      {
        check: {
          ask: 'Why does a 100 μs exposure force a strobe light into the design?',
          replies: ['So short an exposure collects too little room light, so a brief, intense flash supplies it', 'Strobes are cheaper than lenses', 'Room light makes the cans move faster', 'The law requires a strobe'],
          right: 0,
          why: 'Signal scales with exposure time. Cutting it to 100 μs cuts the light by a hundred times or more versus a typical 10–30 ms snapshot. A strobe puts that light into a short, bright pulse.',
        },
      },
      { say: 'Also ask about safety. A bright strobe near workers must not flicker in a way that bothers them; enclose it or shield it from their view.' },
      { say: 'Before you design anything, you send the table back. Clients often answer “yes, but” and you learn the real need. Lead with what you understood.' },
      {
        code: {
          kind: 'write',
          title: 'Reply to Marisol',
          prompt: 'Rewrite this reply to Marisol. Confirm the field (60 mm), the thinnest stroke (0.3 mm) and the exposure limit (100 μs, so a strobe light is needed). End with one question about the line speed. 60 to 150 words.',
          starter: 'Hey, got it, no problem, we can do this camera easily. Will send something soon.',
          tests: [
            { name: 'confirms the field, 60 mm', uses: '60 ?mm' },
            { name: 'confirms the thinnest stroke, 0.3 mm', uses: '0\\.3 ?mm' },
            { name: 'gives the exposure limit, 100 μs', uses: '100 ?(μs|microseconds)' },
            { name: 'names the strobe light', uses: 'strobe', flags: 'i' },
            { name: 'asks a question', uses: '\\?' },
            { name: 'drops “no problem”', lacks: 'no problem|easily', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Open with thanks and say you want to confirm the numbers before designing.',
            'One sentence per number: field, stroke, exposure and why it means a strobe. Then ask if 0.5 m/s is the top speed or the normal speed.',
          ],
          solution: 'Hi Marisol, thank you for the details on the date-code camera. Before I design anything, here is what I understood. The camera must see a field 60 mm wide on each can and read strokes as thin as 0.3 mm. At 0.5 m/s, the exposure must be 100 μs or shorter to keep motion blur under half a pixel. That means a strobe light timed to the camera, not room lighting. One question: is 0.5 m/s the normal speed of the line, or its top speed? Best regards, Sam',
          review: 'A strong reply thanks her, restates each number in plain words with its consequence, avoids promises like “no problem”, and ends with one clear question about the line speed.',
          after: 'Confirm before you design. It is the cheapest hour of the whole project.',
        },
      },
      {
        note: {
          prompt: 'Write the four columns you would put in any requirements table, and one rule for writing a good requirement.',
          example: 'ID · requirement (“shall”, with a number) · verification method · status. Rule: if you cannot test it, it is not a requirement yet.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the design comes back from the optimizer, and the manager wants it cheaper. That is a design review.' },
    ],
    recap: [
      'Pull the numbers out of a client’s words, then write one testable “shall” per line with how it will be verified.',
      'Pixels across the field = field width ÷ (thinnest feature ÷ pixels per feature).',
      'For a moving part, exposure ≤ allowed blur ÷ speed; very short exposures need a strobe.',
      'Send the table back to the client to confirm before you design.',
    ],
    words: [
      { term: 'requirement', means: 'one testable statement of what a system shall do, with a number' },
      { term: 'verification method', means: 'how a requirement will be proved: test, analysis, inspection or demonstration' },
      { term: 'motion blur', means: 'smearing of an image because the object moved during the exposure' },
      { term: 'strobe', means: 'a light that fires a brief, intense flash in time with the camera' },
      { term: 'machine vision', means: 'cameras and software that inspect or measure parts automatically' },
    ],
    homework: {
      deed: 'Turn a vague request into a five-line requirements table',
      how: '1) Pick a real, everyday camera need: a doorbell that must show faces at the gate, or a webcam that must show a whiteboard.\n2) Ask the person who wants it (a family member, roommate or yourself) three questions to find the numbers: how wide, how small the detail, how fast things move.\n3) Write a table with five numbered requirements, each with a “shall”, a number and a verification method.\n4) Compute one number from it: pixels across or the longest exposure.\n5) Send or show the table to that person and note what they corrected.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'opt303-10',
    title: 'Design review: tolerances and temperature',
    minutes: 13,
    goals: [
      'Combine independent tolerance errors by root-sum-square',
      'Check whether a lens barrel’s thermal growth moves focus beyond its depth of focus',
      'Read the tolerance lines of an ISO 10110 optical drawing',
    ],
    steps: [
      {
        say: 'The optimizer gave a lovely design. Now Jordan, your manager, says: “The quote is too high. Can we loosen the tolerances?” Let us answer honestly.',
        board: {
          title: 'OPT 303 · Lesson 10: Design review',
          lines: [
            'Nominal design versus built design',
            'Sensitivity, Monte Carlo and compensators',
            'Root-sum-square of errors',
            'Temperature and focus',
          ],
        },
      },
      { say: 'Every built lens differs from the file: radii, thicknesses, a lens slid sideways (decenter) or tipped (tilt). Tolerancing asks how much that hurts.' },
      {
        say: 'Ray-trace programs do it in two steps. A sensitivity run nudges one parameter at a time. A Monte Carlo run builds thousands of random lenses.',
        board: {
          title: 'How tolerancing is done',
          lines: [
            'Sensitivity: change one tolerance, see the MTF drop',
            'Monte Carlo: thousands of random builds',
            'Report: e.g., 90% of builds keep MTF ≥ 0.30',
            'Compensator: a final adjustment, often focus',
            'Tight tolerances cost money; loosen the easy ones',
          ],
        },
      },
      { say: 'The sensitivity table is where you answer Jordan. Usually two or three tolerances do most of the damage. Keep those tight; loosen the rest.' },
      {
        say: 'When errors are independent, they do not simply add. They combine as root-sum-square: square each, add, take the root.',
        board: {
          title: 'Root-sum-square (RSS)',
          lines: [
            'total = √( e₁² + e₂² + e₃² + … )',
            'Focus errors 3, 4 and 12 μm:',
            '√(9 + 16 + 144) = √169 = 13 μm',
            'Straight sum: 19 μm (the worst case)',
            'The biggest term dominates: fix it first',
          ],
        },
      },
      {
        check: {
          ask: 'Focus errors from three parts are 2, 3 and 15 μm, RSS about 15.4 μm. Jordan wants to save money. Which tolerance should you tighten?',
          replies: ['The 2 μm one', 'The 3 μm one', 'All three equally', 'The 15 μm one, since it is nearly the whole total'],
          right: 3,
          why: 'RSS is dominated by the largest term. Cutting the 2 μm error to zero changes the total by only 0.1 μm. Cutting 15 to 8 drops the total to about 9 μm.',
        },
      },
      {
        solve: {
          title: 'An RSS focus budget',
          prompt: 'Four independent errors move the focus by 5, 6, 8 and 10 μm. What is the RSS total, in micrometers?',
          answer: 15,
          tolerance: 0.1,
          unit: 'μm',
          hints: [
            'Square each: 25, 36, 64, 100.',
            'Add them, 225, and take the square root.',
          ],
          solution: '√(25 + 36 + 64 + 100) = √225 = 15 μm. The straight sum, 29 μm, is the worst case, when every part errs the same way at once.',
        },
      },
      { say: 'Use RSS when errors are independent and random. If one cause pushes every part the same way, like a wrong mold, add it straight.' },
      { say: 'What does 15 μm mean? Compare it with the depth of focus at the sensor, about ±2 λ N². At f/4 in green light that is ±17.6 μm.' },
      {
        say: 'Now temperature. An aluminum barrel grows about 23 millionths of its length per kelvin. A 50 mm barrel heated 40 °C grows 46 μm.',
        board: {
          title: 'Temperature and focus',
          lines: [
            'ΔL = α × L × ΔT',
            'Aluminum α ≈ 23 × 10⁻⁶ per K',
            '50 mm × 23e-6 × 40 K = 0.046 mm = 46 μm',
            'Depth of focus at f/4, 550 nm: ±2λN² = ±17.6 μm',
            '46 μm is too much: athermalize the design',
          ],
        },
      },
      {
        solve: {
          title: 'A hot camera',
          prompt: 'A camera on a car dashboard sits in an aluminum barrel 30 mm long (α = 23 × 10⁻⁶ per K). It warms from 20 °C to 85 °C. How much does the barrel grow, in micrometers?',
          answer: 44.85,
          tolerance: 0.3,
          unit: 'μm',
          hints: [
            'ΔT = 85 − 20 = 65 K.',
            'ΔL = 23e-6 × 30 mm × 65, then mm to μm.',
          ],
          solution: 'ΔL = 23 × 10⁻⁶ × 30 mm × 65 K = 0.0449 mm = 44.9 μm. The glass changes too, but the barrel alone already exceeds a ±17.6 μm depth of focus.',
          after: 'Cars, satellites and outdoor cameras all face this. The fix is athermalization: materials and glasses chosen so the shifts cancel.',
        },
      },
      {
        lab: {
          title: 'Tilt a lens and watch the MTF',
          at: 1,
          intro: 'Over to the optical table. Ellis has a three-lens camera imaging a slanted-edge target, with the MTF on the screen. One lens sits on a tilt stage.',
          steps: [
            { do: 'Read the nominal MTF', see: 'At 100 line pairs per mm, the center reads 0.45 and the corner 0.38.' },
            { do: 'Tilt the middle lens 0.3°', see: 'The center drops to 0.40, but one corner collapses to 0.12 while the opposite corner holds at 0.33.' },
            {
              do: 'Refocus the sensor',
              ask: 'Will refocusing, the compensator, bring the bad corner back to 0.38?',
              replies: ['Yes, fully', 'Partly at most: tilt makes the corners differ, and focus moves them together', 'It will make every corner worse'],
              right: 1,
              why: 'Focus moves the whole image plane at once. A tilt tips the best-focus surface, so one corner is in front and one behind. Refocus splits the difference; only realigning the lens fixes it.',
            },
            { do: 'Refocus and read again', see: 'The corners read 0.22 and 0.27. Better, still under spec. The tilt tolerance on this lens must stay tight; this one is worth the money.' },
          ],
          record: 'Write one sentence for Jordan: which tolerance can be loosened, and which must not, and why.',
          after: 'That is what a sensitivity run tells you, done by hand: some tolerances are cheap to loosen and some are not.',
        },
      },
      { say: 'So the answer to Jordan is not yes or no. It is: these five tolerances can loosen and save money; this one tilt stays tight.' },
      {
        check: {
          ask: 'A 50 mm aluminum barrel grows 46 μm when hot. The depth of focus is ±17.6 μm. What does this tell you?',
          replies: ['Nothing, since 46 μm is tiny', 'The image goes soft when hot, so the design needs athermalizing', 'The lens gets faster when hot', 'The sensor must be bigger'],
          right: 1,
          why: 'The focus shift is more than twice the allowed depth, so a camera focused cold blurs when hot. Designers pick barrel materials and glasses whose shifts cancel, or add a focus mechanism.',
        },
      },
      { say: 'Tolerances end up on the drawing the optical shop builds from. The international standard for those drawings is ISO 10110.' },
      {
        say: 'Its numbered codes are worth learning. 3/ is surface form in fringes, 4/ is centering, 5/ is surface imperfections like scratches and pits.',
        board: {
          title: 'Reading an ISO 10110 drawing',
          lines: [
            '3/ A(B)  surface form, in fringes (e.g. 3/ 2(0.5))',
            '4/  centering tolerance (tilt), in minutes of arc',
            '5/  surface imperfections (scratches, digs)',
            'In the U.S., MIL-PRF-13830B scratch-dig (e.g. 60-40)',
            'Each tighter number raises the price',
          ],
        },
      },
      { say: 'Before a drawing goes out, talk to the optical shop. They know which tolerances cost them most, and a five-minute call can halve a quote.' },
      {
        explain: {
          ask: 'In your own words: how would you answer a manager who wants to loosen every tolerance to cut cost?',
          look: ['sensitivity', 'Monte Carlo', 'largest', 'compensator', 'yield', 'cost'],
          model: 'I would show the sensitivity table. Most tolerances barely matter, so we can loosen those and save money. One or two, like the middle lens tilt, ruin the MTF, so they stay tight. A Monte Carlo run then tells us what share of built lenses still pass.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the parts arrive and a customer wants proof. You run the test lab, safely, and write the report.' },
    ],
    recap: [
      'Tolerancing: a sensitivity run finds the damaging tolerances; Monte Carlo predicts how many builds pass.',
      'Independent errors combine by RSS, so the largest term dominates. Tighten that one first.',
      'Thermal growth ΔL = α L ΔT; compare it with the depth of focus, ±2λN².',
      'ISO 10110 drawings carry form (3/), centering (4/) and imperfections (5/).',
    ],
    words: [
      { term: 'tolerance', means: 'how far a built part may differ from the design and still be accepted' },
      { term: 'decenter', means: 'a lens element shifted sideways from the optical axis' },
      { term: 'Monte Carlo analysis', means: 'simulating many randomly perturbed builds to predict how many will pass' },
      { term: 'compensator', means: 'an adjustment made during assembly, such as focus, to recover performance' },
      { term: 'root-sum-square', means: 'combining independent errors as the square root of the sum of their squares' },
      { term: 'athermalization', means: 'designing a system so temperature changes do not move its focus' },
      { term: 'ISO 10110', means: 'the international standard for drawings of optical elements' },
    ],
    homework: {
      deed: 'Write a one-page tolerance and temperature check for a small camera',
      how: '1) Take the camera you sized in lesson 5, or any small camera with a known f-number.\n2) Compute its depth of focus, ±2λN², with λ = 0.55 μm.\n3) Invent or look up four focus error sources (lens spacing, sensor placement, barrel thread, glue) with sizes in micrometers. Combine them by RSS and by straight sum.\n4) Compute the growth of a 30 mm aluminum barrel from 20 °C to 60 °C.\n5) Write three sentences: does it stay in focus, which error is largest, and what you would tighten. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'opt303-11',
    title: 'The test lab: safety, uncertainty and the report',
    minutes: 14,
    goals: [
      'Run an interferometer test of a customer’s part safely and repeatably',
      'Combine uncertainty sources and state an expanded uncertainty',
      'Write a pass or fail result with its decision rule in a test report',
    ],
    steps: [
      {
        say: 'A customer, Halvorsen Instruments, sends ten glass windows. The spec: surface flat to λ/4 PV at 632.8 nm over a 40 mm clear aperture. You test them.',
        board: {
          title: 'OPT 303 · Lesson 11: The test lab',
          lines: [
            'Laser safety first',
            'A repeatable test procedure',
            'Measurement uncertainty, combined and expanded',
            'Pass, fail, and the decision rule',
            'The test report',
          ],
        },
      },
      { say: 'Safety before data. In the U.S., laser workplaces follow the ANSI Z136.1 standard, and many sites name a Laser Safety Officer to enforce it.' },
      {
        say: 'Lasers are sold in classes under IEC 60825-1. A typical interferometer uses a low-power Class 2 helium-neon laser: do not stare into it.',
        board: {
          title: 'Laser classes (IEC 60825-1)',
          lines: [
            'Class 1: safe in normal use (most lidar, CD players)',
            'Class 2: visible, ≤ 1 mW; blink reflex protects you',
            'Class 3R / 3B: eye hazard; 3B needs controls',
            'Class 4: eye and skin hazard, fire risk',
            'Goggles rated for the wavelength, never “any dark glasses”',
          ],
        },
      },
      { say: 'Habits for any bench: beams below eye level, no watches or rings near the beam, and block stray reflections. Sign the log before you start.' },
      { say: 'Now the procedure. Glass that was just handled is warmer than the room and its shape drifts. Let each part soak on the bench for 30 minutes first.' },
      {
        say: 'Clean the part, mount it without squeezing it, null the fringes, and measure several times. Then report the average and the spread.',
        board: {
          title: 'A repeatable procedure',
          lines: [
            'Check the reference flat’s calibration date',
            'Soak parts at room temperature (≥ 30 min)',
            'Clean, mount strain-free, null the tilt',
            'Measure 5 times; record mean and spread',
            'Log temperature, operator, instrument, date',
          ],
        },
      },
      {
        check: {
          ask: 'A part measured straight from its shipping box reads 0.30 waves PV, then 0.22 waves twenty minutes later. What is the most likely cause?',
          replies: ['The laser drifted', 'The part was warming to room temperature and changing shape', 'The part was polished during the wait', 'Fringes always shrink over time'],
          right: 1,
          why: 'Glass held at a different temperature bends slightly as it settles. That is why labs soak parts before testing and log the temperature.',
        },
      },
      { say: 'No measurement is exact. Every result needs an uncertainty: how far off it could reasonably be. The world’s guide for this is called the GUM.' },
      {
        say: 'List each source as a standard uncertainty, combine them by root-sum-square, then multiply by k = 2 for about 95% confidence.',
        board: {
          title: 'Uncertainty budget',
          lines: [
            'Reference flat: 10 nm   Repeatability: 6 nm',
            'Air and vibration: 8 nm',
            'Combined u = √(100 + 36 + 64) = 14.1 nm',
            'Expanded U = k × u = 2 × 14.1 = 28 nm (≈ 95%)',
            'Traceable: reference calibrated back to a NIST standard',
          ],
        },
      },
      { say: 'Traceability means your reference was calibrated against something calibrated against a national standard. In the U.S., that chain ends at NIST.' },
      {
        solve: {
          title: 'Combined uncertainty',
          prompt: 'Your budget has three standard uncertainties: reference flat 12 nm, repeatability 5 nm, environment 9 nm. What is the expanded uncertainty U with k = 2, in nanometers?',
          answer: 31.6,
          tolerance: 0.3,
          unit: 'nm',
          hints: [
            'u = √(144 + 25 + 81) = √250.',
            '√250 = 15.8. Multiply by 2.',
          ],
          solution: 'u = √(12² + 5² + 9²) = √250 = 15.8 nm. U = 2 × 15.8 = 31.6 nm, at about 95% confidence. The reference flat is the biggest term, so a better flat helps most.',
        },
      },
      {
        say: 'Now pass or fail. λ/4 at 632.8 nm is 158 nm. A window reads 139 nm, U = 28 nm. It is under the limit, but 139 + 28 = 167 is over it.',
        board: {
          title: 'The decision rule',
          lines: [
            'Spec: 158 nm PV. Result: 139 nm ± 28 nm (k = 2)',
            'Simple acceptance: 139 < 158 → pass',
            'Guarded acceptance: pass only below 158 − 28 = 130 nm',
            'ISO/IEC 17025: state the rule you used',
            'Agree the rule with the customer before testing',
          ],
        },
      },
      {
        check: {
          ask: 'Under a guarded rule with U = 28 nm and a 158 nm limit, a window measures 125 nm. What do you report?',
          replies: ['Fail', 'Pass, since 125 + 28 = 153 is under 158', 'Cannot test it', 'Pass only if remeasured ten times'],
          right: 1,
          why: 'The guard band puts the acceptance limit at 158 − 28 = 130 nm. At 125 nm even the upper end of the uncertainty is inside the spec, so it is a confident pass.',
        },
      },
      {
        lab: {
          title: 'Testing a customer’s window',
          at: 2,
          intro: 'To the laser bench. The first window has soaked for 40 minutes. Priya checks the laser is the boxed Class 2 head and signs us into the log.',
          steps: [
            { do: 'Check the reference flat’s label', see: 'Calibrated eight months ago, due in four. Certificate number recorded in the log.' },
            { do: 'Mount the window and null the fringes', see: 'Two straight fringes bend gently. You tilt the mount until about one fringe crosses the 40 mm aperture.' },
            { do: 'Measure five times', see: 'PV surface: 141, 137, 140, 138, 139 nm. Mean 139 nm. Room 20.4 °C.' },
            {
              do: 'Apply the agreed decision rule',
              ask: 'Halvorsen agreed to guarded acceptance with U = 28 nm. What is the verdict at 139 nm?',
              replies: ['Pass', 'Fail', 'Not decided by the rule: report and ask the customer'],
              right: 1,
              why: 'The guarded limit is 130 nm. 139 nm is above it, so under the rule Halvorsen agreed to, this window does not pass, even though the bare reading is under 158 nm.',
            },
          ],
          record: 'Copy the log line you would keep for this part: part number, date, temperature, five readings, mean, U, verdict.',
          after: 'That is a real call. With the rule agreed in advance, nobody argues about it afterward.',
        },
      },
      { say: 'Notice the bare reading looked like a pass. That is exactly why the rule is agreed before testing, not chosen after you see the numbers.' },
      { say: 'Then the report. It leads with the results table, then the method, the instrument and its calibration, the uncertainty and the rule used.' },
      {
        code: {
          kind: 'write',
          title: 'The summary of the test report',
          prompt: 'Write the summary paragraph of the report to Halvorsen: 10 windows tested, 8 passed and 2 failed under the guarded rule, U = 28 nm (k = 2), surface PV at 632.8 nm over 40 mm. 50 to 120 words.',
          starter: 'We tested the windows and most were fine I think, a couple were a bit off but probably ok.',
          tests: [
            { name: 'says 10 windows were tested', uses: '\\b10\\b' },
            { name: 'gives 8 passed and 2 failed', uses: '\\b8\\b[^.]*pass[^.]*\\b2\\b[^.]*fail|\\b2\\b[^.]*fail[^.]*\\b8\\b[^.]*pass', flags: 'i' },
            { name: 'gives the uncertainty, 28 nm', uses: '28 ?nm' },
            { name: 'names the guarded decision rule', uses: 'guard', flags: 'i' },
            { name: 'gives the wavelength, 632.8 nm', uses: '632\\.8' },
            { name: 'no guessing words', lacks: 'I think|probably|a bit', flags: 'i' },
            { name: '50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Lead with the result: “We tested 10 windows; 8 passed and 2 failed.”',
            'Then one sentence each on what was measured, the uncertainty and the decision rule.',
          ],
          solution: 'We tested 10 windows against your flatness spec of λ/4 PV at 632.8 nm over a 40 mm clear aperture; 8 passed and 2 failed. Each part was soaked to room temperature and measured five times on a phase-shifting interferometer with a calibrated reference flat. The expanded uncertainty is 28 nm (k = 2). As agreed, we used guarded acceptance, so a part passed only below 130 nm. The two failed parts measured 139 and 147 nm; full data are in Table 1.',
          review: 'A good summary gives the count and verdict first, then what was measured, the uncertainty, the decision rule and where the data are, with no hedging.',
          after: 'A buyer can read that in fifteen seconds and know what to do with each part.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a test report give the uncertainty and the decision rule, not just pass or fail?',
          look: ['uncertainty', 'guard', 'confidence', 'agree', 'customer', 'traceable'],
          model: 'A reading near the limit could really be above or below it. The uncertainty says how far off it might be, and the decision rule says how we handled that. With both stated and agreed, the customer can trust the verdict and repeat the logic.',
        },
      },
      { pause: PAUSE },
      { say: 'Last on-the-job lesson: a product team must choose a camera or a lidar, and they want your recommendation.' },
    ],
    recap: [
      'Safety first: ANSI Z136.1 in the U.S., laser classes from IEC 60825-1, goggles rated for the wavelength.',
      'A repeatable test: calibrated reference, soaked parts, strain-free mount, several readings, a full log.',
      'Combine standard uncertainties by RSS and expand with k = 2 for about 95% confidence.',
      'State the decision rule (simple or guarded) agreed with the customer, and lead the report with the results.',
    ],
    words: [
      { term: 'Laser Safety Officer', means: 'the person at a site who is responsible for laser hazards and controls' },
      { term: 'laser class', means: 'a hazard rating from Class 1 (safe) to Class 4 (eye, skin and fire hazard)' },
      { term: 'standard uncertainty', means: 'the likely size of error from one source, as one standard deviation' },
      { term: 'expanded uncertainty', means: 'the combined uncertainty times a coverage factor, often k = 2 for about 95%' },
      { term: 'traceability', means: 'an unbroken chain of calibrations back to a national standard, such as NIST in the U.S.' },
      { term: 'decision rule', means: 'how a measurement and its uncertainty are turned into pass or fail' },
    ],
    homework: {
      deed: 'Measure one object five times and write a mini test report',
      how: '1) Choose an object and a spec you set yourself, such as “this book is 23.0 ± 0.2 cm tall”.\n2) Measure it five times with a ruler or tape, lifting and re-placing the ruler each time. Record each reading.\n3) Compute the mean and the spread. List two more uncertainty sources (ruler marks, reading the edge) with sizes, and combine them by RSS. Expand with k = 2.\n4) Decide pass or fail with a simple rule and with a guarded rule.\n5) Write a five-line report: result first, method, uncertainty, rule, verdict. Save it.',
      link: 'https://www.nist.gov/pml/nist-technical-note-1297',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'opt303-12',
    title: 'Camera or lidar? A trade study for a product team',
    minutes: 13,
    goals: [
      'Run a weighted trade study between a camera and a lidar',
      'Name the eye-safety, sunlight and privacy issues of each sensor',
      'Write a recommendation a product manager can act on',
    ],
    steps: [
      {
        say: 'Your last job: Dev, a product manager, is building a small sidewalk delivery robot. “Camera or lidar for seeing obstacles? I need an answer Friday.”',
        board: {
          title: 'OPT 303 · Lesson 12: Camera or lidar?',
          lines: [
            'A trade study: criteria, weights, scores',
            'Eye safety: Class 1, 905 nm versus 1550 nm',
            'Sunlight, darkness and weather',
            'Privacy and the law',
            'The recommendation',
          ],
        },
      },
      { say: 'A trade study keeps a decision honest. You agree the criteria and their weights with the team first, then score each option against them.' },
      {
        say: 'The weights come from the product, not from your favorite sensor. Dev cares most about cost and about seeing a curb at night.',
        board: {
          title: 'A weighted decision matrix',
          lines: [
            'Criterion (weight)     camera   lidar',
            'Cost (0.30)              5        2',
            'Works at night (0.25)    2        5',
            'Depth accuracy (0.30)    2        5',
            'Privacy (0.15)           2        4',
          ],
        },
      },
      { say: 'Multiply each score by its weight and add. The camera: 1.5 + 0.5 + 0.6 + 0.3 = 2.9. Now you do the lidar.' },
      {
        solve: {
          title: 'The lidar’s weighted score',
          prompt: 'With weights 0.30, 0.25, 0.30 and 0.15, the lidar scores 2, 5, 5 and 4. What is its weighted total?',
          answer: 3.95,
          tolerance: 0.01,
          hints: [
            '0.30 × 2 = 0.6 and 0.25 × 5 = 1.25.',
            'Add 0.30 × 5 = 1.5 and 0.15 × 4 = 0.6.',
          ],
          solution: '0.6 + 1.25 + 1.5 + 0.6 = 3.95, against 2.9 for the camera. With these weights the lidar wins clearly.',
          after: 'Then test the answer: does it flip if the weights move a little? That is a sensitivity check.',
        },
      },
      {
        check: {
          ask: 'Dev says cost matters far more: weight 0.55, with the other three at 0.15 each. Which wins now?',
          replies: ['The lidar, still clearly', 'They tie exactly', 'The lidar, narrowly: 3.80 against 3.65', 'The camera: 3.65 against 3.20'],
          right: 3,
          why: 'Camera: 0.55×5 + 0.15×(2+2+2) = 2.75 + 0.9 = 3.65. Lidar: 0.55×2 + 0.15×(5+5+4) = 1.1 + 2.1 = 3.2. The answer depends on the weights, so agree them first.',
        },
      },
      { say: 'That is why weights are agreed before scoring. Otherwise people tune them until their favorite wins.' },
      { say: 'Now safety. Lidar uses lasers, and a product near the public should be Class 1, safe for eyes in normal use, under IEC 60825-1.' },
      {
        say: 'In the U.S. the FDA regulates laser products, and makers certify them. The wavelength choice matters for how much power stays eye-safe.',
        board: {
          title: '905 nm versus 1550 nm lidar',
          lines: [
            '905 nm: cheap silicon detectors; light reaches the retina',
            '1550 nm: absorbed in the eye’s front, more power allowed',
            '1550 nm needs InGaAs detectors: costlier',
            'Either must be certified Class 1 near the public',
            'Neither may be modified to raise power',
          ],
        },
      },
      {
        check: {
          ask: 'Why can a 1550 nm lidar send more power than a 905 nm one and still be eye-safe?',
          replies: ['1550 nm is invisible and 905 nm is not', '1550 nm light is absorbed in the front of the eye and does not focus onto the retina', '1550 nm lasers are always pulsed', 'The FDA does not cover 1550 nm'],
          right: 1,
          why: 'Light near 905 nm passes through the eye and focuses to a tiny, intense spot on the retina. At 1550 nm water in the cornea and lens absorbs it first, so the limit is much higher. Both are invisible.',
        },
      },
      { say: 'Sunlight is the lidar’s enemy: it floods the detector at the laser’s wavelength. Filters and short gates help. Darkness is the camera’s enemy.' },
      {
        say: 'Then privacy. A camera on a sidewalk records faces. Rules differ by place, so check your state; some laws cover face data closely.',
        board: {
          title: 'Privacy by design',
          lines: [
            'Cameras capture faces and license plates',
            'Keep only what the robot needs; blur or discard faces',
            'Some U.S. states regulate biometric data closely',
            'Lidar point clouds rarely identify people',
            'Ask the company’s legal team; it is not your call alone',
          ],
        },
      },
      { say: 'Many real robots use both: lidar for depth, a camera to know a red light from a stop sign. Fusion often beats either one alone.' },
      { say: 'Now tell Dev. The recommendation goes first, then two reasons with numbers, then the risk and what it costs to cover it.' },
      {
        code: {
          kind: 'write',
          title: 'The recommendation to Dev',
          prompt: 'Write Dev a recommendation of 60 to 130 words. Open with the choice (lidar), give the scores (3.95 against 2.9), name Class 1 eye safety, and name one risk with how you would cover it.',
          starter: 'So there are lots of things to think about with cameras and lidars and both have pros and cons and it really depends on what you want.',
          tests: [
            { name: 'the first sentence recommends lidar', uses: '^[^.!?]*lidar', flags: 'i' },
            { name: 'gives the lidar score, 3.95', uses: '3\\.95' },
            { name: 'gives the camera score, 2.9', uses: '2\\.9\\b' },
            { name: 'names Class 1 eye safety', uses: 'Class 1', flags: 'i' },
            { name: 'names a risk', uses: 'risk', flags: 'i' },
            { name: 'no “it depends”', lacks: 'it (really )?depends|pros and cons', flags: 'i' },
            { name: '60 to 130 words', words: [60, 130] },
          ],
          hints: [
            'Start: “Dev, I recommend a lidar for obstacle detection.”',
            'Then the scores and why (night, depth), the Class 1 requirement, and one risk such as cost, with a fix such as a cheaper short-range unit.',
          ],
          solution: 'Dev, I recommend a lidar for obstacle detection on the robot. In our weighted trade study it scored 3.95 against 2.9 for a camera, because it measures depth directly and works at night. Any unit we buy must be certified Class 1, eye-safe near the public. The main risk is cost: a lidar costs several times a camera. To cover it, we can test a short-range unit, since the robot moves slowly. I can have quotes for two units by Friday.',
          review: 'A strong recommendation opens with the decision, backs it with the scores and two plain reasons, names the safety requirement, and states one risk with a concrete way to manage it.',
          after: 'Dev can forward that to her boss unchanged. That is the test of a good recommendation.',
        },
      },
      {
        note: {
          prompt: 'Write the four steps of a trade study in the order you would run them.',
          example: '1) Agree criteria and weights with the team. 2) Score each option with evidence. 3) Multiply and add. 4) Check if small weight changes flip the answer, then recommend.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes On the Job. In the last unit you run your own project from plan to finish: you will test your phone’s camera as an optical system.' },
    ],
    recap: [
      'A trade study agrees criteria and weights first, then scores, multiplies and adds, then checks if the answer flips.',
      'Lidar near the public must be Class 1; 1550 nm allows more power than 905 nm but needs costlier detectors.',
      'Sunlight hurts lidar, darkness hurts cameras; many products fuse both.',
      'Cameras raise privacy issues that differ by state; lead any recommendation with the decision and its numbers.',
    ],
    words: [
      { term: 'trade study', means: 'a structured comparison of options against agreed, weighted criteria' },
      { term: 'decision matrix', means: 'a table of options, criteria, weights and scores used in a trade study' },
      { term: 'Class 1 laser product', means: 'a laser product that is eye-safe under all normal use' },
      { term: 'InGaAs', means: 'indium gallium arsenide, a detector material that senses near 1550 nm' },
      { term: 'sensor fusion', means: 'combining camera, lidar and other data into one view of the world' },
      { term: 'privacy by design', means: 'building a product to collect and keep only the personal data it needs' },
    ],
    homework: {
      deed: 'Run a weighted trade study on a real choice and send the recommendation',
      how: '1) Pick a real choice in your life with two or three options: two phones, two webcams, or two ways to light a room for video calls.\n2) Ask someone affected which four criteria matter and how much; set weights that add to 1.\n3) Score each option 1 to 5 using real specs or reviews, and write the source beside each score.\n4) Compute the totals, then change the biggest weight by 0.1 and see if the winner flips.\n5) Write a three-sentence recommendation that opens with the choice, and send it to that person.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'opt303-13',
    title: 'Project plan: test your phone camera as an optical system',
    minutes: 13,
    goals: [
      'Choose a real optical system you own and write a test plan for it',
      'Predict its field of view and object-space pixel from published numbers',
      'Set pass or fail criteria and the safety limits before you measure',
    ],
    steps: [
      {
        say: 'Your project: treat the main camera of your own phone as an optical system. You will specify it, predict it, measure it and report it.',
        board: {
          title: 'OPT 303 · Lesson 13: Plan your project',
          lines: [
            '13 Plan: find the specs, predict, write the test plan',
            '14 Do: measure field of view and resolution',
            '15 Check and improve: repeat, compare, fix the method',
            '16 Finish and show: a one-page test report',
          ],
        },
      },
      { say: 'Why a phone? You own it, it costs nothing, and phone cameras are among the most carefully designed optics on Earth. It is a real test object.' },
      { say: 'If you would rather test a webcam, a security camera or a digital camera, that works too. The method is the same.' },
      { say: 'Step one is the specification, which you dig out. Open a photo’s details: most phones show the focal length and a “35 mm equivalent” value.' },
      {
        say: 'The 35 mm equivalent describes the field. It is the focal length that would give the same diagonal view on a 36 × 24 mm frame.',
        board: {
          title: 'From “26 mm equivalent” to a field of view',
          lines: [
            'Full-frame diagonal: √(36² + 24²) = 43.3 mm',
            'Diagonal FOV = 2 arctan(21.6 ÷ f_eq)',
            'f_eq = 26 mm: diagonal FOV = 79.5°',
            '4:3 photo, same diagonal: width = 34.6 mm',
            'Horizontal FOV = 2 arctan(17.3 ÷ 26) = 67.3°',
          ],
        },
      },
      { say: 'Your phone may list a different number, such as 24 or 23 mm. Use your own. Every phone in this class gives a different prediction, and that is fine.' },
      { say: 'The trap from lesson 5 returns: a 4:3 phone photo is not shaped like a 3:2 frame. Match the diagonals, then find the width.' },
      {
        solve: {
          title: 'Predicted diagonal field of view',
          prompt: 'A phone’s main camera is listed as 24 mm equivalent. What diagonal field of view does that predict, in degrees? Use 2 arctan(21.63 ÷ f_eq).',
          answer: 84.1,
          tolerance: 0.3,
          unit: '°',
          hints: [
            '21.63 ÷ 24 = 0.901.',
            'arctan(0.901) = 42.0°. Double it.',
          ],
          solution: '21.63 ÷ 24 = 0.9013; arctan = 42.03°; diagonal FOV = 84.1°. A 24 mm equivalent is a little wider than the common 26 mm.',
        },
      },
      {
        check: {
          ask: 'Your photo’s details say “focal length 6.9 mm (26 mm equivalent)”. Which number predicts the field of view directly with the full-frame formula?',
          replies: ['6.9 mm, the real focal length', '26 mm, the equivalent, with the 43.3 mm full-frame diagonal', 'Either one, they give the same angle', 'Neither: phones have no fixed field'],
          right: 1,
          why: 'The equivalent value is defined against a 36 × 24 mm frame, so it pairs with that frame’s diagonal. The real 6.9 mm pairs with the small real sensor, whose size you may not know.',
        },
      },
      {
        say: 'Next predict the detail. At distance D the field is 2 D tan(FOV ÷ 2) wide. Divide by the pixels across: that is one pixel’s footprint.',
        board: {
          title: 'Predicted object-space pixel',
          lines: [
            'Field width at D = 2 × D × tan(FOV ÷ 2)',
            'D = 2.00 m, FOV 67.3°: field = 2.66 m',
            '4,032 pixels across: 2,662 mm ÷ 4,032 = 0.66 mm',
            'Smallest bar you can expect: about 2 to 3 pixels',
            'So predict ~1.5–2 mm bars resolved at 2 m',
          ],
        },
      },
      {
        solve: {
          title: 'One pixel on the wall',
          prompt: 'Your phone’s horizontal FOV is predicted at 67.3°. You will shoot a wall 3.00 m away, and photos are 4,032 pixels wide. What width of wall does one pixel see, in millimeters?',
          answer: 0.99,
          tolerance: 0.02,
          unit: 'mm',
          hints: [
            'Field width = 2 × 3000 mm × tan(33.65°). tan 33.65° = 0.6656.',
            'That is 3,994 mm. Divide by 4,032.',
          ],
          solution: 'Field = 2 × 3000 × 0.6656 = 3,994 mm. One pixel = 3,994 ÷ 4,032 = 0.99 mm. Phone processing sharpens and smooths, so the real limit will differ: that is what you test.',
        },
      },
      {
        say: 'Now the plan itself, one page. It is the requirements table from lesson 9, turned on your own phone: what you measure, how, and what counts as a pass.',
        board: {
          title: 'Your one-page test plan',
          lines: [
            'Object: phone model, main camera, 1× mode, 4:3 photos',
            'T1 Horizontal FOV: predict 67.3°, pass if within ±3%',
            'T2 Resolution at 2 m: predict ~2 mm bars',
            'Method, equipment (tape measure, printed chart)',
            'Safety and limits',
          ],
        },
      },
      { say: 'Why ±3%? Phone makers round the equivalent focal length and correct distortion in software. A few percent is honest room for that.' },
      { say: 'Set the pass band before you measure, as with Halvorsen. If you choose it after seeing the data, it is not a test.' },
      {
        check: {
          ask: 'Which belongs in the safety and limits line of your plan?',
          replies: ['Point the camera at the Sun to test its brightness', 'Use a borrowed laser pointer to mark the wall', 'No lasers, no Sun in the frame; use only 1× mode with digital zoom off', 'Take the phone apart to measure the lens'],
          right: 2,
          why: 'Lasers can hurt eyes, and the Sun can damage a sensor. Opening the phone voids its warranty and can break it. Digital zoom crops the image and would ruin the FOV result.',
        },
      },
      {
        note: {
          prompt: 'Write the first draft of your test plan: your phone, the two tests, your predictions and your pass bands.',
          example: 'My phone’s main camera, 1×, 4:3. T1 FOV: predict 67.3° ± 3%. T2: predict bars of 2 mm resolved at 2.00 m. Tape measure, printed bar chart. No lasers, no Sun.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you do it: tape on a wall, a printed chart, and careful numbers in a log.' },
    ],
    recap: [
      'The project: specify, predict, measure and report your own phone camera as an optical system.',
      'A 35 mm equivalent pairs with the 43.3 mm full-frame diagonal; for a 4:3 photo, match diagonals, then find the width.',
      'Object-space pixel = 2 D tan(FOV/2) ÷ pixels across. Expect to resolve bars 2 to 3 pixels wide.',
      'Write the plan, pass bands and safety limits before measuring.',
    ],
    words: [
      { term: '35 mm equivalent focal length', means: 'the focal length giving the same diagonal view on a 36 × 24 mm frame' },
      { term: 'EXIF', means: 'the data stored inside a photo file, such as focal length, exposure and date' },
      { term: 'test plan', means: 'a document saying what will be tested, how, and what result counts as a pass' },
      { term: 'pass band', means: 'the range of results, set in advance, that counts as passing' },
      { term: 'digital zoom', means: 'cropping and enlarging the image in software, which narrows the field without optics' },
    ],
    homework: {
      deed: 'Write and save a one-page test plan for your phone camera',
      how: '1) Take a photo with your main camera at 1×, in 4:3 mode. Open its details (or a free EXIF viewer) and copy the focal length, 35 mm equivalent and image size in pixels.\n2) Predict the horizontal field of view and the object-space pixel at 2.00 m.\n3) Write a one-page plan: the object, test T1 (field of view) and T2 (resolution), each with a prediction, a pass band, the method and the equipment.\n4) Add a safety line: no lasers, no Sun in the frame, phone not opened.\n5) Save it as a document or a photo of the page. It is page one of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'opt303-14',
    title: 'Project work: measure field of view and resolution',
    minutes: 13,
    goals: [
      'Measure your camera’s horizontal field of view with a wall and a tape measure',
      'Find the finest bars it resolves with a printed chart',
      'Keep a measurement log good enough for someone else to repeat',
    ],
    steps: [
      {
        say: 'Today you do the work. Two tests from your plan, done the way a test lab would do them: set up, measure, write it all down.',
        board: {
          title: 'OPT 303 · Lesson 14: Do the measurements',
          lines: [
            'T1: field of view, wall and tape',
            'T2: resolution, printed bar chart',
            'The log: every number, every setting',
            'Photos of the setup',
          ],
        },
      },
      { say: 'T1 first. Prop the phone steady, square to a flat wall, lens at a measured distance D. A stack of books works; a cheap tripod is better.' },
      {
        say: 'Look at the screen. Have a helper slide a sticky note to each side until it just touches the frame’s edge. Measure the width W between them.',
        board: {
          title: 'T1: field of view on a wall',
          lines: [
            'Phone square to the wall, 1×, 4:3, zoom off',
            'Measure D from the lens to the wall',
            'Mark the left and right frame edges; measure W',
            'FOV = 2 × arctan( W ÷ 2D )',
            'D = 1.50 m, W = 2.00 m → FOV = 67.4°',
          ],
        },
      },
      { say: 'Measure D to the lens, not the back of the phone. A few millimeters hardly matter at 1.5 m, but writing down which point you used does.' },
      {
        solve: {
          title: 'Field of view from your marks',
          prompt: 'Your phone sits 1.50 m from the wall. The frame edges are 2.04 m apart. What is the horizontal field of view, in degrees?',
          answer: 68.4,
          tolerance: 0.2,
          unit: '°',
          hints: [
            'W ÷ 2D = 2.04 ÷ 3.00 = 0.68.',
            'arctan(0.68) = 34.2°. Double it.',
          ],
          solution: 'W ÷ 2D = 2.04 ÷ 3.00 = 0.680. arctan 0.680 = 34.22°. FOV = 68.4°, which is 1.6% above a 67.3° prediction: inside a ±3% band.',
        },
      },
      {
        check: {
          ask: 'You forget to switch from video mode, which crops to 16:9 and steadies the picture. What happens to your measured width?',
          replies: ['Nothing, the lens is the same', 'It comes out smaller, because stabilization and cropping narrow the frame', 'It doubles', 'It gets larger, because video is wider'],
          right: 1,
          why: 'Electronic stabilization crops the sensor, and phones often use less of it for video. The lens is the same, but the recorded field is narrower. Your plan said photo mode, 4:3: follow it.',
        },
      },
      { say: 'Now T2. Print a bar chart: black and white bars of equal width, in groups of 1, 1.5, 2, 3 and 4 mm. A free online chart, or a ruler and a black pen.' },
      {
        say: 'Tape it on the wall, shoot at 2.00 m, and zoom into the photo. The finest group where you can still count every separate bar is your result.',
        board: {
          title: 'T2: resolution with a bar chart',
          lines: [
            'Bars of equal black and white width: 1, 1.5, 2, 3, 4 mm',
            'Shoot at 2.00 m, in good, even light',
            'Tap to focus on the chart; hold still',
            'Zoom in: the finest group with every bar separate',
            'Note the setting: the phone sharpens every photo',
          ],
        },
      },
      { say: 'Use daylight from a window or bright, even room light. In dim light the phone adds noise reduction, which smears fine bars and spoils the test.' },
      { say: 'Shoot each test at least three times. One photo might be shaken or out of focus. Three tell you if the result holds.' },
      {
        lab: {
          title: 'A dry run of the wall test',
          intro: 'Come to the demonstration table. Before you do it at home, we run it once here with a phone on a clamp and a taped wall card.',
          steps: [
            { do: 'Set D and square the phone', see: 'The tape reads 1.50 m from the lens to the wall. A small level on the clamp shows the phone is upright.' },
            { do: 'Mark the frame edges', see: 'The sticky notes sit 2.03 m apart. You photograph the setup and write D, W, mode and zoom in the log.' },
            {
              do: 'Compute the field of view',
              ask: 'What FOV do D = 1.50 m and W = 2.03 m give?',
              replies: ['About 68.2°', 'About 34.1°', 'About 53.6°'],
              right: 0,
              why: '2 arctan(2.03 ÷ 3.00) = 2 × 34.08° = 68.2°. Forgetting to double gives 34.1°.',
            },
            { do: 'Shoot the bar chart at 2.00 m', see: 'Zoomed in, the 2 mm bars are clearly separate, the 1.5 mm bars just barely, and the 1 mm bars blur into gray.' },
          ],
          record: 'Write the log line for this run exactly as you will at home.',
          after: 'Now you know the routine works. At home, do it the same way, and log it the same way.',
        },
      },
      {
        say: 'The log is the heart of a measurement. Date, phone, mode, D, W, chart distance, light, and every reading, even the bad ones.',
        board: {
          title: 'A log line',
          lines: [
            'Date · phone · camera · mode · zoom',
            'D (and from where) · W · FOV',
            'Chart distance · light · finest bars seen',
            'Notes: anything odd, and what you did about it',
          ],
        },
      },
      {
        check: {
          ask: 'One of your three FOV runs reads 64° and the others 68.3° and 68.5°. What do you do with the 64°?',
          replies: ['Delete it, since it is wrong', 'Keep it in the log, look for its cause, and remeasure', 'Average all three and report 66.9°', 'Report only the 64° because it is different'],
          right: 1,
          why: 'Never erase data. Mark it, find the cause (a tilted phone, a note slipped) and measure again. If you find the cause you may exclude it, and you say so in the report.',
        },
      },
      { say: 'Ask a helper only to hold the notes or press the shutter. Keep the measuring and the writing to yourself, so the log has one careful author.' },
      { say: 'Photograph your setup too: the phone, the tape, the chart. A picture of the setup convinces a reader faster than a paragraph.' },
      {
        explain: {
          ask: 'In your own words: what makes a measurement log good enough that someone else could repeat your test?',
          look: ['distance', 'mode', 'every reading', 'date', 'setup', 'photo'],
          model: 'It lists every setting and condition: phone, mode, zoom, distance and where it was measured from, light and date. It keeps every reading, even odd ones, and has a photo of the setup, so someone else could rebuild it and get the same numbers.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you check your numbers against the prediction, find what went wrong, and make the method better.' },
    ],
    recap: [
      'FOV = 2 arctan(W ÷ 2D): phone square to the wall, D measured from the lens, 1×, 4:3, zoom off.',
      'Resolution: the finest group of equal bars still separate in a photo at a stated distance.',
      'Shoot each test at least three times; never erase a reading, explain it.',
      'Log every setting and reading, and photograph the setup.',
    ],
    words: [
      { term: 'bar chart (resolution target)', means: 'a printed pattern of black and white bars of known width for testing sharpness' },
      { term: 'measurement log', means: 'a dated record of every setting, condition and reading in a test' },
      { term: 'electronic stabilization', means: 'cropping and shifting the image in software to cancel shake' },
      { term: 'outlier', means: 'a reading far from the others, kept in the log and explained' },
      { term: 'setup photo', means: 'a picture of the equipment as it was arranged for the measurement' },
    ],
    homework: {
      deed: 'Measure your camera’s field of view and resolution three times each',
      how: '1) Set the phone steady and square to a wall, lens 1.50 m away. Use 1×, photo mode, 4:3, zoom off.\n2) With a helper watching the screen (or by checking a photo and moving the notes), mark the frame edges with sticky notes, measure W and compute FOV = 2 arctan(W ÷ 2D). Repeat three times, re-setting the phone each time.\n3) Print or draw a bar chart (1, 1.5, 2, 3, 4 mm bars) and check the printed bar widths with a ruler, since printers often scale pages. Tape it up, shoot it from 2.00 m three times and find the finest group with all bars separate.\n4) Log every reading and setting, and photograph your setup.\n5) No lasers and no Sun in the frame. Save the log and photos in one folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'opt303-15',
    title: 'Project check: compare, find the errors, improve',
    minutes: 13,
    goals: [
      'Summarize repeated readings with a mean and a standard deviation',
      'Compare the result with your prediction and judge it against the pass band',
      'Find the largest error source and change the method to shrink it',
    ],
    steps: [
      {
        say: 'You have numbers. Now the step most people skip: check them honestly, find what limits them, and make the method better.',
        board: {
          title: 'OPT 303 · Lesson 15: Check and improve',
          lines: [
            'Mean and standard deviation',
            'Prediction versus measurement',
            'Error sources, largest first',
            'Improve the method, measure again',
          ],
        },
      },
      { say: 'Say you made five field-of-view runs: 68.9, 69.4, 68.6, 69.1 and 69.0 degrees. The mean is 69.0°. How much do they scatter?' },
      {
        say: 'The sample standard deviation: subtract the mean from each, square, add, divide by n − 1, take the root. Spreadsheets call it STDEV.S.',
        board: {
          title: 'Mean and standard deviation',
          lines: [
            'Readings: 68.9, 69.4, 68.6, 69.1, 69.0 (°)',
            'Mean = 69.0°',
            'Deviations: −0.1, 0.4, −0.4, 0.1, 0.0',
            'Squares sum 0.34; ÷ 4 = 0.085; √ = 0.29°',
            'Result: 69.0° ± 0.3° (one standard deviation)',
          ],
        },
      },
      { say: 'Report it as 69.0° ± 0.3°, and say the ± is one standard deviation of five runs. A number without that note is hard to use.' },
      {
        solve: {
          title: 'Standard deviation of your runs',
          prompt: 'You measured the chart distance five times with a tape and got 2.02, 1.98, 2.05, 1.95 and 2.00 meters. What is the sample standard deviation, in meters? (n − 1 in the divisor.)',
          answer: 0.0381,
          tolerance: 0.001,
          unit: 'm',
          hints: [
            'The mean is 2.00. Deviations: 0.02, −0.02, 0.05, −0.05, 0.',
            'Squares: 0.0004 + 0.0004 + 0.0025 + 0.0025 + 0 = 0.0058. Divide by 4 and take the root.',
          ],
          solution: 'Mean 2.00 m. Sum of squares 0.0058; ÷ 4 = 0.00145; √ = 0.0381 m, about 4 cm. Most of it is how well you hold a tape at two meters.',
        },
      },
      { say: 'Do not report more digits than the scatter supports. With ±0.3°, writing 69.04° claims a precision you do not have.' },
      { say: 'Now compare. You predicted 67.3° and measured 69.0°. The difference over the prediction is the percent error: here about 2.5%.' },
      {
        solve: {
          title: 'Percent difference',
          prompt: 'You predicted a horizontal FOV of 67.3° and measured a mean of 69.0°. What is the percent difference, (measured − predicted) ÷ predicted × 100?',
          answer: 2.53,
          tolerance: 0.05,
          unit: '%',
          hints: [
            '69.0 − 67.3 = 1.7.',
            '1.7 ÷ 67.3 × 100.',
          ],
          solution: '(69.0 − 67.3) ÷ 67.3 × 100 = 2.53%. Inside the ±3% pass band, so T1 passes, but it is close enough to the edge to ask why.',
        },
      },
      { say: 'Passing is not the end of checking. A result near the edge of its band is a hint that something is shifted. Ask why before you celebrate.' },
      {
        check: {
          ask: 'Your scatter is ±0.3°, but you are 1.7° above the prediction. What does that tell you?',
          replies: ['The measurements are random noise', 'There is a systematic difference, not just scatter: look for a cause', 'The prediction is surely right and the tape is broken', 'Nothing; any difference is fine'],
          right: 1,
          why: 'A 1.7° gap is more than five times the scatter, so it is not chance. Something shifts every run the same way, or the prediction itself is off. Find it.',
        },
      },
      {
        say: 'List the candidates and size each. A label’s “26 mm” may be loosely rounded from 25.3 mm. Distortion correction shifts the edges too.',
        board: {
          title: 'Error sources, sized',
          lines: [
            'Loosely rounded equivalent focal length: a few %',
            'D measured to the phone back, not the lens: ~0.5%',
            'Edge marks placed by eye: ±1 to 2 cm in 2 m',
            'Phone not square to the wall: a few tenths of a degree',
            'Distortion correction at the frame edge: unknown',
          ],
        },
      },
      { say: 'The biggest is probably the prediction, not your tape. A true 25.4 mm sold as “26 mm” would alone explain most of the gap.' },
      { say: 'That is a real finding, not a failure. Engineers often discover a spec sheet rounds things, and they report it plainly.' },
      {
        say: 'Improve the method where you can. Move back to 3 m, so the same 1 cm marking error is half as large in proportion.',
        board: {
          title: 'Ways to improve',
          lines: [
            'Go farther: errors in W and D shrink in proportion',
            'Measure D to a marked lens position, every time',
            'Use a tripod and a level',
            'Check FOV a second way: the rotation method',
            'Remeasure, and compare old and new spread',
          ],
        },
      },
      { say: 'Then check with a second method that shares none of the first one’s errors. If both agree, the result is solid. If not, you learn which one is off.' },
      {
        lab: {
          title: 'A second method: rotate the camera',
          at: 1,
          intro: 'Over to the optical table. Ellis has a phone on a rotation stage, marked in tenths of a degree. This checks your field of view a different way.',
          steps: [
            { do: 'Put a far lamp at the left frame edge', see: 'Ellis turns the stage until the lamp just touches the left edge of the screen. The dial reads 12.4°.' },
            { do: 'Rotate until it reaches the right edge', see: 'The lamp crosses the frame and just touches the right edge at 81.2°.' },
            {
              do: 'Read the field of view',
              ask: 'What horizontal FOV does the rotation method give?',
              replies: ['68.8°', '93.6°', '34.4°'],
              right: 0,
              why: '81.2° − 12.4° = 68.8°. The rotation method needs no tape and no D at all, and it agrees with your wall result of 69.0° within the scatter.',
            },
          ],
          record: 'Write which method you trust more and why. Two methods that agree are stronger than either alone.',
          after: 'Two independent methods, one answer near 69°. So the camera is a little wider than its label, and you can say so with confidence.',
        },
      },
      {
        check: {
          ask: 'You check T2 again in better light and now see the 1.5 mm bars clearly. What should the report say?',
          replies: ['Only the better result', 'Both results, with the light level for each, and why it changed', 'Only the first result', 'Neither, since they disagree'],
          right: 1,
          why: 'The change is itself a finding: low light makes the phone smooth away detail. Report both with their conditions. Hiding the first run would mislead a reader.',
        },
      },
      { say: 'The same goes for resolution. The phone sharpens and smooths every photo. If it has a RAW or pro mode, try it: that is closer to the bare optics.' },
      {
        note: {
          prompt: 'Write your three biggest error sources, each with a size, and the one change you made to the method.',
          example: '1) Rounded label: ±2%. 2) Edge marks: ±1 cm in 2 m. 3) D point: 0.5%. Change: moved to 3 m with a tripod; spread fell from 0.29° to 0.15°.',
        },
      },
      { pause: PAUSE },
      { say: 'One lesson left: finish the report, show it to someone, and learn how to talk about it at an interview.' },
    ],
    recap: [
      'Summarize repeated runs as a mean ± sample standard deviation (STDEV.S).',
      'Percent difference = (measured − predicted) ÷ predicted × 100; judge it against the pass band set in advance.',
      'A gap much bigger than the scatter is systematic: list and size the error sources, largest first.',
      'Improve the method, confirm with a second independent method, and report every result with its conditions.',
    ],
    words: [
      { term: 'standard deviation', means: 'a measure of how far readings typically scatter from their mean' },
      { term: 'percent difference', means: 'the gap between a result and a reference, as a share of the reference' },
      { term: 'systematic error', means: 'an error that pushes every reading the same way' },
      { term: 'random error', means: 'scatter that changes from reading to reading and averages down' },
      { term: 'independent method', means: 'a second way to measure the same thing that shares none of the first’s main errors' },
    ],
    homework: {
      deed: 'Check your camera results, improve the method and measure again',
      how: '1) Put your FOV readings in a spreadsheet. Compute the mean (AVERAGE) and the sample standard deviation (STDEV.S).\n2) Compute the percent difference from your prediction and say whether T1 passes its band.\n3) List three error sources with a size for each.\n4) Change the method to cut the largest you can control (go farther, use a tripod, mark the lens point) and repeat three runs.\n5) Add the new runs to the log beside the old ones and note how the spread changed. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'opt303-16',
    title: 'Project finish: the test report and what comes next',
    minutes: 12,
    goals: [
      'Finish a one-page test report that leads with the result',
      'Describe the project in a résumé bullet and a short interview story',
      'Choose the next skills to learn in optical engineering',
    ],
    steps: [
      {
        say: 'Last lesson. You turn your work into something you can show: a one-page test report, a résumé line, and a story for an interview.',
        board: {
          title: 'OPT 303 · Lesson 16: Finish and show',
          lines: [
            'The one-page test report',
            'A résumé bullet',
            'An interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The report has the shape from lesson 11. Results first, so a busy reader can stop after the first lines and still know the answer.',
        board: {
          title: 'The one-page report',
          lines: [
            'Summary: results with uncertainty, pass or fail',
            'Object and specs: phone, mode, predictions',
            'Method: setup photo, equipment, steps',
            'Data: table of every run; error sources',
            'Limits and next steps',
          ],
        },
      },
      { say: 'A good summary line: “Horizontal FOV 69.0° ± 0.3°, 2.5% above the 67.3° prediction: pass. Finest bars resolved at 2 m: 1.5 mm.”' },
      { say: 'Limits matter. Say what you did not test: only the main camera, only one distance, the phone’s processing left on. Honest limits build trust.' },
      {
        check: {
          ask: 'Which opening line makes the best report summary?',
          replies: ['This report is about a phone camera project I did', 'FOV 69.0° ± 0.3° (predicted 67.3°): pass; 1.5 mm bars resolved at 2 m', 'Cameras are very important in modern life', 'I measured a lot of things very carefully'],
          right: 1,
          why: 'It gives the results, their uncertainty, the prediction and the verdict in one line. A reader who stops there still has the whole answer.',
        },
      },
      { say: 'Now the résumé. A bullet starts with a strong verb, names the work, and gives a number. It is one line, not a paragraph.' },
      {
        say: 'Optics hiring managers look for three things in it: you can predict, you can measure, and you can say how good the number is.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Strong verb: characterized, measured, designed',
            'What: a phone camera as an optical system',
            'Numbers: 69.0° ± 0.3° against a 67.3° prediction',
            'One line, no “I”',
          ],
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your résumé bullet',
          prompt: 'Rewrite this as one résumé bullet of 15 to 40 words. Start with a strong verb, name the phone camera, and give the measured FOV with its uncertainty (69.0° ± 0.3°) and the prediction (67.3°).',
          starter: 'I did a project about my phone camera and it was interesting and I learned a lot.',
          tests: [
            { name: 'starts with a strong verb', uses: '^(Characterized|Measured|Tested|Designed|Planned|Evaluated|Verified|Ran)', flags: 'i' },
            { name: 'names the phone camera', uses: 'phone|smartphone', flags: 'i' },
            { name: 'gives the measured FOV, 69.0°', uses: '69\\.0' },
            { name: 'gives its uncertainty, ± 0.3°', uses: '(±|\\+/-) ?0\\.3' },
            { name: 'gives the prediction, 67.3°', uses: '67\\.3' },
            { name: 'no “I” and no “interesting”', lacks: '\\bI\\b|interesting', flags: 'i' },
            { name: '15 to 40 words', words: [15, 40] },
          ],
          hints: [
            'Begin with “Characterized a smartphone camera as an optical system:”.',
            'Then: “measured a 69.0° ± 0.3° field of view against a 67.3° prediction” and one more result, such as the bars resolved.',
          ],
          solution: 'Characterized a smartphone camera as an optical system: planned and ran field-of-view and resolution tests, measuring 69.0° ± 0.3° against a predicted 67.3° and resolving 1.5 mm bars at 2 m.',
          review: 'A strong bullet opens with an action verb, names the system, gives the measured value with its uncertainty and the prediction, and fits on one or two lines without “I”.',
          after: 'That line shows prediction, measurement and uncertainty in thirty words. It belongs on your résumé today.',
        },
      },
      { say: 'Put the bullet under Projects if you have no optics job yet. Link the report from your portfolio, so a reader can see the work behind the line.' },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. People call that the STAR method.' },
      { say: 'The best part of your story is the surprise. “It came out 2.5% wide, so I checked with a second method and found the label was rounded.”' },
      {
        check: {
          ask: 'An interviewer asks, “What would you do differently?” Which answer is strongest?',
          replies: ['Nothing, it went perfectly', 'Test at two more distances and in RAW mode, to separate optics from processing', 'Buy a more expensive phone', 'I would not do optics again'],
          right: 1,
          why: 'It shows you know the limits of your own test and how to remove them. Interviewers want to hear that you can improve your own work, not that it was flawless.',
        },
      },
      {
        say: 'What next? Learn a real ray-trace program, join a student chapter of Optica or SPIE, and read a classic such as Smith’s Modern Optical Engineering.',
        board: {
          title: 'What to learn next',
          lines: [
            'A ray-trace program: OpticStudio, CODE V, or a free one',
            'Python for optics: fitting data, the ray-optics package',
            'Optica and SPIE: student chapters, talks, job boards',
            'Book: Smith, Modern Optical Engineering',
            'Next projects: a lens bench MTF, a simple spectrometer',
          ],
        },
      },
      { say: 'Optics jobs are everywhere: phones, cars, chip-making, medical devices and space. The skills you used this term are the ones they hire for.' },
      {
        explain: {
          ask: 'In your own words: what did this project prove you can do, that a list of course titles cannot?',
          look: ['predict', 'measure', 'uncertainty', 'improve', 'report', 'second method'],
          model: 'It proves I can turn published numbers into a prediction, design and run a test, state the result with its uncertainty, find a systematic error, confirm it a second way, and write it up so someone else can check it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the end of OPT 303. You can specify, trace, measure and test real optics, and you have a project to prove it. Well done.' },
    ],
    recap: [
      'Lead the report with the results, their uncertainty and the verdict; state the limits honestly.',
      'A résumé bullet: strong verb, the system, and numbers with uncertainty, on one line.',
      'Tell the project as a STAR story, and make the surprise and how you checked it the center.',
      'Next: a ray-trace program, Python for data, Optica or SPIE, and a second project.',
    ],
    words: [
      { term: 'test report', means: 'a document giving a test’s results, method, data, uncertainty and limits' },
      { term: 'résumé bullet', means: 'one line on a résumé naming what you did, with a strong verb and a number' },
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'limits', means: 'the part of a report that says what was not tested or could be wrong' },
      { term: 'portfolio', means: 'a collection of finished work you can show to others' },
    ],
    homework: {
      deed: 'Finish your camera test report and send it to someone for feedback',
      how: '1) Write the one-page report: a summary line with results, uncertainty and pass or fail; the object and predictions; the method with a setup photo; a table of every run; error sources; limits.\n2) Write your résumé bullet and put it at the top of a portfolio folder with the report as a PDF.\n3) Practice your STAR story aloud once, in under two minutes, and record it on your phone.\n4) Send the report to a teacher, friend or relative and ask: which part was hardest to follow? Note their answer and fix that part.',
      link: 'https://www.optica.org',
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
  // ── Units 2–4
  {
    ask: 'A camera must see a 200 mm wide field from 500 mm away on an 8 mm wide sensor. What focal length does f = D × m ÷ (1 + m) give?',
    replies: ['20.0 mm', '25.0 mm', '19.2 mm', '16.0 mm'],
    right: 2,
    why: 'm = 8 ÷ 200 = 0.04, so f = 500 × 0.04 ÷ 1.04 = 19.2 mm. The far-scene shortcut D × m gives 20 mm and makes the field slightly too narrow.',
  },
  {
    ask: 'Two thin lenses, each f = 100 mm, sit 50 mm apart. What is the effective focal length of the pair?',
    replies: ['66.7 mm', '50 mm', '200 mm', '133 mm'],
    right: 0,
    why: '1/f = 1/100 + 1/100 − 50/(100 × 100) = 0.015, so f = 66.7 mm. A y–u trace gives the same: the final ray angle is −0.15 for a ray at 10 mm.',
  },
  {
    ask: 'A mirror tested in reflection shows 0.10 waves RMS of wavefront error at 632.8 nm. What is its surface RMS error?',
    replies: ['63.3 nm', '126.6 nm', '6.3 nm', '31.6 nm'],
    right: 3,
    why: 'In reflection the wavefront error is twice the surface error. 0.10 × 632.8 nm = 63.3 nm of wavefront, so the surface is 31.6 nm RMS.',
  },
  {
    ask: 'A lens has 0.05 waves RMS of wavefront error. Roughly what is its Strehl ratio, exp(−(2πσ)²)?',
    replies: ['0.50', '0.91', '0.95 exactly', '0.68'],
    right: 1,
    why: '(2π × 0.05)² = 0.0987, and e^−0.0987 = 0.906. That is above 0.8, the Maréchal criterion, so the lens is diffraction-limited.',
  },
  {
    ask: 'A pixel collects 100 electrons and has 10 electrons of read noise, with no dark current. What is its signal-to-noise ratio?',
    replies: ['10', '5', '7.1', '50'],
    right: 2,
    why: 'SNR = S ÷ √(S + R²) = 100 ÷ √200 = 7.1. Adding the noises straight, 10 + 10, would wrongly give 5. Independent noises add in quadrature.',
  },
  {
    ask: 'A conveyor moves at 1.2 m/s and one pixel covers 0.06 mm of the part. What is the longest exposure that keeps blur to one pixel?',
    replies: ['5 ms', '500 μs', '0.5 μs', '50 μs'],
    right: 3,
    why: 't = 0.06 mm ÷ 1,200 mm/s = 0.00005 s = 50 μs. Exposures that short need a strobe light synced to the camera.',
  },
  {
    ask: 'Four independent errors shift focus by 5, 6, 8 and 10 μm. What is their root-sum-square total?',
    replies: ['15 μm', '29 μm', '7.3 μm', '225 μm'],
    right: 0,
    why: '√(25 + 36 + 64 + 100) = √225 = 15 μm. The straight sum, 29 μm, is the worst case. The largest term dominates, so tighten it first.',
  },
  {
    ask: 'A flatness spec is 158 nm PV. A part reads 139 nm with an expanded uncertainty of 28 nm. Under guarded acceptance, what is the verdict?',
    replies: ['Pass, because 139 is under 158', 'Not a pass: the guarded limit is 158 − 28 = 130 nm', 'Pass, because the uncertainty is small', 'Retest until it passes'],
    right: 1,
    why: 'Guarded acceptance passes a part only if even the top of its uncertainty is inside the spec. 139 + 28 = 167 nm exceeds 158, so it does not pass under that agreed rule.',
  },
  {
    ask: 'Why can a 1550 nm lidar emit more power than a 905 nm lidar and still be a Class 1, eye-safe product?',
    replies: ['1550 nm light is visible, so people blink', '1550 nm lasers are never pulsed', 'Class 1 does not apply to lidar', 'The eye’s front absorbs 1550 nm, so it does not focus onto the retina'],
    right: 3,
    why: 'Near 905 nm, light passes through the eye and focuses onto the retina. At 1550 nm water in the cornea and lens absorbs it first. Both wavelengths are invisible.',
  },
  {
    ask: 'Five field-of-view runs average 69.0° ± 0.3°, against a 67.3° prediction. What is the best conclusion?',
    replies: ['The gap is random scatter', 'The gap is far larger than the scatter, so look for a systematic cause', 'The camera is broken', 'The measurement must be repeated until it reads 67.3°'],
    right: 1,
    why: 'A 1.7° gap is more than five times the 0.3° scatter, so it is systematic. A rounded focal length on the label or the method itself shifts every run; a second method can tell which.',
  },
];
