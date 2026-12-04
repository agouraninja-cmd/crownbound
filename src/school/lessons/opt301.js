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
];
