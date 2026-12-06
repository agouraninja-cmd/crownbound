// DH 301 — Dental Radiology & Materials. Professor Hiroko Nakagawa, the Dental Clinic
// (the Teaching Infirmary, Heartsease). How dental X-rays are made and kept safe;
// taking bitewings and a full-mouth series; reading a radiograph; and the materials
// that fill, cement and copy teeth. Its stations: 0 the demonstration table (the
// typodont and the viewing light box), 1 the dental chair (Marcus, the patient
// actor), 2 the instrument tray (Linh). The machine stays unplugged in every lab:
// the practice is everything around the exposure. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'dh301-1',
    title: 'How dental X-rays work and stay safe',
    minutes: 13,
    goals: [
      'Explain how an X-ray image is made and what the exposure settings do',
      'Use the ALARA principle to keep a patient\'s dose as low as reasonable',
      'Protect yourself with distance, position and the inverse square law',
    ],
    steps: [
      {
        say: "Welcome back to the Dental Clinic. Today is the first of two classes where you pick up the tools of the whole visit. We start with the X-ray.",
        board: {
          title: 'DH 301 · Lesson 1: X-rays and safety',
          lines: [
            'How an X-ray is made',
            'What the settings do',
            'ALARA: the dose as low as reasonable',
            'Protecting the patient and yourself',
          ],
        },
      },
      { say: 'Early in my career I found a cavity between two molars that no mirror or probe could reach. The X-ray showed it plainly. That is why we take them.' },
      { say: 'An X-ray is energy, like light or radio waves, but with far more of it. You cannot see it. It passes through soft tissue; dense things stop it.' },
      { say: 'It is also ionizing: it has enough energy to knock electrons off atoms. In a living cell that can cause damage. So we respect it, even at small doses.' },
      {
        say: 'Here is how the machine makes it. Inside the tube head, a heated wire frees electrons and a high voltage drives them into a tungsten target.',
        board: {
          title: 'Inside the tube head',
          lines: [
            'Heated filament (cathode) frees electrons',
            'High voltage (kVp) drives them at a tungsten target',
            'The sudden stop gives off X-rays',
            'Under 1% becomes X-rays; the rest is heat',
            'The beam leaves through a window and a collimator',
          ],
        },
      },
      { say: 'Two dials matter most. Kilovoltage, kVp, sets how hard the electrons hit, so how penetrating the beam is. Dental machines run near 60 to 70 kVp.' },
      { say: 'The milliamperes and the time set how many X-rays are made. Multiply them: mA times seconds is the mAs. Double the time and you double the mAs.' },
      { say: 'The beam crosses the patient and lands on a receptor: a digital sensor, a phosphor plate or film. Dense tissue stops more X-rays, so it shows white.' },
      {
        check: {
          ask: 'A machine is set to 7 mA for 0.2 seconds. You change only the time to 0.4 seconds. What happens to the mAs?',
          replies: ['It doubles', 'It stays the same', 'It halves'],
          right: 0,
          why: 'mAs is mA times seconds. 7 × 0.2 = 1.4 mAs, and 7 × 0.4 = 2.8 mAs. Twice the time means twice the X-rays made.',
        },
      },
      {
        say: 'Now the honest numbers. Dental X-rays carry a very small dose, and we put it in perspective against the radiation everyone lives in every day.',
        board: {
          title: 'Dose in perspective',
          lines: [
            'Dose is measured in sieverts (Sv); dental doses are µSv',
            'Natural background in the U.S.: roughly 3 mSv a year',
            'That is about 8 µSv every day, from the earth and sky',
            'A few intraoral images: about a day or two of background',
            'Digital sensors and good technique lower it further',
          ],
        },
      },
      { say: 'We cannot say any dose is exactly zero risk. So the rule is not "it is tiny, never mind." The rule is ALARA: as low as reasonably achievable.' },
      {
        say: 'ALARA has three parts. Take only the images needed. Make each at the lowest dose that still gives a good image. And shield and position well.',
        board: {
          title: 'ALARA',
          lines: [
            'Justify: only images that will change care',
            'Reduce: fast digital receptor, rectangular collimator',
            'Reduce: good technique, so no retakes',
            'Protect: shielding as your state and office require',
            'Position: operator out of the beam, at a distance',
          ],
        },
      },
      { say: 'A round beam may be no wider than 2.75 inches at the face. A rectangular collimator fits the beam to the receptor: under half that area.' },
      { say: 'Who decides which images? The dentist orders them for each patient, by history and risk. A hygienist takes images on that order.' },
      {
        check: {
          ask: 'A healthy adult with no symptoms says, "I want a full set every year, just to be safe." What is the best response?',
          replies: [
            'Agree: more images means more safety',
            'Explain that the dentist orders images by need and risk, not by the calendar',
            'Refuse and end the visit',
            'Take the set, then tell the dentist',
          ],
          right: 1,
          why: 'Each image carries a small dose and must be justified. For example, national guidelines suggest bitewings about every 24 to 36 months for a low-risk adult, and every 6 to 18 months at high risk.',
        },
      },
      {
        say: 'Now you. Scatter comes off the patient in every direction. Stay at least 6 feet from the tube head, or behind a barrier, and never in the beam.',
        board: {
          title: 'Protecting staff',
          lines: [
            'At least 6 feet (2 m) away, or behind a barrier',
            'Never in the path of the primary beam',
            'Best position: 90° to 135° from the beam (least scatter)',
            'Never hold the receptor: use a holder',
            'Wear a badge if your office or state asks',
          ],
        },
      },
      {
        say: 'Distance is your best friend, because of the inverse square law. Triple the distance and the intensity falls to one ninth. Here is one worked case.',
        board: {
          title: 'Inverse square law',
          lines: [
            'New intensity = old × (old distance ÷ new distance)²',
            'Example: 100 units at 1 ft',
            'At 2 ft: 100 × (1/2)² = 100 × 1/4 = 25 units',
            'At 4 ft: 100 × (1/4)² = 100 × 1/16 = 6.25 units',
          ],
        },
      },
      {
        solve: {
          title: 'Stepping back',
          prompt: 'At 2 feet from the tube head the scatter reading is 36 units. What will it read at 6 feet?',
          answer: 4,
          unit: 'units',
          hints: [
            'The distance went from 2 feet to 6 feet. By what factor?',
            'It tripled, so the intensity is divided by 3², which is 9.',
            '36 ÷ 9 = ?',
          ],
          solution: 'Distance × 3, so intensity ÷ 3² = ÷ 9. New reading = 36 × (2/6)² = 36 × 1/9 = 4 units.',
          after: 'That is why you walk to the doorway or behind the wall. A few steps cut your exposure a lot.',
        },
      },
      {
        say: 'One note on shielding. The lead apron and thyroid collar were standard for decades. Some national groups now say they are not needed for every image.',
      },
      { say: 'Rules and office policy differ, so follow your state and your office. And a patient who asks for the apron gets one. Comfort and trust count too.' },
      {
        lab: {
          title: 'Preparing Marcus for bitewings',
          at: 1,
          intro: 'Come to the dental chair. Marcus needs bitewings. The machine stays off today. We practice everything around the exposure.',
          steps: [
            {
              do: 'Explain what you are about to do',
              see: 'Marcus nods. "Thanks for telling me. Will it hurt?" You say: no pain, a plastic bite tab, a fraction of a second per image, and you step away for each one.',
            },
            {
              do: 'Remove glasses and his retainer',
              ask: 'Marcus wears glasses and a removable retainer. What comes out before bitewings?',
              replies: ['Neither one', 'Both: they can block the beam or show on the image', 'Only the glasses'],
              right: 1,
              why: 'Metal and plastic appliances in the beam can hide teeth or show as shadows, and that means a retake. Remove anything in the area first.',
            },
            {
              do: 'Place the apron as your office requires',
              see: 'You drape the lead apron, with the thyroid collar if your office uses one and it will not block the image. Marcus says it feels heavy but safe.',
            },
            {
              do: 'Step back to make the exposure',
              ask: 'Where do you stand when you press the button?',
              replies: [
                'Beside Marcus, holding the sensor still',
                'At least 6 feet away or behind the barrier, out of the beam',
                'Right in front of the tube head to watch',
              ],
              right: 1,
              why: 'Scatter is strongest near the patient. You stay 6 feet or more away or behind a barrier, and never in the beam. A holder keeps the sensor still, so you do not.',
            },
          ],
          record: 'In your own words: what would you say to a nervous patient about why an X-ray is worth it and how you keep the dose low?',
          after: 'Good. Almost all of radiation safety is what you do before and after the button.',
        },
      },
      {
        note: {
          prompt: 'Write the ALARA idea in your own words, with one thing you do to keep the dose down and one thing you do to protect yourself.',
          example: 'ALARA means ... I keep the dose down by ... and I protect myself by ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'X-rays are ionizing: made by electrons hitting a tungsten target, with kVp setting the penetration and mA × time the quantity.',
      'ALARA: take only needed images, lower the dose with a digital receptor, a rectangular collimator and good technique, and shield as required.',
      'Stay 6 feet or more away or behind a barrier, out of the beam, at 90° to 135° from it. Triple the distance and the intensity falls to one ninth.',
      'The dentist orders images by individual need and risk, not by the calendar.',
    ],
    words: [
      { term: 'ionizing radiation', means: 'radiation with enough energy to knock electrons off atoms' },
      { term: 'kVp', means: 'kilovoltage peak: sets how penetrating the X-ray beam is' },
      { term: 'mAs', means: 'milliamperes times seconds: how many X-rays are made' },
      { term: 'ALARA', means: 'as low as reasonably achievable: the rule for keeping radiation dose down' },
      { term: 'collimator', means: 'a lead opening that shapes the beam; rectangular ones fit the receptor' },
      { term: 'inverse square law', means: 'intensity falls with the square of the distance from the source' },
      { term: 'scatter radiation', means: 'X-rays bounced off the patient in all directions' },
    ],
    homework: {
      deed: 'Explain dental X-ray safety to someone in 60 seconds',
      how: 'Write a short, plain answer to "Are dental X-rays safe?" using these pieces: what ALARA means, three ways the dose is kept low, and how it compares with daily background radiation. Then tell it to a friend or family member and ask them to say back what they heard. Fix any part they missed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'dh301-2',
    title: 'Taking bitewings and full-mouth series',
    minutes: 13,
    goals: [
      'Say what bitewing, periapical and full-mouth images show',
      'Place a receptor and aim the beam for a bitewing and a paralleling periapical',
      'Name an error from how the image looks and fix its cause',
    ],
    steps: [
      {
        say: "Welcome back. Last time we made the beam safe. Today we aim it. A retake is avoidable dose, so good technique is the best radiation protection.",
        board: {
          title: 'DH 301 · Lesson 2: Taking images',
          lines: [
            'Bitewings, periapicals, full-mouth series',
            'Placing the receptor',
            'Aiming the beam',
            'Reading your own errors',
          ],
        },
      },
      {
        say: 'Intraoral means inside the mouth. You will take three kinds, and each answers a different question.',
        board: {
          title: 'Intraoral images',
          lines: [
            'Bitewing: crowns of upper and lower teeth, plus bone crest',
            'Periapical: a whole tooth, crown to root tip and bone',
            'Occlusal: a larger view of the floor or roof of the mouth',
            'Full-mouth series (FMX): usually 18 to 20 images',
            'Often 14 periapicals plus 4 bitewings',
          ],
        },
      },
      { say: 'The bitewing is named for the tab the patient bites on. It holds the receptor against the crowns, so upper and lower teeth show in one image.' },
      { say: 'Bitewings are your decay finders: cavities between teeth, bone height, and how a filling fits. Periapicals show the roots and what is below.' },
      {
        say: 'Here is a bitewing, step by step. Place the receptor, line up the beam with the gaps between teeth, and tip the tube slightly down.',
        board: {
          title: 'Taking a bitewing',
          lines: [
            'Receptor flat against the crowns, bite tab centered',
            'Premolar image: front edge just behind the canine',
            'Molar image: centered on the last molar',
            'Horizontal: aim through the gaps between teeth',
            'Vertical: tip the tube down about +10°',
          ],
        },
      },
      { say: 'Why through the gaps? Picture light slipping between the teeth. Aim off to one side and neighboring crowns overlap, and a cavity hides.' },
      {
        check: {
          ask: 'A bitewing shows every back tooth overlapping its neighbor, so the contacts are closed. What is the most likely cause?',
          replies: [
            'The vertical angle was too steep',
            'The beam was not aimed through the gaps (horizontal angle)',
            'The exposure time was too long',
            'The sensor was too small',
          ],
          right: 1,
          why: 'Overlapped contacts mean the beam was not directed straight through the spaces between the teeth. Fix the horizontal angle, which is how the cone points around the arch.',
        },
      },
      {
        say: 'For periapicals we use the paralleling technique. The receptor goes parallel to the tooth, and the beam comes in square to both.',
        board: {
          title: 'Paralleling technique',
          lines: [
            'Receptor parallel to the long axis of the tooth',
            'Beam at 90° to the receptor and the tooth',
            'Holder: bite block, indicator arm, aiming ring',
            'Receptor sits away from the teeth, in the palate or floor',
            'Long cone (about 16 in) keeps the image sharp and true size',
          ],
        },
      },
      { say: 'The aiming ring on the holder is your aim. If the cone lines up with the ring, the beam is square to the receptor. Learn to trust the holder.' },
      {
        say: 'Now the errors. Each one has a look and a cause, and you can read your own mistake straight off the screen.',
        board: {
          title: 'Common errors',
          lines: [
            'Cone cut: a clear, unexposed edge. Cone missed the receptor',
            'Elongated teeth: too little vertical angle',
            'Foreshortened teeth: too much vertical angle',
            'Overlap: beam not through the gaps',
            'Herringbone on film: the film was backwards',
          ],
        },
      },
      { say: 'A way to remember: too little angle stretches, too much squashes. And a retake is only worth it if the area you need is not usable.' },
      {
        check: {
          ask: 'A periapical shows teeth that look short and stubby, with the roots squeezed. What went wrong?',
          replies: [
            'Too little vertical angle',
            'The film was backwards',
            'Too much vertical angle',
            'The patient moved',
          ],
          right: 2,
          why: 'Foreshortening comes from too much vertical angulation. Elongation, with stretched teeth, comes from too little. A backwards film gives a herringbone pattern, and movement gives blur.',
        },
      },
      { say: 'Comfort matters too. For a strong gag reflex, relax the patient, have them breathe through the nose, take back images last, and work calmly.' },
      { say: 'Infection control: gloves, a barrier sleeve on the sensor, a holder from a sealed pouch, and clean hands after. The sensor never goes in bare.' },
      {
        lab: {
          title: 'Bitewings on the typodont',
          at: 0,
          intro: 'Come to the demonstration table. The typodont is set up as a patient, and the machine is off. You place the sensor and show where the beam goes.',
          steps: [
            {
              do: 'Choose the sensor size',
              see: 'Three sizes lie on the table. For an adult\'s back teeth you pick the standard size 2. A small child would get a size 0.',
            },
            {
              do: 'Set the sensor in the holder',
              see: 'You slide the sensor into a bitewing holder with a bite tab. The tab will hold it flat against the crowns of the lower teeth when he bites down.',
            },
            {
              do: 'Place it for the premolars',
              ask: 'Where does the front edge of the sensor go for the premolar bitewing?',
              replies: [
                'Behind the last molar',
                'Just behind the canine, so the premolars sit in the middle',
                'Over the front incisors',
              ],
              right: 1,
              why: 'The premolar image is centered on the premolars, so its front edge sits just behind the canine. The molar image is placed further back, centered on the last molar.',
            },
            {
              do: 'Aim the cone',
              ask: 'The cone points through the gaps between teeth. How do you tip it up or down?',
              replies: ['Down about 10 degrees', 'Down about 45 degrees', 'Straight up, 0 degrees'],
              right: 0,
              why: 'Bitewings use about +10 degrees of vertical angle, tipped slightly down. A steep angle foreshortens the teeth, and flat or upward angles stretch them.',
            },
            {
              do: 'Review the practice image',
              see: 'On the monitor, the sample shows open contacts between every tooth, crowns of upper and lower teeth, and the bone crest. You would keep it.',
            },
          ],
          record: 'In your own words: list the steps of a bitewing in the order you would do them.',
          after: 'Well done. Place, aim through the gaps, tip down a little, and check before you move on.',
        },
      },
      {
        say: 'Quality control uses numbers. Clinics track their retake rate: retakes divided by images taken, times 100. Here is a worked case.',
        board: {
          title: 'Retake rate',
          lines: [
            'Retake rate = retakes ÷ images taken × 100',
            'Example: 150 images, 6 retakes',
            '6 ÷ 150 = 0.04',
            '0.04 × 100 = 4%',
          ],
        },
      },
      {
        solve: {
          title: 'This month\'s retakes',
          prompt: 'Your clinic took 240 images this month and retook 18 of them. What is the retake rate, in percent?',
          answer: 7.5,
          unit: '%',
          tolerance: 0.05,
          hints: [
            'Divide the retakes by the images taken.',
            '18 ÷ 240 = ?',
            '18 ÷ 240 = 0.075. Multiply by 100 to get a percent.',
          ],
          solution: 'Retake rate = 18 ÷ 240 × 100 = 7.5%. Each retake is extra dose, so clinics watch this number and look at which errors cause it.',
          after: 'Every percent you bring down is dose you spared real people.',
        },
      },
      {
        note: {
          prompt: 'Write three errors, how each one looks on the screen, and the cause, in your own shorthand.',
          example: 'Elongated teeth = ... = too little ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Bitewings show the crowns and bone crest; periapicals show whole teeth and roots; a full-mouth series is usually 18 to 20 images.',
      'Bitewing: receptor flat on the crowns, aim through the gaps between teeth, tip the tube down about +10°.',
      'Paralleling: receptor parallel to the tooth, beam at 90° to both, holder and long cone for sharp, true-size images.',
      'Read an error from its look: overlap, cone cut, elongation, foreshortening or herringbone, then fix its cause. Fewer retakes means less dose.',
    ],
    words: [
      { term: 'bitewing', means: 'an image of the crowns of upper and lower back teeth together' },
      { term: 'periapical', means: 'an image of a whole tooth, from crown to root tip and bone' },
      { term: 'full-mouth series', means: 'usually 18 to 20 images, often 14 periapicals and 4 bitewings' },
      { term: 'paralleling technique', means: 'placing the receptor parallel to the tooth with the beam square to both' },
      { term: 'vertical angulation', means: 'how steeply the beam tips up or down' },
      { term: 'horizontal angulation', means: 'the beam\'s direction around the arch, through the gaps between teeth' },
      { term: 'cone cut', means: 'a clear, unexposed area where the beam missed part of the receptor' },
    ],
    homework: {
      deed: 'Sketch and label the paralleling technique, then check it',
      how: 'On paper, draw a tooth, a receptor parallel to it, and the beam at 90° to both, with a holder. Label the five common errors and their causes. Then check your drawing against a dental radiography textbook or a library book and fix what you got wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'dh301-3',
    title: 'Reading radiographs',
    minutes: 14,
    goals: [
      'Tell radiopaque from radiolucent and name the normal anatomy on a bitewing',
      'Recognize decay, bone loss, calculus and a periapical lesion on an image',
      'Report what you see in plain words and avoid common look-alikes',
    ],
    steps: [
      {
        say: "Welcome back. A radiograph is a shadow picture. Reading it means learning what each shade of gray means, and looking in the same order every time.",
        board: {
          title: 'DH 301 · Lesson 3: Reading radiographs',
          lines: [
            'White and dark: what they mean',
            'Normal anatomy',
            'Decay, bone loss, infection',
            'Look-alikes that fool you',
          ],
        },
      },
      { say: 'First, your role. You notice, chart and tell the dentist what you see. The dentist makes the diagnosis. Yours is a careful, honest pair of eyes.' },
      {
        say: 'Dense things stop X-rays and show white: radiopaque. Metal is whitest, then enamel, then dentin and bone. Thin or empty spaces show dark: radiolucent.',
      },
      { say: 'Pulp, canals, air and soft tissue are dark. So is decay, as lost mineral lets more X-rays through. Dark means less dense. That is the whole code.' },
      {
        say: 'Learn the normal first. Enamel is the whitest part of the tooth. Dentin under it is a little darker. The pulp chamber and canals are dark channels.',
        board: {
          title: 'Normal anatomy on an image',
          lines: [
            'Enamel cap: brightest part of the tooth',
            'Pulp chamber and canals: dark, inside the dentin',
            'Periodontal ligament space: thin dark line around the root',
            'Lamina dura: thin white line of the socket',
            'Bone crest: about 1 to 2 mm below the CEJ',
          ],
        },
      },
      { say: 'The CEJ is where enamel meets root. In a healthy adult the top of the bone sits about one to two millimeters below it, with crisp corners.' },
      {
        check: {
          ask: 'A thin dark line follows the outline of a healthy tooth\'s root. What is it?',
          replies: ['A crack in the root', 'The periodontal ligament space', 'A cavity', 'Calculus'],
          right: 1,
          why: 'The ligament is soft tissue, so it lets more X-rays through and shows as a thin dark line. It sits inside the thin white lamina dura. A cavity would be a patch of dark, not a line.',
        },
      },
      {
        say: 'Read every image in the same order, so you never skip something. Start with the image itself, then work from crowns down to roots.',
        board: {
          title: 'Read in the same order',
          lines: [
            '1 Orientation: patient\'s right on your left; image quality',
            '2 Crowns: decay and restorations',
            '3 Contacts: between the teeth',
            '4 Bone: crest height and shape',
            '5 Roots and tips: dark spots, ligament widening',
          ],
        },
      },
      {
        say: 'Decay between teeth shows as a dark triangle. In enamel it is a small triangle with the base on the outside. Once it reaches dentin it widens.',
        board: {
          title: 'Decay on an image',
          lines: [
            'Between teeth: dark triangle, base at the tooth surface',
            'In enamel only: small, point toward the inside',
            'Into dentin: spreads wider; more urgent',
            'Under a filling edge: dark rim = recurrent decay',
            'Chewing surface decay: dark band under the enamel',
          ],
        },
      },
      { say: 'A caution. An image shows less than is there. A lesion must lose a good share of its mineral before it appears, so it is usually bigger than it looks.' },
      {
        check: {
          ask: 'A bitewing shows a small dark triangle in the enamel at a contact. The dentist\'s exam finds the tooth surface still intact. Which statement is best?',
          replies: [
            'It is a cavity that needs a filling right now',
            'It is a developing lesion that the dentist may choose to watch and treat with prevention',
            'It is an artifact and should be ignored',
            'It proves the patient does not brush',
          ],
          right: 1,
          why: 'An early lesion confined to enamel, with an intact surface, can often be remineralized with fluoride, diet and home care and followed on later images. The dentist decides.',
        },
      },
      { say: 'Bone loss from gum disease shows as the crest dropping away from the CEJ. Even loss across a stretch is horizontal. A deep V by one tooth is vertical.' },
      {
        say: 'We can put a number on it. Measure from the CEJ down to the bone crest, divide by the root length, and multiply by 100. Here is a worked case.',
        board: {
          title: 'Bone loss as a percent of the root',
          lines: [
            'Loss % = CEJ-to-crest ÷ CEJ-to-root-tip × 100',
            'Example: crest 6 mm down, root 12 mm',
            '6 ÷ 12 = 0.5, so 50%',
            'Stage I periodontitis: under 15%; stage II: 15–33%',
            'Over a third of the root: stage III or IV',
          ],
        },
      },
      { say: 'Staging uses probing and other findings too, and 1 to 2 mm of that distance is normal. X-rays show bone already lost, not inflamed gums or early loss.' },
      {
        solve: {
          title: 'Bone loss as a percent',
          prompt: 'On a bitewing the bone crest sits 4 mm below the CEJ. The root measures 16 mm from the CEJ to the tip. What percent of the root length is that?',
          answer: 25,
          unit: '%',
          tolerance: 0.5,
          hints: [
            'Divide the distance to the crest by the root length.',
            '4 ÷ 16 = ?',
            '4 ÷ 16 = 0.25. Multiply by 100.',
          ],
          solution: 'Loss = 4 ÷ 16 × 100 = 25%. That falls in the 15–33% band, which fits stage II when probing and the rest of the exam agree. (This simple version measures from the CEJ and ignores the 1 to 2 mm of normal.)',
          after: 'The dentist reads the rest, but you can see why a number helps everyone track a patient over years.',
        },
      },
      { say: 'Two more finds. Calculus shows as small white spurs on the root surface. A dark area at a root tip, with a widened ligament, suggests infection.' },
      {
        say: 'Last, the look-alikes. Some normal anatomy copies disease. Check before you report, and when in doubt, show the dentist.',
        board: {
          title: 'Things that fool you',
          lines: [
            'Cervical burnout: dark band at the necks of teeth, no decay',
            'Mental foramen: dark spot by lower premolar roots (periapical)',
            'Sinus floor: dark space above upper molar roots (periapical)',
            'Overlap: a closed contact can hide or fake decay',
            'Dark band with sharp, smooth edges and no symptoms: look twice',
          ],
        },
      },
      {
        say: 'When you report, use plain words: the tooth number, where on the tooth, and what it looks like. Not "a cavity", but what you see.',
      },
      {
        lab: {
          title: 'Reading a bitewing on the light box',
          at: 0,
          intro: 'Come to the demonstration table. A bitewing is clipped to the light box. Read it the way we just practiced, in order.',
          steps: [
            {
              do: 'Check the orientation and quality',
              see: 'The raised dot sits toward you. The patient\'s right is on your left. All contacts are open, the crowns of upper and lower teeth show, and the bone crest is in view.',
            },
            {
              do: 'Find the restorations',
              ask: 'Two very bright white blocks fill part of the first molar. What are they most likely?',
              replies: ['Decay', 'Metal fillings or crowns', 'The pulp chamber'],
              right: 1,
              why: 'Metal is the densest thing in the mouth, so it shows the whitest. Decay and the pulp are dark.',
            },
            {
              do: 'Scan between the teeth',
              see: 'Between the lower premolar and the first molar on the right, there is a small dark triangle in the enamel. Its point aims inward but stops short of the dentin.',
            },
            {
              do: 'Word your finding for the dentist',
              ask: 'How do you chart that finding?',
              replies: [
                'A cavity that needs a crown',
                'A radiolucency in the enamel at the contact, for the dentist to review',
                'Nothing: it is only enamel',
              ],
              right: 1,
              why: 'Describe what you see and where, and leave the diagnosis and the plan to the dentist. An early lesion is still worth charting so it can be followed.',
            },
            {
              do: 'Check the bone crest',
              ask: 'The crest is 1.5 mm below the CEJ, flat, with sharp corners. How would you describe it?',
              replies: [
                'Normal bone height for a healthy adult',
                'Severe bone loss',
                'A periapical abscess',
              ],
              right: 0,
              why: 'One to two millimeters below the CEJ with crisp corners is the normal level. Loss shows as a crest that has dropped, with blunted corners or a V-shaped dip.',
            },
          ],
          record: 'In your own words: what are the five things you check, in order, when you read an image?',
          after: 'Orientation, crowns, contacts, bone, roots. Do it the same way every time and you will not miss much.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why an X-ray can look better than the real mouth does, and what the dentist does about that.',
          look: ['mineral', 'lesion', 'exam', 'bigger', 'clinical'],
          model: 'A lesion has to lose a lot of mineral before it shows, so it is usually larger in the tooth than on the image. The dentist adds a clinical exam with a mirror and explorer to judge.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Dense things are radiopaque and white: metal, then enamel. Pulp, canals, decay and soft tissue are radiolucent and dark.',
      'Read in the same order every time: orientation, crowns, contacts, bone, roots. The bone crest sits about 1 to 2 mm below the CEJ.',
      'Decay is a dark triangle; bone loss is a lowered crest; a dark spot at a root tip may be infection. Images show less than is there.',
      'Watch for look-alikes like cervical burnout and the mental foramen, chart in plain words and leave the diagnosis to the dentist.',
    ],
    words: [
      { term: 'radiopaque', means: 'dense, stopping X-rays, so it looks white' },
      { term: 'radiolucent', means: 'letting X-rays through, so it looks dark' },
      { term: 'lamina dura', means: 'the thin white line of bone lining a tooth socket' },
      { term: 'crestal bone', means: 'the top edge of the bone between teeth, about 1 to 2 mm below the CEJ' },
      { term: 'periapical lesion', means: 'a dark area at the root tip, often from infection' },
      { term: 'cervical burnout', means: 'a normal dark band at the necks of teeth that can look like decay' },
      { term: 'horizontal bone loss', means: 'the bone crest drops evenly across a stretch of teeth' },
    ],
    homework: {
      deed: 'Label normal anatomy on a real bitewing and write a 3-line report',
      how: 'Find a labeled bitewing in a dental radiography textbook or library book, or ask a dentist for a teaching image. Cover the labels and name the enamel, dentin, pulp, ligament space, lamina dura and bone crest, then check yourself. Last, write three plain lines describing one finding the way you would chart it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'dh301-4',
    title: 'Dental materials and impressions',
    minutes: 14,
    goals: [
      'Tell the main filling materials apart and how each is placed',
      'Choose a safe fluoride around composite and porcelain',
      'Take an alginate impression and pour a model correctly',
    ],
    steps: [
      {
        say: "Welcome back. Today is the hands-on class: what is used to fix teeth, and how we copy them. Linh is here, because she mixes most of it.",
        board: {
          title: 'DH 301 · Lesson 4: Materials and impressions',
          lines: [
            'Filling materials and cements',
            'Caring for each material',
            'Alginate impressions',
            'Plaster and stone models',
          ],
        },
      },
      { say: 'Why should a hygienist know materials? What is in the mouth tells you how to treat it. You do not scrape a composite the way you scrape enamel.' },
      {
        say: 'Start with fillings. Four materials cover most of what you will see.',
        board: {
          title: 'Filling materials',
          lines: [
            'Amalgam: silver-colored; mercury bound with silver, tin, copper',
            'Composite: tooth-colored resin with glass filler, bonded',
            'Glass ionomer: bonds to tooth and releases fluoride; weaker',
            'Crowns and inlays: gold, porcelain or ceramic, made in a lab',
          ],
        },
      },
      { say: 'Amalgam has been used for over a century and is strong and long-lasting. The ADA and FDA consider it safe for most people. It is used less now.' },
      {
        say: 'Composite is the one patients ask for. It is placed in layers, and a blue light hardens each layer.',
        board: {
          title: 'Placing a composite',
          lines: [
            'Isolate and keep the tooth dry',
            'Etch and apply the bonding agent',
            'Add composite in layers up to about 2 mm',
            'Cure each layer with the blue light',
            'Shape, finish and polish',
          ],
        },
      },
      {
        check: {
          ask: 'A student places a 6 mm block of composite in one go and cures it once from the top. What is the problem?',
          replies: [
            'The light may not reach the bottom, which stays soft and fails',
            'Thick composite shrinks less',
            'Nothing: thicker cures faster',
            'The color will not match',
          ],
          right: 0,
          why: 'Light weakens as it goes down through the material. Layers of about 2 mm let each one cure all the way through, and they also reduce shrinkage stress.',
        },
      },
      { say: 'Glass ionomer bonds to the tooth and gives off fluoride. It suits root surfaces, children and short-term jobs. It is weaker and wears faster.' },
      { say: 'Cements hold crowns and temporaries. Zinc oxide-eugenol soothes the nerve, but eugenol can stop resin from setting, so not under bonded work.' },
      { say: 'Now a point that touches your work. Acidulated phosphate fluoride gel is acidic. It can etch porcelain and some composites and leave them dull.' },
      {
        check: {
          ask: 'A patient has several porcelain crowns and new composite fillings. Which fluoride should you choose?',
          replies: [
            'Acidulated phosphate fluoride gel',
            'Neutral sodium fluoride varnish or gel',
            'Any fluoride: they are all the same',
            'No fluoride, ever',
          ],
          right: 1,
          why: 'Neutral sodium fluoride does not etch porcelain or composite. Acidulated gel can. Fluoride is still valuable, because you choose the right form.',
        },
      },
      {
        say: 'Now impressions: copies of the teeth. They make study models, whitening trays, night guards and sports mouthguards. The common one is alginate.',
        board: {
          title: 'Alginate',
          lines: [
            'Seaweed-based powder mixed with water',
            'Measure powder and water exactly as the maker says',
            'Warmer water sets faster; cooler water slows it',
            'It sets in a couple of minutes in the mouth',
            'It changes shape as it dries: pour within about 10 minutes',
          ],
        },
      },
      {
        say: 'Taking an impression is a rhythm. Pick the tray, load it, seat it back to front, hold perfectly still, and remove it in one firm, quick snap.',
        board: {
          title: 'Taking an alginate impression',
          lines: [
            'Pick a tray that covers all teeth, with room to spare',
            'Patient upright, breathing slowly through the nose',
            'Load the tray; do not overfill',
            'Seat from the back; hold still until it sets',
            'Remove with a quick snap; check for voids',
          ],
        },
      },
      { say: 'For crowns and implants, dentists use precise elastomers, polyvinyl siloxane or polyether, stable for days. Many now use a handheld scanner.' },
      {
        say: 'Models are poured in gypsum: plaster, stone or die stone. Plaster takes the most water and is weakest. Die stone takes the least and is strongest.',
        board: {
          title: 'Gypsum and water',
          lines: [
            'Plaster: about 50 mL water per 100 g',
            'Stone: about 30 mL per 100 g',
            'Die stone: about 24 mL per 100 g',
            'Too much water makes a weak, chalky model',
            'Always weigh and measure; read the label',
          ],
        },
      },
      { say: 'Worked case: a label says 50 mL of water per 100 g of plaster. For 60 g you need 60 ÷ 100 = 0.6 of that, so 0.6 × 50 = 30 mL.' },
      {
        solve: {
          title: 'Mixing stone',
          prompt: 'A label says to use 30 mL of water for every 100 g of dental stone. How many mL of water do you need for 250 g of stone?',
          answer: 75,
          unit: 'mL',
          hints: [
            'First, how many "100 g" amounts are in 250 g?',
            '250 ÷ 100 = 2.5 amounts, each needing 30 mL.',
            '2.5 × 30 = ?',
          ],
          solution: '250 g is 2.5 hundreds. 2.5 × 30 mL = 75 mL. (Ratios on real labels vary, so always read the one on your product.)',
          after: 'Weigh, measure, and never eyeball it. A bad ratio is a bad model.',
        },
      },
      { say: 'Infection control closes the loop. Rinse the impression, disinfect it as the maker directs, bag and label it for the lab. Same for what comes back.' },
      {
        lab: {
          title: 'An alginate impression of Marcus',
          at: 1,
          intro: 'Come to the dental chair. Marcus will let you take an alginate impression of his upper teeth. Tell him what you are doing first.',
          steps: [
            {
              do: 'Seat him and pick the tray',
              see: 'Marcus sits upright with his head tilted slightly forward. You hold up three trays and choose the one that covers all his upper teeth with a little room around them.',
            },
            {
              do: 'Plan for his gag reflex',
              ask: 'Marcus says, "I gag easily." What helps most?',
              replies: [
                'Overfill the tray for a better copy',
                'Keep him upright, have him breathe slowly through his nose, and use a smaller amount',
                'Tilt his head back',
              ],
              right: 1,
              why: 'Upright, head forward, calm nose breathing, and no overflow of material toward the throat. Leaning back lets alginate run into the throat.',
            },
            {
              do: 'Seat the loaded tray',
              see: 'You press from the back, then seat the front. Excess is gently wiped away. The material firms up as the timer runs. Marcus holds still.',
            },
            {
              do: 'Remove the impression',
              ask: 'The timer ends. How do you remove the tray?',
              replies: [
                'Rock it slowly side to side',
                'Break the seal with a finger, then pull straight off in one quick snap',
                'Wait 10 more minutes',
              ],
              right: 1,
              why: 'A quick, firm snap in one motion gives a clean copy. Slow rocking can distort or tear the material.',
            },
          ],
          record: 'In your own words: why must the impression be poured soon, and how do you disinfect it?',
          after: 'Good. Check it for voids and tears; that is the last step before it goes to the lab or the stone.',
        },
      },
      {
        lab: {
          title: 'Pour the model',
          at: 2,
          intro: 'Come to the instrument tray. Linh has the stone and the water ready. You will pour the impression you just took.',
          steps: [
            {
              do: 'Weigh the powder and measure the water',
              see: 'Linh weighs 100 g of stone on the scale and measures 30 mL of water in a graduated cup. She says, "Water first in the bowl, then the powder."',
            },
            {
              do: 'Spatulate and vibrate',
              ask: 'Why is the mix put on the vibrator as you pour the impression?',
              replies: [
                'To make it set faster',
                'To let air bubbles rise out so the model has no voids',
                'To warm the stone',
              ],
              right: 1,
              why: 'Air trapped in the stone makes voids and bumps on the model. Gentle vibration brings the bubbles to the surface as you pour.',
            },
            {
              do: 'Wait, then separate',
              see: 'The stone gets warm as it sets. After the time on the label, you lift off the tray. The model is smooth, hard and white, with every tooth sharp.',
            },
          ],
          after: 'That is a study model, the same kind used for whitening trays and treatment records.',
        },
      },
      {
        note: {
          prompt: 'Write your own step-by-step checklist for taking and pouring an alginate impression.',
          example: '1 Explain. 2 Pick tray. 3 ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Amalgam is metal, composite is bonded resin cured in thin layers, and glass ionomer bonds and releases fluoride but is weaker.',
      'Match your care to the material: avoid acidulated fluoride gel on porcelain and composite, and use neutral sodium fluoride instead.',
      'Alginate is accurate but unstable, so pour within about 10 minutes; seat it from the back, hold still and remove it with a quick snap.',
      'Model stones need the right water-to-powder ratio, weighed not guessed, and every impression is disinfected before it leaves the chair.',
    ],
    words: [
      { term: 'amalgam', means: 'a silver-colored filling of mercury bound with a metal alloy' },
      { term: 'composite resin', means: 'a tooth-colored filling of resin and glass, hardened by blue light' },
      { term: 'glass ionomer', means: 'a filling or cement that bonds to the tooth and releases fluoride' },
      { term: 'alginate', means: 'a seaweed-based impression material that sets in the mouth' },
      { term: 'impression', means: 'a negative copy of the teeth, used to make a model' },
      { term: 'dental stone', means: 'a hard gypsum powder mixed with water to pour a model' },
      { term: 'water-to-powder ratio', means: 'the amount of water per weight of powder; it decides the strength' },
    ],
    homework: {
      deed: 'Find the materials in your own mouth and read about each',
      how: 'Ask at your next dental visit, or look at your records: which of your teeth have fillings or crowns, and what are they made of? For each material, read its description from a trustworthy source such as the ADA\'s Mouth Healthy site, and write two lines on how you would care for it.',
      link: 'https://www.mouthhealthy.org',
    },
  },
  // ═══════════════════════════════════════════════════ Unit 2 · Practice

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'dh301-5',
    title: 'Mounting and labeling a full-mouth series',
    minutes: 13,
    goals: [
      'Mount a full-mouth series in labial order, as if facing the patient',
      'Tell upper from lower and right from left on a single image',
      'Check every image for the right patient, date and slot before saving',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In the first four lessons you learned the ideas. Now we do them, on harder material, until you are sure.',
        board: {
          title: 'DH 301 · Lesson 5: Mounting a full set',
          lines: [
            'Labial mounting: as if you face the patient',
            'Upper or lower? Right or left?',
            'Finding each image its slot',
            'Labels, names and dates',
          ],
        },
      },
      { say: 'A full-mouth series is 18 to 20 images. Out of order, it is a pile of puzzle pieces. In order, the dentist reads the whole mouth in a minute.' },
      {
        say: 'The standard is labial mounting. You view the images as if you stand in front of the patient. His right side is on your left.',
        board: {
          title: 'Labial mounting',
          lines: [
            'View as if facing the patient',
            'Patient\'s right = your left',
            'Film: the raised dot faces you',
            'Digital: the template does it, but you check',
            'Upper teeth on top, crowns pointing down',
          ],
        },
      },
      { say: 'On film, each packet has a small raised dot. Mount it with the bump toward you. On a digital template, each image drops into a slot; you confirm it.' },
      { say: 'First question for any image: upper or lower? Upper molars have three roots, often blurred together. Lower molars show two clear roots.' },
      { say: 'Look for landmarks too. The sinus and the cheekbone sit above the upper teeth. The lower jaw shows its canal and the dark spot of the mental foramen.' },
      {
        say: 'Bitewings have a trick. The biting line curves up toward the back of the mouth. Mounted right, every bitewing smiles.',
        board: {
          title: 'Finding the slot',
          lines: [
            '1. Upper or lower: roots and landmarks',
            '2. Front or back: canines, premolars or molars',
            '3. Right or left: molars are toward the back',
            '4. Bitewings: the biting line smiles',
            '5. Front images stand tall; back images lie wide',
          ],
        },
      },
      {
        check: {
          ask: 'A mounted bitewing shows the biting line curving down at the back, like a frown. What does that tell you?',
          replies: [
            'The patient has a bad bite',
            'It is mounted upside down or on the wrong side',
            'The exposure was too long',
          ],
          right: 1,
          why: 'The curve of the biting line rises toward the back teeth. A frown means the image is flipped. Turn it until the curve smiles, then check the side again.',
        },
      },
      { say: 'Right or left: find the canine, the long single root at the corner. Molars lie away from it, toward the back. That tells you which way is distal.' },
      { say: 'Front images usually stand tall in their slots and back images lie wide. That alone sorts half a pile in seconds.' },
      {
        lab: {
          title: 'Mount six images on the light box',
          at: 0,
          intro: 'Come to the demonstration table. Six practice images are on the light box, out of order. Put each one in its slot on the mount.',
          steps: [
            {
              do: 'Sort upper from lower',
              see: 'Three images show the sinus floor above the roots, and molars with blurred, crowded roots. The other three show two clear molar roots and the dark mandibular canal. Upper and lower piles.',
            },
            {
              do: 'Find the molar periapical\'s side',
              ask: 'In an upper image, the canine is on the right edge and the molars toward the left. Labial mounting. Which side of the patient is it?',
              replies: ['The patient\'s right', 'The patient\'s left', 'You cannot tell'],
              right: 0,
              why: 'Facing the patient, his right is on your left. Molars on your left means molars on his right side. So it is his upper right, mounted in the upper left slot.',
            },
            {
              do: 'Turn the bitewings to smile',
              see: 'One bitewing frowned. You flip it top to bottom, and the biting line now curves up toward the back. Both bitewings sit in their slots between the upper and lower rows.',
            },
            {
              do: 'Check the finished mount',
              see: 'Upper row on top, crowns down. Lower row below, crowns up. Midline in the middle, and every image matches its neighbor at the edges. Linh initials the check.',
            },
          ],
          record: 'Write the order you use to place an image: what you look at first, second and third.',
          after: 'That order works for film, plates and sensors. The software helps, but your eyes are the check.',
        },
      },
      { say: 'Many mistakes are not in placement but in labels. An image saved under the wrong patient is serious: it can lead to the wrong treatment.' },
      { say: 'Digital systems fill the slots in the order you take the images. Follow the template\'s order, or images land in the wrong boxes.' },
      {
        say: 'Before you save, read the label aloud: name, birth date, today\'s date. The dentist relies on it, and so will an insurer or a court.',
        board: {
          title: 'Before you save',
          lines: [
            'Right patient: name and birth date',
            'Right date, and who took the images',
            'Every slot filled, or a note why not',
            'Each image in its true slot',
            'Retakes noted with the reason',
          ],
        },
      },
      {
        check: {
          ask: 'You notice that yesterday\'s bitewings were saved under the wrong patient. What should you do?',
          replies: [
            'Delete them quietly and retake both patients',
            'Leave them; the dentist will notice',
            'Tell the dentist and fix it by the office\'s correction process, with a dated note',
          ],
          right: 2,
          why: 'The record is legal. You never hide a mistake. You report it, move the images by the office\'s process, and leave a dated note so the trail is clear.',
        },
      },
      {
        say: 'Now some numbers you will use to check a set is whole. A typical series and its parts.',
        board: {
          title: 'Count the set',
          lines: [
            'A common full set: 18 images',
            '4 bitewings: 2 premolar, 2 molar',
            '8 back periapicals: 2 a quarter',
            'The rest are front periapicals',
            'Count the slots before the patient leaves',
          ],
        },
      },
      {
        solve: {
          title: 'How many front images?',
          prompt: 'A full-mouth template has 18 slots. Four are bitewings and eight are back-teeth periapicals. How many slots are front-teeth periapicals?',
          answer: 6,
          unit: 'images',
          hints: [
            'Add up the slots you already know.',
            '4 + 8 = 12. Take that from 18.',
          ],
          solution: '4 bitewings + 8 back periapicals = 12. 18 − 12 = 6 front periapicals (often 3 upper and 3 lower).',
          after: 'Counting before the patient leaves saves a call back and a second visit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you tell upper from lower, and right from left, on one image?',
          example: 'Upper: sinus, three crowded molar roots. Lower: ... Right or left: find the canine, then ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Labial mounting views the images as if facing the patient: his right is on your left, and the film dot faces you.',
      'Upper or lower by roots and landmarks; right or left by where the molars lie from the canine; bitewings smile.',
      'Check name, birth date and date before saving. A mislabeled image is reported and corrected with a dated note.',
      'Count the set: a common series is 4 bitewings, 8 back periapicals and 6 front ones.',
    ],
    words: [
      { term: 'labial mounting', means: 'mounting images as if facing the patient; his right is on your left' },
      { term: 'identification dot', means: 'the raised bump on a film packet, used to tell its sides' },
      { term: 'mount', means: 'the frame or digital template that holds a set of images in order' },
      { term: 'mental foramen', means: 'a small opening in the lower jaw near the premolar roots; dark on an image' },
      { term: 'curve of Spee', means: 'the upward curve of the biting line toward the back teeth' },
    ],
    homework: {
      deed: 'Draw a full-mouth template and label all 18 slots',
      how: 'On paper, draw 18 boxes in labial order: 7 upper periapicals on top, 4 bitewings in the middle, 7 lower periapicals below (or the layout your textbook uses). In each box write which teeth it shows and the patient\'s side. Then check it against a radiography textbook or a library copy, and fix what differs. Keep the sheet as your study card.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'dh301-6',
    title: 'Troubleshooting errors before a retake',
    minutes: 13,
    goals: [
      'Name the cause of an error from how the image looks, film or digital',
      'Fix one thing at a time and decide whether a retake is truly needed',
      'Work out what a lower retake rate saves in images and dose',
    ],
    steps: [
      {
        say: 'Last time we mounted a clean set. Today the set is not clean. You find what went wrong, why, and whether it is worth a second dose.',
        board: {
          title: 'DH 301 · Lesson 6: Troubleshooting',
          lines: [
            'Read the error from its look',
            'Digital and plate errors',
            'Fix one thing at a time',
            'Is a retake needed?',
          ],
        },
      },
      { say: 'You know the five big errors from lesson two: overlap, cone cut, long teeth, short teeth, herringbone. Today we add the ones that trip people up.' },
      {
        say: 'Placement errors are the most common in real clinics. The receptor was not where it needed to be.',
        board: {
          title: 'Placement errors',
          lines: [
            'Root tips missing: receptor not deep enough',
            'Last molar missing: receptor not far enough back',
            'Slanted biting line: receptor tipped, not flat',
            'Bone crest missing on a bitewing: not centered',
            'Fix: move the receptor, not the dose',
          ],
        },
      },
      { say: 'Exposure errors show in brightness. Too light: too little exposure or the wrong preset. Too dark: too much. Software hides some of it, but adds grain.' },
      {
        say: 'Phosphor plates and sensors have errors of their own. Know them, because they are not the patient\'s fault or yours.',
        board: {
          title: 'Digital and plate errors',
          lines: [
            'Plate scratches: thin white lines',
            'Plate left in room light before scanning: faint image',
            'Bent plate: cracks or lines',
            'Sensor: a cracked edge or dead pixels show in every image',
            'Movement: blur, with doubled edges',
          ],
        },
      },
      { say: 'A scratched plate is retired. A sensor with a fault goes to the office manager. Keep a note of which plate or sensor made the image.' },
      {
        check: {
          ask: 'Every image from one phosphor plate shows the same thin white line in the same place. What is the likely cause?',
          replies: [
            'The patient moved',
            'Too much exposure time',
            'A scratch on that plate',
            'The cone was aimed wrong',
          ],
          right: 2,
          why: 'A scratched area of a plate stores no image, so it reads white on every image it makes. The same mark in the same place means the plate, not the patient. Retire it.',
        },
      },
      {
        say: 'When you find an error, change one thing. If you move the receptor and the angle and the setting all at once, you learn nothing.',
        board: {
          title: 'Before a retake',
          lines: [
            '1. Can the dentist read the area needed?',
            '2. If yes: no retake. Note it and move on',
            '3. If no: name the cause',
            '4. Change one thing',
            '5. Note the retake and the reason',
          ],
        },
      },
      { say: 'A retake is justified only when the needed information is missing. A slightly overlapped contact that the other bitewing shows clearly may be enough.' },
      { say: 'Who decides? Office policy and the dentist set the rules. Many offices want the dentist to see the first image before any retake is taken.' },
      {
        lab: {
          title: 'Diagnose four error images',
          at: 0,
          intro: 'Come to the light box. Four images came back from this morning, each with something wrong. Tell me the cause and the fix.',
          steps: [
            {
              do: 'Read image one',
              ask: 'A lower molar periapical shows the crowns and half the roots, but no root tips. What is the fix?',
              replies: [
                'Double the exposure time',
                'Place the receptor deeper toward the floor of the mouth',
                'Turn the cone sideways',
              ],
              right: 1,
              why: 'Missing root tips mean the receptor did not reach below them. Seat it deeper, using the holder, and keep the paralleling. Exposure has nothing to do with it.',
            },
            {
              do: 'Read image two',
              ask: 'A bitewing shows the contacts overlapped on the premolars only. The molar bitewing of that side is clear. What do you do?',
              replies: [
                'Retake both bitewings',
                'Check whether the dentist can read those contacts; retake only that image if not',
                'Ignore it and say nothing',
              ],
              right: 1,
              why: 'You retake only what is missing. If the premolar contacts are needed and unreadable, redo that one image with the beam aimed through those gaps.',
            },
            {
              do: 'Read image three',
              see: 'Every tooth has a doubled outline, like a photo taken in a moving car. Marcus admits he flinched when he heard the beep. The cause is movement.',
            },
            {
              do: 'Read image four',
              see: 'The image is pale and grainy all over. The setting screen still shows the preset for a small child\'s front teeth. The cause is the wrong preset.',
            },
          ],
          record: 'Write each of the four errors, its cause and its fix, one line each.',
          after: 'Good. Notice that only one of the four was about the setting. The other three were placement, aim or movement, and no dose change fixes those.',
        },
      },
      { say: 'Clinics track retakes because each one is a second dose with no new information. Watching the number tells you which error to train away.' },
      {
        solve: {
          title: 'Retakes saved in a month',
          prompt: 'Your clinic takes about 400 images a month. Its retake rate was 8%. After training it falls to 3%. How many fewer retakes is that each month?',
          answer: 20,
          unit: 'retakes',
          hints: [
            'Find the retakes at each rate: rate × images.',
            '8% of 400 = 32. 3% of 400 = ?',
            '3% of 400 = 12. Subtract.',
          ],
          solution: '8% × 400 = 32 retakes. 3% × 400 = 12 retakes. 32 − 12 = 20 fewer retakes a month, so about 240 fewer unneeded exposures a year.',
          after: 'Twenty fewer second doses every month. That is ALARA done with your hands.',
        },
      },
      {
        check: {
          ask: 'Your retake log shows most retakes are cone cuts. What is the best next step?',
          replies: [
            'Raise the exposure time on every setting',
            'Practice lining up the cone with the holder\'s ring',
            'Stop taking bitewings',
          ],
          right: 1,
          why: 'Cone cuts come from a cone not centered on the receptor. The holder\'s aiming ring shows where to line it up. Practice fixes the cause; more exposure only adds dose.',
        },
      },
      { say: 'Be honest in the log. A log full of "patient moved" when the real cause was a rushed placement teaches the whole office the wrong lesson.' },
      { say: 'And look after the equipment. Wipe plates gently, store them away from light, and never bend one to fit. Most plate errors are handling errors.' },
      {
        explain: {
          ask: 'Explain how you decide whether to retake an image, and what you change if you do.',
          look: ['dentist', 'needed', 'cause', 'one thing', 'note'],
          model: 'First I ask whether the dentist can read the area needed. If yes, I do not retake; I note the flaw. If no, I name the cause from the look, change one thing, retake only that image, and log the retake and its reason.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Placement errors are most common: missing tips or molars, a tipped receptor, a bitewing off center. Move the receptor, not the dose.',
      'Plates and sensors have their own errors: scratches show white, room light fades a plate, a faulty sensor repeats the same flaw.',
      'Retake only when the needed information is missing; change one thing and log the reason.',
      'A falling retake rate is dose saved: from 8% to 3% of 400 images is 20 fewer retakes a month.',
    ],
    words: [
      { term: 'retake', means: 'a second exposure of the same area because the first could not be read' },
      { term: 'phosphor plate', means: 'a reusable plate that stores the image until a scanner reads it' },
      { term: 'preset', means: 'a stored exposure setting chosen for a tooth area and patient size' },
      { term: 'retake log', means: 'a record of each retake, its cause and who took it, used to improve technique' },
      { term: 'artifact', means: 'a mark on an image that is not part of the patient' },
    ],
    homework: {
      deed: 'Make an error flashcard set: look, cause and fix',
      how: 'On index cards or in a free flashcard app, make ten cards. On the front, describe how an error looks (white lines, missing root tips, a frown on a bitewing). On the back, write the cause and the one fix. Check each card against a radiography textbook. Quiz yourself twice, a day apart, and keep the cards.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'dh301-7',
    title: 'Reading decay and bone: harder cases',
    minutes: 14,
    goals: [
      'Grade how deep a lesion between teeth reaches on a bitewing',
      'Tell recurrent decay from look-alikes under fillings',
      'Measure bone loss as a percent and describe a furcation',
    ],
    steps: [
      {
        say: 'In lesson three you learned what decay and bone loss look like. Today the images are real-world messy: fillings, overlaps and half answers.',
        board: {
          title: 'DH 301 · Lesson 7: Harder reading',
          lines: [
            'How deep is the lesion?',
            'Under a filling: decay or not?',
            'Bone loss in numbers',
            'Furcations',
          ],
        },
      },
      {
        say: 'Many textbooks grade a lesion between teeth by depth. You describe the depth; the dentist decides what to do.',
        board: {
          title: 'How deep is it?',
          lines: [
            'Incipient: less than halfway through enamel',
            'Moderate: more than halfway, not yet to dentin',
            'Advanced: into dentin, less than halfway to the pulp',
            'Severe: more than halfway through dentin to the pulp',
            'Remember: it is bigger in the tooth than it looks',
          ],
        },
      },
      { say: 'The line between enamel and dentin is the one to find first. Once a lesion crosses it, it spreads sideways along the dentin.' },
      {
        check: {
          ask: 'A dark triangle at a contact goes past the enamel-dentin line, but less than halfway to the pulp. How would a textbook grade it?',
          replies: ['Incipient', 'Moderate', 'Advanced', 'Severe'],
          right: 2,
          why: 'Into dentin but less than halfway to the pulp is advanced on the common four-step scale. You describe it; the dentist examines the tooth and decides on treatment.',
        },
      },
      { say: 'Under fillings it gets harder. Recurrent decay is a dark area at the edge of a filling, with rough edges, and often a step or gap.' },
      { say: 'A sealant or a composite may show white or barely show at all, depending on its filler. Read the chart to know what is in each tooth.' },
      {
        say: 'But several things look dark under a filling and are not decay. Learn them so you do not cry wolf.',
        board: {
          title: 'Dark, but not decay',
          lines: [
            'Some older composites show dark on an image',
            'Liners and bases under fillings can look dark',
            'Cervical burnout at the necks of teeth',
            'Overlap that hides or fakes a contact lesion',
            'Compare with old images and the exam',
          ],
        },
      },
      { say: 'Old images are your best friend. A shadow that has not changed in five years is probably a liner. One that grew since last year is worth flagging.' },
      { say: 'Now bone. A healthy crest sits about 1.5 to 2 mm below the CEJ, the line where enamel ends. More than that, along with probing, points to loss.' },
      {
        say: 'Here is the same percent rule from lesson three, used on a harder tooth.',
        board: {
          title: 'Bone loss, a worked case',
          lines: [
            'Loss % = CEJ-to-crest ÷ CEJ-to-root-tip × 100',
            'Crest 4.5 mm below CEJ, root 15 mm',
            '4.5 ÷ 15 = 0.3, so 30%',
            'Read it with the probing depths and the exam',
          ],
        },
      },
      {
        solve: {
          title: 'A lower molar\'s bone',
          prompt: 'On a periapical, the bone crest on the back of a lower molar sits 5.6 mm below the CEJ. The root is 14 mm from the CEJ to the tip. What percent of the root length is that?',
          answer: 40,
          unit: '%',
          tolerance: 0.5,
          hints: [
            'Divide the crest distance by the root length.',
            '5.6 ÷ 14 = 0.4. Multiply by 100.',
          ],
          solution: '5.6 ÷ 14 = 0.4, so 40%. That is more than a third of the root, which fits stage III or IV when the full exam agrees. The dentist makes the call.',
          after: 'Numbers like this let the dentist and specialist compare years of images with one glance.',
        },
      },
      {
        check: {
          ask: 'Bone crest sits 1.5 mm below the CEJ on every tooth of a bitewing. What does that suggest?',
          replies: [
            'Severe bone loss',
            'A normal bone level',
            'The image is too dark',
          ],
          right: 1,
          why: 'About 1.5 to 2 mm between the CEJ and the crest is normal. Loss is read from more than that, along with probing depths and the dentist\'s exam.',
        },
      },
      { say: 'Between the roots of a molar is the furcation. When bone is lost there, a dark area shows between the roots. Report the tooth and the shape.' },
      { say: 'Vertical defects, the deep V beside one root, matter most. They often need a specialist, so they always go in the note.' },
      {
        lab: {
          title: 'Read a set and report three findings',
          at: 0,
          intro: 'Come to the light box. This is a practice set from a 52-year-old. Read it in your usual order and give me three findings for the dentist.',
          steps: [
            {
              do: 'Read the right bitewings',
              see: 'On #3, a dark triangle at the front contact reaches past the enamel-dentin line. On #30, a dark band under the old composite has not changed since images from 2021.',
            },
            {
              do: 'Decide about #30',
              ask: 'The dark band under #30\'s composite is the same size as on the 2021 images, with smooth edges. What is the best report?',
              replies: [
                '"Recurrent decay on #30"',
                '"Dark band under #30 composite, unchanged since 2021; please review"',
                'Leave it out of the report',
              ],
              right: 1,
              why: 'Unchanged and smooth suggests a liner or the material itself, but you are not the one to decide. Describe it, give the comparison, and let the dentist review.',
            },
            {
              do: 'Read the lower molar periapical',
              see: 'On #19, a dark area lies between the two roots, and the crest sits well below the CEJ on both sides. Horizontal loss across the lower molars.',
            },
            {
              do: 'Write the three findings',
              see: 'You write: #3 mesial, dark area into dentin. #30, dark band under composite, unchanged since 2021. #19, dark area between the roots; general horizontal bone loss lower molars.',
            },
          ],
          after: 'Tooth number, place on the tooth, and what it looks like. No diagnosis, and nothing left out.',
        },
      },
      { say: 'Notice the words. "Dark area" and "dark rim" describe. "Cavity" and "disease" diagnose, and that is the dentist\'s job, not yours.' },
      { say: 'Now write that kind of note yourself, for a different set. Keep it short and factual; the dentist reads dozens a day.' },
      {
        code: {
          title: 'A findings note for the dentist',
          kind: 'write',
          prompt: 'Write a findings note of 30 to 80 words for these images: a dark area into dentin at the distal of #14; a dark rim at the edge of the filling on #19; bone crest 5 mm below the CEJ on #8. Describe, do not diagnose.',
          starter: 'Patient has cavities on 14 and 19 and gum disease.',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Names all three teeth', uses: '#?14[\\s\\S]*#?19[\\s\\S]*#?8\\b|#?8\\b[\\s\\S]*#?14[\\s\\S]*#?19' },
            { name: 'Gives a measurement in mm', uses: '\\d ?mm' },
            { name: 'Asks the dentist to review', uses: 'dentist|review', flags: 'i' },
            { name: 'Does not diagnose: no "cavity" or "disease"', lacks: 'cavit|disease|diagnos', flags: 'i' },
          ],
          hints: [
            'For each tooth: the number, where on the tooth, and what it looks like.',
            'Say "dark area" rather than "cavity", give the 5 mm on #8, and end by asking the dentist to review.',
          ],
          solution: 'Radiographic findings from today\'s images:\n#14 distal: dark area at the contact extending into dentin.\n#19: dark rim at the edge of the existing filling.\n#8: bone crest about 5 mm below the CEJ.\nPlease review these areas with the clinical exam before the patient leaves.',
          review: 'Look for each tooth with a surface and a plain description, a measurement, a request for the dentist to review, and no diagnostic words.',
          after: 'That note tells the dentist exactly where to look. That is your job done well.',
        },
      },
      {
        note: {
          prompt: 'Write the four depth grades of a lesion between teeth, and two things that look like decay under a filling but are not.',
          example: 'Incipient: ... Moderate: ... Look-alikes: ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Lesions between teeth are graded by depth: incipient, moderate, advanced, severe. The enamel-dentin line is the key boundary.',
      'Recurrent decay has rough edges at a filling margin. Liners, older composites and burnout can look dark too: compare with old images.',
      'Bone loss % = CEJ-to-crest ÷ root length × 100. A healthy crest is about 1.5 to 2 mm below the CEJ.',
      'Report tooth, surface and what you see, and ask the dentist to review. Never diagnose.',
    ],
    words: [
      { term: 'incipient lesion', means: 'early decay less than halfway through the enamel' },
      { term: 'enamel-dentin junction', means: 'the boundary between enamel and dentin, where decay begins to spread' },
      { term: 'recurrent decay', means: 'new decay at the edge of an existing filling' },
      { term: 'liner', means: 'a thin protective layer placed under a filling' },
      { term: 'furcation', means: 'the area between the roots of a tooth with two or more roots' },
      { term: 'radiographic finding', means: 'something seen on an image, described for the dentist to judge' },
    ],
    homework: {
      deed: 'Write findings notes for three practice images',
      how: 'Find three labeled practice radiographs in a radiography textbook, a library book or a dental school\'s free teaching page. Cover the caption. For each, write a 30-to-80-word findings note: tooth, surface, what you see, and "please review". Then uncover the caption and mark what you missed. Keep the three notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'dh301-8',
    title: 'Mixing and timing materials by the numbers',
    minutes: 13,
    goals: [
      'Measure and time alginate and stone the way the label says',
      'Spot and fix the common faults in impressions and models',
      'Work out water and powder amounts for a real job',
    ],
    steps: [
      {
        say: 'We end the practice unit with materials. Today is about hands and clocks: measure, mix, time, and catch your own mistakes.',
        board: {
          title: 'DH 301 · Lesson 8: Mixing and timing',
          lines: [
            'Alginate: measure, mix, time',
            'What goes wrong and why',
            'Stone: ratio, vibration, setting',
            'Amounts for a real job',
          ],
        },
      },
      { say: 'Alginate comes with its own scoop and water measure. Use them, every time. Fluff the powder in its can first, so a scoop holds the same amount.' },
      {
        say: 'Times differ by brand. Read the label. A regular-set alginate usually gives you about this much time.',
        board: {
          title: 'Alginate timing (typical, read your label)',
          lines: [
            'Mix about 45 to 60 seconds, pressed against the bowl',
            'Working time: about 2 minutes from the start',
            'Sets in the mouth in a couple of minutes more',
            'Warm water: faster. Cool water: slower',
            'Disinfect, then pour soon after removal',
          ],
        },
      },
      { say: 'Have the patient rinse first. Saliva and food on the teeth leave bubbles and smears on the copy.' },
      { say: 'Mix by pressing the paste against the side of the bowl. You are squeezing out air. Stirring like cake batter folds bubbles in.' },
      {
        say: 'Then the common faults. Each one has a cause you can name, the same way you name an X-ray error.',
        board: {
          title: 'Impression faults',
          lines: [
            'Bubbles and voids: poor mixing or tray loaded with air',
            'Tray showing through: tray touched the teeth',
            'Torn edges: removed too early or too slowly',
            'Grainy: mixed too briefly, or too little water',
            'Distorted model: poured too late',
          ],
        },
      },
      {
        check: {
          ask: 'An impression shows the tray\'s plastic through the material over two front teeth. What caused it?',
          replies: [
            'The water was too cold',
            'The tray was seated too far and touched the teeth',
            'It was poured too late',
            'The patient breathed through his nose',
          ],
          right: 1,
          why: 'If the tray presses through the alginate to the teeth, there is no material there to copy them. Seat it so a layer of a few millimeters stays between tray and teeth.',
        },
      },
      { say: 'Most alginates use one level scoop of powder to one measure of water; an upper arch takes about three scoops. Labels differ, so we do the math.' },
      {
        solve: {
          title: 'Water for an upper impression',
          prompt: 'An alginate label says 19 mL of water for each scoop of powder. An adult upper arch needs 3 scoops. How many mL of water do you measure?',
          answer: 57,
          unit: 'mL',
          hints: [
            'Each scoop gets its own 19 mL.',
            '3 × 19 = ?',
          ],
          solution: '3 scoops × 19 mL = 57 mL of water.',
          after: 'Measured, not guessed. That one habit removes half of all impression faults.',
        },
      },
      { say: 'Before it goes to the stone, check it: every tooth copied, the edges sharp, no torn rim, no bubble on a biting surface. If not, retake it now.' },
      { say: 'Stone is next. You learned the ratio: about 30 mL of water per 100 g. Water goes into the bowl first, then the powder, so it all wets.' },
      {
        say: 'Then vibrate. A vibrator table shakes the bubbles to the top of the mix and helps the stone flow into every tooth of the impression.',
        board: {
          title: 'Pouring a stone model',
          lines: [
            'Water first, then weighed powder',
            'Mix until smooth, about a minute',
            'Vibrate, and flow it in from one back end',
            'Let it run around the arch tooth by tooth',
            'Separate after about 45 to 60 minutes',
          ],
        },
      },
      { say: 'Pour from one end and let it flow around. Pouring into the middle traps air in the tips of the teeth, and the model has holes in its cusps.' },
      {
        lab: {
          title: 'Mix alginate and pour a model with Linh',
          at: 2,
          intro: 'Come to the instrument tray. Linh has an upper impression ready to take and a bowl for stone. You measure, mix and pour.',
          steps: [
            {
              do: 'Measure the alginate',
              see: 'You fluff the can, take three level scoops, and fill the water measure to the line three times. Linh starts the timer as the water hits the powder.',
            },
            {
              do: 'Mix against the bowl',
              ask: 'At 45 seconds the mix is smooth and creamy. What next?',
              replies: [
                'Keep mixing for three more minutes to be sure',
                'Load the tray at once, pressing it in to avoid air',
                'Let it rest a minute first',
              ],
              right: 1,
              why: 'Working time is short. Once it is smooth, load it at once and press it into the tray, so no air is trapped. Over-mixing eats your working time.',
            },
            {
              do: 'Weigh and mix the stone',
              ask: 'You need to pour this impression with 150 g of stone at 30 mL per 100 g. How much water?',
              replies: ['30 mL', '45 mL', '50 mL'],
              right: 1,
              why: '150 g is 1.5 hundreds, and 1.5 × 30 = 45 mL. Too much water would leave a weak, chalky model.',
            },
            {
              do: 'Pour on the vibrator',
              see: 'You add stone at the back of one side and watch it creep forward into each tooth, pushing air ahead of it. The bubbles rise and pop. Every cusp fills.',
            },
          ],
          record: 'Write the order you followed for the stone, and one fault you watched for.',
          after: 'A good model starts with a good impression and an honest scale. You had both.',
        },
      },
      { say: 'Trim the set model on a model trimmer, wearing eye protection, and label its base with the patient and the date.' },
      {
        check: {
          ask: 'A model\'s cusp tips are full of small holes. What most likely went wrong?',
          replies: [
            'Stone poured into the middle without vibration, trapping air',
            'Too little water',
            'It was separated after an hour',
          ],
          right: 0,
          why: 'Air trapped in the deepest parts of the impression, the cusp tips, leaves holes. Pour from one end on the vibrator so the stone pushes the air out ahead of it.',
        },
      },
      {
        note: {
          prompt: 'Make your own fault list: three impression or model faults, the cause of each, and how you prevent it.',
          example: 'Voids: ... because ... Prevent by ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Use the maker\'s scoop and measure, mix against the bowl, and watch the clock: warm water sets faster, cool slower.',
      'Name an impression fault by its look: voids, tray showing through, torn edges, grainy mix, distortion from a late pour.',
      'Stone: water first, weighed powder, about 30 mL per 100 g, vibrate, pour from one end, separate after 45 to 60 minutes.',
      'Do the math: water = scoops × the label\'s measure; 150 g of stone at 30 per 100 takes 45 mL.',
    ],
    words: [
      { term: 'working time', means: 'how long a mix can be handled before it starts to set' },
      { term: 'setting time', means: 'how long until the material is firm enough to remove or handle' },
      { term: 'void', means: 'a hole or bubble in an impression or a model' },
      { term: 'vibrator', means: 'a small shaking table that removes bubbles from a stone mix' },
      { term: 'spatulate', means: 'to mix a material by pressing it against the bowl with a spatula' },
    ],
    homework: {
      deed: 'Make a mixing card from two real product labels',
      how: '1. Find the instructions for one real alginate and one real dental stone on their makers\' websites. 2. Copy onto one card: the scoop and water measure, mixing time, working and setting times, and the stone\'s water per 100 g. 3. Work out the water for an upper arch (3 scoops), a lower arch (2 scoops) and 200 g of stone. 4. Have a classmate check your math. Keep the card at your station.',
    },
  },

  // ═══════════════════════════════════════════════════ Unit 3 · On the Job

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'dh301-9',
    title: 'A new patient\'s images: order, consent, record',
    minutes: 14,
    goals: [
      'Follow the path from the dentist\'s order to a saved, labeled set',
      'Explain images to a patient, and record a consent or a refusal',
      'Write a chart entry that documents what was taken and why',
    ],
    steps: [
      {
        say: 'This unit is the job as it is done in a real office. Today: one new patient, and every step around her images, from the order to the chart.',
        board: {
          title: 'DH 301 · Lesson 9: A new patient\'s images',
          lines: [
            'Old images first',
            'The dentist\'s order',
            'Consent, or a refusal',
            'The chart entry',
          ],
        },
      },
      { say: 'Meet Ms. Alvarez, 34, new to the office. Her last images were four years ago at another dentist. She has a crown and several fillings.' },
      { say: 'Step one is not the X-ray machine. It is the phone. Recent images from her old office may mean fewer new ones today. That is ALARA too.' },
      { say: 'Dental offices may share records with each other for her treatment. Many still use a signed release form. Follow your office\'s process.' },
      {
        say: 'Then the order. In the U.S., the ADA and FDA publish guidelines for choosing images by patient. The dentist applies them to her.',
        board: {
          title: 'Choosing images (ADA/FDA guidance)',
          lines: [
            'Images are chosen by the patient, not the calendar',
            'New adult: often bitewings, plus a pan or selected PAs',
            'Full-mouth series when there is wide disease or much work',
            'The dentist orders; you take what is ordered',
            'Old images that are recent may stand in',
          ],
        },
      },
      {
        check: {
          ask: 'Ms. Alvarez\'s old office sends bitewings from four months ago, clear and complete. What is the likely effect on today?',
          replies: [
            'None: new patients always get a full set',
            'The dentist may order fewer images, since recent ones exist',
            'You retake them to have your own copies',
          ],
          right: 1,
          why: 'Recent, readable images can serve. Taking the same images again adds dose without new information. The dentist decides what is still needed.',
        },
      },
      { say: 'Before any image, she should know what, why and how. Plain words: which images, what the dentist wants to see, and that it takes a few minutes.' },
      {
        say: 'Most patients say yes. Some refuse. A refusal is her right, and it is also a record you must keep.',
        board: {
          title: 'If she refuses',
          lines: [
            'Listen: cost, fear of radiation, a past bad visit?',
            'Explain what the images find that eyes cannot',
            'Tell the dentist; the dentist talks with her',
            'Record the refusal and what she was told',
            'The dentist decides whether treatment can safely go on',
          ],
        },
      },
      { say: 'A signed refusal does not give permission for poor care. Some dentists will not treat without the images they need. That is the dentist\'s call.' },
      { say: 'Many machines in the U.S. count exposure in impulses. With 60 hertz power, 60 impulses make one second. You may need to convert for the chart.' },
      {
        solve: {
          title: 'Impulses to seconds',
          prompt: 'The machine\'s screen shows 18 impulses for a bitewing. On 60-hertz power, 60 impulses equal 1 second. How many seconds is that exposure?',
          answer: 0.3,
          tolerance: 0.001,
          unit: 'seconds',
          hints: [
            'Divide the impulses by the impulses in one second.',
            '18 ÷ 60 = ?',
          ],
          solution: '18 ÷ 60 = 0.3 seconds.',
          after: 'Simple, but write it the way your office records it, every time.',
        },
      },
      {
        say: 'Now the chart entry. If it was not written, it did not happen. Write it the same day, in the same order every time.',
        board: {
          title: 'A radiograph chart entry',
          lines: [
            'Date, and the dentist who ordered them',
            'Which images, and how many',
            'Retakes: how many and why',
            'Patient told and agreed, or refused',
            'Who took them; images saved and labeled',
          ],
        },
      },
      {
        check: {
          ask: 'Which line does NOT belong in a radiograph chart entry?',
          replies: [
            '"4 BWs per Dr. Kim\'s order"',
            '"1 retake, #3 region, cone cut"',
            '"Decay on #3, needs a filling"',
            '"Pt informed, agreed; images saved"',
          ],
          right: 2,
          why: 'Calling it decay that needs a filling is a diagnosis and a treatment plan. That is the dentist\'s, after reading the images. Your entry records what was taken and how.',
        },
      },
      { say: 'Write it for Ms. Alvarez. Dr. Kim ordered four bitewings and a panoramic image. One bitewing was retaken for overlap. She agreed after you explained.' },
      {
        code: {
          title: 'Write the chart entry',
          kind: 'write',
          prompt: 'Write a chart entry of 25 to 70 words for today: Dr. Kim ordered 4 bitewings and 1 panoramic image; 1 bitewing was retaken for overlap; she was told why and agreed; you took them and saved them.',
          starter: 'Took X-rays.',
          tests: [
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Names the dentist who ordered them', uses: 'Dr\\.? ?Kim', flags: 'i' },
            { name: 'Names the images taken', uses: 'bitewing|BW', flags: 'i' },
            { name: 'Records the retake and its reason', uses: 'retak[\\s\\S]{0,60}overlap|overlap[\\s\\S]{0,60}retak', flags: 'i' },
            { name: 'Records that she agreed', uses: 'agree|consent', flags: 'i' },
          ],
          hints: [
            'Go down the board: date and order, images, retakes, consent, who took them.',
            'For example: "Per Dr. Kim\'s order: 4 bitewings and 1 panoramic image. 1 bitewing retaken for overlap..."',
          ],
          solution: 'Per Dr. Kim\'s order: 4 bitewings and 1 panoramic image taken. 1 bitewing (right premolar) retaken for overlap. Pt informed of the purpose and the low dose and agreed. Old images requested from prior office. Images taken by me, labeled and saved to the chart.',
          review: 'Look for the order, the images and their count, the retake with its reason, consent, and who took them, with no diagnosis.',
          after: 'Any colleague could pick up that chart tomorrow and know exactly what happened.',
        },
      },
      { say: 'The images belong to the office\'s record. Under HIPAA she has a right to copies, usually within 30 days.' },
      {
        explain: {
          ask: 'Explain how you would handle a new patient who says, "I don\'t want any X-rays." What do you do and what do you record?',
          look: ['listen', 'explain', 'dentist', 'record', 'refusal'],
          model: 'I listen to why, explain in plain words what the images show that we cannot see, and bring in the dentist to talk with her. If she still refuses, I record the refusal and what she was told. The dentist decides whether care can safely go on.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask for recent images from her old office first; the dentist orders images by her needs, using ADA/FDA guidance.',
      'Explain what, why and how before any image. A refusal is recorded, and the dentist decides what care can safely follow.',
      'A chart entry: the order, the images, retakes and why, consent or refusal, and who took them. No diagnosis.',
      'Images are part of the legal record; patients have a right to copies of their records.',
    ],
    words: [
      { term: 'selection criteria', means: 'guidelines for choosing which images a patient needs' },
      { term: 'informed consent', means: 'a patient\'s agreement after being told what, why and the risks' },
      { term: 'informed refusal', means: 'a patient\'s documented choice to decline care after being told the risks' },
      { term: 'impulse', means: 'one pulse of X-ray output; on 60-hertz power, 60 make one second' },
      { term: 'panoramic image', means: 'one wide image of both jaws taken from outside the mouth' },
    ],
    homework: {
      deed: 'Write a plain-words script for explaining X-rays to a new patient',
      how: 'Read the ADA\'s patient page on dental X-rays (MouthHealthy). Write a script of about 100 words that a hygienist could say to a new patient: which images, why, how long, and how the dose is kept low. Then write a two-line chart entry for a made-up patient who agreed, and one for a made-up patient who refused. Save both on one page.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'dh301-10',
    title: 'Children, pregnancy, gagging and access',
    minutes: 14,
    goals: [
      'Adjust receptors, settings and approach for a child',
      'Answer a pregnant patient\'s questions about dental X-rays',
      'Help a patient who gags or has limited movement get usable images',
    ],
    steps: [
      {
        say: 'Today four patients who need a little more of you. Not more radiation: more thought, more patience, and the right tools.',
        board: {
          title: 'DH 301 · Lesson 10: Patients who need more',
          lines: [
            'Children',
            'Pregnancy',
            'A strong gag reflex',
            'Limited movement or opening',
          ],
        },
      },
      { say: 'First, Maya, age 6. Her mother is nervous too. Children are more sensitive to radiation than adults, so every choice leans lower.' },
      {
        say: 'Here is how a child\'s visit changes. The goal is fewer images, smaller receptors and settings made for a child.',
        board: {
          title: 'Children',
          lines: [
            'Small receptors: size 0 for young children',
            'Child presets: lower exposure than an adult',
            'Only the images the dentist orders for her',
            'Tell, show, do: let her touch the sensor first',
            'A parent may stay, out of the beam',
          ],
        },
      },
      { say: 'Use the words she knows. "A picture of your teeth" works better than "radiation". Never say "this won\'t hurt": it puts the idea in her head.' },
      { say: 'Tell, show, do is a pediatric habit. Tell her in kind words, show her the "camera" and the "tooth picture", then do it. Praise every image.' },
      {
        solve: {
          title: 'A child\'s exposure',
          prompt: 'Your office\'s chart says to lower the exposure time by 40% for a young child. The adult bitewing setting is 0.20 seconds. What is the child\'s setting, in seconds?',
          answer: 0.12,
          tolerance: 0.001,
          unit: 'seconds',
          hints: [
            'Lowering by 40% leaves 60% of the time.',
            '0.60 × 0.20 = ?',
          ],
          solution: 'Lowering by 40% leaves 60%. 0.60 × 0.20 s = 0.12 seconds. (Most machines have a child preset; use your office\'s chart.)',
          after: 'The right preset is the cheapest dose cut there is.',
        },
      },
      { say: 'Next, Priya, 30 and five months pregnant, with a toothache. She asks, "Is it safe for the baby?" Her worry is real, so answer it directly.' },
      {
        say: 'In the U.S., the ADA and the American College of Obstetricians and Gynecologists agree: needed dental X-rays are safe during pregnancy.',
        board: {
          title: 'Pregnancy',
          lines: [
            'Needed dental images are safe in pregnancy (ADA, ACOG)',
            'The beam points at the mouth, far from the abdomen',
            'Delaying care for an infection is the bigger risk',
            'Shielding: follow your state law and office policy',
            'She may ask for an apron; give her one',
          ],
        },
      },
      {
        check: {
          ask: 'Priya has a painful tooth, and the dentist orders one periapical. She asks if she should wait until the baby is born. What is the best answer?',
          replies: [
            '"Yes, never take X-rays while pregnant"',
            '"The dose is tiny and aimed at your mouth; an untreated infection is the bigger risk"',
            '"It is up to you; we have no information"',
          ],
          right: 1,
          why: 'A single needed image carries a very small dose aimed away from the abdomen. An untreated infection can harm her and the pregnancy. You answer honestly, and the dentist discusses care.',
        },
      },
      { say: 'Third, Mr. Briggs, who gags as soon as anything touches his back teeth. You know the basics from lesson two. Here is the full kit.' },
      {
        say: 'Gagging is part reflex, part fear. Calm the fear and the reflex settles.',
        board: {
          title: 'A strong gag reflex',
          lines: [
            'Calm, confident and quick; explain first',
            'Upright; breathe slowly through the nose',
            'Front images first, back molars last',
            'Slide the receptor in, then down, in one move',
            'Distraction: hum, or lift one foot off the chair',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Briggs gags on the molar bitewings. Which order of images helps him most?',
          replies: [
            'Molars first, while he is fresh',
            'Front images first, molars last',
            'All at once, as fast as possible',
          ],
          right: 1,
          why: 'Start where the gag is weakest. Front images build his confidence, and the back molars, which trigger it most, come last.',
        },
      },
      { say: 'If intraoral images truly cannot be done, the dentist may order a panoramic image instead. It is taken from outside the mouth.' },
      {
        say: 'Fourth, Mrs. Chen, 81, in a wheelchair, who cannot open wide. Many images can be taken in the wheelchair itself.',
        board: {
          title: 'Limited movement or opening',
          lines: [
            'Ask first: can she transfer, or stay in her chair?',
            'Smaller receptors and holders that need less opening',
            'A panoramic image may replace some intraorals',
            'If someone must hold: a caregiver, with an apron',
            'Never you or another staff member',
          ],
        },
      },
      { say: 'If a receptor must be held, a family member or caregiver holds it, wearing a lead apron, and only that once. Staff never hold it, not even once.' },
      {
        lab: {
          title: 'Bitewings for a patient who gags',
          at: 1,
          intro: 'Come to the dental chair. Marcus is playing Mr. Briggs today, with a strong gag reflex. The machine is off. Plan and place his four bitewings.',
          steps: [
            {
              do: 'Prepare him before touching anything',
              see: 'You sit him upright and explain each step. "Breathe slowly through your nose. I\'ll be quick, and you can raise your hand to stop me." He relaxes a little.',
            },
            {
              do: 'Choose the order',
              ask: 'Of his four bitewings, which go first?',
              replies: ['The molar bitewings, to get them over with', 'The premolar bitewings, further forward', 'It makes no difference'],
              right: 1,
              why: 'The further back, the stronger the gag. Start with the premolar images so he gains confidence, and save the molars for last.',
            },
            {
              do: 'Place the receptor in one move',
              see: 'You slide the sensor along the tongue side, then down into place in one smooth move, and he bites. He hums as you asked. You step back, as you would for the exposure.',
            },
            {
              do: 'He gags on the last molar image',
              ask: 'He gags hard on the final molar bitewing and asks to stop. What do you do?',
              replies: [
                'Hold it in and expose fast',
                'Remove it, let him recover, then tell the dentist so other options can be weighed',
                'Use a bigger receptor',
              ],
              right: 1,
              why: 'You stop when the patient asks. Let him recover, try once more only if he is willing, and otherwise tell the dentist, who may choose a panoramic image or another plan.',
            },
          ],
          record: 'Write the three things that helped most and the one thing you would do differently.',
          after: 'Patience and order got you three good images from a man who expected none.',
        },
      },
      {
        note: {
          prompt: 'For each of the four patients, write the one change you make and why.',
          example: 'Child: size 0 receptor and child preset, because ... Pregnant: ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Children: small receptors, child presets, only ordered images, and tell, show, do.',
      'Pregnancy: needed dental images are safe (ADA, ACOG); delay of care is the bigger risk; follow your state on shielding.',
      'Gagging: calm, upright, nose breathing, front first, molars last; stop when asked and tell the dentist.',
      'Limited movement: work in the wheelchair where possible; if a receptor must be held, a caregiver in an apron holds it, never staff.',
    ],
    words: [
      { term: 'tell-show-do', means: 'explaining, then showing, then doing a step, used to calm children' },
      { term: 'gag reflex', means: 'the throat\'s automatic push-back when something touches the back of the mouth' },
      { term: 'receptor size 0', means: 'the smallest common receptor, used for young children' },
      { term: 'ACOG', means: 'the American College of Obstetricians and Gynecologists' },
    ],
    homework: {
      deed: 'Write four short answers for four kinds of worried patients',
      how: 'Write a two-to-three-sentence answer you could say to: a parent of a 6-year-old, a pregnant patient, a patient who gags, and a caregiver asked to hold a receptor. Base the pregnancy answer on ACOG\'s or the ADA\'s published guidance and name your source. Read them aloud to a friend and ask which sounded calm and clear. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'dh301-11',
    title: 'Quality assurance, badges and the law',
    minutes: 13,
    goals: [
      'Run an office\'s routine radiography quality checks',
      'Read a dosimeter report against the legal dose limits',
      'Clean and protect sensors and plates between patients',
    ],
    steps: [
      {
        say: 'Today the office manager hands you a binder and says, "You are in charge of the X-ray checks this month." Here is what is in it.',
        board: {
          title: 'DH 301 · Lesson 11: Quality and the law',
          lines: [
            'The machine: registered and inspected',
            'The receptors: checked and cared for',
            'The badges: who got what dose',
            'The log: retakes and fixes',
          ],
        },
      },
      { say: 'In the U.S., each state\'s radiation control program registers dental X-ray machines and inspects them on a schedule. Check your state.' },
      { say: 'Who may take images also differs. Hygienists learn radiography for their license. Dental assistants often need a state certificate or a DANB exam.' },
      { say: 'An inspector checks the machine\'s output, timer and beam size, and asks for your logs. Good offices are glad to see one.' },
      {
        say: 'A quality program is a short list done on schedule, and written down. If it is not logged, the inspector will say it was not done.',
        board: {
          title: 'Routine checks (follow your office\'s list)',
          lines: [
            'Daily: sensor and cable looked over; test image if used',
            'Weekly: plates cleaned and checked for scratches',
            'Monthly: retake log reviewed; viewing screens checked',
            'As scheduled: machine inspection and calibration',
            'Every check: dated and initialed in the log',
          ],
        },
      },
      { say: 'Receptors take a beating. Sensors are dropped and bitten, cables are kinked, and plates are scratched. A damaged one makes a bad image every time.' },
      { say: 'Store plates away from light and erase them per the maker\'s schedule. Hold sensors by the body, never by the cable.' },
      {
        say: 'Infection control for receptors follows CDC guidance. A sensor cannot be heat-sterilized, so it is covered and then disinfected.',
        board: {
          title: 'Receptors between patients',
          lines: [
            'An FDA-cleared barrier sleeve on every sensor',
            'Remove the barrier with gloves; do not touch the sensor bare',
            'Then clean and disinfect per the maker',
            'Use an EPA-registered hospital disinfectant',
            'Plates: barrier envelopes, wiped before scanning',
          ],
        },
      },
      {
        check: {
          ask: 'A sensor\'s barrier tore during an image, and saliva touched the sensor. What do you do?',
          replies: [
            'Put a new barrier on and keep going',
            'Clean and disinfect the sensor per the maker before using it again',
            'Heat-sterilize it in the autoclave',
          ],
          right: 1,
          why: 'A barrier that failed means the sensor is contaminated. It cannot go in the autoclave, so it is cleaned and disinfected as the maker directs before the next use.',
        },
      },
      { say: 'Now the badges. Many offices give staff a dosimeter, a small badge that records the radiation it received. A company reads it and sends a report.' },
      {
        say: 'Wear it the same place every day, and leave it at work. Never wear it while you are the patient: that would count your own X-rays as job dose.',
        board: {
          title: 'Dose limits for workers (U.S.)',
          lines: [
            'Workers: 50 mSv a year, whole body',
            'Declared pregnant worker: 5 mSv for the pregnancy',
            'Dental staff usually read at or near zero',
            'A high reading means a check, not panic',
            'Check your state\'s rules too',
          ],
        },
      },
      {
        solve: {
          title: 'A badge against the limit',
          prompt: 'A hygienist\'s yearly badge total is 0.4 mSv. The yearly limit for workers is 50 mSv. What percent of the limit is that?',
          answer: 0.8,
          tolerance: 0.01,
          unit: '%',
          hints: [
            'Divide the reading by the limit.',
            '0.4 ÷ 50 = 0.008. Multiply by 100.',
          ],
          solution: '0.4 ÷ 50 = 0.008, and 0.008 × 100 = 0.8% of the yearly limit. Most dental readings are even lower, so a reading like this is still worth a quick look at her habits.',
          after: 'Badges are not for fear. They prove the habits work, and catch it when one slips.',
        },
      },
      {
        check: {
          ask: 'A badge report shows one assistant much higher than everyone else. What is the best first step?',
          replies: [
            'Ignore it; the limit is far away',
            'Find out how she works: where she stands, and whether she ever holds receptors',
            'Take her badge away',
          ],
          right: 1,
          why: 'An unusual reading points to a habit: standing too close, in the beam, or holding a receptor, or a badge left in the operatory. Find the cause and fix it.',
        },
      },
      { say: 'Then the log review. Last month you took about 300 images and had 24 retakes. Ten had the root tips cut off. That tells you where to coach.' },
      {
        solve: {
          title: 'The biggest cause of retakes',
          prompt: 'Of 24 retakes last month, 10 had the root tips cut off. What percent of the retakes was that?',
          answer: 41.7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Divide the root-tip retakes by all the retakes.',
            '10 ÷ 24 = 0.4167. Multiply by 100.',
          ],
          solution: '10 ÷ 24 = 0.4167, so about 41.7% of retakes were missing root tips. Coaching the team to seat the receptor deeper in the holder would cut the biggest cause first.',
        },
      },
      { say: 'Finish by telling the manager in two or three lines what you checked, what you found and what you suggest. A finding without a fix is half a job.' },
      {
        note: {
          prompt: 'Write a three-line report to the office manager on last month\'s checks: what you checked, what you found, and what you suggest.',
          example: 'Checked: ... Found: ... Suggest: ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'States register and inspect X-ray machines; who may take images differs by state. A quality check not logged was not done.',
      'Sensors get an FDA-cleared barrier, then cleaning and disinfection per the maker; they are never heat-sterilized.',
      'Badges stay at work and off during your own X-rays. U.S. limits: 50 mSv a year, 5 mSv for a declared pregnancy.',
      'Read the retake log for the biggest cause, and report what you found with a fix.',
    ],
    words: [
      { term: 'quality assurance', means: 'routine, logged checks that keep equipment and images reliable' },
      { term: 'dosimeter', means: 'a badge that records how much radiation the wearer received' },
      { term: 'barrier sleeve', means: 'a thin plastic cover that keeps a sensor clean in the mouth' },
      { term: 'EPA-registered disinfectant', means: 'a disinfectant approved in the U.S. for the uses on its label' },
      { term: 'DANB', means: 'the Dental Assisting National Board, which offers radiation safety exams' },
    ],
    homework: {
      deed: 'Look up your state\'s rules for who may take dental X-rays',
      how: 'Find your state\'s dental board or radiation control program website. Write down: who may take dental images (hygienists, assistants), what training or certificate is needed, and how often dental X-ray machines must be inspected. Note the page address for each fact. If something is not stated, write "not found" rather than guessing. Keep the one-page summary.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'dh301-12',
    title: 'Impressions for appliances: from chair to lab',
    minutes: 14,
    goals: [
      'Take, check and disinfect impressions for an appliance the dentist ordered',
      'Fill out a lab work order with everything the lab needs',
      'Tell a patient how to care for a new appliance',
    ],
    steps: [
      {
        say: 'Today\'s case: Daniel, 17, plays high school hockey. The dentist ordered a custom sports mouthguard, and you take the impressions.',
        board: {
          title: 'DH 301 · Lesson 12: Chair to lab',
          lines: [
            'The order and your scope',
            'Impressions, checked',
            'Disinfect, bag, label',
            'The work order and the patient',
          ],
        },
      },
      { say: 'Custom mouthguards, night guards, whitening trays and retainers start with an impression or a scan. Many offices now scan; many still use alginate.' },
      { say: 'Check your scope. In many states hygienists and trained assistants may take impressions for appliances. Your state\'s practice act says who may.' },
      { say: 'A mouthguard covers the upper teeth, and the lab needs a lower model too, to fit the bite. So you take an upper and a lower impression.' },
      { say: 'Why custom? A guard made on his own model fits closely, stays put, and lets him breathe and talk. Store-bought guards fit less well.' },
      {
        say: 'Before an impression leaves the chair, check it as the lab will. A lab cannot fix what the impression did not copy.',
        board: {
          title: 'Is it good enough to send?',
          lines: [
            'Every tooth copied, back to the last molar',
            'The gums and the fold of the cheek copied',
            'No bubbles on biting surfaces or edges',
            'No tray showing through; no tears',
            'If not: retake now, not next week',
          ],
        },
      },
      {
        check: {
          ask: 'The upper impression is perfect except that the last molar on one side is cut off. It is for a mouthguard. What do you do?',
          replies: [
            'Send it: the lab can guess the molar',
            'Retake it with a tray that reaches the last molar',
            'Pour it and add the molar in wax',
          ],
          right: 1,
          why: 'A mouthguard must cover the back teeth to protect them and fit well. A missing molar means a poor fit. Retake it now, with a tray that reaches.',
        },
      },
      {
        say: 'Then disinfect it, per CDC guidance and the maker\'s label. Alginate is sprayed, not soaked, because soaking makes it swell.',
        board: {
          title: 'Disinfecting an alginate impression',
          lines: [
            'Rinse off saliva and blood under running water',
            'Spray with an EPA-registered hospital disinfectant',
            'Wrap in a damp towel for the label\'s contact time',
            'Rinse again, then pour or bag it',
            'Bag and label: patient, date, "disinfected"',
          ],
        },
      },
      { say: 'Label it "disinfected" so the lab knows. Labs disinfect what comes in too, and send cases back disinfected. Ask, and do it on your side anyway.' },
      {
        check: {
          ask: 'Why is an alginate impression sprayed with disinfectant rather than soaked in it?',
          replies: [
            'Soaking would take up water and change its shape',
            'Spraying is cheaper',
            'Alginate does not carry germs',
          ],
          right: 0,
          why: 'Alginate is mostly water and takes up more if soaked, so it swells and distorts. Spray, wrap for the contact time, and pour soon after.',
        },
      },
      {
        say: 'The work order is the dentist\'s written instructions to the lab. Many states require one, and the dentist signs it.',
        board: {
          title: 'The lab work order',
          lines: [
            'Patient name or number; dentist\'s name and signature',
            'What to make: custom sports mouthguard, upper',
            'Details: thickness, color, his team\'s colors',
            'What is enclosed: upper and lower models, a bite',
            'Date needed back',
          ],
        },
      },
      { say: 'Add the shade or colors if the case needs them, and the date the patient is booked to return. Labs plan their week by that date.' },
      { say: 'A model poured in the office goes to the lab boxed and padded. A cracked model is a remake and a second visit for Daniel.' },
      {
        solve: {
          title: 'Stone for a week of cases',
          prompt: 'This week you will pour 3 models at 120 g of stone each. The label says 30 mL of water per 100 g. How many mL of water do you need in all?',
          answer: 108,
          unit: 'mL',
          hints: [
            'First find the total stone: 3 × 120 g.',
            '360 g is 3.6 hundreds. Multiply by 30 mL.',
          ],
          solution: '3 × 120 g = 360 g of stone. 360 ÷ 100 = 3.6, and 3.6 × 30 mL = 108 mL of water.',
          after: 'Plan the week\'s stone, and you never run out halfway through a pour.',
        },
      },
      { say: 'Now Daniel himself. Teenagers often worry more about looking silly than about the tray. Keep it quick and matter-of-fact.' },
      {
        lab: {
          title: 'Impressions for Daniel\'s mouthguard',
          at: 1,
          intro: 'Come to the dental chair. Marcus is Daniel today. Take his lower impression, check it, and get it ready for the lab.',
          steps: [
            {
              do: 'Explain and seat him',
              see: 'You tell him: a cool, soft paste in a tray, about two minutes, breathe through your nose. He sits upright. You choose a lower tray that clears his last molars.',
            },
            {
              do: 'Take and remove the impression',
              see: 'You seat it back first, ask him to lift his tongue, and hold still while it sets. One firm snap, and it is out. He rinses.',
            },
            {
              do: 'Check it',
              ask: 'You find one small bubble on the gum side of a front tooth, nowhere near a biting surface. What now?',
              replies: [
                'Retake: any bubble is a failure',
                'Keep it: the bubble is in a spot the mouthguard does not depend on',
                'Fill the bubble with wax',
              ],
              right: 1,
              why: 'Judge a flaw by where it is. A tiny bubble away from the teeth and edges the lab needs will not change the fit. A bubble on a cusp or a rim would.',
            },
            {
              do: 'Disinfect and bag it',
              see: 'You rinse it, spray it with the office disinfectant, wrap it in a damp towel for the label\'s time, rinse again and bag it, labeled with his name, the date and "disinfected".',
            },
          ],
          record: 'Write the order of everything you did with the impression after it left his mouth.',
          after: 'That case will come back fitting the first time, because you checked it before it left.',
        },
      },
      { say: 'When the guard comes back, tell Daniel how to care for it: rinse after use, brush it with cool water, keep it in its vented case, never in a hot car.' },
      {
        explain: {
          ask: 'Explain everything that happens to an impression between leaving the patient\'s mouth and reaching the lab.',
          look: ['check', 'rinse', 'disinfect', 'label', 'work order'],
          model: 'I check it for every tooth, edges, bubbles and tears, and retake if needed. I rinse it, spray it with an EPA-registered disinfectant and wrap it for the contact time, rinse again, pour it or bag it, and label it "disinfected". It goes with the dentist\'s signed work order.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Appliances start with an impression or a scan, taken within your state\'s scope on the dentist\'s order.',
      'Check every impression before it leaves the chair: all teeth, edges, no bubbles on key surfaces, no tray showing.',
      'Alginate: rinse, spray with an EPA-registered disinfectant, wrap for the contact time, rinse, then pour or bag and label.',
      'The lab needs the dentist\'s signed work order: what to make, details, what is enclosed, and when.',
    ],
    words: [
      { term: 'work order', means: 'a dentist\'s written, signed instructions to a dental lab' },
      { term: 'custom mouthguard', means: 'a sports guard made in a lab on a model of the patient\'s teeth' },
      { term: 'contact time', means: 'how long a disinfectant must stay wet on a surface to work' },
      { term: 'intraoral scanner', means: 'a handheld camera that makes a digital model of the teeth' },
      { term: 'appliance', means: 'a removable device made for the mouth, such as a guard or retainer' },
    ],
    homework: {
      deed: 'Write a sample lab work order and a care card for an appliance',
      how: 'For a made-up patient (no real person), write a one-page lab work order for a custom night guard: patient code, dentist\'s name, what to make, details, what is enclosed, date needed. Then write a care card of five short lines for the patient. Compare your care card with the ADA\'s MouthHealthy advice on mouthguards and fix anything it adds.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ═══════════════════════════════════════════════════ Unit 4 · Your Project

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'dh301-13',
    title: 'Your project: plan your imaging and materials file',
    minutes: 13,
    goals: [
      'Choose a real project: your own imaging and materials file, plus a guide',
      'Request your own dental records the right way',
      'Write a plan with parts, dates and a way to check the work',
    ],
    steps: [
      {
        say: 'The last unit is yours. One real project over four lessons: plan it, do it, check and improve it, and finish and show it.',
        board: {
          title: 'DH 301 · Lesson 13: Plan your project',
          lines: [
            'The project and its parts',
            'Getting your own records',
            'Rules: private, and learning only',
            'Your written plan',
          ],
        },
      },
      { say: 'Here it is. You build a file of your own dental images and fillings, and from what you learn, a one-page guide to X-rays and fillings for your family.' },
      {
        say: 'The file has four parts. Two are private and yours. One is for anyone. One goes to your dentist.',
        board: {
          title: 'The project\'s four parts',
          lines: [
            '1. My X-ray log: date, type, number of images, office',
            '2. My tooth chart: each filling or crown and its material',
            '3. A one-page guide to dental X-rays and fillings',
            '4. A short list of questions for my dentist',
          ],
        },
      },
      { say: 'You will not take a single X-ray for this. You read, record and explain what already exists, which is half of the real job.' },
      { say: 'Why this one? It uses every skill in this class on real records, it is safe and legal, and it leaves you with a guide you can show an employer.' },
      {
        say: 'First, the records. In the U.S., HIPAA gives you the right to copies of your own health records, dental records included.',
        board: {
          title: 'Getting your own records (U.S.)',
          lines: [
            'Ask in writing: a form, a portal message or a letter',
            'Ask for your images and your chart notes',
            'The office has 30 days to respond, with one extension',
            'Any fee must be reasonable and cost-based',
            'Ask for digital copies if they keep them digitally',
          ],
        },
      },
      { say: 'No records yet? You can still start. Your dentist can tell you which teeth have fillings and what they are made of at your next visit.' },
      { say: 'If an office is slow, a polite follow-up after two weeks is fine. Keep a copy of your request with its date; it is part of your file.' },
      {
        say: 'Two rules for the whole project. Keep it private. And you are learning, not diagnosing, even on your own mouth.',
        board: {
          title: 'The rules',
          lines: [
            'Your images and chart stay private: never post them',
            'The guide uses no one\'s personal details',
            'You describe what you see; your dentist interprets',
            'A worry about your own teeth goes to your dentist',
          ],
        },
      },
      {
        check: {
          ask: 'You notice a dark area on one of your own bitewings. What is the right step?',
          replies: [
            'Decide it is decay and look up fillings',
            'Put it on your list of questions for your dentist',
            'Post it online and ask strangers',
          ],
          right: 1,
          why: 'Reading your own images is for learning. A dark area might be decay, a liner or burnout, and only your dentist, with an exam, can say. So it goes on your question list.',
        },
      },
      { say: 'Start a folder today with two parts, Private and Public. Everything about your own mouth goes in Private from day one.' },
      { say: 'Your X-ray log will let you put your own dose in perspective, the way you learned in lesson one. Here is how that math works on a sample log.' },
      {
        solve: {
          title: 'A log in days of background',
          prompt: 'A sample log over three years: two sets of 4 bitewings at about 5 µSv a set, and one panoramic image at about 20 µSv. Natural background is about 8 µSv a day. How many days of background is the total?',
          answer: 3.75,
          tolerance: 0.05,
          unit: 'days',
          hints: [
            'Add the doses: two sets of bitewings and one panoramic.',
            '5 + 5 + 20 = 30 µSv. Divide by 8 µSv a day.',
          ],
          solution: 'Total = 5 + 5 + 20 = 30 µSv. 30 ÷ 8 = 3.75 days of natural background. (Real doses vary with the machine and settings; these are round estimates for practice.)',
          after: 'Under four days of background in three years. That is the kind of honest number a worried patient can hold on to.',
        },
      },
      { say: 'Now the plan. A good plan names the parts, the dates, where you will get each fact, and how you will check it. Short is fine.' },
      {
        check: {
          ask: 'Which source is best for the facts in your family guide?',
          replies: [
            'A social media post with many likes',
            'The ADA, the FDA and your radiography textbook',
            'A product ad for a whitening kit',
          ],
          right: 1,
          why: 'Professional and government sources, and your textbook, are checked and current. Name them in your guide so a reader can check you.',
        },
      },
      { say: 'Put real dates on it. A plan without dates is a wish, and this project fits easily in four weeks of short sessions.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your project plan in 60 to 160 words: the four parts, how you will get your records, the dates for each step, your sources, and how you will check the work.',
          starter: 'I will make a guide.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Says how you will get your records', uses: 'record', flags: 'i' },
            { name: 'Names the guide and the log or chart', uses: 'guide[\\s\\S]*(log|chart)|(log|chart)[\\s\\S]*guide', flags: 'i' },
            { name: 'Gives dates or a timeline', uses: 'week|day|\\d{1,2}/\\d{1,2}|monday|tuesday|wednesday|thursday|friday|saturday|sunday', flags: 'i' },
            { name: 'Names your dentist as the check', uses: 'dentist', flags: 'i' },
          ],
          hints: [
            'Go down the parts: log, chart, guide, questions. Then records, dates, sources and the check.',
            'For example: "This week I will ask my dental office for my records through its portal..."',
          ],
          solution: 'Project: my dental imaging and materials file. This week I will ask my dental office in writing, through its portal, for copies of my records: my X-rays and chart notes. While I wait, I will start my X-ray log from my own memory and my visit receipts. In week two I will fill in my tooth chart and draft a one-page guide to X-rays and fillings, using the ADA, the FDA and my textbook. In week three I will bring my chart and questions to my dentist to check, and test the guide with a family member. I finish in week four.',
          review: 'Look for the four parts, a lawful way to get records, a timeline, named trustworthy sources, and the dentist as the check on anything about his own mouth.',
          after: 'That is a plan someone could follow without you. Now go and start it.',
        },
      },
      {
        explain: {
          ask: 'Explain your project to a friend in a few sentences: what you will make, why, and how you will keep it safe and private.',
          look: ['log', 'chart', 'guide', 'private', 'dentist'],
          model: 'I am making a file of my own dental X-rays and fillings, with a log and a tooth chart, and a one-page guide for my family about X-rays and fillings. It practices what I learned on real records. My images stay private, and anything that worries me goes to my dentist, not to my own guesses.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Your project: a private X-ray log and tooth chart, a one-page family guide, and questions for your dentist.',
      'In the U.S., HIPAA lets you request copies of your records in writing; the office has 30 days, and fees must be reasonable.',
      'Keep your records private, describe rather than diagnose, and take every worry to your dentist.',
      'A plan names the parts, dates, sources and how you will check the work.',
    ],
    words: [
      { term: 'right of access', means: 'your legal right under HIPAA to copies of your own health records' },
      { term: 'patient portal', means: 'an office\'s secure website for messages and records' },
      { term: 'X-ray log', means: 'a list of a person\'s dental images by date, type and number' },
      { term: 'project plan', means: 'a short written list of parts, dates, sources and checks' },
    ],
    homework: {
      deed: 'Request your dental records and save your project plan',
      how: 'Write your project plan (60 to 160 words) and save it. Then ask your dental office in writing, by its form, portal or a short letter, for copies of your X-rays and chart notes, in digital form if possible. Save a copy of the request with its date. If you have no dentist, plan to ask at your next visit, and start your X-ray log from memory and receipts.',
      link: 'https://www.hhs.gov/hipaa/for-individuals/right-to-access/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'dh301-14',
    title: 'Your project: build the chart, log and guide',
    minutes: 14,
    goals: [
      'Fill a tooth chart of fillings and crowns using tooth numbers and surfaces',
      'Build an X-ray log from your records',
      'Draft a plain-language guide to dental X-rays and fillings',
    ],
    steps: [
      {
        say: 'Today you build. By the end of this lesson your chart has its rows, your log has its dates, and your guide has its first draft.',
        board: {
          title: 'DH 301 · Lesson 14: Build it',
          lines: [
            'The tooth chart: numbers and surfaces',
            'The X-ray log',
            'The guide: a first draft',
            'Working from a sample first',
          ],
        },
      },
      {
        say: 'Your chart uses the U.S. Universal numbers you know: 1 to 32, starting at the upper right third molar and ending at the lower right one.',
        board: {
          title: 'Charting a filling',
          lines: [
            'Tooth number: 1–32 (Universal, U.S.)',
            'Surfaces: M mesial, O biting, D distal, B cheek, L tongue',
            'Front teeth: I for the biting edge, F for the front',
            'Example: #14 MOD composite',
            'Crowns: "crown" and the material',
          ],
        },
      },
      { say: 'A filling that covers the front, the top and the back of a molar is an MOD. That is three surfaces. Dentists and insurers count surfaces this way.' },
      {
        check: {
          ask: 'Using Universal numbering, which tooth is #19?',
          replies: [
            'The upper left first molar',
            'The lower left first molar',
            'The lower right first molar',
            'The upper right second premolar',
          ],
          right: 1,
          why: 'Numbers run 1 to 16 across the upper arch from the right, then 17 to 32 back along the lower arch from the left. #19 is the lower left first molar.',
        },
      },
      { say: 'Old charts may use other marks, and offices outside the U.S. use a two-digit system. If your records look different, ask the office.' },
      { say: 'Material by look: on an image, amalgam and metal crowns are bright white. Composite varies. The chart notes are the surer source, so use them first.' },
      {
        lab: {
          title: 'Chart a sample bitewing first',
          at: 0,
          intro: 'Before your own, practice on a sample. Come to the light box: a teaching bitewing of a stranger\'s right side, with the chart notes beside it.',
          steps: [
            {
              do: 'Find the bright fillings',
              see: 'Three teeth show bright white shapes. On #3 it covers the top and the front; on #30 the top and the back; #31 has a white cap over the whole crown.',
            },
            {
              do: 'Name #3\'s surfaces',
              ask: 'The bright shape on #3 covers the front contact and the biting surface. How do you chart it?',
              replies: ['#3 MO', '#3 DO', '#3 MOD'],
              right: 0,
              why: 'Front contact is mesial, the biting surface is occlusal. Two surfaces: MO. If it ran to the back contact too, it would be MOD.',
            },
            {
              do: 'Check the material in the notes',
              see: 'The chart notes say #3 MO amalgam, #30 DO composite, #31 metal crown. The composite on #30 is only faintly white, which is why you check the notes.',
            },
            {
              do: 'Write the three rows',
              see: 'You write: #3 MO amalgam. #30 DO composite. #31 crown, metal. Each row has a tooth, its surfaces and its material. That is the shape of your own chart.',
            },
          ],
          record: 'Write the three rows from the sample, then the first row of your own chart.',
          after: 'Same steps for your own images. Tooth, surfaces, material, and the notes as your check.',
        },
      },
      {
        solve: {
          title: 'Counting restored surfaces',
          prompt: 'A chart lists: #3 MO, #14 MOD, #19 O and #30 DO. How many tooth surfaces are restored in all?',
          answer: 8,
          unit: 'surfaces',
          hints: [
            'Count the letters in each: each letter is one surface.',
            'MO = 2, MOD = 3, O = 1, DO = 2. Add them.',
          ],
          solution: 'MO (2) + MOD (3) + O (1) + DO (2) = 8 surfaces.',
          after: 'Now count your own the same way. It is a useful number to track over the years.',
        },
      },
      { say: 'No chart notes yet? Write what you know and mark it "to confirm". Next lesson your dental office checks it.' },
      {
        say: 'The X-ray log is simpler. One row a visit with images.',
        board: {
          title: 'The X-ray log',
          lines: [
            'Date',
            'Type: bitewings, periapicals, panoramic, full set',
            'Number of images',
            'Office, and who ordered them',
            'Notes: retakes, if your records say',
          ],
        },
      },
      { say: 'Fill the log from your records, oldest first. A gap of many years, or many sets close together, is a good question for your dentist.' },
      { say: 'Then the guide. Write it for one real reader: your mother, a roommate, a nervous teenager. Picture them as you write.' },
      {
        say: 'Patient materials should read at about a sixth to eighth grade level. These rules get you there.',
        board: {
          title: 'Writing the guide',
          lines: [
            'Short sentences, one idea each',
            'Everyday words: "picture" before "radiograph"',
            'Answer real questions: Is it safe? Why? How often?',
            'One honest number, with a comparison',
            'Name your sources at the bottom',
          ],
        },
      },
      { say: 'Cover the questions people truly ask. Is it safe? Why do I need it? Why not every year? What are my fillings made of, and how do I care for them?' },
      {
        check: {
          ask: 'Which sentence fits a family guide best?',
          replies: [
            '"Intraoral radiographs utilize ionizing radiation at minimal effective doses."',
            '"Dental X-rays use a tiny dose of radiation, about a day of what nature gives you."',
            '"X-rays are totally harmless, so get as many as you want."',
          ],
          right: 1,
          why: 'It is plain, true and gives a comparison. The first is jargon. The third is false: every dose is kept as low as reasonable, and images are taken only when needed.',
        },
      },
      { say: 'Name the materials too: what amalgam, composite and crowns are, and one line on caring for each. You learned it in lesson four.' },
      { say: 'Keep the draft rough. Today is for getting it all down. Next lesson you test it on a real reader and make it better.' },
      {
        note: {
          prompt: 'Write the five questions your guide will answer, in the words your reader would use.',
          example: 'Are dental X-rays safe? Why does the dentist want them? ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Chart each filling by Universal tooth number, surfaces (M, O, D, B, L) and material, using the chart notes as your check.',
      'Count surfaces by letters: MO is 2, MOD is 3.',
      'The X-ray log: one row a visit, with date, type, number, office and who ordered them.',
      'Write the guide for one real reader: short sentences, everyday words, real questions, one honest number, named sources.',
    ],
    words: [
      { term: 'Universal numbering', means: 'the U.S. system that numbers adult teeth 1 to 32' },
      { term: 'MOD', means: 'a filling on the mesial, occlusal and distal surfaces' },
      { term: 'occlusal', means: 'the biting surface of a back tooth' },
      { term: 'plain language', means: 'writing that most readers understand the first time' },
      { term: 'reading level', means: 'the school grade a reader needs to understand a text easily' },
    ],
    homework: {
      deed: 'Fill your tooth chart and X-ray log, and draft your guide',
      how: 'Using your records (or what your dentist has told you), fill your tooth chart: one row a filling or crown, with tooth number, surfaces and material. Fill your X-ray log: one row a visit. Then write a rough one-page guide answering your reader\'s five questions, using the ADA\'s and FDA\'s pages as sources. Keep the chart and log private; save all three files.',
      link: 'https://www.mouthhealthy.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'dh301-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Have your chart checked by your dental office',
      'Test your guide on a real reader with teach-back',
      'Measure and lower your guide\'s sentence length, and fix what failed',
    ],
    steps: [
      {
        say: 'You have a chart, a log and a draft. Today you find out what is wrong with them. Every good piece of work goes through this.',
        board: {
          title: 'DH 301 · Lesson 15: Check and improve',
          lines: [
            'Check the chart with your dental office',
            'Teach-back with a real reader',
            'Measure the writing',
            'Fix, and keep a list of changes',
          ],
        },
      },
      { say: 'First the chart. Bring it to your next cleaning, or send a short portal message: "I made this list of my fillings. Is it right?"' },
      { say: 'Mark each row they confirm with a tick and the date. Any row they correct, change, and add to your change list.' },
      { say: 'Ask them to confirm facts, not to diagnose by message. And thank them. Most offices like a patient who takes this much interest.' },
      {
        say: 'Then the guide. Teach-back is the standard test of health information: the reader says it back in their own words.',
        board: {
          title: 'Teach-back',
          lines: [
            'Hand your reader the guide; let them read it',
            'Ask: "Tell me in your own words: are X-rays safe?"',
            'Ask about each of your five questions',
            'Where they stumble, the guide failed, not them',
            'Note each stumble, then rewrite that part',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader says back, "So X-rays are safe because they use no radiation." What does that tell you?',
          replies: [
            'The reader was not paying attention',
            'That part of the guide is unclear and needs rewriting',
            'The guide is fine; close enough',
          ],
          right: 1,
          why: 'Teach-back tests the writing, not the reader. A wrong idea means the guide left room for it. Rewrite to say plainly: a very small amount of radiation, kept as low as reasonable.',
        },
      },
      { say: 'Pick a reader who knows nothing about teeth. A fellow student will understand too easily and hide the problems.' },
      { say: 'Do not explain while they read. If you have to explain, the guide has not done its job yet.' },
      {
        lab: {
          title: 'Teach-back with Marcus',
          at: 1,
          intro: 'Come to the dental chair. Marcus will read a sample guide as if he were your uncle. Run the teach-back and note what fails.',
          steps: [
            {
              do: 'Hand him the guide and wait',
              see: 'He reads for a minute, frowning once at the second paragraph. You say nothing until he looks up.',
            },
            {
              do: 'Ask about safety',
              see: 'He says, "It is a tiny dose, like a day of normal life. And they only take them when needed." That part works.',
            },
            {
              do: 'Ask about the second paragraph',
              ask: 'He says, "What does radiolucent mean? I skipped that." What is the fix?',
              replies: [
                'Add a footnote with the textbook definition',
                'Replace it: "shows dark on the picture"',
                'Leave it; he can look it up',
              ],
              right: 1,
              why: 'If a reader skips a word, the guide lost him there. Use the everyday words for what it means. Your reader should never need a dictionary.',
            },
            {
              do: 'Ask what he would do next',
              see: 'He says, "Ask my dentist when my next X-rays are due." That is what you hoped he would take away.',
            },
          ],
          record: 'Write each stumble you found and the change you will make for it.',
          after: 'One unclear word and everything else landed. That is a good draft getting better.',
        },
      },
      {
        say: 'Then measure. Long sentences are the commonest reason health writing fails. Count words and sentences, and divide.',
        board: {
          title: 'Average sentence length',
          lines: [
            'Words ÷ sentences = average sentence length',
            'Example: 240 words in 12 sentences = 20',
            'Aim for about 15 or fewer for a patient guide',
            'Split any sentence over 25 words',
          ],
        },
      },
      {
        solve: {
          title: 'Your guide\'s sentences',
          prompt: 'Your guide\'s draft has 210 words in 14 sentences. What is its average sentence length, in words?',
          answer: 15,
          unit: 'words',
          hints: [
            'Divide the words by the sentences.',
            '210 ÷ 14 = ?',
          ],
          solution: '210 ÷ 14 = 15 words a sentence on average. That is right on target; now look for any single sentence over 25 words.',
          after: 'Free online readability checkers do this math too. Use one, but trust your reader more.',
        },
      },
      { say: 'Then run the teach-back again with the revised guide, with the same reader or a new one. Good work often takes two rounds.' },
      { say: 'Check the facts again too. Every number in your guide should come from a named source. If you cannot find where it came from, take it out.' },
      {
        say: 'And check privacy. The guide is for sharing, so it must hold no one\'s personal details, yours included.',
        board: {
          title: 'Final checks',
          lines: [
            'Every fact traced to a named source',
            'No names, birth dates or images in the shared guide',
            'Your chart and log stay in a private folder',
            'A list of what you changed and why',
          ],
        },
      },
      {
        check: {
          ask: 'You want to show your project to a teacher. What do you share?',
          replies: [
            'Everything, including your own X-ray images',
            'The guide and a summary, keeping your images and chart private',
            'Nothing, since it is health information',
          ],
          right: 1,
          why: 'The guide holds no personal details, so it is safe to share. Your images and chart are your health information: you may share them, but you need not, and the project does not require it.',
        },
      },
      { say: 'Last, look at it on a phone. Many readers will. Short paragraphs and clear headings matter even more on a small screen.' },
      { say: 'Keep a change list: what failed, what you changed, and why. It is the best evidence of real skill you can show an employer.' },
      {
        note: {
          prompt: 'Write your change list so far: each problem found, and what you changed.',
          example: 'Problem: "radiolucent" confused my reader. Change: "shows dark on the picture."',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Have your dental office confirm your chart; ask them to check facts, not to diagnose by message.',
      'Teach-back tests the guide, not the reader: where they stumble, rewrite.',
      'Average sentence length = words ÷ sentences; aim for about 15, and split anything over 25.',
      'Trace every fact to a source, keep personal details out of the shared guide, and keep a change list.',
    ],
    words: [
      { term: 'teach-back', means: 'asking a reader or patient to explain something back in their own words' },
      { term: 'average sentence length', means: 'the words in a text divided by its sentences' },
      { term: 'change list', means: 'a record of what was found wrong and how it was fixed' },
      { term: 'readability', means: 'how easily a reader can understand a text' },
    ],
    homework: {
      deed: 'Run a teach-back of your guide and revise it',
      how: 'Give your guide to one real reader, a friend or family member. Ask them to explain each of your five questions back in their own words, and write down every stumble. Rewrite those parts, bring your average sentence length to about 15 words, and check every fact against its source. Ask your dental office to confirm your chart at your next visit or by portal. Save the revised guide and your change list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'dh301-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the project into a clean final package',
      'Describe it in a résumé line and an interview answer',
      'Name the next steps toward licensed work in dental imaging',
    ],
    steps: [
      {
        say: 'The last lesson. You finish the project, say what it shows about you, and look at the road ahead from here.',
        board: {
          title: 'DH 301 · Lesson 16: Finish and show it',
          lines: [
            'The final package',
            'A résumé line',
            'An interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Your final package has a private half and a public half. Keep them in separate folders so you never share the wrong one.',
        board: {
          title: 'The final package',
          lines: [
            'Private: X-ray log, tooth chart, dentist\'s answers',
            'Public: the one-page guide, with its sources',
            'Public: a short summary and your change list',
            'Both: dated, named, saved in two places',
          ],
        },
      },
      { say: 'The summary is five or six lines: what you made, for whom, how you tested it, what you changed, and what you learned.' },
      { say: 'Date the final version and save it in two places. A file that lives only on one laptop is one spill from gone.' },
      {
        say: 'Now say it in one line for a résumé. Start with a strong verb, name what you made, and show how you checked it.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you made + for whom + how it was proven',
            '"Wrote a plain-language guide to dental X-ray safety',
            ' and fillings; tested it by teach-back and cut',
            ' average sentence length to 15 words."',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            '"Responsible for learning about X-rays"',
            '"Wrote and tested a patient guide to dental X-ray safety, revised after teach-back"',
            '"Very passionate about dental health"',
          ],
          right: 1,
          why: 'It says what you did, for whom, and how you proved it worked. "Responsible for" and "passionate" claim things without showing them.',
        },
      },
      {
        say: 'In an interview, use STAR: the situation, the task, what you did, and the result. Two minutes at most.',
        board: {
          title: 'STAR',
          lines: [
            'Situation: patients worry about dental X-rays',
            'Task: a guide a nervous reader understands',
            'Action: sourced facts, plain words, teach-back',
            'Result: the reader could say it back; what changed',
          ],
        },
      },
      { say: 'An interviewer for a hygiene or assistant job cares that you can calm a worried patient with true, plain words. Your project proves exactly that.' },
      { say: 'Practice it aloud once and time it. Most first tries run long; cut the situation short and spend the time on what you did.' },
      { say: 'Write your STAR answer now. Keep it real: your reader, your stumbles, your changes.' },
      {
        code: {
          title: 'Write your interview answer',
          kind: 'write',
          prompt: 'Write a STAR answer of 80 to 170 words to the question "Tell me about a time you explained something complex to someone." Use your project, and label the four parts.',
          starter: 'I am good at explaining things.',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'Labels Situation, Task, Action and Result', uses: 'situation[\\s\\S]*task[\\s\\S]*action[\\s\\S]*result', flags: 'i' },
            { name: 'Mentions teach-back or a real reader', uses: 'teach-?back|reader|said (it )?back', flags: 'i' },
            { name: 'Names something you changed', uses: 'chang|rewr|revis|replac', flags: 'i' },
          ],
          hints: [
            'Situation: who worries about X-rays. Task: your guide. Action: sources, plain words, teach-back. Result: what improved.',
            'Give one real detail, such as a word your reader stumbled on and what you replaced it with.',
          ],
          solution: 'Situation: Many patients worry about dental X-rays, and my own family asked me if they were safe.\nTask: For a radiology class I set out to write a one-page guide a nervous reader could understand.\nAction: I took the facts from the ADA, the FDA and my textbook, wrote in short sentences, and tested it with my uncle using teach-back. He skipped the word "radiolucent", so I replaced it with "shows dark on the picture" and split my longest sentences.\nResult: On the second try he explained every point back correctly, and my average sentence length fell to 15 words. I learned that a stumble shows me where to rewrite.',
          review: 'Look for four labeled parts, a real reader, a specific change made after testing, and a result with something measurable.',
          after: 'That answer is specific and honest. Interviewers remember answers like that.',
        },
      },
      {
        say: 'Now the road ahead. In the U.S., this is how imaging fits into licensed work.',
        board: {
          title: 'What comes next (U.S.)',
          lines: [
            'Hygienists: an accredited program and the NBDHE,',
            'then a clinical exam and a state license',
            'Radiology is part of the national board exam',
            'Assistants: state rules; DANB offers a radiation exam',
            'Next class: DH 302, Clinical Dental Hygiene',
          ],
        },
      },
      { say: 'States require continuing education to keep a license. Imaging keeps changing: 3D cone beam scans and intraoral scanners are worth a course later.' },
      {
        check: {
          ask: 'You want to take dental X-rays as part of a job. What should you check first?',
          replies: [
            'Nothing: anyone trained on the job may take them',
            'Your state\'s rules on who may take dental X-rays and what training or license is required',
            'Only whether the office has a machine',
          ],
          right: 1,
          why: 'Who may take dental images is set by each state. Hygienists learn it for their license; assistants often need a certificate or exam. Check your state\'s dental board.',
        },
      },
      { say: 'You started this class with a machine you had never used. You end it knowing how to keep people safe around it, and how to explain it kindly.' },
      {
        note: {
          prompt: 'Write your résumé line, and the one thing from this class you most want to keep doing well.',
          example: 'Résumé line: Wrote and tested ... The thing I want to keep: ...',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with two folders: a private one (log, chart, the dentist\'s answers) and a public one (guide, summary, change list).',
      'A résumé line: a strong verb, what you made, for whom, and how it was proven.',
      'Interview answers use STAR: situation, task, action, result, with one real detail.',
      'In the U.S., who may take dental X-rays is set by each state; hygienists take the NBDHE, and DH 302 comes next.',
    ],
    words: [
      { term: 'STAR', means: 'situation, task, action, result: a shape for an interview answer' },
      { term: 'NBDHE', means: 'the National Board Dental Hygiene Examination, a U.S. licensing exam' },
      { term: 'continuing education', means: 'courses a licensed professional takes to keep a license' },
      { term: 'cone beam CT', means: 'a 3D dental scan used for implants and complex cases' },
      { term: 'portfolio', means: 'a collection of finished work to show what you can do' },
    ],
    homework: {
      deed: 'Finish your project folders and write your résumé line',
      how: 'Put your private files (log, chart, your dentist\'s answers) in one folder and your public files (final guide with sources, a five-line summary, your change list) in another. Write your résumé line and your STAR answer, and practice the answer aloud once, timing it under two minutes. Save everything. Then share the guide with the reader it was written for.',
    },
  },
];

// ═════════════════════════════════════════════════════════════════════ EXAM
export const EXAM = [
  {
    ask: 'Which change lowers a patient\'s radiation dose without hurting the image?',
    replies: [
      'A rectangular collimator with a digital sensor',
      'A longer exposure time',
      'A wider round beam',
      'Retaking every image to be sure',
    ],
    right: 0,
    why: 'A rectangular collimator exposes less tissue, and a digital sensor needs less radiation. A longer time or a retake adds dose.',
  },
  {
    ask: 'You are about to expose a bitewing. Where is the safest place for you to stand?',
    replies: [
      'Beside the patient, holding the sensor',
      'At least 6 feet away, or behind a barrier, out of the beam',
      'Directly behind the tube head, close to it',
      'In front of the tube head to watch',
    ],
    right: 1,
    why: 'Scatter is strongest near the patient. Use 6 feet or more of distance, or a barrier, and stay out of the beam. A holder keeps the sensor in place.',
  },
  {
    ask: 'A scatter reading is 80 units at 3 feet from the patient. What does it read at 6 feet?',
    replies: ['40 units', '10 units', '160 units', '20 units'],
    right: 3,
    why: 'Distance doubled, so intensity is divided by 2², which is 4. 80 ÷ 4 = 20 units.',
  },
  {
    ask: 'A low-risk adult with no symptoms is a regular patient. About how often do national guidelines suggest bitewings?',
    replies: [
      'Every visit, every 6 months',
      'Every 3 months',
      'Every 24 to 36 months',
      'Never after age 30',
    ],
    right: 2,
    why: 'Guidelines scale images to risk: about every 24 to 36 months at low risk, every 6 to 18 months at high risk. The dentist orders them by need.',
  },
  {
    ask: 'For a bitewing, how is the beam aimed?',
    replies: [
      'Steeply upward, about 45 degrees',
      'Straight on from the front of the mouth',
      'Through the gaps between teeth, tipped down about 10 degrees',
      'Straight down at the cheek',
    ],
    right: 2,
    why: 'Aiming through the contacts keeps neighbors from overlapping, and about +10 degrees of downward tip fits the slope of the teeth.',
  },
  {
    ask: 'A periapical shows teeth that look long and thin. What is the most likely cause?',
    replies: [
      'Too much vertical angle',
      'The film was backwards',
      'The patient swallowed',
      'Too little vertical angle',
    ],
    right: 3,
    why: 'Elongation comes from too little vertical angulation. Too much squashes the teeth, and a backwards film gives a herringbone pattern.',
  },
  {
    ask: 'On a bitewing, which of these looks darkest (most radiolucent)?',
    replies: [
      'The pulp chamber',
      'A silver amalgam filling',
      'Enamel on a crown',
      'A metal crown',
    ],
    right: 0,
    why: 'The pulp is soft tissue and lets most X-rays through, so it shows dark. Metal and enamel are the densest and show white.',
  },
  {
    ask: 'Bone crest is 3 mm below the CEJ on a root that is 12 mm long from the CEJ. What percent of the root length is that?',
    replies: ['12%', '25%', '33%', '4%'],
    right: 1,
    why: '3 ÷ 12 = 0.25, which is 25%. The dentist weighs that with probing and the rest of the exam.',
  },
  {
    ask: 'A technician says an alginate impression will sit for an hour before pouring. What is the concern?',
    replies: [
      'It will gain extra detail',
      'It will harden into stone',
      'Nothing: alginate lasts for days',
      'It will lose or take up water and change shape, so the model will be inaccurate',
    ],
    right: 3,
    why: 'Alginate is mostly water and is unstable. It shrinks as it dries, so it should be poured within about 10 minutes unless it is stored in humidity.',
  },
  {
    ask: 'A patient has porcelain crowns and new composite fillings. What fluoride choice is best?',
    replies: [
      'Acidulated phosphate fluoride gel, for strength',
      'Any product at all',
      'Neutral sodium fluoride',
      'No fluoride',
    ],
    right: 2,
    why: 'Acidulated gel can etch and dull porcelain and some composites. Neutral sodium fluoride gives the protection without the damage.',
  },
  {
    ask: 'You are mounting a full set in labial order. A bitewing\'s biting line curves down toward the back teeth, like a frown. What do you do?',
    replies: [
      'Mount it as it is',
      'Retake it',
      'Flip it until the curve rises toward the back, then check the side',
      'Lighten it in the software',
    ],
    right: 2,
    why: 'The biting line curves up toward the back teeth, so a mounted bitewing should smile. A frown means it is flipped.',
  },
  {
    ask: 'Every image made with one phosphor plate shows the same thin white line in the same place. What is the best action?',
    replies: [
      'Retire the scratched plate',
      'Raise the exposure time',
      'Ask patients to hold still',
      'Change the vertical angle',
    ],
    right: 0,
    why: 'A scratched part of a plate stores no image and reads white on every image. The same mark in the same place points to the plate. Take it out of use.',
  },
  {
    ask: 'A lesion between two teeth reaches past the enamel-dentin junction but less than halfway to the pulp. On the common four-step scale, how is it graded?',
    replies: ['Incipient', 'Advanced', 'Moderate', 'Severe'],
    right: 1,
    why: 'Incipient and moderate stay in enamel; advanced is into dentin less than halfway to the pulp; severe is more than halfway. The dentist decides on treatment.',
  },
  {
    ask: 'An alginate label says 20 mL of water per scoop. A lower arch takes 2 scoops. How much water do you measure?',
    replies: ['20 mL', '30 mL', '60 mL', '40 mL'],
    right: 3,
    why: 'Each scoop gets its own measure: 2 × 20 mL = 40 mL. Measuring exactly keeps the working and setting times as the label says.',
  },
  {
    ask: 'A new patient declines all X-rays after you explain why the dentist ordered them. What should happen?',
    replies: [
      'Take them anyway, since the dentist ordered them',
      'Tell the dentist, who talks with her; record the refusal and what she was told',
      'Ignore it and note nothing',
      'Have her sign a waiver and treat as if they were taken',
    ],
    right: 1,
    why: 'Images need her agreement. You record an informed refusal, and the dentist talks with her and decides whether care can safely go on.',
  },
  {
    ask: 'A pregnant patient has a painful tooth and the dentist orders one periapical. What does U.S. guidance from the ADA and ACOG say?',
    replies: [
      'Needed dental X-rays may be taken during pregnancy',
      'All dental X-rays must wait until after delivery',
      'Only panoramic images are allowed',
      'X-rays are allowed only in the last month',
    ],
    right: 0,
    why: 'The dose is very small and aimed at the mouth. Leaving an infection untreated is the bigger risk. Shielding follows state law and office policy.',
  },
  {
    ask: 'A patient in a wheelchair cannot hold a receptor steady, and no holder works. Who may hold it during the exposure?',
    replies: [
      'You, wearing gloves',
      'Another hygienist, standing to the side',
      'Nobody: skip all images',
      'A family member or caregiver wearing a lead apron',
    ],
    right: 3,
    why: 'Staff never hold receptors. If one must be held, a caregiver or family member does it, protected by an apron. The dentist may also choose a panoramic image instead.',
  },
  {
    ask: 'A sensor\'s barrier sleeve tore and saliva touched the sensor. How is it made ready for the next patient?',
    replies: [
      'Heat-sterilize it in the autoclave',
      'A new barrier over it is enough',
      'Clean and disinfect it as the maker directs, then put on a new barrier',
      'Rinse it under the tap',
    ],
    right: 2,
    why: 'Sensors cannot be heat-sterilized. After contamination, clean and disinfect with an EPA-registered disinfectant per the maker, then use a new FDA-cleared barrier.',
  },
  {
    ask: 'Why is an alginate impression sprayed with disinfectant and wrapped, rather than soaked?',
    replies: [
      'Soaking is too slow',
      'Alginate takes up water when soaked and changes shape',
      'Disinfectants do not work on alginate',
      'Labs forbid soaking for cost reasons',
    ],
    right: 1,
    why: 'Alginate is mostly water and swells in a soak, which distorts the model. Rinse, spray, wrap for the label\'s contact time, then pour or bag it.',
  },
  {
    ask: 'In teach-back, your reader explains a point of your guide wrongly. What does that tell you?',
    replies: [
      'That part of the guide is unclear and should be rewritten',
      'The reader needs to try harder',
      'Teach-back does not work for health topics',
      'You should add more technical terms',
    ],
    right: 0,
    why: 'Teach-back tests the writing, not the reader. A wrong idea shows where the guide left room for it, so you rewrite that part in plainer words.',
  },
];
