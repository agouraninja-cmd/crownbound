// OPT 301 — Geometric & Physical Optics. Professor Ravi Anantharam, the Prism Room (the Beacon
// Hall, Ironhold). Reflection, refraction and thin lenses; imaging systems and aberrations;
// interference and diffraction; polarization and thin-film coatings — the first course in
// optics for engineers, algebra and trig, SI units. Its stations: 0 the demonstration table
// (ray box, glass block, polarizing filters), 1 the optical table (lenses on rails), 2 the
// laser bench (a small red laser, slits, a grating). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'opt301-1',
    title: 'Reflection, refraction and thin lenses',
    minutes: 13,
    goals: [
      'Use the law of reflection and Snell’s law to follow a ray',
      'Find the critical angle for total internal reflection',
      'Locate an image with the thin-lens equation and find its magnification',
    ],
    steps: [
      {
        say: 'Welcome to the Prism Room. I insist you see a result before you trust an equation, so we start with a single ray of light and a piece of glass.',
        board: {
          title: 'OPT 301 · Lesson 1: Reflection, refraction and thin lenses',
          lines: [
            'Reflection: the angles match',
            'Refraction: Snell’s law',
            'Total internal reflection',
            'The thin-lens equation and magnification',
          ],
        },
      },
      { say: 'For now we treat light as rays: straight lines that turn only at surfaces. That is geometric optics, and it designs most lenses.' },
      {
        say: 'Reflection first. Measure every angle from the normal, the line standing straight out of the surface. The ray leaves at the angle it arrived.',
        board: {
          title: 'The law of reflection',
          lines: [
            'Angles are measured from the normal, not the surface',
            'θ_reflected = θ_incident',
            'Incoming ray, outgoing ray and normal share one plane',
            'A flat mirror: virtual image as far behind as you are in front',
          ],
        },
      },
      { say: 'Now refraction. Light slows down in glass or water. It travels at c in a vacuum but at c divided by n in a material, and n is the index of refraction.' },
      {
        say: 'Crossing a boundary at an angle, the slowing bends light. Into a higher index, it bends toward the normal. Snell’s law gives the exact amount.',
        board: {
          title: 'Snell’s law',
          lines: [
            'n₁ sin θ₁ = n₂ sin θ₂',
            'Air 1.00 · water 1.33 · glass about 1.5 · diamond 2.42',
            'Higher index: ray bends toward the normal',
            'Example: air to glass at 30°: sin θ₂ = 0.5 ÷ 1.5, so θ₂ = 19.5°',
          ],
        },
      },
      {
        lab: {
          title: 'A ray through a glass block',
          at: 0,
          intro: 'Come over to the demonstration table. The ray box is on, and Ellis has set a glass block with a flat face in front of it.',
          steps: [
            {
              do: 'Aim the ray at the block, 30° from the normal',
              see: 'A thin white line enters the glass and bends toward the normal. A faint reflected ray also leaves the front face at 30° on the other side.',
            },
            {
              do: 'Read the angle inside the glass',
              ask: 'The glass has n = 1.50. What angle does the ray make inside it?',
              replies: ['About 19.5°', 'About 30°', 'About 45°'],
              right: 0,
              why: 'sin θ₂ = (1.00 × sin 30°) ÷ 1.50 = 0.333, so θ₂ = 19.5°. Into glass the ray bends toward the normal, so the angle must be smaller than 30°.',
            },
            {
              do: 'Send the ray out of the back face of the block',
              see: 'It leaves parallel to the ray that came in, shifted sideways a little. Two parallel faces bend the ray in, then out by the same amount.',
            },
            {
              do: 'Now aim from inside the glass and raise the angle slowly',
              see: 'Past a certain angle the ray refuses to leave. The outgoing ray skims the surface, then vanishes, and the reflected ray brightens to full strength.',
            },
          ],
          record: 'In your own words: why does a ray going from glass to air fail to leave at a steep angle?',
          after: 'That vanishing is total internal reflection. Fiber optics and binoculars depend on it.',
        },
      },
      { say: 'Going from glass into air, the ray bends away from the normal. At some angle it would bend to exactly 90°. That angle is the critical angle.' },
      {
        say: 'Past the critical angle there is no refracted ray. All the light reflects, with almost no loss. It works only from a higher index to a lower one.',
        board: {
          title: 'Total internal reflection',
          lines: [
            'Only from higher n to lower n',
            'sin θc = n₂ ÷ n₁',
            'Glass to air: sin θc = 1 ÷ 1.5, so θc = 41.8°',
            'Water to air: θc = 48.8°',
            'Beyond θc: 100% reflected',
          ],
        },
      },
      {
        check: {
          ask: 'Light travels in water (n = 1.33) toward the surface at 60° from the normal. What happens at the air boundary?',
          replies: ['It bends and leaves the water', 'It reflects totally back into the water', 'It is absorbed', 'It goes straight out unbent'],
          right: 1,
          why: 'The critical angle for water to air is 48.8°. At 60° you are past it, so no ray can leave. Divers see this as a silvery mirror on the underside of the surface.',
        },
      },
      { say: 'Now lenses. A convex lens is thicker in the middle. Parallel rays entering it bend toward each other and cross at one point, the focal point.' },
      {
        say: 'The distance from the lens to that point is the focal length f. A short f bends light hard. Now the equation that places any image, for a thin lens.',
        board: {
          title: 'The thin-lens equation',
          lines: [
            '1/f = 1/d_o + 1/d_i',
            'd_o: object distance · d_i: image distance',
            'Magnification m = −d_i ÷ d_o',
            'd_i > 0: real image, on the far side, can fall on a screen',
            'd_i < 0: virtual image, on the object’s side',
          ],
        },
      },
      {
        say: 'A minus sign in m means the image is upside down. Try a case. A lens with f = 10 cm, an object 30 cm away: 1/d_i = 1/10 − 1/30 = 2/30, so d_i = 15 cm.',
      },
      {
        say: 'That image is real, inverted, half size: m = −15 ÷ 30 = −0.5. Move the object to 5 cm, inside f, and d_i is −10 cm: upright and virtual.',
      },
      {
        check: {
          ask: 'A lens has f = 10 cm. The object is at 20 cm. Where is the image?',
          replies: ['10 cm, same side as the object', '20 cm, on the far side', '30 cm, on the far side', '6.7 cm, on the far side'],
          right: 1,
          why: '1/d_i = 1/10 − 1/20 = 1/20, so d_i = 20 cm. An object at twice the focal length images at twice the focal length, same size, upside down.',
        },
      },
      {
        solve: {
          title: 'Light entering water',
          prompt: 'A ray in air strikes a calm pond at 40° from the normal. The water has n = 1.33. What is the angle of the ray in the water? Answer in degrees.',
          answer: 28.9,
          tolerance: 0.3,
          unit: '°',
          hints: [
            'Set up n₁ sin θ₁ = n₂ sin θ₂ with n₁ = 1.00, θ₁ = 40°, n₂ = 1.33.',
            'sin 40° = 0.643. So sin θ₂ = 0.643 ÷ 1.33 = 0.483. Take the inverse sine.',
          ],
          solution: 'sin θ₂ = (1.00 × 0.6428) ÷ 1.33 = 0.4833. θ₂ = sin⁻¹(0.4833) = 28.9°. It bends toward the normal, as it must going into water.',
          after: 'That bending is why a fish in a pond is never quite where it looks to be. Spear fishers aim below the image.',
        },
      },
      {
        lab: {
          title: 'Finding an image on the optical table',
          at: 1,
          intro: 'Now the optical table. A lens is clamped on a rail, a lit arrow stands on the left, and a white screen slides on the right.',
          steps: [
            {
              do: 'Set the arrow 30 cm away; slide the screen to a sharp image',
              see: 'A small, upside-down arrow appears on the screen. Its length is half the real arrow. The screen sits close to 15 cm from the lens.',
            },
            {
              do: 'Check against the equation',
              ask: 'The lens is labeled f = 10 cm. Where should a sharp image fall for d_o = 30 cm?',
              replies: ['15 cm', '20 cm', '40 cm'],
              right: 0,
              why: '1/d_i = 1/10 − 1/30 = 2/30, so d_i = 15 cm. Your screen position agrees with the equation, which is the whole point of the equation.',
            },
            {
              do: 'Move the arrow to 5 cm and look for an image on the screen',
              see: 'The screen goes blank. Looking back through the lens you see an enlarged, upright arrow. A virtual image cannot be caught on a screen.',
            },
          ],
          record: 'In your own words: what is the difference between a real and a virtual image?',
          after: 'A magnifying glass makes a virtual image. A projector makes a real one. Same lens, different distance.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can you tell from the thin-lens equation whether an image is real or virtual?',
          look: ['d_i', 'positive', 'negative', 'screen', 'virtual', 'real'],
          model: 'If d_i comes out positive the image is real and forms on the far side, where a screen can catch it. If d_i is negative the image is virtual, on the object’s side, and only seen through the lens.',
        },
      },
      { pause: PAUSE },
      { say: 'A ray, a surface, a lens. Next lesson we put lenses together into real instruments and see where they go wrong.' },
    ],
    recap: [
      'Reflection: the angle of reflection equals the angle of incidence, both measured from the normal.',
      'Refraction follows Snell’s law, n₁ sin θ₁ = n₂ sin θ₂. A ray bends toward the normal in the higher index.',
      'Beyond the critical angle, sin θc = n₂/n₁, light going to a lower index reflects completely.',
      'The thin-lens equation 1/f = 1/d_o + 1/d_i gives the image distance, and m = −d_i/d_o gives its size and orientation.',
    ],
    words: [
      { term: 'index of refraction', means: 'n = c ÷ speed of light in the material; air is 1.00, glass about 1.5' },
      { term: 'normal', means: 'the line perpendicular to a surface, from which all ray angles are measured' },
      { term: 'critical angle', means: 'the incidence angle beyond which total internal reflection occurs, sin θc = n₂/n₁' },
      { term: 'focal length', means: 'the distance from a thin lens to where parallel rays focus' },
      { term: 'real image', means: 'an image formed where rays actually meet; it can be caught on a screen' },
      { term: 'virtual image', means: 'an image the rays only appear to come from; it cannot be caught on a screen' },
      { term: 'magnification', means: 'm = −d_i/d_o; its sign tells upright (+) or inverted (−)' },
    ],
    homework: {
      deed: 'Find total internal reflection and measure a lens with a window',
      how: 'Part 1: fill a clear glass with water and look up through the side at the surface from below; you should see a mirror-like underside. Part 2: take a reading glass or magnifier and a sheet of paper. Focus a distant window on the paper. The distance from lens to paper is its focal length f. Measure it in centimeters and write it down. Then put the lens 2f from a lit object and find where the sharp image falls.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'opt301-2',
    title: 'Imaging systems and aberrations',
    minutes: 13,
    goals: [
      'Combine two thin lenses by treating one image as the next object',
      'Compute f-number and angular magnification for a camera and telescope',
      'Name the main aberrations and the standard cure for each',
    ],
    steps: [
      {
        say: 'One lens is rarely enough. A camera has a dozen. Today we stack lenses into real instruments, and then see how real glass falls short of the ideal.',
        board: {
          title: 'OPT 301 · Lesson 2: Imaging systems and aberrations',
          lines: [
            'Two lenses in a row',
            'Magnifier and telescope',
            'f-number: how much light a lens gathers',
            'Aberrations and what cures them',
          ],
        },
      },
      { say: 'The trick for two lenses: the first makes an image. That image, real or virtual, is the object for the second lens. Apply the equation again.' },
      {
        say: 'Try it. Lens one: f₁ = 10 cm, object 30 cm away, image 15 cm behind it, m₁ = −0.5. Now put lens two, f₂ = 5 cm, 25 cm behind lens one.',
      },
      {
        say: 'Image one is 25 − 15 = 10 cm in front of lens two. So d_o = 10 cm, 1/d_i = 1/5 − 1/10 = 1/10, and d_i = 10 cm. Lens two has m₂ = −1.',
        board: {
          title: 'Two lenses, worked',
          lines: [
            'Lens 1: f = 10 cm, d_o = 30 cm → d_i = 15 cm, m₁ = −0.5',
            'Image 1 is 25 − 15 = 10 cm before lens 2',
            'Lens 2: f = 5 cm, d_o = 10 cm → d_i = 10 cm, m₂ = −1',
            'Total magnification: m = m₁ × m₂ = +0.5',
          ],
        },
      },
      {
        check: {
          ask: 'Two lenses give magnifications of −2 and −3. What is the total magnification of the system?',
          replies: ['−5', '+6', '−6', '+1'],
          right: 1,
          why: 'Magnifications multiply: (−2)(−3) = +6. Two inversions cancel, so the final image is upright and six times the size of the object.',
        },
      },
      { say: 'Now two named instruments. A simple magnifier puts the object at the focal point, so the image is at infinity and the eye relaxes.' },
      {
        say: 'Its angular magnification compares the angle the object fills with and without the lens. The reference is 25 cm, a typical near point.',
        board: {
          title: 'Magnifier and telescope',
          lines: [
            'Magnifier: M = 25 cm ÷ f (image at infinity)',
            'f = 5 cm gives M = 5×',
            'Telescope: M = f_objective ÷ f_eyepiece',
            'f_obj = 900 mm, f_eye = 25 mm gives M = 36×',
            'Tube length ≈ f_obj + f_eye',
          ],
        },
      },
      {
        say: 'A telescope aims an objective at something far away. It forms a small real image at its focal point. The eyepiece works as a magnifier on that image.',
      },
      {
        lab: {
          title: 'Building a telescope',
          at: 1,
          intro: 'Back to the optical table. Two lenses are on the rail: a long one, f = 40 cm, and a short one, f = 5 cm. Let us make a telescope.',
          steps: [
            {
              do: 'Aim the long lens at a far sign; find its image on a card',
              see: 'A tiny, upside-down copy of the sign appears on the card about 40 cm behind the long lens.',
            },
            {
              do: 'Put the short lens one f past the image and look through',
              see: 'The sign now looks larger and sharp, but upside down. A simple telescope of two convex lenses flips the view. Astronomers do not mind.',
            },
            {
              do: 'Work out the spacing and the magnification',
              ask: 'What should the lens spacing and the angular magnification be?',
              replies: ['45 cm apart, 8×', '35 cm apart, 8×', '45 cm apart, 0.125×'],
              right: 0,
              why: 'The lenses share a focal point, so they sit f₁ + f₂ = 45 cm apart. M = 40 ÷ 5 = 8×. Swapping the lenses would make a 0.125× reducer, a toy for shrinking the world.',
            },
          ],
          record: 'In your own words: why does a telescope with a longer objective magnify more?',
          after: 'Galileo built his first telescope out of a convex objective and a concave eyepiece. He got the view upright, and about three times larger.',
        },
      },
      {
        say: 'A camera cares about light. The f-number N = f ÷ D, focal length over aperture diameter, says how much a lens gathers. Smaller N, more light.',
        board: {
          title: 'The f-number',
          lines: [
            'N = f ÷ D, written f/N',
            'f = 50 mm, D = 25 mm gives f/2',
            'Light gathered goes as 1 ÷ N²',
            'f/2.8 to f/5.6: one-fourth the light',
            'Stops: f/1.4, 2, 2.8, 4, 5.6, 8, 11: each halves the light',
          ],
        },
      },
      { say: 'Real lenses are not ideal. Our equations assume rays near the axis. Away from it, glass makes errors called aberrations, which limit every instrument.' },
      {
        say: 'Spherical aberration: rays at the lens edge focus closer than central rays, so a point becomes a blur. Coma and astigmatism hit off-axis points.',
        board: {
          title: 'The main aberrations',
          lines: [
            'Spherical: edge rays focus short. Cure: stop down, asphere',
            'Coma: comet-shaped blur off-axis. Cure: balanced design',
            'Astigmatism: lines blur one way off-axis',
            'Distortion: straight lines curve. Cure: symmetric design',
            'Chromatic: blue focuses nearer than red. Cure: doublet',
          ],
        },
      },
      {
        say: 'Chromatic aberration comes from dispersion. Glass has a higher index for blue than red, so blue bends more and focuses closer. Edges get fringes.',
      },
      {
        say: 'The cure is a doublet: cement a positive crown glass lens to a weaker negative flint lens. Their color errors cancel, so red and blue share a focus.',
      },
      {
        check: {
          ask: 'A photographer sees a blurry photo corner, but the center is sharp. She closes the aperture from f/2 to f/8. What most likely happens?',
          replies: ['The corners get worse', 'The corners improve, because aberrations come from the lens edge', 'Nothing changes at all', 'The center gets worse'],
          right: 1,
          why: 'A smaller opening blocks the outer rays, the ones that suffer most. The price is less light and, if you close it far enough, diffraction blur. Every lens has a sweet-spot aperture.',
        },
      },
      {
        solve: {
          title: 'Light and the f-stop',
          prompt: 'A lens at f/2.8 is closed down to f/5.6. How many times LESS light reaches the sensor? Light gathered goes as 1 ÷ N².',
          answer: 4,
          unit: 'times less',
          hints: [
            'Compare 1 ÷ N² for the two settings.',
            'The ratio is (5.6 ÷ 2.8)². Two stops each halve the light.',
          ],
          solution: 'Light ∝ 1 ÷ N². Ratio = (5.6 ÷ 2.8)² = 2² = 4. Four times less light, which is two stops: f/2.8 to f/4 to f/5.6.',
          after: 'To keep the same exposure you would use a shutter four times as slow. That is the camera’s oldest trade.',
        },
      },
      {
        solve: {
          title: 'A backyard telescope',
          prompt: 'A telescope has an objective of focal length 900 mm and an eyepiece of focal length 25 mm. What is its angular magnification?',
          answer: 36,
          unit: '×',
          hints: [
            'M = f_objective ÷ f_eyepiece.',
            'Both lengths must be in the same unit: 900 ÷ 25.',
          ],
          solution: 'M = f_obj ÷ f_eye = 900 mm ÷ 25 mm = 36. A smaller-focal-length eyepiece would give more magnification, though a dimmer, blurrier view.',
          after: 'Many beginner telescopes are advertised in huge magnification. Aperture matters more, as the next lesson shows.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a doublet fix chromatic aberration when a single lens cannot?',
          look: ['crown', 'flint', 'dispersion', 'cancel', 'blue', 'red'],
          model: 'Glass bends blue more than red, so one lens focuses colors at different points. A positive crown lens and a weaker negative flint lens disperse in opposite ways, so their color errors cancel while the focusing power stays positive.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we stop pretending light is a ray. It is a wave, and that puts a hard limit on how sharp any lens can be.' },
    ],
    recap: [
      'For two lenses, the first lens’s image is the second lens’s object. Total magnification is the product of the two.',
      'A magnifier has M = 25 cm ÷ f. A telescope has M = f_objective ÷ f_eyepiece.',
      'The f-number N = f/D sets how much light is gathered, which goes as 1/N². Each full stop halves it.',
      'Aberrations are spherical, coma, astigmatism, distortion and chromatic. Stopping down, aspheres and doublets are the standard cures.',
    ],
    words: [
      { term: 'angular magnification', means: 'how much larger an object looks through an instrument, by angle' },
      { term: 'f-number', means: 'N = f ÷ D, the focal length over the aperture diameter' },
      { term: 'aberration', means: 'a way a real lens departs from the ideal ray picture and blurs an image' },
      { term: 'spherical aberration', means: 'rays through the edge of a lens focus at a different point than central rays' },
      { term: 'dispersion', means: 'the change of index with wavelength, which splits white light' },
      { term: 'achromatic doublet', means: 'a pair of lenses of different glasses that brings two colors to one focus' },
    ],
    homework: {
      deed: 'Build a two-lens telescope from magnifying glasses and test it',
      how: 'Part 1: take two magnifying glasses. Measure the focal length of each by focusing a far window on paper. Hold the longer one toward a distant object and the shorter at the eye, spaced by the sum of the focal lengths, and adjust until sharp. Predict M = f_long ÷ f_short and compare it with how much larger the view looks. Part 2: on a camera with manual or aperture-priority mode, change the f-number and watch the shutter time change to keep the same exposure.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'opt301-3',
    title: 'Interference and diffraction',
    minutes: 13,
    goals: [
      'Compute bright and dark fringes for two slits and a diffraction grating',
      'Explain what limits the sharpness of any lens or telescope',
      'Use θ = 1.22 λ/D to find a diffraction limit',
    ],
    steps: [
      {
        say: 'Now light is a wave. Thomas Young showed that in 1801 with two slits, and the Prism Room has his experiment on the laser bench.',
        board: {
          title: 'OPT 301 · Lesson 3: Interference and diffraction',
          lines: [
            'Adding waves: path difference',
            'Two slits: fringe spacing',
            'Diffraction: waves spread at an opening',
            'Gratings and the limit of resolution',
          ],
        },
      },
      { say: 'When two waves meet, they add. Where crest meets crest they grow, and where crest meets trough they cancel. That adding is superposition.' },
      {
        say: 'Which one happens depends on the path difference, how much farther one wave went. A whole number of wavelengths: bright. A half extra: dark.',
        board: {
          title: 'Constructive and destructive interference',
          lines: [
            'Path difference = mλ (m = 0, 1, 2…): bright',
            'Path difference = (m + ½)λ: dark',
            'Needs light that keeps a steady phase: coherent light',
            'A laser is coherent. A bulb is mostly not.',
          ],
        },
      },
      { say: 'Send a laser at a card with two narrow slits a distance d apart. Beyond them, on a far wall, you see evenly spaced bright and dark stripes.' },
      {
        say: 'At angle θ the path difference from the two slits is d sin θ. Bright stripes appear where d sin θ = mλ. At small angles they are evenly spaced.',
        board: {
          title: 'Double-slit fringes',
          lines: [
            'Bright: d sin θ = mλ',
            'Small angles: fringe spacing Δy = λL ÷ d',
            'L = slit-to-screen distance',
            'Example: λ = 633 nm, d = 0.25 mm, L = 2.0 m',
            'Δy = (633×10⁻⁹)(2.0) ÷ (0.25×10⁻³) = 5.06 mm',
          ],
        },
      },
      {
        lab: {
          title: 'Young’s two slits',
          at: 2,
          intro: 'Come to the laser bench, and Priya will check your goggles first. A red laser, 633 nm, sits at one end, with a slide of two slits.',
          steps: [
            {
              do: 'Switch on the laser and block one slit',
              see: 'You see a broad central glow with faint side lobes: single-slit diffraction. No fine fringes yet.',
            },
            {
              do: 'Uncover both slits',
              see: 'The glow breaks into a row of evenly spaced bright dots, with dark gaps between them. Light plus light has made darkness.',
            },
            {
              do: 'Swap in a slide with the slits closer together',
              ask: 'The slits are now half as far apart. What happens to the spacing of the fringes?',
              replies: ['It doubles', 'It halves', 'It does not change'],
              right: 0,
              why: 'Δy = λL ÷ d. With d halved, Δy doubles. Closer slits spread the pattern wider, the opposite of what many people guess.',
            },
            {
              do: 'Replace the red laser with a green one of shorter wavelength',
              see: 'The fringes squeeze closer together. Shorter wavelength, smaller Δy, exactly as the formula says.',
            },
          ],
          record: 'In your own words: why do the fringes spread apart when the slits move closer together?',
          after: 'Those stripes also build up one photon at a time. We are only measuring their spacing, but that is quantum mechanics showing through.',
        },
      },
      {
        check: {
          ask: 'In a double-slit experiment you move the screen twice as far away and leave everything else. What happens to the fringe spacing?',
          replies: ['Halves', 'Stays the same', 'Doubles', 'Quadruples'],
          right: 2,
          why: 'Δy = λL ÷ d is proportional to L. Twice the distance gives twice the spacing. The angular spacing, λ ÷ d, did not change; the pattern just has more room to spread.',
        },
      },
      { say: 'Even one slit makes a pattern. An opening spreads the light through it, because every point of the opening acts as a source. That is diffraction.' },
      {
        say: 'A slit of width a sends most light into a central band out to the first dark spot, where a sin θ = λ. The narrower the slit, the wider the spread.',
      },
      {
        say: 'A round opening of diameter D does this in two dimensions. Its first dark ring is at θ = 1.22 λ/D: the diffraction limit of every lens and telescope.',
        board: {
          title: 'The diffraction limit',
          lines: [
            'Single slit: first dark at a sin θ = λ',
            'Round aperture: θ = 1.22 λ ÷ D (radians)',
            'Two points are just resolved when one’s center falls on',
            'the other’s first dark ring (Rayleigh criterion)',
            'D = 100 mm, λ = 550 nm: θ = 6.7 μrad = 1.4 arcseconds',
          ],
        },
      },
      { say: 'Two stars closer than that angle merge into one blob in a perfect 100 mm telescope. A bigger mirror is not just brighter. It sees finer detail.' },
      { say: 'The Hubble Space Telescope’s mirror is 2.4 meters across. In visible light that allows roughly 0.06 arcseconds, above the air’s blur.' },
      {
        check: {
          ask: 'You want to resolve details half as large, with the same wavelength. What should you do to a telescope’s aperture?',
          replies: ['Halve its diameter', 'Double its diameter', 'Double its focal length only', 'Keep it and add magnification'],
          right: 1,
          why: 'θ = 1.22 λ/D, so doubling D halves the smallest angle. Extra magnification only enlarges the blur, and focal length alone does not change the limit.',
        },
      },
      {
        say: 'Now many slits. A grating has hundreds of lines per millimeter. Each gap is a source, and sharp bright lines appear at d sin θ = mλ.',
        board: {
          title: 'The diffraction grating',
          lines: [
            'Grating spacing d = 1 ÷ (lines per mm), in mm',
            'Bright orders: d sin θ = mλ',
            '600 lines/mm: d = 1.667 μm',
            'λ = 633 nm: sin θ₁ = 0.633 ÷ 1.667 = 0.380, θ₁ = 22.3°',
            'Each color has its own angle: a spectrometer',
          ],
        },
      },
      {
        solve: {
          title: 'Fringe spacing',
          prompt: 'Light of wavelength 633 nm passes through two slits 0.25 mm apart onto a wall 2.0 m away. What is the spacing between adjacent bright fringes, in millimeters?',
          answer: 5.06,
          tolerance: 0.1,
          unit: 'mm',
          hints: [
            'Use Δy = λ L ÷ d, and convert everything to meters first.',
            'Δy = (633×10⁻⁹ × 2.0) ÷ (0.25×10⁻³).',
          ],
          solution: 'Δy = λL ÷ d = (633×10⁻⁹ m)(2.0 m) ÷ (0.25×10⁻³ m) = 5.06×10⁻³ m = 5.06 mm. A ruler held against the wall can verify that.',
          after: 'Measure Δy, and you have measured the wavelength of light with a ruler.',
        },
      },
      {
        solve: {
          title: 'A grating’s first order',
          prompt: 'A grating has 500 lines per millimeter. Green light of 500 nm strikes it straight on. At what angle is the first-order (m = 1) bright line, in degrees?',
          answer: 14.5,
          tolerance: 0.2,
          unit: '°',
          hints: [
            'The spacing is d = 1 mm ÷ 500 = 2.0 μm = 2000 nm.',
            'sin θ = mλ ÷ d = 500 ÷ 2000 = 0.25. Take the inverse sine.',
          ],
          solution: 'd = 1 ÷ 500 mm = 2000 nm. sin θ = (1)(500 nm) ÷ 2000 nm = 0.250, so θ = 14.5°. The second order would be at sin θ = 0.5, which is 30°.',
          after: 'A CD’s tracks, spaced about 1.6 μm, act as a grating. That is the rainbow you see on one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a bigger telescope mirror see finer detail, not just brighter stars?',
          look: ['diffraction', 'aperture', 'resolve', 'wavelength', 'angle', 'larger'],
          model: 'Diffraction blurs every point into a small disc whose angle is about 1.22 λ/D. A larger diameter D makes the disc smaller, so two close stars still appear separate. Brightness is only part of the gain.',
        },
      },
      { pause: PAUSE },
      { say: 'One more property of the wave remains: which way it wobbles. Next lesson, that and a coating a hundred nanometers thick.' },
    ],
    recap: [
      'Waves add. A path difference of mλ gives a bright spot, and (m + ½)λ gives a dark one, if the light is coherent.',
      'Two slits give fringes of spacing Δy = λL/d for small angles. Closer slits and longer wavelength spread the pattern.',
      'Diffraction limits sharpness: a round aperture blurs a point over about θ = 1.22 λ/D.',
      'A grating puts its bright orders at d sin θ = mλ, and a different angle for each color.',
    ],
    words: [
      { term: 'superposition', means: 'when waves meet, their disturbances simply add' },
      { term: 'coherent light', means: 'light whose waves keep a steady phase relationship, so they can interfere clearly' },
      { term: 'path difference', means: 'how much farther one wave travels than another to reach the same point' },
      { term: 'diffraction', means: 'the spreading of a wave as it passes an opening or edge' },
      { term: 'Rayleigh criterion', means: 'two point sources are just resolved when one’s peak falls on the other’s first dark ring' },
      { term: 'diffraction grating', means: 'a surface ruled with many closely spaced lines that splits light by wavelength' },
    ],
    homework: {
      deed: 'See interference and diffraction with a laser pointer or a CD',
      how: 'Part 1: lay a CD or DVD on a table and shine a laser pointer, never at anyone’s eyes, at a grazing angle onto the shiny side; keep stray reflections off faces and watch the pattern on a wall. Part 2: pull a single hair taut across the beam of a laser pointer on a far wall. The dark and bright stripes you see are diffraction. Measure the stripe spacing on the wall and the distance. Hair width ≈ λL ÷ spacing, in the same unit as λ.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'opt301-4',
    title: 'Polarization and thin-film coatings',
    minutes: 13,
    goals: [
      'Use Malus’s law and the Brewster angle to predict polarized light',
      'Explain why a stack of crossed polarizers can pass light with a third one added',
      'Compute the thickness of a quarter-wave anti-reflection coating',
    ],
    steps: [
      {
        say: 'Last of the big ideas. Light waves are transverse, so they have a direction of wobble. Then we use interference to make glass nearly invisible.',
        board: {
          title: 'OPT 301 · Lesson 4: Polarization and thin-film coatings',
          lines: [
            'Polarization and Malus’s law',
            'Polarizing by reflection: Brewster’s angle',
            'Reflection from a film: phase shifts',
            'Anti-reflection coatings',
          ],
        },
      },
      { say: 'Light’s electric field wobbles at right angles to its path. If it wobbles along one line, the light is linearly polarized. Sunlight and bulbs are not.' },
      {
        say: 'A polarizing filter passes the wobble along its axis. Unpolarized light loses half its power. Polarized light loses more as the angle grows.',
        board: {
          title: 'Malus’s law',
          lines: [
            'Unpolarized light through a polarizer: I = I₀ ÷ 2',
            'Polarized light through an analyzer at angle θ:',
            'I = I₀ cos² θ',
            'θ = 0°: all passes · θ = 90°: none (crossed)',
            'θ = 60°: cos² 60° = 0.25',
          ],
        },
      },
      {
        lab: {
          title: 'Three polarizing filters',
          at: 0,
          intro: 'At the demonstration table are three polarizing sheets and a bright lamp. We will find out what crossing them does.',
          steps: [
            {
              do: 'Look at the lamp through one sheet and rotate it',
              see: 'The lamp looks half as bright and stays that way as you turn the sheet. The light was unpolarized, so no angle is special.',
            },
            {
              do: 'Add a second sheet and turn it until the lamp goes dark',
              see: 'At 90° between the two axes the view goes almost black. The first sheet’s light has no wobble along the second axis.',
            },
            {
              do: 'Slide a third sheet between them, at 45° to each',
              ask: 'What happens to the darkness?',
              replies: ['It stays black', 'Light comes back, about one-eighth of the lamp', 'The lamp goes back to full brightness'],
              right: 1,
              why: 'The first sheet leaves I₀/2. The 45° sheet passes cos² 45° = ½ of that. The last passes ½ again: I₀/2 × ½ × ½ = I₀/8. A sheet can add light by turning it.',
            },
            {
              do: 'Look at a laptop screen through one sheet and rotate it',
              see: 'The screen dims, then goes nearly black at one angle. An LCD emits polarized light, because its last layer is a polarizer.',
            },
          ],
          record: 'In your own words: why does inserting a third filter between two crossed ones let light through?',
          after: 'The middle sheet rotates the wobble in steps. A step at a time, light gets through a barrier it could not cross in one.',
        },
      },
      {
        check: {
          ask: 'Light polarized vertically hits an analyzer set at 30° from vertical. What fraction of its power passes?',
          replies: ['25%', '50%', '87%', '75%'],
          right: 3,
          why: 'Malus’s law: cos² 30° = (0.866)² = 0.75. Taking the cosine and forgetting to square it gives 87%, a common mix-up. At 60° the answer would be 25%.',
        },
      },
      { say: 'Polaroid sheet is plastic stretched so its long molecules line up. Edwin Land made it a product in the 1930s, and your sunglasses use it today.' },
      { say: 'Reflection also polarizes. Light off a flat road or lake is partly polarized along the surface, horizontally. Polarized sunglasses block that glare.' },
      {
        say: 'At one special angle of incidence, the Brewster angle, the reflected light is completely polarized. It depends only on the indexes.',
        board: {
          title: 'Brewster’s angle',
          lines: [
            'tan θ_B = n₂ ÷ n₁',
            'Air to glass (1.5): θ_B = 56.3°',
            'Air to water (1.33): θ_B = 53.1°',
            'Reflected light is fully polarized along the surface',
            'Sunglasses pass only vertical wobble, cutting glare',
          ],
        },
      },
      { say: 'Now a thin film, like a soap bubble or oil slick. Some light reflects off the top. Some enters, reflects off the bottom and returns. The two meet.' },
      { say: 'Watch the colors in a soap bubble. They swirl because the film’s thickness changes, and each thickness cancels a different color.' },
      {
        say: 'One more rule is needed. Reflecting off a higher-index material flips the wave, a half-wavelength phase shift. Off a lower index, no shift.',
        board: {
          title: 'Thin-film interference',
          lines: [
            'Reflect from higher n: phase flips by half a wavelength',
            'Reflect from lower n: no flip',
            'Extra path in the film: 2t, with wavelength λ/n inside',
            'Soap film in air: one flip, so thin films look dark',
            'Coating on glass: two flips, so they cancel',
          ],
        },
      },
      {
        say: 'An anti-reflection coating, such as magnesium fluoride on glass, has an index between air and glass. Both reflections flip, so the path decides.',
      },
      {
        say: 'Make the extra path 2t half a wavelength inside the film: t = λ ÷ (4n). The two reflections then cancel. That is a quarter-wave coating.',
        board: {
          title: 'The quarter-wave coating',
          lines: [
            't = λ ÷ (4 n_film)',
            'MgF₂, n = 1.38, for green λ = 550 nm:',
            't = 550 ÷ (4 × 1.38) = 99.6 nm',
            'Bare glass reflects about 4% per surface',
            'With this coating: about 1.4%',
          ],
        },
      },
      {
        check: {
          ask: 'Why does a camera lens with a coating look slightly purple or green in reflection?',
          replies: ['The coating is dyed', 'The coating cancels the middle colors best, so the ends of the spectrum reflect more', 'Glass is naturally purple', 'The lens is absorbing yellow'],
          right: 1,
          why: 'The coating is tuned to green, the middle of the spectrum. Red and blue are canceled less, so their mix, purple, is what reflects. Multilayer coatings flatten this across the whole range.',
        },
      },
      {
        solve: {
          title: 'Coating thickness',
          prompt: 'Design a quarter-wave anti-reflection coating for glass using a film with n = 1.38, for light of wavelength 600 nm in air. What thickness, in nanometers?',
          answer: 108.7,
          tolerance: 1,
          unit: 'nm',
          hints: [
            'The film’s extra path 2t must be half a wavelength in the film: t = λ ÷ (4n).',
            'Divide 600 nm by 4 × 1.38 = 5.52.',
          ],
          solution: 't = λ ÷ (4n) = 600 nm ÷ (4 × 1.38) = 600 ÷ 5.52 = 108.7 nm. The wave inside the film has wavelength 600 ÷ 1.38 = 434.8 nm, and t is a quarter of that.',
          after: 'Less than a hundredth of a hair’s width. Optics factories hold coatings to this accuracy every day.',
        },
      },
      {
        solve: {
          title: 'Through an analyzer',
          prompt: 'Vertically polarized light of power 80 mW passes through a polarizer whose axis is 60° from vertical. How much power gets through? Answer in mW.',
          answer: 20,
          tolerance: 0.2,
          unit: 'mW',
          hints: [
            'Use Malus’s law, I = I₀ cos² θ.',
            'cos 60° = 0.5. Square it, then multiply by 80.',
          ],
          solution: 'I = I₀ cos² θ = 80 × (0.5)² = 80 × 0.25 = 20 mW. The other 60 mW is absorbed in the filter.',
          after: 'That is how many laser-power controls work: a polarizer and a dial, turned to any angle you like.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do polarizing sunglasses cut glare from a lake?',
          look: ['reflect', 'polarized', 'horizontal', 'vertical', 'block', 'surface'],
          model: 'Light reflecting from a flat surface is partly polarized along the surface, horizontally. The lenses pass only vertical wobble, so they block much of the glare while letting most other light through.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the course: rays, lenses, waves, polarization, coatings. Everything in the lasers and design courses stands on it.' },
    ],
    recap: [
      'Light is a transverse wave and can be polarized. Malus’s law, I = I₀ cos² θ, says how much passes an analyzer.',
      'Unpolarized light loses half its power at the first polarizer. A third filter at 45° between two crossed ones restores one-eighth of the light.',
      'Reflected light is fully polarized at Brewster’s angle, tan θ_B = n₂/n₁, which is why polarized sunglasses cut glare.',
      'A quarter-wave anti-reflection film of thickness λ/(4n) cancels reflections by interference.',
    ],
    words: [
      { term: 'polarization', means: 'the direction along which a light wave’s electric field wobbles' },
      { term: 'Malus’s law', means: 'I = I₀ cos² θ: the power a polarizer passes at angle θ to the light’s polarization' },
      { term: 'Brewster angle', means: 'the incidence angle at which reflected light is completely polarized, tan θ = n₂/n₁' },
      { term: 'thin-film interference', means: 'bright or dark colors from two reflections of a very thin layer' },
      { term: 'quarter-wave coating', means: 'an anti-reflection layer whose thickness is λ/(4n)' },
      { term: 'phase flip', means: 'the half-wavelength shift when light reflects off a higher-index material' },
    ],
    homework: {
      deed: 'Find polarized light around you and see thin-film colors',
      how: 'Part 1: look at a phone, laptop or monitor through polarized sunglasses and rotate your head or the glasses; note where it goes dark. Look at glare off a window or a pond, with and without the glasses. Part 2: put a drop of dish soap film on a wire loop, or look at a thin oil slick on a puddle, and write down the colors you see and how they change as the film thins. Explain one of them using the phase-flip rule.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'opt301-5',
    title: 'Lens problems you can trust',
    minutes: 12,
    goals: [
      'Solve lens problems with a sign convention that never changes',
      'Predict from the object distance what kind of image to expect',
      'Catch the usual slips: units, reciprocals and signs',
    ],
    steps: [
      {
        say: 'Unit one gave you the lens equation. Today you make it dependable. Engineers lose hours to one flipped sign, so we build a routine.',
        board: {
          title: 'OPT 301 · Lesson 5: Lens problems you can trust',
          lines: [
            'One sign convention, every time',
            'Predict the image before you calculate',
            'Work in one unit and invert at the end',
            'Check the answer against a sketch',
          ],
        },
      },
      {
        say: 'The convention. Real objects in front of the lens have d_o positive. A converging lens has f positive, a diverging lens f negative.',
        board: {
          title: 'The sign convention',
          lines: [
            'd_o > 0 for a real object in front of the lens',
            'f > 0 converging (thick in the middle)',
            'f < 0 diverging (thin in the middle)',
            'd_i > 0: real image, behind the lens',
            'd_i < 0: virtual image, in front of the lens',
          ],
        },
      },
      { say: 'Predict before you calculate. Past 2f from a converging lens, the image is real, inverted and smaller, between f and 2f. At 2f it is the same size.' },
      {
        say: 'Between f and 2f the image is real, inverted and larger, beyond 2f. Inside f it is virtual, upright and larger. Inside f is a magnifying glass.',
        board: {
          title: 'Where the image goes (converging lens)',
          lines: [
            'd_o > 2f: real, inverted, smaller, f < d_i < 2f',
            'd_o = 2f: real, inverted, same size, d_i = 2f',
            'f < d_o < 2f: real, inverted, larger, d_i > 2f',
            'd_o < f: virtual, upright, larger',
          ],
        },
      },
      {
        say: 'A diverging lens is simpler. It always makes a virtual, upright, smaller image, whatever the object distance. Work one: f = −15 cm, object at 30 cm.',
      },
      {
        say: '1/d_i = 1/f − 1/d_o = −1/15 − 1/30 = −3/30. Invert: d_i = −10 cm. The magnification is m = −(−10) ÷ 30 = +0.33: upright, a third the size.',
        board: {
          title: 'A diverging lens, worked',
          lines: [
            'f = −15 cm, d_o = 30 cm',
            '1/d_i = −1/15 − 1/30 = −3/30',
            'd_i = −10 cm (virtual, in front of the lens)',
            'm = −d_i ÷ d_o = +0.33 (upright, smaller)',
          ],
        },
      },
      { say: 'Check it against the picture: a diverging lens spreads rays out, so it can only form a smaller, upright image in front. The arithmetic agrees.' },
      {
        check: {
          ask: 'A converging lens has f = 8 cm. An object stands 20 cm away. What should you expect before you calculate?',
          replies: ['A virtual, upright image', 'A real, inverted, smaller image', 'A real, inverted, larger image', 'No image at all'],
          right: 1,
          why: 'The object is beyond 2f, which is 16 cm. So the image is real, inverted and smaller. Calculating gives d_i = 13.3 cm, between f and 2f, as predicted.',
        },
      },
      {
        say: 'Now the slips people really make. First, units. Keep every distance in the same unit. Second, you solve for 1/d_i, so you must flip it at the end.',
        board: {
          title: 'Three common slips',
          lines: [
            'Mixed units: mm for f, cm for d_o',
            'Forgetting to invert: 1/d_i = 0.04 is d_i = 25, not 0.04',
            'Dropping the minus sign on a virtual image or diverging f',
            'Always sanity-check: is the answer where you predicted?',
          ],
        },
      },
      { say: 'Opticians give lens strength in diopters: P = 1/f, with f in meters. Reading glasses of +2.5 D have f = 0.40 m, or 40 cm.' },
      { say: 'Negative power is a diverging lens. A nearsighted person wears about −2 D, which is f = −50 cm, and it makes the world look slightly smaller.' },

      {
        check: {
          ask: 'A pair of reading glasses is labeled +4.0 D. What is the focal length of each lens?',
          replies: ['4.0 cm', '40 cm', '25 cm', '2.5 cm'],
          right: 2,
          why: 'f = 1 ÷ P = 1 ÷ 4.0 D = 0.25 m = 25 cm. A bigger diopter number is a stronger lens with a shorter focal length.',
        },
      },
      { say: 'Your turn. Say out loud what kind of image you expect, and only then touch the equation. If the answer disagrees, look for a slip.' },
      {
        solve: {
          title: 'A lens you must locate',
          prompt: 'A converging lens has f = 12 cm. An object is 18 cm in front of it. How far from the lens is the image? Answer in centimeters, positive if real.',
          answer: 36,
          unit: 'cm',
          hints: [
            'Predict first: 18 cm is between f (12) and 2f (24), so expect a real image beyond 2f.',
            '1/d_i = 1/12 − 1/18 = 3/36 − 2/36 = 1/36. Now invert it.',
          ],
          solution: '1/d_i = 1/12 − 1/18 = 1/36, so d_i = 36 cm. The prediction held: real, beyond 2f. Magnification m = −36 ÷ 18 = −2, inverted and twice as big.',
          after: 'Notice the prediction told you the answer would be big and positive before you did any arithmetic. That is the check that catches slips.',
        },
      },
      { say: 'Now the optical table. One carefully measured focal length beats a guess, because every later prediction rests on it.' },
      {
        lab: {
          title: 'Measure f, then predict a new image',
          at: 1,
          intro: 'To the optical table. A lens of unknown focal length is on the rail. You will measure f from a far-off window and then predict an image.',
          steps: [
            {
              do: 'Focus the far window on the screen and read the distance',
              see: 'A tiny, sharp, upside-down window appears on the screen at 20.0 cm from the lens. Distant objects focus at f.',
            },
            {
              do: 'Place the arrow 30 cm away and predict the image distance',
              ask: 'With f = 20 cm and d_o = 30 cm, where should the screen go?',
              replies: ['12 cm', '60 cm', '50 cm'],
              right: 1,
              why: '1/d_i = 1/20 − 1/30 = 1/60, so d_i = 60 cm. The object is between f and 2f, so a large image far back is just what the prediction said.',
            },
            {
              do: 'Slide the screen to 60 cm',
              see: 'The arrow comes into sharp focus, upside down and twice its real size. m = −60 ÷ 30 = −2, which you can measure with a ruler.',
            },
          ],
          record: 'In your own words: how did measuring a distant object give you f, and why does that work?',
          after: 'Measure f once, trust it, and the equation predicts everything else. That is how lens benches are used in real shops.',
        },
      },
      {
        solve: {
          title: 'Inside the focal length',
          prompt: 'A converging lens has f = 8 cm. An object is 5 cm in front of it. What is the magnification m? Keep the sign: positive means upright.',
          answer: 2.67,
          tolerance: 0.05,
          hints: [
            'Inside f the image is virtual. 1/d_i = 1/8 − 1/5 = −3/40.',
            'd_i = −13.33 cm. Then m = −d_i ÷ d_o = 13.33 ÷ 5.',
          ],
          solution: '1/d_i = 1/8 − 1/5 = −3/40, so d_i = −13.3 cm (virtual). m = −(−13.3) ÷ 5 = +2.67: upright and 2.67 times larger, a magnifying glass.',
          after: 'Positive and larger than one: a magnifier. You did that with the same equation and a sign convention, nothing special.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you predict the type of image before you calculate it?',
          look: ['predict', 'check', 'sign', 'mistake', 'sketch', 'sanity'],
          model: 'The prediction from where the object sits tells you whether the image is real or virtual, bigger or smaller. If the arithmetic disagrees, I made a slip, probably a sign, a unit or a missed inversion.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice makes the routine automatic. Next we scale up from single lenses to the numbers that size cameras and telescopes.' },
    ],
    recap: [
      'Keep the sign convention fixed: converging f positive, real image d_i positive, virtual image d_i negative.',
      'Predict the image from the object distance first: beyond 2f is smaller and real, inside f is virtual and larger.',
      'Use one unit, solve for 1/d_i, then invert. Reading glasses give f from diopters: f = 1/P in meters.',
      'Measure f from a distant object, then use it to predict any other image and check with a ruler.',
    ],
    words: [
      { term: 'sign convention', means: 'the fixed rule for which distances and focal lengths are positive or negative' },
      { term: 'diopter', means: 'the unit of lens power, P = 1/f with f in meters' },
      { term: 'converging lens', means: 'a lens thicker in the middle that bends parallel rays to a focus; f is positive' },
      { term: 'diverging lens', means: 'a lens thinner in the middle that spreads rays out; f is negative' },
      { term: 'sanity check', means: 'comparing an answer with what you predicted so a slip shows up' },
    ],
    homework: {
      deed: 'Test the lens equation with reading glasses and a table of data',
      how: '1) Borrow or buy cheap reading glasses (or use a magnifier). Note the power on the label, such as +2.0 D, and compute f = 1/P in centimeters.\n2) Focus a far window on a sheet of paper and measure the lens-to-paper distance. Compare with step 1.\n3) Prop up a lit lamp or phone flashlight as the object. Measure d_o and find where its sharp image lands on the paper, d_i. Do this for three different d_o.\n4) Make a table with columns d_o, d_i, and 1/d_o + 1/d_i. Check that the last column stays near 1/f.\n5) Never point the lens at the Sun: it can burn the paper and hurt your eyes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'opt301-6',
    title: 'Sizing telescopes, binoculars and exposures',
    minutes: 13,
    goals: [
      'Find magnification, exit pupil and useful limits for a telescope',
      'Read binocular numbers such as 8×42',
      'Trade f-number against shutter time while keeping exposure equal',
    ],
    steps: [
      {
        say: 'Last lesson was one lens. Now the numbers on a box in a store: 8×42, f/2.8, 100 mm. By the end you can decode them and tell what you are buying.',
        board: {
          title: 'OPT 301 · Lesson 6: Sizing telescopes, binoculars and exposures',
          lines: [
            'Telescope magnification and exit pupil',
            'Binocular numbers',
            'The useful limit on magnification',
            'Exposure: f-number against shutter time',
          ],
        },
      },
      { say: 'From unit one: M = f_objective ÷ f_eyepiece. The objective sets the focal length, and swapping the eyepiece changes the magnification.' },
      {
        say: 'Now add the aperture D, the objective’s diameter. The beam leaving the eyepiece is a small disc of light called the exit pupil, of diameter D ÷ M.',
        board: {
          title: 'Exit pupil',
          lines: [
            'Exit pupil = D ÷ M',
            'Example: D = 100 mm, M = 20 → exit pupil 5 mm',
            'The eye’s pupil: about 2 mm in bright light,',
            'up to 7 mm in the dark for a young eye (less with age)',
            'Exit pupil bigger than your pupil wastes light',
          ],
        },
      },
      { say: 'A big exit pupil is wasted in daylight, when your own pupil is only a couple of millimeters wide. It matters at dusk, when yours opens up.' },
      {
        say: 'Binoculars hide these in plain sight. 8×42 means magnification 8, objective diameter 42 mm. So the exit pupil is 42 ÷ 8 = 5.25 mm. Good for dusk.',
      },
      {
        check: {
          ask: 'Binoculars are marked 10×50. What is the exit pupil?',
          replies: ['0.2 mm', '5 mm', '10 mm', '60 mm'],
          right: 1,
          why: 'The exit pupil is D ÷ M = 50 mm ÷ 10 = 5 mm. The first number is always the magnification and the second the objective diameter in millimeters.',
        },
      },
      { say: 'A bigger magnification is not always better. Past a limit the image only gets bigger and blurrier. A common rule of thumb: about 2 × D in millimeters.' },
      {
        say: 'That rule is tied to the diffraction limit you met in lesson 3. A 100 mm telescope tops out near 200×. Air turbulence cuts it lower on most nights.',
        board: {
          title: 'Practical limits',
          lines: [
            'Rule of thumb: useful M ≤ about 2 × D (mm)',
            'D = 100 mm: about 200×',
            'Field of view = eyepiece apparent field ÷ M',
            '50° eyepiece at 36×: 50 ÷ 36 = 1.4°',
            'Higher M: darker, shakier, narrower view',
          ],
        },
      },
      { say: 'A second limit: the field of view shrinks as magnification grows, so a high-power eyepiece makes a target hard to find. Start low, then step up.' },
      {
        check: {
          ask: 'A telescope has an objective with f = 900 mm and D = 90 mm. Which eyepiece gives the highest useful magnification by the rule of thumb?',
          replies: ['25 mm eyepiece, 36×', '10 mm eyepiece, 90×', '4 mm eyepiece, 225×', '2 mm eyepiece, 450×'],
          right: 1,
          why: 'The limit is about 2 × 90 = 180×. The 10 mm eyepiece gives 90×, which is within it. The 4 mm gives 225×, above the limit, and the 2 mm gives 450×, far above.',
        },
      },
      {
        solve: {
          title: 'Which magnification?',
          prompt: 'A telescope has an objective of f = 1200 mm and D = 100 mm. You use a 25 mm eyepiece. What is the exit pupil in millimeters?',
          answer: 2.08,
          tolerance: 0.05,
          unit: 'mm',
          hints: [
            'First M = f_objective ÷ f_eyepiece = 1200 ÷ 25.',
            'M = 48. Then exit pupil = D ÷ M = 100 ÷ 48.',
          ],
          solution: 'M = 1200 ÷ 25 = 48. Exit pupil = 100 mm ÷ 48 = 2.08 mm. That is small enough for any eye to take in all the light, and about right for a bright sky.',
          after: 'A small exit pupil gives a dim but sharp view. A big one fits the dark-adapted eye for faint things.',
        },
      },
      { say: 'Now cameras. The f-number N is focal length ÷ aperture diameter. The light that reaches the sensor goes as the shutter time divided by N squared.' },
      {
        say: 'So f/2 at 1/500 s gathers the same light as f/4 at 1/125 s. Closing two stops needs four times the time. Same exposure, different look.',
        board: {
          title: 'Exposure equivalence',
          lines: [
            'Light ∝ t ÷ N²',
            'f/2 at 1/500 s: (1/500) ÷ 4 = 1/2000',
            'f/4 at 1/125 s: (1/125) ÷ 16 = 1/2000',
            'Same exposure. Smaller aperture: more depth, slower shutter',
          ],
        },
      },
      {
        check: {
          ask: 'A photo is well exposed at f/4 and 1/250 s. You close down to f/8. What shutter time keeps the exposure the same?',
          replies: ['1/1000 s', '1/500 s', '1/125 s', '1/60 s'],
          right: 3,
          why: 'f/4 to f/8 is a factor of 2 in N, so a factor of 4 in light. Keep the exposure by giving 4 times the time: 1/250 s becomes 1/62 s, which is the standard 1/60 s.',
        },
      },
      { say: 'Back to the optical table, where you can watch the rule work with lenses you can touch.' },
      {
        lab: {
          title: 'Build a telescope on the rails',
          at: 1,
          intro: 'At the optical table I have a long lens, f = 200 mm, and a short one, f = 50 mm. You will build a telescope and check my numbers.',
          steps: [
            {
              do: 'Set the lenses 250 mm apart and look at a distant sign',
              see: 'The sign looks about four times larger, and it is upside down. The lenses are spaced by f_objective + f_eyepiece.',
            },
            {
              do: 'Predict the magnification',
              ask: 'With f_objective = 200 mm and f_eyepiece = 50 mm, what is M?',
              replies: ['0.25×', '4×', '250×'],
              right: 1,
              why: 'M = 200 ÷ 50 = 4. It matches what you saw: letters four times as big. The 250 is only the lens spacing, which is a sum, not a ratio.',
            },
            {
              do: 'Swap the eyepiece for a 25 mm lens',
              see: 'The sign now looks about eight times larger and dimmer at the edges. A shorter eyepiece raises M, exactly as the rule says.',
            },
          ],
          record: 'In your own words: how does swapping an eyepiece change a telescope, and what stays the same?',
          after: 'The telescope never changes, only the eyepiece. That is why serious telescopes sell with a box of them.',
        },
      },
      { say: 'That is the whole refracting telescope: a long, weak lens to gather light and form an image, and a short, strong one to magnify it.' },
      {
        note: {
          prompt: 'Write the three numbers you would check before buying binoculars, and what each tells you.',
          example: 'Magnification, objective size, exit pupil: how big, how much light, and whether my eye can use it.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now size a telescope or a lens from the label. Next we put the wave side of light to work and measure a wavelength.' },
    ],
    recap: [
      'M = f_objective ÷ f_eyepiece. The exit pupil is D ÷ M and should not be much larger than your own pupil.',
      'Binoculars marked 8×42 mean magnification 8 and objective diameter 42 mm, so exit pupil 5.25 mm.',
      'Useful magnification tops out near 2 × D in millimeters, then the image just gets bigger and blurrier.',
      'Camera light goes as t ÷ N². Each stop halves or doubles it, so f/4 to f/8 needs four times the shutter time.',
    ],
    words: [
      { term: 'objective', means: 'the large front lens or mirror of a telescope that gathers the light' },
      { term: 'eyepiece', means: 'the small lens you look through; swapping it changes magnification' },
      { term: 'exit pupil', means: 'the disc of light leaving the eyepiece, of diameter D ÷ M' },
      { term: 'f-number', means: 'N = focal length ÷ aperture diameter; light gathered goes as 1 ÷ N²' },
      { term: 'stop', means: 'a factor of 2 in the light a lens passes; about a 1.4× change in f-number' },
    ],
    homework: {
      deed: 'Decode three binoculars or telescopes and test your own eyes',
      how: '1) Open three listings of binoculars or telescopes online (a store site is fine). Write down the magnification and the objective diameter for each.\n2) For each, compute the exit pupil = D ÷ M in a table.\n3) Mark which one is best for dusk (largest exit pupil under about 7 mm) and which for bright daylight.\n4) Bonus: in a dim room, look in a mirror and measure your own pupil next to a ruler; note how it changes when you turn on a bright light.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'opt301-7',
    title: 'Measuring wavelength with slits and gratings',
    minutes: 13,
    goals: [
      'Find a wavelength from a double-slit or grating measurement',
      'Count the orders a grating can show',
      'Reduce error by measuring across many fringes',
    ],
    steps: [
      {
        say: 'Unit one predicted a fringe pattern from a wavelength. Today we run it backward: measure the pattern, recover the wavelength, as spectrometers do.',
        board: {
          title: 'OPT 301 · Lesson 7: Measuring wavelength with slits and gratings',
          lines: [
            'Double slit: λ = Δy · d ÷ L',
            'Grating: d sin θ = mλ',
            'How many orders fit?',
            'Measure many fringes, divide by the count',
          ],
        },
      },
      {
        say: 'Double slit first. You know the slit spacing d, the distance to the screen L and the fringe spacing Δy. Rearrange Δy = λL ÷ d to get λ.',
      },
      { say: 'Why trust a ruler? Because light’s wavelengths were first measured exactly this way, with slits, gratings and rulers.' },
      {
        say: 'Mistake alert: a single fringe is hard to measure. Measure across ten fringes and divide by ten. The ruler’s error is shared out across all of them.',
        board: {
          title: 'Fringes: the careful way',
          lines: [
            'Measure the span of N fringes, then Δy = span ÷ N',
            'N spacings from bright 0 to bright N (not N + 1 fringes)',
            'Keep d, L and Δy in the same unit (all meters)',
            'λ = Δy · d ÷ L',
          ],
        },
      },
      {
        check: {
          ask: 'You measure 4.0 cm from the first bright fringe to the eleventh. What is Δy?',
          replies: ['4.0 mm', '3.6 mm', '4.4 mm', '40 mm'],
          right: 0,
          why: 'From the first to the eleventh bright fringe is ten spacings, not eleven. 4.0 cm = 40 mm, and 40 ÷ 10 = 4.0 mm. Counting fringes instead of spacings is the classic slip.',
        },
      },
      {
        solve: {
          title: 'Wavelength from two slits',
          prompt: 'Two slits 0.20 mm apart, a screen 1.5 m away, fringes 4.2 mm apart. What is the wavelength? Answer in nanometers.',
          answer: 560,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'λ = Δy · d ÷ L. Put everything in meters: 4.2×10⁻³ m, 0.20×10⁻³ m, 1.5 m.',
            'λ = (4.2×10⁻³)(0.20×10⁻³) ÷ 1.5 = 5.6×10⁻⁷ m. Convert to nanometers.',
          ],
          solution: 'λ = Δy · d ÷ L = (4.2×10⁻³ × 0.20×10⁻³) ÷ 1.5 = 5.6×10⁻⁷ m = 560 nm. That is a green-yellow light, a sensible visible wavelength.',
          after: 'A sane answer is part of the job. Visible light is 400 to 700 nm, so 560 passes the sanity check.',
        },
      },
      { say: 'A grating makes sharper lines, so it measures better. Its spacing is d = 1 ÷ (lines per mm): 600 lines/mm gives 1.667 micrometers.' },
      {
        say: 'Bright lines appear at d sin θ = mλ. Use sin, not the small-angle shortcut, since grating angles are large. m = 0 is straight through.',
        board: {
          title: 'The grating equation',
          lines: [
            'd = 1 ÷ (lines per mm), in mm → convert to nm',
            '600 lines/mm: d = 1667 nm',
            'sin θ = mλ ÷ d',
            'λ = 633 nm: sin θ₁ = 0.380, θ₁ = 22.3°',
            'm = 2: sin θ₂ = 0.760, θ₂ = 49.4°',
          ],
        },
      },
      { say: 'How many orders show? sin θ cannot pass 1. With d = 1667 nm and λ = 633 nm, m = 3 needs sin θ = 1.14, which does not exist.' },
      {
        check: {
          ask: 'A 600 line/mm grating is lit with 633 nm light. How many bright orders appear on each side of the center?',
          replies: ['One', 'Two', 'Three', 'Six hundred'],
          right: 1,
          why: 'm must satisfy m × 633 ≤ 1667, so m ≤ 2.63. That allows m = 1 and 2 on each side. A third order would need sin θ above 1, which no angle can give.',
        },
      },
      {
        say: 'Lab rule first: a laser beam is never aimed at anyone and stays below eye height. Priya sets up the bench and the goggles.',
        board: {
          title: 'Slits against a grating',
          lines: [
            'Two slits: wide, soft fringes, hard to center on',
            'Grating: narrow, bright lines, easy to center on',
            'Both turn geometry and a ruler into a wavelength',
            'More lines per mm: wider angles, finer reading',
          ],
        },
      },
      {
        lab: {
          title: 'Measure a wavelength with a grating',
          at: 2,
          intro: 'Laser bench again. Goggles on, please. The grating is 600 lines per millimeter, and a red laser is unlabeled. Let us find its wavelength.',
          steps: [
            {
              do: 'Aim the laser through the grating at a wall 1.00 m away',
              see: 'A bright central dot and a row of spots on each side. The first spot on each side is 0.418 m from the center.',
            },
            {
              do: 'Work out the first-order angle',
              ask: 'The spot is 0.418 m out at L = 1.00 m. What is the angle θ₁?',
              replies: ['About 22.7°', 'About 24.6°', 'About 41.8°'],
              right: 0,
              why: 'tan θ = 0.418 ÷ 1.00 = 0.418, so θ = 22.7°. The wall distance gives the tangent, not the sine. Convert to the angle first, then use sin in the grating equation.',
            },
            {
              do: 'Put sin θ into the grating equation',
              see: 'sin 22.7° = 0.386. λ = d sin θ = 1667 nm × 0.386 = 643 nm. A deep red, and the answer is in the range expected for a red diode laser.',
            },
          ],
          record: 'In your own words: why must you convert a distance on the wall into an angle before using d sin θ = mλ?',
          after: 'That 643 nm is a measurement from a ruler and a card. Spectrometers in chemistry labs do exactly this, only faster.',
        },
      },
      { say: 'Notice a check you did unasked: 643 nm sits in the red part of the spectrum. An answer outside 400 to 700 nm for visible light is a slip.' },
      {
        solve: {
          title: 'Wavelength from a grating',
          prompt: 'A grating has 500 lines per millimeter. The first-order bright line is at θ = 18.0°. What is the wavelength? Answer in nanometers.',
          answer: 618,
          tolerance: 3,
          unit: 'nm',
          hints: [
            'd = 1 ÷ 500 mm = 0.002 mm = 2000 nm.',
            'λ = d sin θ = 2000 × sin 18.0°. sin 18.0° = 0.3090.',
          ],
          solution: 'd = 1 ÷ 500 mm = 2000 nm. λ = d sin θ₁ = 2000 nm × 0.3090 = 618 nm. That is orange-red light.',
          after: 'Two methods, same idea: turn a pattern into an angle or a spacing, then into a wavelength.',
        },
      },
      { say: 'You have now measured a wavelength two ways. A real report would also say how sure you are of the number, which we reach in the job unit.' },
      { say: 'Both ways rest on the same idea: turn a pattern of light into a distance, then into a wavelength.' },
      {
        explain: {
          ask: 'In your own words: why is it better to measure the span of ten fringes than the spacing of one?',
          look: ['span', 'divide', 'error', 'ruler', 'ten', 'average'],
          model: 'Any reading of the ruler is off by a small amount, say half a millimeter. Over one fringe that is a big fraction of 4 mm. Over ten fringes the same error is divided across all of them, so the spacing is much more accurate.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: polarizers and coatings in numbers, the last skills you need before we move out of the classroom and into real jobs.' },
    ],
    recap: [
      'Double slit: λ = Δy · d ÷ L. Measure across many fringes and divide by the number of spacings, not fringes.',
      'A grating’s spacing is d = 1 ÷ (lines per mm). Use d sin θ = mλ with sin, not the small-angle shortcut.',
      'Orders stop when mλ ÷ d would pass 1. A 600 line/mm grating with red light shows only two orders.',
      'A distance on the wall gives tan θ. Find θ first, then use sin θ in the grating equation.',
    ],
    words: [
      { term: 'fringe spacing', means: 'Δy, the distance between neighboring bright stripes on the screen' },
      { term: 'order', means: 'the number m of a bright line in a grating pattern; m = 0 is straight through' },
      { term: 'line density', means: 'grating lines per millimeter; its inverse is the slit spacing d' },
      { term: 'spectrometer', means: 'an instrument that spreads light into its wavelengths and measures them' },
      { term: 'small-angle approximation', means: 'sin θ ≈ tan θ ≈ θ for small angles; it fails at the large angles of gratings' },
    ],
    homework: {
      deed: 'Predict and photograph the colors a CD makes',
      how: '1) A CD has tracks 1.6 micrometers apart, so it acts as a grating with d = 1600 nm. For light arriving straight on, compute the first-order angle for red (650 nm) and for blue (450 nm): sin θ = λ ÷ d. Write both angles down.\n2) Hold the shiny side of a CD under a small lamp or a window and tilt it until you see colors spread out. Never look at the Sun.\n3) Take a phone photo of the colors and note which color is farthest from the white reflection.\n4) Compare with your prediction: the longer wavelength should bend through the larger angle. Write two sentences on what you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'opt301-8',
    title: 'Polarizer and coating problems, solved',
    minutes: 12,
    goals: [
      'Chain polarizers with Malus’s law and the half-power rule',
      'Find a Brewster angle and say what it does to glare',
      'Size a quarter-wave coating and estimate how well it works',
    ],
    steps: [
      {
        say: 'Last of the practice lessons. Polarizers and coatings are where a small mistake, forgetting half the light, ruins an answer. We build a clean method.',
        board: {
          title: 'OPT 301 · Lesson 8: Polarizer and coating problems, solved',
          lines: [
            'Chains of polarizers: half, then cos²',
            'Brewster’s angle: tan θ_B = n₂ ÷ n₁',
            'Quarter-wave thickness t = λ ÷ 4n',
            'How much a coating really helps',
          ],
        },
      },
      {
        say: 'Chains. Unpolarized light loses half at the first polarizer. After that, each polarizer passes cos² of the angle between its axis and the light.',
      },
      {
        say: 'Work one: 80 W/m² unpolarized, polarizer one, then an analyzer at 30°. After one: 40. Then 40 × cos² 30° = 40 × 0.75 = 30 W/m².',
        board: {
          title: 'A polarizer chain',
          lines: [
            'Start: 80 W/m², unpolarized',
            'First polarizer: ÷ 2 = 40 W/m²',
            'Analyzer at 30°: × cos² 30° = × 0.75',
            'Output: 30 W/m²',
            'Always halve first, then use cos² for each angle step',
          ],
        },
      },
      {
        check: {
          ask: 'Light of 100 W/m², already polarized vertically, meets one polarizer at 45° to vertical. What comes out?',
          replies: ['25 W/m²', '35 W/m²', '50 W/m²', '71 W/m²'],
          right: 2,
          why: 'The light is already polarized, so there is no half-power step. Just cos² 45° = 0.5, giving 50 W/m². Halving first here would be the slip.',
        },
      },
      {
        solve: {
          title: 'The surprising third filter',
          prompt: 'Unpolarized light of 80 W/m² meets a vertical polarizer, then one at 45°, then one at 90° (crossed with the first). What intensity gets through? Answer in W/m².',
          answer: 10,
          tolerance: 0.3,
          unit: 'W/m²',
          hints: [
            'After the first: 80 ÷ 2 = 40 W/m².',
            'Each next filter is 45° from the last, so × cos² 45° = × 0.5 each time: 40 → 20 → ?',
          ],
          solution: 'First filter: 40 W/m². Second at 45°: 40 × 0.5 = 20. Third at another 45°: 20 × 0.5 = 10 W/m². Without the middle filter, crossed polarizers pass zero.',
          after: 'Adding a filter let light through. A polarizer does not just block, it sets a new direction for the light to wobble in.',
        },
      },
            { say: 'Why does the middle filter help? It turns the light’s direction of wobble, so the last filter finds a part of it along its own axis.' },
      { say: 'Brewster’s angle. Light bouncing off glass or water at one special angle comes back fully polarized, with its wobble parallel to the surface.' },
      {
        say: 'The angle is tan θ_B = n₂ ÷ n₁, measured from the normal. For air to water that is the angle whose tangent is 1.33. Sunglasses exploit this glare.',
        board: {
          title: 'Brewster’s angle',
          lines: [
            'tan θ_B = n₂ ÷ n₁ (from the normal)',
            'Air to water: tan⁻¹ 1.33 = 53.1°',
            'Air to glass (1.5): tan⁻¹ 1.5 = 56.3°',
            'Reflected glare is polarized parallel to the surface',
            'Polarized sunglasses block it',
          ],
        },
      },
      { say: 'Roads and water give most daylight glare, and it is mostly horizontal. That is why polarizers help drivers and anglers see into the water.' },
      {
        check: {
          ask: 'You look at a calm pond so the light reflects at 53° from the normal. Which sunglasses cut the glare best?',
          replies: ['Plain dark lenses', 'Polarizing lenses, axis vertical', 'Polarizing lenses, axis horizontal', 'Mirrored lenses'],
          right: 1,
          why: 'Glare off a flat surface is polarized horizontally. A vertical transmission axis blocks it. That is why polarized sunglasses are made with a vertical axis when worn right side up.',
        },
      },
      { say: 'Coatings. From unit one, t = λ ÷ 4n for a film that cancels one color. Inside the film the wavelength is λ ÷ n, which is why n appears.' },
      {
        say: 'How good? Bare glass (n = 1.5) reflects 4%. MgF₂ with n = 1.38 cuts that to about 1.4% at its design color. It is not the ideal index.',
        board: {
          title: 'Coatings, in numbers',
          lines: [
            't = λ ÷ (4n_film)',
            'MgF₂: n = 1.38, λ = 550 nm → t = 99.6 nm',
            'Ideal film index = √(n_glass) = 1.22 for glass 1.5',
            'Bare glass: R = 4.0% · MgF₂: R ≈ 1.4% at 550 nm',
            'Multiple layers: below 0.5% over a wide band',
          ],
        },
      },
      { say: 'The catch: one layer works at one color and one angle. Other colors and tilted light are only partly canceled, so camera lenses stack layers.' },
      {
        solve: {
          title: 'A coating for orange light',
          prompt: 'A quarter-wave coating of MgF₂, n = 1.38, is designed for 600 nm light. How thick must it be? Answer in nanometers.',
          answer: 109,
          tolerance: 1,
          unit: 'nm',
          hints: [
            't = λ ÷ (4n). Use λ = 600 nm and n = 1.38.',
            '4 × 1.38 = 5.52, and 600 ÷ 5.52 is the thickness.',
          ],
          solution: 't = 600 ÷ (4 × 1.38) = 600 ÷ 5.52 = 108.7 nm, about 109 nm. A film that thin must be deposited in a vacuum chamber, where thickness is monitored as it grows.',
          after: 'Hundreds of times thinner than a hair, yet it changes how much light reaches a camera sensor.',
        },
      },
      { say: 'Keep these three methods on one card. Each is a single line you can check against a sketch or a sanity test.' },
      {
        note: {
          prompt: 'List the one-line method for each: a polarizer chain, Brewster’s angle and a quarter-wave coating.',
          example: 'Chain: halve first, then cos² each step. Brewster: tan θ = n₂/n₁. Coating: t = λ/(4n).',
        },
      },
      { pause: PAUSE },
      { say: 'Unit two is done: you can solve each kind of optics problem and check it. Next, you do what working optical engineers do with these tools.' },
    ],
    recap: [
      'Halve unpolarized light once at the first polarizer, then multiply by cos² for each angle change. Already polarized light is not halved.',
      'A third polarizer between crossed ones lets light through, because each step sets a new direction of wobble.',
      'Brewster’s angle tan θ_B = n₂ ÷ n₁ gives fully polarized reflection, so polarized sunglasses cut glare from water and roads.',
      'A quarter-wave coating has t = λ ÷ 4n. A single layer cuts glass from 4% to about 1.4%, and stacked layers do better.',
    ],
    words: [
      { term: 'analyzer', means: 'the second polarizer in a chain, used to test the light that came from the first' },
      { term: 'Brewster angle', means: 'the incidence angle at which reflected light is completely polarized, tan θ_B = n₂ ÷ n₁' },
      { term: 'quarter-wave coating', means: 'a thin film one quarter of a wavelength thick that cancels a reflection' },
      { term: 'reflectance', means: 'the fraction of incident light a surface reflects, such as 4% for bare glass' },
      { term: 'half-power rule', means: 'unpolarized light loses half its intensity at its first polarizer' },
    ],
    homework: {
      deed: 'Find the Brewster angle of water and note it in a photo log',
      how: '1) Compute the Brewster angle for water: θ_B = tan⁻¹ 1.33 = 53°, from the normal. That is about 37° above the water’s surface.\n2) Put a dark pan of water on a table in daylight (indoors by a window is fine). Use polarized sunglasses and rotate them in front of your eye while looking at the water’s surface.\n3) Look at the surface from a low angle, from a steep angle and near 37° above the surface. Note the angle where the glare nearly disappears with the glasses held upright.\n4) Write the angle you found and compare with 37°. Do not look at the Sun, and do not use a dish with liquids that could spill on electronics.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'opt301-9',
    title: 'Choosing a lens from a data sheet',
    minutes: 13,
    goals: [
      'Pull the specs that matter from a lens data sheet',
      'Check that a lens gives the field of view and detail a job needs',
      'Write a recommendation a client can act on in one read',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. A real request: Dana runs a small warehouse and wants a camera to read barcodes from 200 mm away. Which lens?',
        board: {
          title: 'OPT 301 · Lesson 9: Choosing a lens from a data sheet',
          lines: [
            'Dana’s job: read a 40 mm barcode from 200 mm',
            'Camera sensor: 4.8 mm wide, 1920 pixels across',
            'Narrowest bar on the label: 0.33 mm',
            'Which focal length and f-number?',
          ],
        },
      },
      { say: 'Lens makers publish a data sheet for every lens. Engineers read it like a menu. Most of them list the same dozen items, and only a few matter here.' },
      {
        say: 'Focal length sets how much of the scene you see. The f-number sets light and blur. The image circle must be big enough to cover the sensor.',
        board: {
          title: 'What to pull from a data sheet',
          lines: [
            'Focal length f (mm) and the f-number range',
            'Image circle: must cover the whole sensor',
            'Mount: C-mount, M12 and so on must fit the camera',
            'Working distance: how far from the object it focuses',
            'Distortion and resolution (MTF) curves, if given',
          ],
        },
      },
      { say: 'Step one is field of view. At working distance d_o the lens makes an image m times the object, where m = f ÷ (d_o − f).' },
      {
        say: 'The sensor is 4.8 mm wide and holds the whole image. So the scene it sees is the sensor width divided by m. Try a 16 mm lens at 200 mm.',
        board: {
          title: 'Field of view, worked',
          lines: [
            'm = f ÷ (d_o − f) = 16 ÷ 184 = 0.0870',
            'Field width = sensor width ÷ m = 4.8 ÷ 0.0870',
            'Field width = 55.2 mm',
            'A 40 mm barcode fits with room to spare',
          ],
        },
      },
      { say: 'Step two is detail. 55.2 mm over 1920 pixels is 0.029 mm on the label per pixel. The narrowest bar is 0.33 mm, so it covers about 11 pixels.' },
      { say: 'A rule of thumb: a reader wants at least two or three pixels across the narrowest bar. Eleven is comfortable, so this lens passes.' },
      {
        check: {
          ask: 'A lens’s image circle is 4 mm across, but the sensor’s diagonal is 6 mm. What will the camera show?',
          replies: ['A sharper picture', 'Dark corners where the circle runs out', 'A wider field of view', 'Nothing unusual'],
          right: 1,
          why: 'The lens only lights a circle 4 mm across. The sensor’s corners lie outside it, so they go dark. Always check that the image circle covers the sensor diagonal.',
        },
      },
      {
        say: 'Step three is blur. Even a perfect lens makes a diffraction blur of radius about 1.22 × λ × N. At f/4 and 550 nm, that is 2.7 micrometers.',
        board: {
          title: 'Diffraction against the pixel',
          lines: [
            'Pixel size here: 4.8 mm ÷ 1920 = 2.5 μm',
            'Blur radius ≈ 1.22 × λ × N, λ = 0.55 μm',
            'f/4: 2.7 μm · f/5.6: 3.8 μm · f/8: 5.4 μm',
            'Stop down too far and diffraction beats the pixel',
          ],
        },
      },
      { say: 'But a wider aperture gives less depth of field, the range of distances that stay sharp. Boxes on a conveyor vary, so Dana needs some depth.' },
      {
        say: 'That is a trade-off, and trade-offs are the job. Here f/4 to f/5.6 is a fair compromise. Put candidate lenses in a spreadsheet and compare.',
      },
      {
        check: {
          ask: 'With 2.5 μm pixels, you stop a lens down to f/16 to gain depth of field. What is the likely cost?',
          replies: ['The image gets darker only', 'Diffraction blur becomes larger than a pixel', 'The field of view doubles', 'The focal length changes'],
          right: 1,
          why: 'At f/16 the blur radius is about 1.22 × 0.55 × 16 = 10.7 μm, over four pixels wide. The image softens. Small pixels need low f-numbers.',
        },
      },
      {
        solve: {
          title: 'Field of view check',
          prompt: 'Dana’s sensor is 4.8 mm wide. A stock 16 mm lens works at 200 mm. Using m = f ÷ (d_o − f), how wide is the scene it sees? Answer in millimeters.',
          answer: 55.2,
          tolerance: 0.6,
          unit: 'mm',
          hints: [
            'm = 16 ÷ (200 − 16) = 16 ÷ 184.',
            'm = 0.0870. Field width = 4.8 mm ÷ 0.0870.',
          ],
          solution: 'm = 16 ÷ 184 = 0.0870. Field width = 4.8 ÷ 0.0870 = 55.2 mm. A 40 mm barcode fits with margin, but not with room for a box that sits off to one side by 8 mm or more.',
          after: 'That 55 mm goes straight into the recommendation. Clients want the number that answers their question.',
        },
      },
      { say: 'Now the part employers notice. Dana is not an optics person. Lead with the recommendation, then two or three numbers.' },
      {
        code: {
          kind: 'write',
          title: 'The recommendation',
          prompt: 'Rewrite this email so the first sentence recommends the 16 mm lens at f/4. Then give the field width (55 mm) and the pixels across the narrowest bar (11). Keep it under 120 words.',
          starter: 'Hi Dana, I looked at a lot of lenses and there are many choices with different focal lengths and apertures and mounts, and some are expensive. After a lot of math I think the 16 mm lens might work for your barcodes. It sees about 55 mm at 200 mm and the narrowest bar is about 11 pixels wide, and f/4 keeps the blur near one pixel. Let me know what you think!',
          tests: [
            { name: 'the first sentence recommends the 16 mm lens', uses: '^[^.!?]*16 ?mm', flags: 'i' },
            { name: 'gives the field width, 55 mm', uses: '55 ?mm' },
            { name: 'gives the aperture, f/4', uses: 'f/4' },
            { name: 'gives the pixels across the bar, 11', uses: '\\b11\\b' },
            { name: 'drops the vague "I think"', lacks: 'I think|might work', flags: 'i' },
            { name: 'three to seven sentences', sentences: [3, 7] },
            { name: 'under 120 words', words: [30, 120] },
          ],
          hints: [
            'Start with the answer: "Dana, I recommend the 16 mm lens at f/4."',
            'Give each number its own short sentence: the field width, then the pixels across the bar.',
            'End with the one decision you need from her, such as confirming the camera’s mount.',
          ],
          solution: 'Dana, I recommend the 16 mm lens at f/4 for the barcode camera. At 200 mm it sees a field 55 mm wide, so a 40 mm barcode fits with room to spare. The narrowest bar spans about 11 pixels, which is plenty for reliable reading. At f/4 the diffraction blur is about one pixel, so do not stop down past f/5.6. Please confirm the camera’s mount before we order.',
          review: 'A strong answer opens with the recommendation (the 16 mm lens at f/4), then gives the field width, the pixels across the narrowest bar and the aperture limit, each in plain words. It drops the hedging, stays short and ends with one clear ask.',
          after: 'That email can be read in twenty seconds and acted on. That is the whole skill: the answer first, then the numbers.',
        },
      },
      {
        note: {
          prompt: 'Write the five specs you would pull from any lens data sheet and why each matters.',
          example: 'Focal length (field), f-number (light, blur), image circle (covers the sensor), mount (fits), distortion (straight lines).',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson: a different kind of job, where the mistake is not a blurry photo. It is a laser, and a person’s eyes.' },
    ],
    recap: [
      'Read a data sheet for focal length, f-number, image circle, mount and working distance. Match each to the job.',
      'Field of view: m = f ÷ (d_o − f), and the scene width is the sensor width ÷ m. Then check pixels across the smallest detail.',
      'Diffraction blur is about 1.22 λN. Keep it near the pixel size, and trade it against depth of field.',
      'A recommendation puts the answer first, then two or three numbers, then the one thing you need from the client.',
    ],
    words: [
      { term: 'data sheet', means: 'the maker’s document listing a part’s specs and curves' },
      { term: 'image circle', means: 'the circle of image a lens makes; it must cover the whole sensor' },
      { term: 'working distance', means: 'the distance from the lens to the object when it is in focus' },
      { term: 'depth of field', means: 'the range of distances that stay acceptably sharp' },
      { term: 'MTF', means: 'modulation transfer function, a curve showing how much contrast a lens keeps at each detail size' },
      { term: 'C-mount', means: 'a standard screw thread that attaches lenses to many industrial cameras' },
    ],
    homework: {
      deed: 'Read one real lens data sheet and write a three-line recommendation',
      how: '1) Search for a data sheet (PDF) of any camera or machine-vision lens on a maker’s website. Write down its focal length, f-number range, image circle and mount.\n2) In a spreadsheet, compute the scene width at 500 mm: m = f ÷ (500 − f), width = 6 mm ÷ m (assume a 6 mm sensor).\n3) Compute the diffraction blur radius at its largest and smallest apertures: 1.22 × 0.55 μm × N.\n4) Write three lines saying what job this lens suits and one limit, as if to a client. Save the sheet and the note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'opt301-10',
    title: 'Laser safety on a working bench',
    minutes: 13,
    goals: [
      'Name the laser hazard classes and what each means for the eye',
      'Rank safety controls and read goggle ratings',
      'Write a short briefing a new technician can follow',
    ],
    steps: [
      {
        say: 'Here is a real request. Jo manages a lab and is adding a 50 mW green laser to the bench. New students start Monday. Jo asks you for a safety briefing.',
        board: {
          title: 'OPT 301 · Lesson 10: Laser safety on a working bench',
          lines: [
            'The case: a 50 mW green laser, 532 nm',
            'Hazard classes: 1, 2, 3R, 3B, 4',
            'Controls, strongest first',
            'Goggles: what the rating means',
          ],
        },
      },
      { say: 'Why the care? A laser puts all its power into a tiny spot. The eye focuses it even tighter on the retina, and damage can be permanent and painless.' },
      {
        say: 'Lasers are sorted into classes by how hazardous the beam is. In visible light, 1 mW or less is Class 2, rated safe by the blink reflex.',
        board: {
          title: 'Laser hazard classes (visible light)',
          lines: [
            'Class 1: safe in normal use, often fully enclosed',
            'Class 2: up to 1 mW, the blink reflex protects the eye',
            'Class 3R: up to 5 mW, low risk if handled carefully',
            'Class 3B: 5 to 500 mW, direct beam can injure the eye',
            'Class 4: over 500 mW, burns skin, a fire hazard',
          ],
        },
      },
      { say: 'Our 50 mW green laser is Class 3B. The direct beam, and even a shiny reflection of it, can injure an eye faster than you can blink.' },
      { say: 'Three things make a bench dangerous: a beam you cannot see, a reflection you did not expect, and a person who was never told.' },
      { say: 'The rules come from standards. In the U.S. the workplace guide is ANSI Z136.1, and the FDA regulates how products are made. Elsewhere: IEC 60825-1.' },
      { say: 'Two more terms. The MPE, maximum permissible exposure, is the most light an eye can take safely. The hazard zone is where a beam can exceed it.' },
      {
        say: 'Labs with Class 3B or 4 lasers normally name a laser safety officer. Always follow your own institution’s rules first. Now the order of controls.',
        board: {
          title: 'Controls, strongest first',
          lines: [
            '1. Engineering: enclose the beam, interlocks, beam stops',
            '2. Administrative: training, signs, written procedures',
            '3. Protective gear: goggles, the last line of defense',
            'Keep the beam below eye level and in the plane of the table',
            'Remove watches, rings and shiny tools near the beam',
          ],
        },
      },
      {
        check: {
          ask: 'A 3 mW red laser pointer appears in the lab. Which class is it, if its label is honest?',
          replies: ['Class 1', 'Class 2', 'Class 3R', 'Class 4'],
          right: 2,
          why: 'Visible light between 1 and 5 mW is Class 3R. Class 2 stops at 1 mW. Some cheap pointers are stronger than their labels say, so treat an unlabeled one as dangerous.',
        },
      },
      { say: 'Goggles are the last defense, but they matter. A goggle’s rating is its optical density, OD. Each step of OD cuts the power by a factor of ten.' },
      {
        say: 'The rating applies only to the wavelengths printed on the goggles. Goggles marked for 808 nm do nothing for a 532 nm beam. Match the wavelength.',
        board: {
          title: 'Reading goggle ratings',
          lines: [
            'Transmitted power = beam power ÷ 10^OD',
            '50 mW through OD 3 goggles: 0.05 mW',
            'Match the printed wavelength to your laser',
            'Cheap green pointers can leak invisible infrared',
          ],
        },
      },
      {
        check: {
          ask: 'Which control should come first in the lab’s plan for the new laser?',
          replies: ['Goggles for everyone', 'A warning sign on the door only', 'An enclosed beam path with an interlocked door', 'A reminder email'],
          right: 2,
          why: 'Engineering controls come first, because they work even when a person forgets. Enclosing the beam means most people are never exposed. Goggles are the last line, not the first.',
        },
      },
      {
        lab: {
          title: 'A safe start at the laser bench',
          at: 2,
          intro: 'Come to the laser bench. Priya runs the safety check on the new laser with you before anyone switches it on.',
          steps: [
            {
              do: 'Read the laser’s label and the goggles’ marking',
              see: 'The laser says 532 nm, up to 50 mW, Class 3B. The goggles say 532 nm, OD 4 and a marking for 1064 nm too. The wavelengths match.',
            },
            {
              do: 'Close the bench’s door and test the interlock',
              see: 'With the door open the laser’s shutter stays shut. Closing the door releases it. Reaching the beam now takes a deliberate bypass.',
            },
            {
              do: 'Check the beam path with a card at table height',
              ask: 'The beam must stay at table height. Where should you keep your eyes while you align?',
              replies: ['At the beam’s height to see it better', 'Well above or below the beam’s plane', 'Right behind the first mirror'],
              right: 1,
              why: 'Keep your head out of the beam’s plane, and never look along the beam. Use a viewing card or camera. Stray reflections travel in the plane, and your eyes should not.',
            },
          ],
          record: 'In your own words: why does an interlocked enclosure protect better than a warning sign?',
          after: 'An engineered control protects the forgetful, the tired and the new. A warning sign only protects the careful.',
        },
      },
      {
        solve: {
          title: 'What gets through the goggles',
          prompt: 'A 50 mW beam hits goggles rated OD 3 at its wavelength. How much power gets through? Answer in milliwatts.',
          answer: 0.05,
          tolerance: 0.005,
          unit: 'mW',
          hints: [
            'Each OD step divides the power by 10. OD 3 means divide by 10³ = 1000.',
            '50 mW ÷ 1000 is the transmitted power.',
          ],
          solution: 'Transmitted power = 50 mW ÷ 10³ = 0.05 mW. That is far less than the 1 mW of a Class 2 pointer, so the goggles bring the beam far below a Class 2 pointer at that wavelength. In real work the laser safety officer picks the required OD from the MPE for the exact beam and exposure time; this division is the check on their number.',
          after: 'OD is a logarithm. Every added step is another factor of ten, which is why a rating of 4 is much better than 3.',
        },
      },
      {
        note: {
          prompt: 'Write three rules you would put first in Jo’s briefing for the new students.',
          example: 'Beam stays below eye level and enclosed. Goggles match the wavelength. Report any stray reflection and any unlabeled laser to the officer.',
        },
      },
      { say: 'Your briefing should be one page, with the rules in order and the reason beside each. Students follow rules they understand.' },
      { pause: PAUSE },
      { say: 'Safe work leads to good data. Next we measure carefully and report a number honestly, with its uncertainty.' },
    ],
    recap: [
      'Laser classes in visible light: 2 up to 1 mW, 3R to 5 mW, 3B to 500 mW, 4 above. Class 3B and 4 can injure the eye.',
      'Controls in order: engineering first (enclosures, interlocks), then procedures and training, then goggles.',
      'Goggle OD divides the power by 10 per step, and only at the wavelengths printed on them.',
      'Reflections are as hazardous as the beam: keep it below eye level, remove shiny jewelry and report anything unlabeled.',
    ],
    words: [
      { term: 'laser class', means: 'a rating of how hazardous a laser beam is, from 1 (safe) to 4 (most hazardous)' },
      { term: 'optical density', means: 'OD, goggle rating where transmitted power = power ÷ 10^OD at a given wavelength' },
      { term: 'interlock', means: 'a switch that shuts the beam when a door or cover is opened' },
      { term: 'engineering control', means: 'a safety measure built into the setup, such as an enclosure' },
      { term: 'laser safety officer', means: 'the person responsible for laser safety in a workplace with strong lasers' },
      { term: 'blink reflex', means: 'the quick closing of the eyelid, which protects the eye from bright visible light' },
    ],
    homework: {
      deed: 'Write a one-page laser safety briefing for a Class 3B laser',
      how: '1) Imagine a new 50 mW green laser on a bench. Do not buy or use one.\n2) Write a page for new students with six numbered rules in order of importance (controls first, then gear). Give a one-line reason for each.\n3) Include the class, the wavelength and a goggle rating that would bring a 50 mW beam under 1 mW (a rule-of-thumb check). Say that the real rating must come from the laser safety officer.\n4) Read the Laser Institute of America’s public safety pages to check your rules, and mark any you would change. Save the page.',
      link: 'https://www.lia.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'opt301-11',
    title: 'Measuring wavelength and reporting the uncertainty',
    minutes: 13,
    goals: [
      'Keep a lab record that someone else could repeat',
      'Find a mean, a standard error and a rounded result in a spreadsheet',
      'Tell random scatter from a systematic error',
    ],
    steps: [
      {
        say: 'A new case. Your advisor hands you an unlabeled red laser diode and asks its wavelength. A bare number is not an answer: give its uncertainty too.',
        board: {
          title: 'OPT 301 · Lesson 11: Measuring wavelength and reporting the uncertainty',
          lines: [
            'The case: an unlabeled red laser diode',
            'Keep a notebook that others can repeat',
            'Mean, scatter and standard error',
            'Report: value ± uncertainty, with the units',
          ],
        },
      },
      {
        say: 'First the notebook. Write the date, a sketch of the setup, and every number with its unit. Never erase one: cross it out and say why.',
        board: {
          title: 'A repeatable lab record',
          lines: [
            'Date, goal and a sketch of the setup',
            'Grating: 600 lines/mm. Wall distance L = 1.000 m',
            'Raw readings with units, in a table',
            'Anything that went wrong or changed',
          ],
        },
      },
      { say: 'Back to the grating from lesson 7. You aim the beam at a wall 1.000 m away, then measure how far the first-order spot is from the central dot.' },
      { say: 'You get five readings, with the beam re-aimed each time: 0.4175, 0.4190, 0.4180, 0.4185 and 0.4170 meters. They do not match, and they should not.' },
      {
        say: 'That scatter is random: an eye placing a ruler, a beam that wanders. Convert each with λ = d sin θ, then find the mean and the spread.',
        board: {
          title: 'Five readings, five wavelengths',
          lines: [
            'tan θ = y ÷ L, λ = d sin θ, d = 1667 nm',
            'λ: 642.1, 644.1, 642.8, 643.4, 641.5 nm',
            'Mean = 642.8 nm',
            'Standard deviation s = 1.0 nm',
            'Standard error = s ÷ √5 = 0.5 nm',
          ],
        },
      },
      { say: 'Look at the five values: all within about three nanometers of each other. The measurement is repeatable, and that is the first thing to show.' },
      { say: 'Standard deviation: how scattered single readings are. Standard error: how well you know the mean. It shrinks as you take more readings.' },
      { say: 'In Excel or Google Sheets use AVERAGE for the mean and STDEV.S for the spread. Divide STDEV.S by the square root of COUNT for the standard error.' },
      {
        check: {
          ask: 'Five readings of a wavelength have a standard deviation of 1.0 nm. What is the standard error of their mean?',
          replies: ['5.0 nm', '1.0 nm', '0.45 nm', '0.04 nm'],
          right: 2,
          why: 'Standard error = s ÷ √N = 1.0 ÷ √5 = 0.45 nm. Taking the mean of five readings makes you about 2.2 times more certain than one reading.',
        },
      },
      {
        say: 'Rounding. Keep one or two digits of uncertainty, then round the value to the same decimal place. So 642.77 ± 0.46 becomes 642.8 ± 0.5 nm.',
        board: {
          title: 'Reporting a result',
          lines: [
            'Round the uncertainty to one or two digits',
            'Match the value to the same decimal place',
            '642.77 ± 0.46 → 642.8 ± 0.5 nm',
            'Always give the unit, and say what the ± means',
          ],
        },
      },
      { say: 'Also say where the number came from: how many readings, what the ± means and what you did not calibrate. A reader needs that to trust it.' },
      {
        say: 'Random scatter averages away. A systematic error does not: if the grating’s spacing is off by 1%, every reading is off the same way.',
      },
      {
        check: {
          ask: 'Taking 100 readings instead of 5 shrinks the standard error. What error does it NOT fix?',
          replies: ['Random reading scatter', 'A grating whose true line spacing is 1% off', 'A beam that wanders slightly', 'The ruler’s reading by eye'],
          right: 1,
          why: 'Averaging beats random scatter, but a wrong grating spacing pushes every reading the same way. A systematic error needs a calibration, such as checking against a known laser line.',
        },
      },
      {
        lab: {
          title: 'Take five readings and see the scatter',
          at: 2,
          intro: 'At the laser bench the grating and the wall target are set up. Your task is five honest readings and a table.',
          steps: [
            {
              do: 'Aim the beam, mark the first-order spot, read its distance',
              see: 'The spot sits near 0.418 m from center. Your reading is 0.4175 m. You write it down with its unit.',
            },
            {
              do: 'Re-aim the beam and read again, four more times',
              see: 'Your readings run 0.4170 to 0.4190 m. None is a mistake. Each differs by a millimeter or two, because a spot has a fuzzy edge.',
            },
            {
              do: 'Decide what to report',
              ask: 'Which statement is the honest way to give the wavelength?',
              replies: ['644.1 nm, the biggest reading', '643 nm, no uncertainty needed', '642.8 ± 0.5 nm, mean ± standard error of five readings'],
              right: 2,
              why: 'The mean uses all five readings, and the standard error tells the reader how well it is known. A single number with no uncertainty cannot be checked or compared.',
            },
          ],
          record: 'In your own words: what is the difference between the scatter of your readings and the grating-spacing error?',
          after: 'Your uncertainty tells the next person whether your value agrees with theirs. That is what makes a number usable.',
        },
      },
      {
        solve: {
          title: 'The mean wavelength',
          prompt: 'Five wavelength values in nanometers: 642.1, 644.1, 642.8, 643.4 and 641.5. What is their mean? Answer in nanometers.',
          answer: 642.8,
          tolerance: 0.1,
          unit: 'nm',
          hints: [
            'Add all five: 642.1 + 644.1 + 642.8 + 643.4 + 641.5.',
            'The sum is 3213.9. Divide by 5.',
          ],
          solution: 'Sum = 3213.9 nm. Mean = 3213.9 ÷ 5 = 642.78 nm, which rounds to 642.8 nm. That is what AVERAGE gives in a spreadsheet.',
          after: 'Now you know the mean. The report is not finished until the uncertainty goes beside it.',
        },
      },
      {
        note: {
          prompt: 'Write the sentence you would send your advisor reporting the diode’s wavelength.',
          example: 'The diode’s wavelength is 642.8 ± 0.5 nm (mean ± standard error, n = 5); grating spacing not independently calibrated.',
        },
      },
      { pause: PAUSE },
      { say: 'A number with its uncertainty and its caveat is what a colleague can trust. Next lesson: a client wants to cut glare, and you must specify the fix.' },
    ],
    recap: [
      'Keep a record someone could repeat: the date, a sketch, the setup, raw readings with units and anything that changed.',
      'Mean, standard deviation and standard error s ÷ √N come from AVERAGE, STDEV.S and COUNT in a spreadsheet.',
      'Round the uncertainty to one or two digits, then match the value: 642.8 ± 0.5 nm. Give the unit.',
      'Averaging beats random scatter but not a systematic error. Name the biggest one you did not remove.',
    ],
    words: [
      { term: 'uncertainty', means: 'the range around a measured value in which the true value probably lies' },
      { term: 'standard deviation', means: 'the typical scatter of single readings about their mean' },
      { term: 'standard error', means: 'the standard deviation divided by √N, how well the mean is known' },
      { term: 'random error', means: 'scatter from reading to reading that averages away' },
      { term: 'systematic error', means: 'an error that pushes every reading the same way, such as a wrong calibration' },
      { term: 'lab notebook', means: 'the dated record of setup, raw data and changes that lets others repeat a measurement' },
    ],
    homework: {
      deed: 'Measure a focal length five times and report it with its uncertainty',
      how: '1) Take a magnifier or reading glasses. Make a table in a spreadsheet with columns: trial, lens-to-paper distance in cm.\n2) Focus a far window on a sheet of paper. Measure the distance from lens to paper with a ruler. Move the paper away and focus again for each trial. Take five readings.\n3) Use AVERAGE, STDEV.S and STDEV.S ÷ SQRT(COUNT) to find the mean, the standard deviation and the standard error.\n4) Write the result as f = mean ± standard error cm, and one sentence about a systematic error you did not remove. Save the sheet.\n5) Never point the lens at the Sun: it can burn the paper and hurt your eyes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'opt301-12',
    title: 'Specifying coatings and polarizers for a client',
    minutes: 13,
    goals: [
      'Compare anti-reflection coatings, matte surfaces and polarizers',
      'Estimate how much light a coating saves through several surfaces',
      'Write a recommendation that names the trade-offs',
    ],
    steps: [
      {
        say: 'Our last job case. Mira builds outdoor kiosks. Customers say the screen washes out in sunlight, and she asks what to put on the glass.',
        board: {
          title: 'OPT 301 · Lesson 12: Specifying coatings and polarizers for a client',
          lines: [
            'The case: a kiosk screen washed out by glare',
            'Three fixes: AR coating, matte surface, polarizer',
            'How much light each surface costs',
            'What to ask a supplier for',
          ],
        },
      },
      { say: 'The glare is mostly reflection. Bare glass bounces about 4% of the light off each surface, and on a sunny day that outshines a dim screen.' },
      {
        say: 'There are three common fixes. An anti-reflection coating cancels the reflection. A matte etch scatters it. A polarizer filters light by direction.',
        board: {
          title: 'Three fixes compared',
          lines: [
            'AR coating: keeps the picture sharp, can scratch',
            'Matte or etched: cheap and rugged, softens the picture',
            'Polarizer: removes some glare, has side effects',
            'Choose by the job, not by the name',
          ],
        },
      },
      { say: 'Each fix has a cost. A matte surface scatters glare into a haze but also scatters the screen’s image a little. An AR coating keeps it crisp.' },
      {
        say: 'Count surfaces. A piece of cover glass has two. Bare, it reflects about 8% in all. A multilayer coating on both sides can cut this to about 1%.',
        board: {
          title: 'Surfaces add up',
          lines: [
            'Bare glass: 4% lost per surface → 0.96 left each',
            '2 surfaces: 0.96² = 92% passes',
            'Coated at 0.5% each: 0.995² = 99% passes',
            'A camera lens with 8 bare surfaces: 0.96⁸ = 72%',
            'Coated at 0.5% each: 0.995⁸ = 96%',
          ],
        },
      },
      { say: 'Ghosts matter too. Light bouncing between bare lens surfaces makes faint extra images and lowers contrast, and coatings cure that as well.' },
      {
        check: {
          ask: 'A telephoto lens has 12 air-to-glass surfaces. Each coated surface passes 99.5%. Roughly how much light gets through?',
          replies: ['About 99%', 'About 94%', 'About 60%', 'About 50%'],
          right: 1,
          why: '0.995¹² = 0.941, so about 94%. A small loss per surface multiplies across a dozen surfaces. Uncoated, the same lens would pass only about 61%.',
        },
      },
      { say: 'Now the supplier’s side. A coating spec sheet gives a reflectance curve: percent reflected at each wavelength. Ask for the average over your band.' },
      {
        say: 'Also ask the angle. A coating tuned for light hitting straight on does worse at 45°. A kiosk’s viewers sit at angles, so the curve at 45° matters too.',
        board: {
          title: 'What to ask the supplier',
          lines: [
            'Reflectance curve over 450 to 650 nm, average and worst',
            'The angle of incidence: 0° and 45°',
            'Durability tests: tape pull, abrasion, humidity',
            'Cost per piece and the lead time',
          ],
        },
      },
      { say: 'A polarizer helps against glare from flat surfaces, but it has a trap. Liquid crystal screens already emit polarized light.' },
      {
        check: {
          ask: 'A customer wearing polarized sunglasses turns their head and the kiosk’s LCD screen goes dark. What is the cause?',
          replies: ['The coating failed', 'The screen’s light is polarized and the glasses’ axis is crossed with it', 'The sunglasses are broken', 'Diffraction in the glass'],
          right: 1,
          why: 'An LCD emits light polarized in one direction. Polarized sunglasses crossed with it block the light, as in lesson 8. A kiosk used with sunglasses should not rely on a polarizer alone.',
        },
      },
      {
        lab: {
          title: 'Coated glass and a polarized screen',
          at: 0,
          intro: 'At the demonstration table are two glass plates, one bare, one coated, a lamp, an LCD screen and a polarizing sheet.',
          steps: [
            {
              do: 'Hold each plate so the lamp reflects in it',
              see: 'The bare plate throws back a bright lamp image. The coated plate’s reflection is much dimmer and faintly purple, because the coating fits green best.',
            },
            {
              do: 'Tilt the coated plate sharply',
              see: 'The purple turns blue and the reflection grows stronger. The coating is tuned for straight-on light and does worse at an angle.',
            },
            {
              do: 'Rotate the polarizing sheet in front of the LCD screen',
              ask: 'What do you expect as you turn the sheet a full turn?',
              replies: ['The screen stays the same', 'It goes dark twice in one full turn', 'It brightens once only'],
              right: 1,
              why: 'Malus’s law: I = I₀ cos² θ. The sheet is dark when crossed with the screen’s axis, which happens twice in a full turn, 180° apart, with bright views between.',
            },
          ],
          record: 'In your own words: why did the coating look purple and why did the color change when you tilted it?',
          after: 'Those two observations are the full story: the coating is tuned for one color and one angle, and a polarizer has side effects.',
        },
      },
      {
        solve: {
          title: 'How much light gets through?',
          prompt: 'A camera lens has 8 bare air-to-glass surfaces, each passing 96% of the light. What percent of the light gets through all eight? Answer in percent.',
          answer: 72,
          tolerance: 1,
          unit: '%',
          hints: [
            'Each surface multiplies the light by 0.96. Eight of them: 0.96⁸.',
            '0.96² = 0.9216, 0.96⁴ = 0.8493, so 0.96⁸ is about 0.72.',
          ],
          solution: '0.96⁸ = 0.721. About 72% gets through. With coatings at 0.5% each, 0.995⁸ = 0.961, so about 96%. That gain is why every serious lens is coated.',
          after: 'Bare lenses were once a real problem. Before coatings, complex lenses were dim and full of ghost images.',
        },
      },
      { say: 'Be honest about cost, too. Coatings add money per piece, so say what the gain is worth, in light, in contrast or in happier customers.' },
      { say: 'Last piece: the recommendation. Mira needs a decision and a reason. Name the best fix and the one trap she must avoid.' },
      {
        code: {
          kind: 'write',
          title: 'The recommendation to Mira',
          prompt: 'Rewrite this so the first sentence recommends an anti-reflection coating on the cover glass. Give the percentage lost per bare surface (4%). Warn about polarized sunglasses. Keep it under 120 words.',
          starter: 'Hi Mira, thanks for sending the photos. I looked at several ways to deal with the glare and there are pros and cons to each of them. A matte etch is cheap but softens the picture, and a polarizer helps but has some problems. I guess a coating might be best. Let me know if you want more detail!',
          tests: [
            { name: 'the first sentence recommends the anti-reflection coating', uses: '^[^.!?]*(anti-reflection|\\bAR\\b)', flags: 'i' },
            { name: 'gives the 4% lost per bare surface', uses: '4 ?%' },
            { name: 'warns about polarized sunglasses', uses: 'polari[sz]ed' },
            { name: 'drops the vague "I guess"', lacks: 'I guess|might be', flags: 'i' },
            { name: 'three to seven sentences', sentences: [3, 7] },
            { name: 'under 120 words', words: [30, 120] },
          ],
          hints: [
            'Lead with the decision: "Mira, I recommend an anti-reflection coating on both sides of the cover glass."',
            'Give her the number that explains why: bare glass loses about 4% per surface.',
            'Add the trap: customers in polarized sunglasses can see an LCD go dark.',
          ],
          solution: 'Mira, I recommend an anti-reflection coating on both sides of the kiosk’s cover glass. Bare glass reflects about 4% of the light per surface, so roughly 8% of the bright scene bounces back at your customers. A good multilayer coating cuts that to about 1% and keeps the picture sharp. Avoid relying on a polarizer, because customers wearing polarized sunglasses may see the screen go dark. Please ask suppliers for the reflectance curve at 45° as well as straight on.',
          review: 'A strong answer opens with the recommendation, an anti-reflection coating on the cover glass, then gives the 4% per surface that explains the problem, names the polarized-sunglasses trap, and ends with a clear request. It is short and free of hedging.',
          after: 'Decision, reason, trap, next step. That four-part shape works for almost any recommendation you will write.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is an anti-reflection coating usually better than a matte surface for a screen?',
          look: ['sharp', 'scatter', 'reflection', 'picture', 'cancel', 'haze'],
          model: 'A coating cancels reflected light by interference and keeps the picture sharp. A matte surface scatters light in every direction, including the screen’s own image, so glare becomes haze but the picture softens.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the job unit. In the last unit you carry one project from plan to finished report, built from what you have practiced.' },
    ],
    recap: [
      'Bare glass loses about 4% per surface. Surfaces multiply: 8 bare surfaces pass about 72%, but coated ones pass about 96%.',
      'AR coatings keep the picture sharp, matte surfaces trade sharpness for ruggedness, and polarizers have side effects.',
      'Ask the supplier for the reflectance curve over your band and angles, plus durability tests, cost and lead time.',
      'An LCD emits polarized light, so polarized sunglasses can black it out. Test your design with the people who use it.',
    ],
    words: [
      { term: 'anti-reflection coating', means: 'a thin film or stack that cancels reflected light and passes more of it' },
      { term: 'reflectance curve', means: 'a graph of the percent of light a surface reflects at each wavelength' },
      { term: 'angle of incidence', means: 'the angle between the light and the normal; coatings often work worse at larger angles' },
      { term: 'matte surface', means: 'a rough or etched surface that scatters light instead of mirroring it' },
      { term: 'ghost image', means: 'a faint extra image made by light bouncing between lens surfaces' },
    ],
    homework: {
      deed: 'Test a screen with polarized sunglasses and write a short recommendation',
      how: '1) Find polarized sunglasses (any pair) and a laptop, phone or monitor screen. Do not look at the Sun with them.\n2) Hold them in front of the screen and rotate them slowly. Note the angle where it goes darkest and whether it goes dark twice in a full turn.\n3) Tilt the phone or laptop to the side and repeat. Write down what changes.\n4) Write a five-sentence recommendation to an imaginary kiosk owner: the decision first, then the reason, the trap and one question to ask a supplier. Save your notes and the message.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'opt301-13',
    title: 'Project: plan a telescope you can build and test',
    minutes: 13,
    goals: [
      'Turn lens powers in diopters into focal lengths and a predicted magnification',
      'Write a plan page with specs, predictions and a way to test them',
      'Name the safety rule for any telescope project',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four sittings you build a two-lens telescope from cheap parts, test it against your predictions and write it up.',
        board: {
          title: 'OPT 301 · Lesson 13: Project: plan a telescope you can build and test',
          lines: [
            'Project: a two-lens telescope from reading glasses',
            'Lesson 13: plan it · 14: build it · 15: check and improve',
            'Lesson 16: finish and show it',
            'You keep the telescope and the report',
          ],
        },
      },
      { say: 'Why this project? It uses everything so far: the lens equation, magnification, aperture, aberrations and honest measurement. And it is yours to keep.' },
      {
        say: 'First, safety. Never point this telescope, or any lens, at the Sun. Focused sunlight burns an eye instantly. Use it by day on buildings and trees.',
        board: {
          title: 'The parts and the one rule',
          lines: [
            'Objective: one pair of +2.0 D reading glasses',
            'Eyepiece: one 5× magnifier from a dollar or drug store',
            'Two cardboard tubes or rolled poster board, tape, ruler',
            'Never look at the Sun through it. Ever.',
          ],
        },
      },
      { say: 'The objective is the long, weak lens. Reading glasses of +2.0 D have a focal length of 1 ÷ 2.0 = 0.50 m. That is 50 cm.' },
      { say: 'The eyepiece is the short, strong lens. A magnifier marked 5× has f near 25 cm ÷ 5 = 5 cm, since 25 cm is the standard viewing distance.' },
      {
        say: 'Now predict. Magnification is M = f_objective ÷ f_eyepiece. Here that is 50 ÷ 5 = 10. The lenses sit f_objective + f_eyepiece = 55 cm apart.',
        board: {
          title: 'Predictions from the specs',
          lines: [
            'f_objective = 1 ÷ 2.0 D = 50 cm',
            'f_eyepiece ≈ 25 cm ÷ 5 = 5 cm',
            'M = 50 ÷ 5 = 10×',
            'Tube length ≈ 50 + 5 = 55 cm',
            'Exit pupil = D ÷ M (D about 45 mm: 4.5 mm)',
          ],
        },
      },
      {
        check: {
          ask: 'You buy reading glasses marked +1.0 D for the objective. What is its focal length?',
          replies: ['10 cm', '50 cm', '100 cm', '1 cm'],
          right: 2,
          why: 'f = 1 ÷ P = 1 ÷ 1.0 D = 1.0 m = 100 cm. A weaker lens has a longer focal length, and that makes a longer, higher-power telescope with the same eyepiece.',
        },
      },
      { say: 'Expect flaws and write them down in advance: color fringes, an upside-down image and blurry edges. You learned why in lesson 2.' },
      {
        check: {
          ask: 'Which lens should be the eyepiece, the one near your eye?',
          replies: ['The one with the longer focal length', 'The one with the shorter focal length', 'Either one gives the same result', 'Whichever is bigger'],
          right: 1,
          why: 'M = f_objective ÷ f_eyepiece, so the eyepiece must be the short focal length lens. Swapping them would give a magnification of 0.1, a telescope that makes things smaller.',
        },
      },
      { say: 'A plan has a test. The brick method: look at a distant brick wall with one eye through the telescope and the other eye bare.' },
      { say: 'Your brain overlays the two views. Count how many real bricks fit across one magnified brick. That ratio is your measured magnification.' },
      {
        say: 'Decide what counts as success before you build. For example: a measured magnification within 20% of prediction, which here means between 8× and 12×.',
        board: {
          title: 'Your plan page',
          lines: [
            'Goal: what you will build, in one sentence',
            'Parts and specs, with the predictions above',
            'The test: the brick method, three trials',
            'Success: measured M within 20% of the prediction',
            'Risks: color fringes, blur, a shaky view',
          ],
        },
      },
      {
        solve: {
          title: 'Predict the magnification',
          prompt: 'Your objective is +2.0 D reading glasses and your eyepiece is a magnifier with f = 5.0 cm. What magnification should you predict?',
          answer: 10,
          tolerance: 0.2,
          unit: '×',
          hints: [
            'Convert the objective first: f = 1 ÷ 2.0 D = 0.50 m = 50 cm.',
            'M = f_objective ÷ f_eyepiece = 50 ÷ 5.',
          ],
          solution: 'f_objective = 1 ÷ 2.0 = 0.50 m = 50 cm. M = 50 cm ÷ 5.0 cm = 10. The tube should be about 55 cm long, the sum of the two focal lengths.',
          after: 'That prediction goes at the top of your plan. Your final report will compare it with what you actually measure.',
        },
      },
      { say: 'Now write the heart of your plan. Three to five sentences: what you build, the numbers you predict, how you will test it and what counts as success.' },
      {
        code: {
          kind: 'write',
          title: 'Your plan, in a paragraph',
          prompt: 'Rewrite this vague plan so the first sentence names the telescope and its lenses (+2.0 D reading lens, 5× magnifier). Give the predicted magnification (10×), tube length (55 cm) and the brick test.',
          starter: 'I want to make something with lenses and see if it works. Maybe I will try some reading glasses and a magnifier and see what happens. I will look at stuff outside somehow.',
          tests: [
            { name: 'the first sentence names the telescope', uses: '^[^.!?]*telescope', flags: 'i' },
            { name: 'names the +2.0 D reading lens', uses: '2\\.0 ?D' },
            { name: 'predicts a magnification of 10', uses: '\\b10 ?(×|x|times)' },
            { name: 'gives the tube length, 55 cm', uses: '55 ?cm' },
            { name: 'names the brick test', uses: 'brick', flags: 'i' },
            { name: 'drops the vague "somehow" and "maybe"', lacks: 'somehow|maybe', flags: 'i' },
            { name: 'three to seven sentences', sentences: [3, 7] },
            { name: 'under 110 words', words: [35, 110] },
          ],
          hints: [
            'Start with the build: "I will build a two-lens telescope from a +2.0 D reading lens and a 5× magnifier."',
            'Give the predictions with their working: f = 1 ÷ 2.0 = 50 cm, so M = 50 ÷ 5 = 10×, with the tube about 55 cm long.',
            'End with the test and the success rule: the brick method, within 20% of 10×.',
          ],
          solution: 'I will build a two-lens telescope from a +2.0 D reading lens and a 5× magnifier. The objective’s focal length is 1 ÷ 2.0 = 0.50 m, or 50 cm, and the magnifier’s is about 5 cm, so I predict 10× magnification with the lenses about 55 cm apart. I will test it on a brick wall by counting how many real bricks fit in one magnified brick. It is a success if I measure between 8× and 12×.',
          review: 'A strong answer names the project and both lenses in the first sentence, gives the predicted magnification of 10× with its working and the 55 cm tube length, and says how it will be tested (the brick method) and what counts as success.',
          after: 'A plan this clear can be checked by someone else, and that includes you in two weeks.',
        },
      },
      {
        note: {
          prompt: 'Write the three things that could make your measured magnification differ from the prediction.',
          example: 'The reading glasses may not be exactly +2.0 D, the magnifier’s 5× is nominal, and my eye counting bricks is not exact.',
        },
      },
      { pause: PAUSE },
      { say: 'Gather the parts this week. Next lesson you build it and measure the real focal lengths, because labels are nominal and tools are never exact.' },
    ],
    recap: [
      'Reading-glass power gives focal length: f = 1 ÷ P in meters. +2.0 D is 50 cm. A 5× magnifier is about 5 cm.',
      'Predict before you build: M = f_objective ÷ f_eyepiece = 10×, and the tube is about f_objective + f_eyepiece = 55 cm.',
      'Plan the test and the success rule first. The brick method compares real bricks with one magnified brick.',
      'Never point a telescope or lens at the Sun. Use it by day on distant buildings, trees and signs.',
    ],
    words: [
      { term: 'project plan', means: 'a short page with the goal, the specs, the predictions, the test and what counts as success' },
      { term: 'prediction', means: 'a number worked out from theory before the experiment, so the result can test it' },
      { term: 'success criterion', means: 'the result you decide in advance will count as the project working' },
      { term: 'nominal value', means: 'the value printed on a label, which the real part only approximately has' },
      { term: 'brick method', means: 'measuring a telescope’s magnification by counting real bricks inside one magnified brick' },
    ],
    homework: {
      deed: 'Write your telescope plan page and gather the parts',
      how: '1) Buy or borrow a pair of +2.0 D reading glasses and a 5× magnifier. Cardboard tubes or poster board, tape and a ruler complete the kit.\n2) Compute f_objective, f_eyepiece, M and the tube length as in the lesson, and write them in your own words.\n3) Write your plan paragraph: the goal, predictions, the brick test and what counts as success. Add the safety rule at the top.\n4) Save it as a page or a document. This is page one of your report.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'opt301-14',
    title: 'Project: build the telescope and measure it',
    minutes: 13,
    goals: [
      'Mount two lenses in tubes and set them to focus',
      'Measure each focal length instead of trusting the label',
      'Update the predicted magnification from measured values',
    ],
    steps: [
      {
        say: 'Today you build. The design is simple, and the care is in the measuring. The plan from last time gets updated with real numbers.',
        board: {
          title: 'OPT 301 · Lesson 14: Project: build the telescope and measure it',
          lines: [
            'Mount the objective at one end of a tube',
            'Mount the eyepiece in a sliding tube',
            'Measure each focal length for real',
            'Update your predicted magnification',
          ],
        },
      },
      { say: 'Safety again. Cut cardboard on a flat surface with scissors, away from your hands, and never aim the finished telescope at the Sun.' },
      {
        say: 'Here is the build in order. Keep the pieces simple, and square, since a crooked lens ring makes a crooked image.',
        board: {
          title: 'The build, step by step',
          lines: [
            'Lens ring: cardboard, taped flat and centered',
            'Outer tube holds the objective at one end',
            'Inner tube slides and holds the eyepiece',
            'Color the inside black so stray light is absorbed',
          ],
        },
      },
      { say: 'Build. Tape the reading lens into one end of a long tube, with a ring of cardboard to hold it flat and centered. Light must pass through its middle.' },
      { say: 'Stray light matters. Pale cardboard bounces light around inside and washes out the image, so line the tubes with black paper or a marker.' },
      { say: 'Tape the magnifier into a second, narrower tube that slides inside the first. Sliding it in and out is your focus. Make it square.' },
      {
        say: 'Before you trust any label, measure. Point the bare lens at a distant window and focus its image on a sheet of paper. The paper distance is f.',
        board: {
          title: 'Measuring a focal length',
          lines: [
            'Focus a far window on paper, measure lens-to-paper',
            'Repeat three times and take the mean',
            'Measure both lenses: reading glass and magnifier',
            'Record the unit and the date',
            'Keep the Sun out of the view: it can burn the paper',
          ],
        },
      },
      { say: 'Use your skill from lesson 11. Take three readings per lens, write them in a spreadsheet and report each focal length with its standard error.' },
      {
        check: {
          ask: 'Your reading lens measures f = 48 cm and your magnifier f = 5.2 cm. What is the predicted magnification?',
          replies: ['About 92×', 'About 9.2×', 'About 10×', 'About 53×'],
          right: 1,
          why: 'M = f_objective ÷ f_eyepiece = 48 ÷ 5.2 = 9.2. The measured values replace the nominal 10 in your plan. That is what measuring first is for.',
        },
      },
      {
        say: 'Now set the tubes. Aim at a far tree and slide the eyepiece until the image is sharp. The spacing should be near f_objective + f_eyepiece.',
        board: {
          title: 'Set up and look',
          lines: [
            'Aim at something far, such as a building across a field',
            'Slide the eyepiece in and out for a sharp image',
            'Expected spacing: f_objective + f_eyepiece',
            'The image is upside down. That is normal.',
          ],
        },
      },
      { say: 'You will see color fringes, a narrow circle of view and blur near its edge. Those are the aberrations from lesson 2. Write down what you see.' },
      { say: 'At 10× every hand tremor is magnified too. Rest the tube on a windowsill, a fence or a stack of books, and sit still while you read the scene.' },
      {
        check: {
          ask: 'The image in your telescope is upside down. What does that tell you?',
          replies: ['The lenses are damaged', 'It is normal for two converging lenses', 'The eyepiece is the wrong way round', 'The tube is too long'],
          right: 1,
          why: 'The objective makes an inverted real image, and the eyepiece magnifies it without flipping it back. Real telescopes of this type, called Keplerian, show inverted views.',
        },
      },
      {
        lab: {
          title: 'A rehearsal on the optical table',
          at: 1,
          intro: 'Before you build at home, rehearse on the optical table. A 50 cm lens and a 5 cm lens are clamped on a long rail.',
          steps: [
            {
              do: 'Set the lenses 55 cm apart and look at a far target',
              see: 'The target is sharp, upside down and about ten times larger than by eye. The spacing is the sum of the two focal lengths.',
            },
            {
              do: 'Move the eyepiece 2 cm farther from the objective',
              see: 'The target blurs. The spacing needs to be right to a few millimeters, which is why a sliding tube is useful.',
            },
            {
              do: 'Swap in a 10 cm eyepiece',
              ask: 'The objective is still 50 cm. What magnification do you expect?',
              replies: ['5×', '10×', '60×'],
              right: 0,
              why: 'M = 50 ÷ 10 = 5. A longer eyepiece focal length means less magnification. Strong magnifiers have short focal lengths.',
            },
          ],
          record: 'In your own words: what did you learn about how precisely the lens spacing needs to be set?',
          after: 'Your homemade version has the same parts. The only difference is the rail, and a tube and some tape do that job.',
        },
      },
      {
        solve: {
          title: 'Your tube length',
          prompt: 'Your measured focal lengths are 48 cm for the objective and 5.2 cm for the eyepiece. About how far apart should the lenses sit to view a distant target, in centimeters?',
          answer: 53.2,
          tolerance: 0.3,
          unit: 'cm',
          hints: [
            'For a distant target, the spacing is the sum of the two focal lengths.',
            '48 + 5.2.',
          ],
          solution: 'Spacing = f_objective + f_eyepiece = 48 + 5.2 = 53.2 cm. Use this as the starting point and slide the eyepiece until the image is sharp.',
          after: 'Closer targets need a little more spacing, because the objective’s image forms farther back.',
        },
      },
      {
        note: {
          prompt: 'Write your measured focal lengths, your updated magnification and what you saw through the telescope.',
          example: 'f_obj = 48 ± 0.5 cm, f_eye = 5.2 ± 0.1 cm, predicted M = 9.2×; I saw color fringes and an upside-down tree.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have a working instrument and honest numbers for it. Next lesson we test it and try to make it better.' },
    ],
    recap: [
      'Mount the objective at the end of a tube and the eyepiece in a sliding tube, which becomes your focus.',
      'Measure each focal length by focusing a distant window on paper, three times, and report the mean with its standard error.',
      'Replace the nominal numbers with the measured ones: M = f_objective ÷ f_eyepiece, spacing about f_objective + f_eyepiece.',
      'Expect an inverted image, color fringes and blur at the edge. Write down what you see, and never point it at the Sun.',
    ],
    words: [
      { term: 'objective lens', means: 'the large, long-focal-length lens that forms the first image in a telescope' },
      { term: 'eyepiece', means: 'the short-focal-length lens near the eye that magnifies the objective’s image' },
      { term: 'Keplerian telescope', means: 'a telescope with two converging lenses, showing an inverted image' },
      { term: 'focus', means: 'adjusting the lens spacing until the image is sharp' },
      { term: 'color fringe', means: 'a colored edge on bright objects, caused by lenses focusing colors differently' },
    ],
    homework: {
      deed: 'Build the telescope and record the measured focal lengths',
      how: '1) Tape the reading lens into one end of a long cardboard tube, centered and flat. Tape the magnifier into a narrower tube that slides inside it. Cut cardboard with scissors on a flat surface.\n2) Measure each lens’s focal length three times by focusing a distant window on paper. Put the readings in a spreadsheet with the mean and the standard error.\n3) Compute your updated predicted magnification and the spacing for a distant target.\n4) Aim it at something far by day, slide to focus and take a phone photo of the setup. Note what you see, including color fringes. Never aim at the Sun.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'opt301-15',
    title: 'Project: check your numbers and improve it',
    minutes: 13,
    goals: [
      'Measure the magnification with the brick method and compare it to the prediction',
      'Change one thing at a time to improve the image',
      'Report a result that did not improve honestly',
    ],
    steps: [
      {
        say: 'Your telescope works. Now the engineer’s question: does it do what you predicted, and can you make it better? Check first, then improve.',
        board: {
          title: 'OPT 301 · Lesson 15: Project: check your numbers and improve it',
          lines: [
            'Measure M with the brick method, three trials',
            'Compare it with your prediction',
            'Change one thing and test again',
            'Record both results honestly',
          ],
        },
      },
      { say: 'The brick method. Aim at a brick wall. Look through the telescope with one eye and keep the other eye open and bare. Your brain overlays them.' },
      {
        say: 'Count how many real bricks, seen by your bare eye, fit across one magnified brick in the telescope. That count is the magnification.',
        board: {
          title: 'The brick method',
          lines: [
            'One eye through the telescope, one eye bare',
            'Bricks seen bare per one magnified brick = M',
            'Do three trials, move a little each time',
            'Report the mean ± standard error',
          ],
        },
      },
      { say: 'Say your three trials are 9, 8 and 9 bricks. That is a mean of 8.7, and a standard error near 0.3. Not perfect, and nothing to be ashamed of.' },
      { say: 'Why three trials? One count can be a fluke. Three show the scatter, and the scatter tells you how far to trust the mean.' },
      {
        say: 'Compare with your prediction using a percent difference: the gap divided by the prediction. A measured 8.8 against a predicted 9.2 is a 4% difference.',
        board: {
          title: 'Comparing to the prediction',
          lines: [
            'Percent difference = |measured − predicted| ÷ predicted × 100',
            'Predicted 9.2×, measured 8.8×: 4%',
            'Is the gap within your uncertainty?',
            'If not, look for a systematic error',
          ],
        },
      },
      {
        check: {
          ask: 'You predicted M = 10 and measured M = 8.8. What is the percent difference?',
          replies: ['1.2%', '8.8%', '12%', '88%'],
          right: 2,
          why: '|8.8 − 10| ÷ 10 = 0.12, which is 12%. If your success rule was within 20%, you have succeeded, but the gap is worth explaining.',
        },
      },
      { say: 'Write the gap down even when it embarrasses you. A gap with a reason is a finding, and a hidden gap is a flaw in the report.' },
      { say: 'A gap bigger than your uncertainty suggests a systematic error: focal lengths off, lens spacing wrong, or your eye focused badly.' },
      {
        say: 'Now improve. Color fringes come from the objective, as lesson 2 showed. One cheap fix is a stop: a cardboard disc with a 20 mm hole over it.',
        board: {
          title: 'One cheap improvement: stop down',
          lines: [
            'Cut a cardboard disc with a 20 mm hole, tape it on',
            'Smaller aperture: less color fringe, less blur',
            'Cost: a dimmer image',
            'Exit pupil = D ÷ M = 20 ÷ 10 = 2 mm',
            'Diffraction limit: 1.22 λ/D = 7 arcseconds',
          ],
        },
      },
      { say: 'Does diffraction hurt? 7 arcseconds is far finer than the eye resolves, about 60. So at 20 mm the lens flaws matter more than diffraction.' },
      { say: 'The rule of engineering: change one thing at a time. If you stop down and also move the tubes, you will not know which one helped.' },
      {
        check: {
          ask: 'You stop the objective down from 45 mm to 20 mm. Which two things happen?',
          replies: ['Brighter image and more color fringe', 'Dimmer image and less color fringe', 'Brighter image and less color fringe', 'Dimmer image and more color fringe'],
          right: 1,
          why: 'Less light gets in, so the image is dimmer. Using only the middle of the lens cuts the aberrations, so the color fringe and blur drop. Stopping down is a trade, not a gift.',
        },
      },
      {
        lab: {
          title: 'Stopping down on the optical table',
          at: 1,
          intro: 'On the optical table a single lens has an iris, an adjustable stop, in front of it. A bright slit is the target.',
          steps: [
            {
              do: 'Open the iris wide and look at the slit’s image on a screen',
              see: 'The image is bright with a faint blue-orange fringe on each edge, and its ends look soft.',
            },
            {
              do: 'Close the iris to half its width',
              see: 'The fringes shrink and the edges sharpen. The image is clearly dimmer.',
            },
            {
              do: 'Close it nearly shut',
              ask: 'What would you expect at the smallest opening?',
              replies: ['A sharper and brighter image', 'Diffraction starts to blur it and the image is very dim', 'No change from half closed'],
              right: 1,
              why: 'A tiny aperture sends little light and diffraction spreads each point, per θ = 1.22 λ/D. There is a best stop in between, where aberrations and diffraction are balanced.',
            },
          ],
          record: 'In your own words: why is there a best aperture rather than the biggest or the smallest?',
          after: 'Lens designers hunt for exactly that sweet spot, and every camera lens has one, usually two or three stops down from wide open.',
        },
      },
      {
        solve: {
          title: 'The percent difference',
          prompt: 'Your telescope’s predicted magnification is 10 and your brick-method result is 8.8. What is the percent difference from the prediction? Answer in percent.',
          answer: 12,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The gap is |8.8 − 10| = 1.2.',
            'Divide by the prediction, 10, then multiply by 100.',
          ],
          solution: 'Gap = 1.2. Percent difference = 1.2 ÷ 10 × 100 = 12%. Within a 20% success rule, but bigger than your trial scatter, so the focal lengths or spacing may be off.',
          after: 'You do not need a perfect result. You need an honest one with a reason for the gap.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why change only one thing at a time when you try to improve the telescope?',
          look: ['one', 'cause', 'compare', 'which', 'test', 'change'],
          model: 'If I change two things and the image improves, I cannot tell which one helped. Changing one thing at a time, then testing, shows what each change really does, so I can keep what works.',
        },
      },
      { pause: PAUSE },
      { say: 'Make the brick measurement and one improvement, keep before and after photos, and write down what each change did. Next, a finished piece.' },
    ],
    recap: [
      'The brick method measures M: real bricks seen bare per one magnified brick. Take three trials and report the mean.',
      'Percent difference = |measured − predicted| ÷ predicted × 100. A gap bigger than your scatter points to a systematic error.',
      'Stopping down the objective cuts color fringe and blur but dims the image. A best aperture sits between the extremes.',
      'Change one thing at a time, test after each, and report results that did not improve exactly as you found them.',
    ],
    words: [
      { term: 'percent difference', means: 'the gap between measured and predicted, divided by the prediction, times 100' },
      { term: 'stop', means: 'an opening that limits a lens’s aperture, such as a disc with a hole' },
      { term: 'aperture', means: 'the diameter of the opening through which a lens takes in light' },
      { term: 'trade-off', means: 'a gain in one property that costs something in another' },
      { term: 'arcsecond', means: 'an angle of 1/3600 of a degree; the eye resolves about 60 of them' },
    ],
    homework: {
      deed: 'Measure the magnification and try one improvement',
      how: '1) Find a brick wall, siding or a fence of equal boards in daylight. Look through your telescope with one eye while the other stays open on the wall.\n2) Count how many bare-eye bricks fit across one magnified brick. Do three trials from slightly different spots. Record the mean, the standard error and the percent difference from your predicted M.\n3) Cut a cardboard disc with a 20 mm hole and tape it over the objective. Repeat the test and compare color fringes and brightness.\n4) Take a before and an after phone photo through the eyepiece. Write down which one change you made and what it did. Never aim at the Sun.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'opt301-16',
    title: 'Project: finish it, show it and name it',
    minutes: 13,
    goals: [
      'Assemble a one-page report with the result first',
      'Write a résumé bullet with a number, an uncertainty and an improvement',
      'Tell the project in a minute and say what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the project. A telescope in a closet helps no one. Today you make a page a stranger can read, a résumé line and a story.',
        board: {
          title: 'OPT 301 · Lesson 16: Project: finish it, show it and name it',
          lines: [
            'A one-page report, result first',
            'A résumé bullet with a number',
            'A 60-second story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A report has a shape. The reader should know the result after one line, and the rest of the page is the proof.' },
      {
        say: 'Put the result first: the telescope, its measured magnification with uncertainty, and the prediction. Then the method, then the limits.',
        board: {
          title: 'The one-page report',
          lines: [
            'Title and one-line result: M = 8.8 ± 0.3 (predicted 10)',
            'Method: parts, focal lengths, the brick method',
            'A table of your readings and a labeled photo',
            'The improvement: before, after, what changed',
            'Limits: what you did not test or calibrate',
          ],
        },
      },
      { say: 'Include one figure, a labeled photo or a sketch with the lenses and their distances. A reader remembers a picture long after the words.' },
      { say: 'Be honest about limits. Say the focal lengths were measured by eye, the magnification came from counting bricks, and what you would improve.' },
      {
        check: {
          ask: 'Which belongs on the first line of the report?',
          replies: ['A description of how you found the parts', 'The result, with its uncertainty', 'A list of thanks', 'The history of telescopes'],
          right: 1,
          why: 'Readers decide in seconds if they want to continue. The first line gives the result and its uncertainty. Everything else is the method or the context behind it.',
        },
      },
      { say: 'Now the résumé. Employers read a line in seconds. A good bullet starts with a strong verb, names what you built and carries one real number.' },
      {
        say: 'Compare: “Worked on a telescope project” says nothing. “Built a two-lens telescope and measured 8.8× ± 0.3 against a 10× prediction” says a lot.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: Built, Designed, Measured, Tested',
            'Name the thing: a two-lens telescope',
            'Give a number with its uncertainty: 8.8× ± 0.3',
            'End with the result or the improvement',
            'One sentence, under about 40 words',
          ],
        },
      },
      {
        check: {
          ask: 'Which bullet is strongest for a résumé?',
          replies: ['Was responsible for a telescope project in my free time', 'Built a two-lens telescope and measured its magnification as 8.8× ± 0.3', 'Interested in optics and telescopes', 'Helped with building a telescope with some lenses'],
          right: 1,
          why: 'It starts with a strong verb, names the thing built and gives a measured number with its uncertainty. The others describe a feeling or a role, not an achievement.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your résumé bullet',
          prompt: 'Rewrite this as one résumé bullet that starts with Built, names the two-lens telescope, gives 8.8× ± 0.3 against a 10× prediction and mentions stopping the objective down.',
          starter: 'Responsible for working on a telescope project for school that was interesting and used some lenses and measuring.',
          tests: [
            { name: 'starts with the verb Built', uses: '^Built\\b' },
            { name: 'names the telescope', uses: 'telescope', flags: 'i' },
            { name: 'gives the number with its uncertainty, ±', uses: '8\\.8 ?(×|x)? ?± ?0\\.3' },
            { name: 'mentions the 10× prediction', uses: '10 ?(×|x)' },
            { name: 'mentions stopping down or the aperture', uses: 'stopp|aperture|stop', flags: 'i' },
            { name: 'drops "responsible for" and "interesting"', lacks: 'responsible|interesting', flags: 'i' },
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'under 45 words', words: [15, 45] },
          ],
          hints: [
            'Start with the verb: “Built a two-lens telescope …”',
            'Add the number with its uncertainty: “… and measured 8.8× ± 0.3 against a 10× prediction.”',
            'Finish with the improvement: stopping the objective down cut the color fringing.',
          ],
          solution: 'Built a two-lens telescope from reading glasses and a magnifier and measured 8.8× ± 0.3 against a 10× prediction; cut color fringing by stopping the objective down to 20 mm.',
          review: 'A strong answer starts with the verb Built, names the two-lens telescope, gives the measured 8.8× ± 0.3 against the 10× prediction, and mentions the improvement of stopping the objective down. It is one tight sentence with no filler.',
          after: 'That line is checkable, specific and modest. An interviewer can ask about any word of it, and you will have an answer.',
        },
      },
      { say: 'Use your own numbers and claim only what you did. If you measured 9.1× or the stop did not help, say so.' },
      { say: 'Put the report where people can find it: a folder, a personal page or a portfolio site, with the telescope’s photo first. Link it from your résumé.' },
      { say: 'Now the story, for an interview. Sixty seconds: the problem, what you did, the result with its number, and what you would change next time.' },
      {
        say: 'Rehearse it aloud once. Hesitations show where your own understanding is thin. Those are the places to read more, and better found early.',
        board: {
          title: 'Your 60-second story',
          lines: [
            'The goal: build and test a telescope from cheap parts',
            'What I did: measured, predicted, built, tested',
            'The result: 8.8× ± 0.3 against 10×, and why',
            'What I would change: better lenses, a doublet objective',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: tell the telescope project in a few sentences, the way you would to an interviewer.',
          look: ['built', 'measured', 'predicted', 'result', 'improved', 'learned'],
          model: 'I wanted to see if I could build a working telescope from cheap lenses. I predicted a magnification of 10 from the focal lengths, built it, measured 8.8 with the brick method, and improved the image by stopping down the objective. I learned that predictions need measured numbers, not labels.',
        },
      },
      { say: 'What next? OPT 302 covers lasers and detectors, and OPT 303 designing whole optical systems. Optica and SPIE publish free introductions.' },
      { pause: PAUSE },
      { say: 'You planned, built, tested, improved and reported a real instrument. That is the loop every engineer lives in. Well done, and keep the telescope.' },
    ],
    recap: [
      'A one-page report opens with the result and its uncertainty, then the method, a table, a labeled photo, the improvement and the limits.',
      'A résumé bullet starts with a strong verb, names what you built and carries a number with its uncertainty.',
      'The 60-second story is the goal, what you did, the result, and what you would change next time.',
      'Keep going: OPT 302 for lasers and photonic devices, OPT 303 for optical systems design, and the societies Optica and SPIE.',
    ],
    words: [
      { term: 'résumé bullet', means: 'one line on a résumé that names what you did and what it achieved, with a number if possible' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show to others' },
      { term: 'systematic error', means: 'an error that pushes every measurement the same way, such as a wrong label value' },
      { term: 'limits', means: 'the part of a report that says what was not tested or could be wrong' },
      { term: 'figure', means: 'a labeled photo or diagram that shows a setup or a result' },
    ],
    homework: {
      deed: 'Finish the one-page report and send it to someone for feedback',
      how: '1) Write your one-page report: the result with its uncertainty first, the method, a table of your readings, a labeled photo, the improvement and the limits.\n2) Write one résumé bullet with a strong verb, the telescope, a number with its uncertainty and the improvement.\n3) Save the report as a PDF or a link in a folder for your portfolio, with the bullet at the top.\n4) Send it to a teacher, friend or relative and ask one question: what part is hardest to follow? Record their answer and fix that part.',
      link: 'https://www.optica.org',
    },
  },
];

// ───────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'Light goes from air into glass (n = 1.5) at 30° from the normal. What is the angle in the glass?',
    replies: ['45°', '30°', '19.5°', '9.6°'],
    right: 2,
    why: 'sin θ₂ = sin 30° ÷ 1.5 = 0.333, so θ₂ = 19.5°. Going into a higher index, the ray bends toward the normal, so the angle shrinks.',
  },
  {
    ask: 'A ray in water (n = 1.33) hits the surface at 55° from the normal. The critical angle for water to air is 48.8°. What happens?',
    replies: ['It leaves at about 90°', 'It leaves bent away from the normal', 'It leaves with a smaller angle', 'It is totally reflected'],
    right: 3,
    why: 'At 55° you are beyond the critical angle, so no refracted ray exists. All of the light reflects back into the water.',
  },
  {
    ask: 'A lens has f = 20 cm and an object is 60 cm away. Where does the real image form?',
    replies: ['15 cm', '30 cm', '40 cm', '60 cm'],
    right: 1,
    why: '1/d_i = 1/20 − 1/60 = 2/60, so d_i = 30 cm. The magnification is −30 ÷ 60 = −0.5: half size, inverted.',
  },
  {
    ask: 'A telescope has an objective of f = 1000 mm and an eyepiece of f = 20 mm. What is its angular magnification?',
    replies: ['50×', '1020×', '20×', '0.02×'],
    right: 0,
    why: 'M = f_objective ÷ f_eyepiece = 1000 ÷ 20 = 50. The lenses sit about 1020 mm apart, which is where the 1020 comes from.',
  },
  {
    ask: 'A lens is closed from f/2 to f/4. How does the light gathered change?',
    replies: ['Halves', 'Does not change', 'Falls to one-eighth', 'Falls to one-quarter'],
    right: 3,
    why: 'Light goes as 1 ÷ N². (2 ÷ 4)² = 1/4. Each full stop, a factor of about 1.4 in N, halves the light, so f/2 to f/4 is two stops.',
  },
  {
    ask: 'Colored fringes appear at the edges of a bright object photographed with a simple single lens. What causes this, and what cures it?',
    replies: ['Spherical aberration; stop down', 'Dispersion; an achromatic doublet', 'Diffraction; a bigger aperture', 'Distortion; a symmetric design'],
    right: 1,
    why: 'Glass bends blue more than red, so the colors focus at different points. Pairing a crown and a flint lens cancels the color error while keeping the focusing power.',
  },
  {
    ask: 'In a double-slit setup, which change makes the fringes spread farther apart on the wall?',
    replies: ['Moving the slits farther apart', 'Using shorter wavelength light', 'Moving the slits closer together', 'Moving the wall closer'],
    right: 2,
    why: 'Δy = λL ÷ d. A smaller d makes Δy larger. Wider slit spacing, shorter wavelength or a closer wall all squeeze the fringes together.',
  },
  {
    ask: 'Which telescope resolves two close stars better, at the same wavelength?',
    replies: ['A 200 mm mirror', 'A 100 mm mirror', 'They are the same, only brightness differs', 'The one with a longer tube'],
    right: 0,
    why: 'The diffraction limit is θ = 1.22 λ/D. Doubling D halves θ, so finer detail is resolved. Tube length does not set the diffraction limit.',
  },
  {
    ask: 'Unpolarized light of 100 W/m² passes through two polarizers whose axes are 60° apart. What intensity emerges?',
    replies: ['25 W/m²', '37.5 W/m²', '12.5 W/m²', '50 W/m²'],
    right: 2,
    why: 'The first leaves 50 W/m². The second passes cos² 60° = 0.25 of that: 12.5 W/m². Forgetting the first halving is the common error.',
  },
  {
    ask: 'A quarter-wave anti-reflection coating on glass uses a film of index 1.38 for light of 550 nm. About how thick is it?',
    replies: ['55 nm', '100 nm', '275 nm', '400 nm'],
    right: 1,
    why: 't = λ ÷ (4n) = 550 ÷ 5.52 = 99.6 nm. At that thickness the two reflections are half a wavelength apart and cancel.',
  },
  {
    ask: 'A converging lens has f = 15 cm. An object stands 10 cm in front of it. What kind of image forms?',
    replies: ['Real, inverted and smaller', 'Real, inverted and larger', 'Virtual, upright and larger', 'Virtual, upright and smaller'],
    right: 2,
    why: 'The object is inside f, so the image is virtual and upright. 1/d_i = 1/15 − 1/10 = −1/30, so d_i = −30 cm and m = +3. It is a magnifying glass.',
  },
  {
    ask: 'Binoculars are marked 7×50. What is the exit pupil?',
    replies: ['7.1 mm', '0.14 mm', '350 mm', '57 mm'],
    right: 0,
    why: 'Exit pupil = D ÷ M = 50 mm ÷ 7 = 7.1 mm. The first number is magnification, the second is the objective diameter in millimeters. 350 is their product, which means nothing.',
  },
  {
    ask: 'A photo is correctly exposed at f/2.8 and 1/1000 s. You close the lens to f/8. Which shutter time keeps the exposure?',
    replies: ['1/1000 s', '1/500 s', '1/250 s', '1/125 s'],
    right: 3,
    why: 'Light goes as t ÷ N². (8 ÷ 2.8)² is about 8, so you need about 8 times the time: 1/1000 becomes 1/125 s. That is three stops.',
  },
  {
    ask: 'A grating has 500 lines per millimeter. Its first-order bright line is at 20.0°. What is the wavelength?',
    replies: ['342 nm', '684 nm', '1,368 nm', '2,000 nm'],
    right: 1,
    why: 'd = 1 ÷ 500 mm = 2000 nm. λ = d sin 20.0° = 2000 × 0.342 = 684 nm, a red light. The 2000 is d itself, and forgetting sin gives that wrong answer.',
  },
  {
    ask: 'Unpolarized light of 160 W/m² passes polarizers with axes at 0°, 45° and 90°. What intensity gets through?',
    replies: ['0 W/m²', '10 W/m²', '20 W/m²', '40 W/m²'],
    right: 2,
    why: 'The first leaves 80 W/m². The second, 45° off, passes cos² 45° = half: 40. The third, another 45°, passes half again: 20 W/m². Without the middle one, nothing gets through.',
  },
  {
    ask: 'Light in air strikes glass of n = 1.5. At what angle of incidence is the reflected light completely polarized?',
    replies: ['19.5°', '41.8°', '48.8°', '56.3°'],
    right: 3,
    why: 'Brewster’s angle satisfies tan θ_B = n₂ ÷ n₁ = 1.5, so θ_B = 56.3°. The other numbers are an angle in glass, the critical angle for glass and the one for water.',
  },
  {
    ask: 'A lab gets a new 30 mW green laser at 532 nm. Which safety control should come first?',
    replies: ['An enclosed beam path with an interlocked door', 'Goggles that are rated for a different wavelength', 'A warning sign and trust in people’s care', 'Telling people to blink if the beam comes near them'],
    right: 0,
    why: 'Engineering controls work even when a person forgets, so they come first. Goggles are the last line, and only if they match the wavelength. The blink reflex is too slow for Class 3B.',
  },
  {
    ask: 'Five wavelength readings give a mean of 642.8 nm and a standard deviation of 1.0 nm. Which report is best?',
    replies: ['642.8 nm', '642.8 ± 0.4 nm (standard error, n = 5)', '642.8 ± 1.0 nm with no explanation', '643 ± 2.236 nm'],
    right: 1,
    why: 'The standard error is 1.0 ÷ √5 = 0.447, which rounds to 0.4, and saying what the ± means makes it checkable. A bare number has no uncertainty, and the last one has too many digits.',
  },
  {
    ask: 'A lens has 10 bare air-to-glass surfaces, each passing 96% of the light. About how much light gets through all of them?',
    replies: ['96%', '80%', '66%', '40%'],
    right: 2,
    why: '0.96¹⁰ = 0.665, about 66%. Losses multiply across the surfaces, which is why complex lenses need coatings. Coated at 0.5% each, the same lens would pass about 95%.',
  },
  {
    ask: 'A telescope’s objective is +2.0 D reading glasses and its eyepiece is a magnifier with f = 5 cm. What should you predict, and how can you test it?',
    replies: ['0.1×, by counting stars', '20×, by weighing it', '10×, by reading the box', '10×, by counting real bricks per magnified brick'],
    right: 3,
    why: 'f_objective = 1 ÷ 2.0 = 50 cm, so M = 50 ÷ 5 = 10. The brick method compares what one eye sees through the telescope with what the other sees bare, which measures M directly.',
  },
];
