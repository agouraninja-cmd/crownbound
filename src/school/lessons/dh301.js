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
];
